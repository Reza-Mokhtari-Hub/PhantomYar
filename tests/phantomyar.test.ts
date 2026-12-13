import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { CATEGORIES } from '../src/data/categories/categories.ts';
import {
  buildAdaptiveRecommendations,
  buildDailyStudyPlan,
} from '../src/services/adaptiveLearningService.ts';
import {
  calculateCompetencyMastery,
  getOverallCompetencyProgress,
} from '../src/services/competencyService.ts';
import {
  createContentRepository,
  defaultContentRepository,
  type ContentDataset,
} from '../src/services/contentRepository.ts';
import {
  buildExamSession,
  evaluateExamSession,
  prepareExamQuestion,
} from '../src/services/examService.ts';
import { buildTaskKnowledgeGraph } from '../src/services/knowledgeGraphService.ts';
import {
  buildPhantomLabScenario,
  calculateRubricScorePercent,
  getRubricVerdictFa,
} from '../src/services/phantomLabService.ts';
import {
  calculateProgressSummary,
  calculateTaskChecklistProgress,
  getTaskStatus,
} from '../src/services/progressService.ts';
import { executeInternalSearch } from '../src/services/searchService.ts';
import {
  buildAllFlashcards,
  computeNextSm2CardState,
  getDueCards,
  summarizeDecks,
} from '../src/services/spacedRepetitionService.ts';
import {
  analyzeBackupImport,
  createBackupPayload,
  createInitialUserState,
  CURRENT_SCHEMA_VERSION,
  loadUserState,
  mergeUserStates,
  migrateAndSanitizeState,
  saveUserState,
  type StorageAdapter,
} from '../src/services/storageService.ts';
import { validateContentDataset } from '../src/utils/contentValidator.ts';
import {
  getNormalizedMatchSegments,
  matchesPersianQuery,
  normalizeForSearch,
} from '../src/utils/persian.ts';

function createMemoryStorage(): StorageAdapter {
  const store = new Map<string, string>();
  return {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => {
      store.set(key, value);
    },
  };
}

function createSyntheticDataset(): ContentDataset {
  return {
    categories: [
      {
        id: 'cat-op',
        slug: 'operative',
        titleFa: 'ترمیمی',
        titleEn: 'Operative Dentistry',
        descriptionFa: 'بخش تمرین‌های آزمایشگاهی ترمیمی',
        icon: 'drill',
        order: 1,
        contentStatus: 'draft',
        taskIds: ['task-1'],
        keywords: ['تراش حفره', 'کلاس II', 'Class II', 'ماتریکس', 'Matrix'],
      },
      {
        id: 'cat-endo',
        slug: 'endo',
        titleFa: 'اندودانتیکس',
        titleEn: 'Endodontics',
        descriptionFa: 'تمرین‌های دسترسی کانال',
        icon: 'git-branch',
        order: 2,
        contentStatus: 'draft',
        taskIds: ['task-2'],
        keywords: ['اندو', 'Access Cavity'],
      },
    ],
    references: [
      {
        id: 'ref-1',
        title: 'Test Reference Record',
        authors: ['Author A'],
        edition: '1st',
        publisher: 'Academic Press',
        publicationYear: 2024,
        referenceType: 'textbook',
        verificationStatus: 'source-verified',
      },
    ],
    images: [
      {
        id: 'img-1',
        filename: 'sample.png',
        localPath: '/images/tasks/sample.png',
        altFa: 'نمای نمونه آزمایشگاهی',
        captionFa: 'تصویر نمونه آزمایشی برای تست',
        associatedCategoryId: 'cat-op',
        associatedTaskId: 'task-1',
        associatedStepId: 'step-1',
        source: 'Internal Test Fixture',
        creator: 'PhantomYar QA',
        license: 'CC0',
        usageRights: 'Test Fixture Only',
        imageType: 'step',
        order: 1,
      },
    ],
    tasks: [
      {
        id: 'task-1',
        slug: 'test-class-ii-outline',
        categoryId: 'cat-op',
        titleFa: 'الگوی تست حفره کلاس II',
        titleEn: 'Test Class II Preparation Structure',
        shortDescription: 'توضیح آزمایشی برای ساختار جستجو و چک‌لیست',
        difficulty: 'introductory',
        estimatedDuration: '45 دقیقه',
        learningObjectives: ['شناخت ساختار مراحل'],
        prerequisites: ['آشنایی با ابزار'],
        requiredInstruments: ['آینه دهانی', 'پروب'],
        requiredMaterials: ['مدل دندان رزینی'],
        preparation: ['آماده‌سازی میز کار و عینک محافظ'],
        sections: [
          {
            id: 'sec-1',
            titleFa: 'مبانی فینیش لاین و دیواره',
            titleEn: 'Wall Basics',
            content: 'متن آزمایشی',
            referenceIds: ['ref-1'],
          },
        ],
        steps: [
          {
            id: 'step-1',
            order: 1,
            titleFa: 'بررسی اولیه مدل',
            titleEn: 'Initial Model Inspection',
            explanation: 'بررسی ساختار مدل پیش از شروع کار',
            substeps: ['بررسی زیرنور مناسب'],
            importantNotes: ['رعایت تکیه‌گاه انگشتی'],
            qualityChecks: ['بررسی دید غیرمستقیم'],
            imageIds: ['img-1'],
            referenceIds: ['ref-1'],
          },
          {
            id: 'step-2',
            order: 2,
            titleFa: 'کنترل نهایی ماتریکس',
            titleEn: 'Matrix Check',
            explanation: 'کنترل جای‌گذاری نوار ماتریکس',
            substeps: [],
            importantNotes: [],
            qualityChecks: [],
            imageIds: [],
            referenceIds: [],
          },
        ],
        checkpoints: [
          {
            id: 'cp-1',
            title: 'کنترل دیواره',
            description: 'بررسی یکنواختی',
            relatedStepIds: ['step-1'],
            referenceIds: ['ref-1'],
          },
        ],
        commonMistakes: [
          {
            id: 'mk-1',
            title: 'خطای زاویه دید',
            cause: 'عدم تنظیم آینه',
            prevention: 'تنظیم زاویه سر فانتوم',
            relatedStepIds: ['step-1'],
            referenceIds: [],
          },
        ],
        evaluationCriteria: [
          {
            id: 'ev-1',
            title: 'صافی لبه‌ها',
            acceptanceThreshold: 'بدون پریدگی لبه',
            referenceIds: ['ref-1'],
          },
        ],
        deliverables: [
          {
            id: 'del-1',
            title: 'تحویل دندان مدل آماده',
            description: 'ارائه به استاد بخش',
            requiredCount: 1,
            criteria: ['تمیز بودن مدل'],
            isMandatory: true,
            relatedStepIds: ['step-2'],
          },
        ],
        keywords: ['تراش حفره', 'Matrix'],
        images: ['img-1'],
        referenceIds: ['ref-1'],
        relatedTaskIds: ['task-2'],
        contentStatus: 'draft',
        verificationStatus: 'source-verified',
        lastReviewed: null,
      },
      {
        id: 'task-2',
        slug: 'test-access-cavity',
        categoryId: 'cat-endo',
        titleFa: 'الگوی تست حفره دسترسی',
        titleEn: 'Access Cavity Structure',
        shortDescription: 'توضیح آزمایشی اندو',
        difficulty: 'intermediate',
        estimatedDuration: '60 دقیقه',
        learningObjectives: [],
        prerequisites: [],
        requiredInstruments: [],
        requiredMaterials: [],
        preparation: [],
        sections: [],
        steps: [],
        checkpoints: [],
        commonMistakes: [],
        evaluationCriteria: [],
        deliverables: [],
        images: [],
        referenceIds: [],
        relatedTaskIds: ['task-1'],
        contentStatus: 'planned',
        verificationStatus: 'source-unverified',
        lastReviewed: null,
      },
    ],
  };
}

test('1. Persian text normalization handles Arabic letters, diacritics, ZWNJ, and spaces', () => {
  assert.equal(normalizeForSearch('  كلاس   يادگيري\u200Cها  '), 'کلاس یادگیری ها');
  assert.equal(normalizeForSearch('  كلاس   يادگيري\u200Cها  ', true), 'کلاس یادگیریها');
  assert.equal(normalizeForSearch('تَراشِ حُفره أَولیه'), 'تراش حفره اولیه');
  assert.equal(matchesPersianQuery('فانتوم‌یار', 'فانتوم یار'), true);
  assert.equal(matchesPersianQuery('ماتریکس‌بندی', 'ماتريكس بندي'), true);

  const segments = getNormalizedMatchSegments('آموزش تراش حفره کلاس II', 'كلاس ii');
  assert.equal(segments.some((s) => s.highlighted && s.text.includes('کلاس II')), true);
});

test('2 & 3. English, Persian, and mixed search matching and ranking', () => {
  const repo = createContentRepository(createSyntheticDataset());

  const exactRes = executeInternalSearch('ترمیمی', 'all', repo);
  assert.ok(exactRes.totalCount >= 1);
  assert.equal(exactRes.items[0].titleFa, 'ترمیمی');

  const engRes = executeInternalSearch('Operative Dentistry', 'all', repo);
  assert.equal(engRes.categories.length, 1);
  assert.equal(engRes.categories[0].id, 'cat-op');

  const mixedRes = executeInternalSearch('کلاس II', 'all', repo);
  assert.ok(mixedRes.totalCount >= 1);

  const classIIRes = executeInternalSearch('Class II', 'all', repo);
  assert.ok(classIIRes.tasks.some((t) => t.id === 'task-1'));

  const accessRes = executeInternalSearch('Access Cavity', 'all', repo);
  assert.ok(accessRes.tasks.some((t) => t.id === 'task-2'));

  const instRes = executeInternalSearch('آینه دهانی', 'instruments', repo);
  assert.equal(instRes.items.length, 1);
  assert.equal(instRes.items[0].scope, 'instruments');

  // Verify default production categories also match allowed Phase 2 search terms
  const defaultFinish = executeInternalSearch('Finish Line', 'all', defaultContentRepository);
  assert.ok(defaultFinish.categories.some((c) => c.slug === 'fixed-prosthodontics'));
  const defaultMatrix = executeInternalSearch('ماتریکس', 'all', defaultContentRepository);
  assert.ok(defaultMatrix.categories.some((c) => c.slug === 'operative-dentistry'));
});

test('4. Local content repository loads default 14 categories and handles lookups safely', () => {
  const categories = defaultContentRepository.getCategories();
  assert.equal(categories.length, 14);
  assert.equal(defaultContentRepository.getCategoryBySlug('endodontics')?.titleFa, 'اندودانتیکس');
  assert.equal(defaultContentRepository.getCategoryBySlug('non-existent'), undefined);
  assert.equal(defaultContentRepository.getTaskBySlug('non-existent'), undefined);

  const repo = createContentRepository(createSyntheticDataset());
  const task1 = repo.getTaskById('task-1');
  assert.ok(task1);
  const checklists = repo.getTaskChecklists(task1);
  assert.equal(checklists.length, 7);
  assert.equal(checklists.find((g) => g.type === 'instruments')?.items.length, 2);
});

test('5 & 6. Favorites and checklist persistence survive reload via StorageAdapter', () => {
  const storage = createMemoryStorage();
  const state = createInitialUserState();
  state.savedCategoryIds.push('cat-operative');
  state.savedReferenceIds.push('ref-1');
  state.checklistStateByTask['task-1'] = {
    'task-1-prep-1': {
      completed: true,
      note: 'آماده شد',
      updatedAt: '2026-12-10T10:00:00.000Z',
    },
  };
  state.completedStepIdsByTask['task-1'] = ['step-1'];

  assert.equal(saveUserState(state, storage), true);
  const reloaded = loadUserState(storage);

  assert.deepEqual(reloaded.savedCategoryIds, ['cat-operative']);
  assert.deepEqual(reloaded.savedReferenceIds, ['ref-1']);
  assert.equal(reloaded.checklistStateByTask['task-1']['task-1-prep-1'].completed, true);
  assert.equal(reloaded.checklistStateByTask['task-1']['task-1-prep-1'].note, 'آماده شد');
});

test('7. Progress calculations dynamically compute task, checklist, category, and visit metrics', () => {
  const repo = createContentRepository(createSyntheticDataset());
  const state = createInitialUserState();
  state.completedTaskIds = ['task-2'];
  state.completedTaskDates = { 'task-2': '2026-12-10T10:00:00.000Z' };
  state.completedStepIdsByTask = { 'task-1': ['step-1'] };
  state.checklistStateByTask = {
    'task-1': {
      'task-1-prep-1': { completed: true, updatedAt: '2026-12-10T09:00:00.000Z' },
      'task-1-inst-1': { completed: true, updatedAt: '2026-12-10T09:05:00.000Z' },
    },
  };
  state.categoryVisitCounts = { 'cat-op': 4, 'cat-endo': 1 };

  assert.equal(getTaskStatus('task-1', state), 'in-progress');
  assert.equal(getTaskStatus('task-2', state), 'completed');

  const task1 = repo.getTaskById('task-1')!;
  const taskChecklist = calculateTaskChecklistProgress(task1, state, repo);
  assert.equal(taskChecklist.completedItems, 3); // prep-1 + inst-1 + step-1
  assert.ok(taskChecklist.totalItems > 3);

  const summary = calculateProgressSummary(state, repo);
  assert.equal(summary.totalTasks, 2);
  assert.equal(summary.completedTasksCount, 1);
  assert.equal(summary.inProgressTasksCount, 1);
  assert.equal(summary.notStartedTasksCount, 0);
  assert.equal(summary.overallCompletionPercent, 50);
  assert.equal(summary.completedChecklistItemsCount, 3);
  assert.equal(summary.mostVisitedCategories[0].category.id, 'cat-op');
});

test('8, 9 & 10. Backup creation, validation, rejection of malformed files, and merge/replace restoration', () => {
  const repo = createContentRepository(createSyntheticDataset());
  const userState = createInitialUserState();
  userState.savedCategoryIds = ['cat-op', 'cat-unknown'];
  userState.studentNotesByTask['task-1'] = {
    taskId: 'task-1',
    taskTitleFa: 'الگوی تست',
    content: 'یادداشت آزمایشی دانشجو',
    updatedAt: '2026-12-10T11:00:00.000Z',
  };

  const payload = createBackupPayload(userState);
  assert.equal(payload.app, 'PhantomYar');
  assert.equal(payload.schemaVersion, CURRENT_SCHEMA_VERSION);
  assert.equal(CURRENT_SCHEMA_VERSION, 3);

  const analysis = analyzeBackupImport(JSON.stringify(payload), repo);
  assert.equal(analysis.ok, true);
  if (analysis.ok) {
    assert.deepEqual(analysis.preview.unknownCategoryIds, ['cat-unknown']);
    assert.equal(analysis.preview.notesCount, 1);
  }

  // Reject invalid JSON & wrong app signature
  assert.equal(analyzeBackupImport('{invalid json', repo).ok, false);
  assert.equal(
    analyzeBackupImport(JSON.stringify({ app: 'OtherApp', schemaVersion: 1, data: {} }), repo).ok,
    false
  );

  // Merge restoration preserves existing state + adds incoming
  const current = createInitialUserState();
  current.savedCategoryIds = ['cat-endo'];
  const merged = mergeUserStates(current, userState);
  assert.equal(merged.savedCategoryIds.includes('cat-endo'), true);
  assert.equal(merged.savedCategoryIds.includes('cat-op'), true);
  assert.equal(merged.studentNotesByTask['task-1']?.content, 'یادداشت آزمایشی دانشجو');

  // v1 & v2 -> v3 migration preserves notes, quizzes, and initializes Phase 5 collections
  const migratedV1 = migrateAndSanitizeState({
    schemaVersion: 1,
    personalNotesByTask: { 'task-1': 'یادداشت قدیمی' },
  });
  assert.equal(migratedV1.schemaVersion, 3);
  assert.equal(migratedV1.studentNotesByTask['task-1']?.content, 'یادداشت قدیمی');
  assert.deepEqual(migratedV1.phantomLabAttempts, []);
  assert.deepEqual(migratedV1.examHistory, []);

  const migratedV2 = migrateAndSanitizeState({
    schemaVersion: 2,
    savedCategoryIds: ['cat-op'],
    quizAnswers: { 'q-1': { selectedAnswer: 'الف', isCorrect: true, answeredAt: '2026-12-10T10:00:00.000Z' } },
  });
  assert.equal(migratedV2.schemaVersion, 3);
  assert.deepEqual(migratedV2.savedCategoryIds, ['cat-op']);
  assert.equal(migratedV2.quizAnswers?.['q-1']?.isCorrect, true);
});

test('11, 12 & 13. Dataset validation catches missing refs/images and passes on production dataset', () => {
  const prodReport = validateContentDataset({
    categories: defaultContentRepository.getCategories(),
    tasks: defaultContentRepository.getTasks(),
    references: defaultContentRepository.getReferences(),
    images: defaultContentRepository.getAllImages(),
    instruments: defaultContentRepository.getInstruments(),
    materials: defaultContentRepository.getMaterials(),
    glossaryTerms: defaultContentRepository.getGlossaryTerms(),
    questions: defaultContentRepository.getQuestions(),
    competencies: defaultContentRepository.getCompetencies(),
    learningPaths: defaultContentRepository.getLearningPaths(),
    atlasItems: defaultContentRepository.getAtlasItems(),
  });
  assert.equal(prodReport.isValid, true);
  assert.equal(prodReport.errors.length, 0);

  const synthetic = createSyntheticDataset();
  const validSynth = validateContentDataset(synthetic, new Set(['/images/tasks/sample.png']));
  assert.equal(validSynth.isValid, true);
  assert.equal(validSynth.warnings.length, 0);

  // Inject broken reference, broken image, and missing file path
  synthetic.tasks[0].referenceIds.push('missing-ref-id');
  synthetic.tasks[0].images.push('missing-img-id');
  const brokenReport = validateContentDataset(synthetic, new Set());
  assert.equal(brokenReport.isValid, false);
  assert.ok(brokenReport.errors.some((e) => e.code === 'MISSING_REFERENCE_LINK'));
  assert.ok(brokenReport.errors.some((e) => e.code === 'MISSING_IMAGE_LINK'));
  assert.ok(brokenReport.warnings.some((w) => w.code === 'INVALID_IMAGE_PATH'));

  // Missing references/images never crash repository lookup
  const repo = createContentRepository(synthetic);
  assert.deepEqual(repo.getReferencesByIds(['missing-ref-id']), []);
  assert.equal(repo.getImagesForTask('task-1').length, 1);
});

function collectPublicImages(dir: string, rootDir: string, out: Set<string>) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectPublicImages(fullPath, rootDir, out);
    } else if (entry.isFile()) {
      const rel = '/' + path.relative(rootDir, fullPath).replace(/\\/g, '/');
      out.add(rel);
    }
  }
}

test('14. Phase 5 complete educational dataset: 14 modules, 154 tasks, 64 instruments, 48 materials, 394 unique images, 79 atlas, 62 references, 528 glossary, 272 questions, 10 competencies, 12 paths & 0 issues', () => {
  const categories = defaultContentRepository.getCategories();
  const tasks = defaultContentRepository.getTasks();
  const instruments = defaultContentRepository.getInstruments();
  const materials = defaultContentRepository.getMaterials();
  const references = defaultContentRepository.getReferences();
  const images = defaultContentRepository.getAllImages();
  const glossaryTerms = defaultContentRepository.getGlossaryTerms();
  const questions = defaultContentRepository.getQuestions();
  const competencies = defaultContentRepository.getCompetencies();
  const learningPaths = defaultContentRepository.getLearningPaths();
  const atlasItems = defaultContentRepository.getAtlasItems();

  assert.equal(categories.length, 14);
  assert.equal(tasks.length, 154);
  assert.equal(instruments.length, 64);
  assert.equal(materials.length, 48);
  assert.equal(references.length, 62);
  assert.equal(images.length, 394);
  assert.equal(glossaryTerms.length, 528);
  assert.equal(questions.length, 272);
  assert.equal(competencies.length, 10);
  assert.equal(learningPaths.length, 12);
  assert.equal(atlasItems.length, 79);

  const uniqueAtlasDomains = new Set(atlasItems.map((a) => a.domainId));
  assert.equal(uniqueAtlasDomains.size, 15);

  const uniqueQTypes = new Set(questions.map((q) => q.questionType));
  assert.equal(uniqueQTypes.size, 14);

  // Collect real files under public/images and verify uniqueness + SHA-256 content hashes
  const publicDir = path.resolve(process.cwd(), 'public');
  const availablePublicPaths = new Set<string>();
  collectPublicImages(path.join(publicDir, 'images'), publicDir, availablePublicPaths);
  assert.ok(availablePublicPaths.size >= 394);

  const seenPaths = new Set<string>();
  const seenHashes = new Set<string>();
  for (const img of images) {
    assert.equal(
      seenPaths.has(img.localPath),
      false,
      `Duplicate image localPath detected: ${img.localPath}`
    );
    seenPaths.add(img.localPath);

    const diskPath = path.join(publicDir, img.localPath.replace(/^\//, ''));
    assert.equal(fs.existsSync(diskPath), true, `Missing image file on disk: ${diskPath}`);
    const buffer = fs.readFileSync(diskPath);
    assert.ok(buffer.length > 0, `Empty image file on disk: ${diskPath}`);
    const sha256 = crypto.createHash('sha256').update(buffer).digest('hex');
    assert.equal(
      seenHashes.has(sha256),
      false,
      `Duplicate image file content detected for ${img.id} (${img.localPath})`
    );
    seenHashes.add(sha256);
  }

  const fullAudit = validateContentDataset(
    {
      categories,
      tasks,
      references,
      images,
      instruments,
      materials,
      glossaryTerms,
      questions,
      competencies,
      learningPaths,
      atlasItems,
    },
    availablePublicPaths
  );

  assert.equal(fullAudit.isValid, true);
  assert.deepEqual(fullAudit.errors, []);
  assert.deepEqual(fullAudit.warnings, []);
  assert.equal(fullAudit.stats.glossaryTerms, 528);
  assert.equal(fullAudit.stats.questions, 272);
  assert.equal(fullAudit.stats.competencies, 10);
  assert.equal(fullAudit.stats.learningPaths, 12);
  assert.equal(fullAudit.stats.atlasItems, 79);

  // Bidirectional category <-> task integrity & enriched Phase 5 fields per task
  for (const cat of categories) {
    const repoCatTasks = defaultContentRepository.getTasksByCategoryId(cat.id);
    assert.deepEqual(
      cat.taskIds,
      repoCatTasks.map((t) => t.id),
      `Mismatch in taskIds for ${cat.id}`
    );
    assert.ok(repoCatTasks.length >= 10, `Expected >=10 tasks in ${cat.id}`);
  }

  for (const task of tasks) {
    assert.ok(task.steps.length >= 3, `Expected >=3 steps in ${task.id}`);
    assert.ok(task.commonMistakes.length >= 2, `Expected >=2 mistakes in ${task.id}`);
    assert.ok(task.checkpoints.length >= 2, `Expected >=2 checkpoints in ${task.id}`);
    assert.ok(task.evaluationCriteria.length >= 2, `Expected >=2 criteria in ${task.id}`);
    assert.ok((task.clinicalLabNotes?.length ?? 0) >= 3, `Expected >=3 lab notes in ${task.id}`);
    assert.equal(task.rubricCriteria?.length, 4, `Expected 4 rubric criteria in ${task.id}`);
    assert.ok((task.competencyIds?.length ?? 0) >= 1, `Expected competencyIds in ${task.id}`);
    assert.ok(task.referenceIds.length >= 1, `Expected >=1 ref in ${task.id}`);
    assert.ok(task.images.length >= 1, `Expected >=1 image in ${task.id}`);
    assert.ok(task.deliverables.length >= 1, `Expected >=1 deliverable in ${task.id}`);
  }

  // Search covers instruments, materials, glossary, questions, atlas, paths, competencies & matchReasonsFa
  const instSearch = executeInternalSearch('بردز-بیک', 'instruments', defaultContentRepository);
  assert.ok(instSearch.instruments.some((i) => i.id === 'inst-ortho-pliers'));

  const matSearch = executeInternalSearch('آلژینات', 'materials', defaultContentRepository);
  assert.ok(matSearch.materials.some((m) => m.id === 'mat-alginate-impression'));

  const glossarySearch = executeInternalSearch('Working Length', 'glossary', defaultContentRepository);
  assert.ok(glossarySearch.glossaryTerms.length >= 1);

  const atlasSearch = executeInternalSearch('اکلوزال', 'atlas', defaultContentRepository);
  assert.ok(atlasSearch.atlasItems.length >= 1);
  assert.ok(atlasSearch.items[0].matchReasonsFa.length >= 1);

  const pathSearch = executeInternalSearch('اندودانتیکس', 'learning-paths', defaultContentRepository);
  assert.ok(pathSearch.learningPaths.length >= 1);

  const compSearch = executeInternalSearch('PY-C01', 'competencies', defaultContentRepository);
  assert.equal(compSearch.competencies.length, 1);

  const questionSearch = executeInternalSearch('رابردم', 'questions', defaultContentRepository);
  assert.ok(questionSearch.questions.length >= 1);

  const allSearch = executeInternalSearch('Rubber Dam', 'all', defaultContentRepository);
  assert.ok(allSearch.totalCount >= 2);
});

test('15. Knowledge-check quizAnswers persistence, backup, and merge restoration', () => {
  const storage = createMemoryStorage();
  const state = createInitialUserState();
  state.quizAnswers = {
    'q-op-01': {
      selectedAnswer: 'گزینه دوم',
      isCorrect: true,
      answeredAt: '2026-12-11T01:00:00.000Z',
    },
  };

  assert.equal(saveUserState(state, storage), true);
  const reloaded = loadUserState(storage);
  assert.equal(reloaded.quizAnswers?.['q-op-01']?.isCorrect, true);
  assert.equal(reloaded.quizAnswers?.['q-op-01']?.selectedAnswer, 'گزینه دوم');

  const payload = createBackupPayload(reloaded);
  const analysis = analyzeBackupImport(JSON.stringify(payload), defaultContentRepository);
  assert.equal(analysis.ok, true);

  const baseState = createInitialUserState();
  const merged = mergeUserStates(baseState, reloaded);
  assert.equal(merged.quizAnswers?.['q-op-01']?.isCorrect, true);
});

test('16. SM-2 spaced repetition scheduling, flashcards deck generation, and due prioritization', () => {
  const now = new Date('2026-12-11T08:00:00.000Z');
  const rep1 = computeNextSm2CardState('fc-test', undefined, 'good', now);
  assert.equal(rep1.intervalDays, 1);
  assert.equal(rep1.repetitions, 1);

  const rep2 = computeNextSm2CardState('fc-test', rep1, 'good', now);
  assert.equal(rep2.intervalDays, 6);
  assert.equal(rep2.repetitions, 2);

  const lapse = computeNextSm2CardState('fc-test', rep2, 'again', now);
  assert.equal(lapse.intervalDays, 0);
  assert.equal(lapse.repetitions, 0);
  assert.equal(lapse.lapses, 1);

  const easy = computeNextSm2CardState('fc-test-2', undefined, 'easy', now);
  assert.equal(easy.intervalDays, 4);

  const cards = buildAllFlashcards([], defaultContentRepository);
  assert.ok(cards.length >= 600);

  const state = createInitialUserState();
  state.flashcardProgress[cards[0].id] = {
    cardId: cards[0].id,
    easeFactor: 2.5,
    intervalDays: 1,
    repetitions: 1,
    lapses: 0,
    dueAt: '2026-12-10T08:00:00.000Z',
    lastReviewedAt: '2026-12-09T08:00:00.000Z',
  };
  const due = getDueCards(cards, state.flashcardProgress, now);
  assert.equal(due[0].id, cards[0].id);

  const summaries = summarizeDecks(cards, state, now);
  assert.equal(summaries.length, 7);
});

test('17. Exam engine builds sessions cleanly, shuffles without mutating repository, and scores breakdown accurately', () => {
  const sampleQ = defaultContentRepository.getQuestions().find((q) => (q.options?.length ?? 0) >= 3)!;
  const origOptionsSnapshot = [...(sampleQ.options ?? [])];

  const prepared = prepareExamQuestion(sampleQ);
  assert.deepEqual(sampleQ.options, origOptionsSnapshot);
  assert.equal(prepared.shuffledOptions[prepared.correctOptionIndex], prepared.correctAnswer);

  const session = buildExamSession(
    {
      mode: 'category',
      categoryId: 'cat-operative',
      questionCount: 8,
      timed: true,
      timeLimitMinutes: 10,
      immediateFeedback: false,
    },
    defaultContentRepository
  );
  assert.equal(session.questions.length, 8);

  const selectedMap: Record<string, string> = {};
  session.questions.forEach((pq, idx) => {
    selectedMap[pq.source.id] = idx < 6 ? pq.correctAnswer : 'پاسخ نادرست فرضی';
  });
  const evalResult = evaluateExamSession(session.questions, selectedMap, defaultContentRepository);
  assert.equal(evalResult.correctCount, 6);
  assert.equal(evalResult.scorePercent, 75);
  assert.equal(evalResult.categoryBreakdown.length, 1);
});

test('18. Virtual Phantom Lab rubric weighting, Competency mastery, Knowledge Graph, and Adaptive planner', () => {
  const firstTask = defaultContentRepository.getTasks()[0];
  const scenario = buildPhantomLabScenario(firstTask);
  assert.equal(scenario.rubricCriteria.length, 4);

  const fullRatings: Record<string, 'mastered'> = {};
  for (const c of scenario.rubricCriteria) {
    fullRatings[c.id] = 'mastered';
  }
  assert.equal(calculateRubricScorePercent(scenario.rubricCriteria, fullRatings), 100);
  assert.ok(getRubricVerdictFa(100).includes('ممتاز'));

  const graph = buildTaskKnowledgeGraph(firstTask, defaultContentRepository);
  assert.ok(graph.competencies.length >= 1);

  const state = createInitialUserState();
  state.completedTaskIds = [firstTask.id];
  const compMasteries = calculateCompetencyMastery(state, defaultContentRepository);
  assert.equal(compMasteries.length, 10);
  assert.ok(getOverallCompetencyProgress(compMasteries) >= 0);

  const recs = buildAdaptiveRecommendations(state, defaultContentRepository);
  assert.ok(recs.length >= 2);
  const dailyPlan = buildDailyStudyPlan(state, defaultContentRepository);
  assert.ok(dailyPlan.items.length >= 2);
});



