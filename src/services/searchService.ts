import {
  defaultContentRepository,
  type ContentRepository,
} from '@/src/services/contentRepository';
import type {
  AtlasItem,
  Category,
  Competency,
  DifficultyLevel,
  GlossaryEntry,
  InstrumentItem,
  KnowledgeCheckQuestion,
  LearningPath,
  MaterialItem,
  PracticalTask,
  Reference,
} from '@/src/types/content';
import { matchesPersianQuery, normalizeForSearch } from '@/src/utils/persian';

export type SearchScope =
  | 'all'
  | 'categories'
  | 'tasks'
  | 'atlas'
  | 'learning-paths'
  | 'competencies'
  | 'instruments'
  | 'materials'
  | 'steps'
  | 'mistakes'
  | 'deliverables'
  | 'glossary'
  | 'questions'
  | 'references';

export interface SearchFilterOptions {
  categoryId?: string;
  difficulty?: DifficultyLevel;
}

export interface SearchResultItem {
  id: string;
  scope: Exclude<SearchScope, 'all'>;
  titleFa: string;
  subtitleEn?: string;
  snippetFa: string;
  path: string;
  matchedFieldLabelFa: string;
  matchReasonsFa: string[];
  categoryId?: string;
  categoryTitleFa?: string;
  categorySlug?: string;
  difficulty?: DifficultyLevel;
  score: number;
}

export interface SearchResponse {
  query: string;
  totalCount: number;
  categories: Category[];
  tasks: PracticalTask[];
  atlasItems: AtlasItem[];
  learningPaths: LearningPath[];
  competencies: Competency[];
  instruments: InstrumentItem[];
  materials: MaterialItem[];
  glossaryTerms: GlossaryEntry[];
  questions: KnowledgeCheckQuestion[];
  references: Reference[];
  items: SearchResultItem[];
}

export const SEARCH_SUGGESTIONS: string[] = [
  'ترمیمی',
  'اندودانتیکس',
  'پروتز ثابت',
  'رابردم',
  'Rubber Dam',
  'Access Cavity',
  'Class II',
  'فینیش لاین',
  'سرویور',
  'کورت گریسی',
  'SSC',
  'بایت‌وینگ',
  'آلژینات',
  'اتوکلاو',
  'SLOB',
  'Hall Technique',
  'HVE',
  'دید غیرمستقیم',
];

const DENTAL_SYNONYM_GROUPS: string[][] = [
  ['رابردم', 'rubber dam', 'ایزولاسیون', 'سد لاستیکی', 'کلمپ'],
  ['بایت وینگ', 'بایت‌وینگ', 'bitewing', 'رادیوگرافی بین دندانی'],
  ['پری اپیکال', 'پری‌اپیکال', 'periapical', 'موازی', 'xcp'],
  ['اتوکلاو', 'استریلیزاسیون', 'autoclave', 'اسپالدینگ', 'spaulding'],
  ['کورت گریسی', 'gracey curette', 'جرم گیری', 'جرم‌گیری', 'scaling', 'پریو'],
  ['فینیش لاین', 'finish line', 'خط خاتمه', 'چمفر', 'شولدر', 'chamfer', 'shoulder'],
  ['روکش استیل', 'ssc', 'stainless steel crown', 'تکنیک هال', 'hall technique'],
  ['اکسس کویتی', 'حفره دسترسی', 'access cavity', 'کرسنر', 'krasner', 'پالپ'],
  ['سرویور', 'surveyor', 'مسیر نشست', 'آندرکات', 'rpd', 'پروتز پارسیل'],
  ['آلژینات', 'alginate', 'هیدروکلوئید', 'قالب گیری', 'قالب‌گیری', 'سینرزیس'],
  ['دید غیرمستقیم', 'indirect vision', 'آینه', 'ارگونومی', 'پوسچر'],
  ['گوتاپرکا', 'gutta percha', 'اوبتوراسیون', 'طول کارکرد', 'working length'],
  ['فیشور سیلانت', 'فیشورسیلانت', 'sealant', 'پیشگیری'],
  ['فورسپس', 'الواتور', 'کشیدن دندان', 'بخیه', 'suturing', 'جراحی'],
];

function expandQueryTerms(query: string): string[] {
  const norm = normalizeForSearch(query, true);
  const terms = [query.trim()];
  for (const group of DENTAL_SYNONYM_GROUPS) {
    if (group.some((syn) => normalizeForSearch(syn, true) === norm || norm.includes(normalizeForSearch(syn, true)))) {
      for (const syn of group) {
        if (!terms.includes(syn)) terms.push(syn);
      }
    }
  }
  return terms;
}

function matchesAnyQuery(candidate: string | undefined, queries: string[]): { matched: boolean; viaSynonym: boolean } {
  if (!candidate) return { matched: false, viaSynonym: false };
  if (matchesPersianQuery(candidate, queries[0])) {
    return { matched: true, viaSynonym: false };
  }
  for (let i = 1; i < queries.length; i += 1) {
    if (matchesPersianQuery(candidate, queries[i])) {
      return { matched: true, viaSynonym: true };
    }
  }
  return { matched: false, viaSynonym: false };
}

function computeTitleRankScore(
  titleFa: string,
  titleEn: string,
  query: string,
  baseScore: number
): number {
  const normQuery = normalizeForSearch(query, true);
  const normFa = normalizeForSearch(titleFa, true);
  const normEn = normalizeForSearch(titleEn, true);

  if (normFa === normQuery || normEn === normQuery) {
    return baseScore + 100;
  }
  if (normFa.startsWith(normQuery) || normEn.startsWith(normQuery)) {
    return baseScore + 60;
  }
  if (normFa.includes(normQuery) || normEn.includes(normQuery)) {
    return baseScore + 40;
  }
  return baseScore;
}

/**
 * Internal ranked bilingual search engine across all PhantomYar Phase 5 entities:
 * Categories, Tasks, Dental Atlas, Learning Paths, Competencies, Instruments,
 * Materials, Steps, Mistakes, Deliverables, Glossary, Questions & References.
 */
export function executeInternalSearch(
  query: string,
  scope: SearchScope = 'all',
  repository: ContentRepository = defaultContentRepository,
  filters?: SearchFilterOptions
): SearchResponse {
  const trimmed = query.trim();
  if (!trimmed) {
    return {
      query: '',
      totalCount: 0,
      categories: [],
      tasks: [],
      atlasItems: [],
      learningPaths: [],
      competencies: [],
      instruments: [],
      materials: [],
      glossaryTerms: [],
      questions: [],
      references: [],
      items: [],
    };
  }

  const queries = expandQueryTerms(trimmed);
  const allCategories = repository.getCategories();
  const allTasks = repository.getTasks();
  const allReferences = repository.getReferences();
  const allInstruments = repository.getInstruments();
  const allMaterials = repository.getMaterials();
  const allGlossary = repository.getGlossaryTerms();
  const allQuestions = repository.getQuestions();
  const allAtlas = repository.getAtlasItems();
  const allPaths = repository.getLearningPaths();
  const allCompetencies = repository.getCompetencies();

  const items: SearchResultItem[] = [];
  const catFilter = filters?.categoryId;
  const diffFilter = filters?.difficulty;

  const matchedCategories: Category[] = [];
  if ((scope === 'all' || scope === 'categories') && !diffFilter) {
    for (const cat of allCategories) {
      if (catFilter && cat.id !== catFilter) continue;
      const mFa = matchesAnyQuery(cat.titleFa, queries);
      const mEn = matchesAnyQuery(cat.titleEn, queries);
      const mDesc = matchesAnyQuery(cat.descriptionFa, queries);
      const matchedKw = (cat.keywords ?? []).find((kw) => matchesAnyQuery(kw, queries).matched);

      if (mFa.matched || mEn.matched || mDesc.matched || matchedKw) {
        matchedCategories.push(cat);
        const reasons: string[] = [];
        if (mFa.matched) reasons.push('تطابق با عنوان فارسی بخش');
        if (mEn.matched) reasons.push('تطابق با عنوان انگلیسی بخش');
        if (matchedKw) reasons.push(`کلیدواژه بخش: ${matchedKw}`);
        if (mDesc.matched && reasons.length === 0) reasons.push('تطابق در معرفی بخش');
        if ((mFa.viaSynonym || mEn.viaSynonym || mDesc.viaSynonym) && !reasons.some((r) => r.includes('هم‌معنی'))) {
          reasons.push('پیشنهاد از طریق واژه مرتبط دوزبانه');
        }

        const baseScore = mFa.matched || mEn.matched ? 50 : matchedKw ? 35 : 15;
        items.push({
          id: `cat-${cat.id}`,
          scope: 'categories',
          titleFa: cat.titleFa,
          subtitleEn: cat.titleEn,
          snippetFa: matchedKw && !mFa.matched ? `واژه مرتبط: ${matchedKw} — ${cat.descriptionFa}` : cat.descriptionFa,
          path: `/modules/${cat.slug}`,
          matchedFieldLabelFa: mEn.matched ? 'نام انگلیسی بخش' : 'بخش فانتوم',
          matchReasonsFa: reasons,
          categoryId: cat.id,
          categoryTitleFa: cat.titleFa,
          categorySlug: cat.slug,
          score: computeTitleRankScore(cat.titleFa, cat.titleEn, trimmed, baseScore),
        });
      }
    }
  }

  const matchedAtlasItems: AtlasItem[] = [];
  if ((scope === 'all' || scope === 'atlas') && !diffFilter) {
    for (const atlas of allAtlas) {
      if (catFilter && !atlas.relatedCategoryIds.includes(catFilter)) continue;
      const mTitle = matchesAnyQuery(atlas.titleFa, queries).matched || matchesAnyQuery(atlas.titleEn, queries).matched;
      const mDom = matchesAnyQuery(atlas.domainTitleFa, queries).matched || matchesAnyQuery(atlas.domainTitleEn, queries).matched;
      const mDesc = matchesAnyQuery(atlas.descriptionFa, queries).matched;
      const mHotspot = (atlas.hotspots ?? []).find(
        (h) => matchesAnyQuery(h.labelFa, queries).matched || matchesAnyQuery(h.labelEn, queries).matched
      );
      const mCallout = atlas.structuredCallouts.find(
        (c) => matchesAnyQuery(c.labelFa, queries).matched || matchesAnyQuery(c.noteFa, queries).matched
      );

      if (mTitle || mDom || mDesc || mHotspot || mCallout) {
        matchedAtlasItems.push(atlas);
        const primaryCat = atlas.relatedCategoryIds[0]
          ? repository.getCategoryById(atlas.relatedCategoryIds[0])
          : undefined;
        const reasons: string[] = [];
        if (mTitle) reasons.push('تطابق در عنوان نمای اطلس');
        if (mHotspot) reasons.push(`نقطه تعاملی اطلس: ${mHotspot.labelFa}`);
        if (mCallout) reasons.push(`نکته آناتومیک: ${mCallout.labelFa}`);
        if (mDom && reasons.length === 0) reasons.push(`حوزه اطلس: ${atlas.domainTitleFa}`);

        items.push({
          id: `atlas-${atlas.id}`,
          scope: 'atlas',
          titleFa: atlas.titleFa,
          subtitleEn: atlas.titleEn,
          snippetFa: mHotspot ? `${mHotspot.labelFa}: ${mHotspot.descriptionFa}` : atlas.descriptionFa,
          path: `/atlas?item=${encodeURIComponent(atlas.slug)}`,
          matchedFieldLabelFa: 'اطلس تعاملی دندانپزشکی',
          matchReasonsFa: reasons.length > 0 ? reasons : ['تطابق در توضیحات نمای اطلس'],
          categoryId: primaryCat?.id,
          categoryTitleFa: primaryCat?.titleFa ?? atlas.domainTitleFa,
          categorySlug: primaryCat?.slug,
          score: computeTitleRankScore(atlas.titleFa, atlas.titleEn, trimmed, mTitle ? 56 : 30),
        });
      }
    }
  }

  const matchedLearningPaths: LearningPath[] = [];
  if ((scope === 'all' || scope === 'learning-paths') && !diffFilter) {
    for (const lp of allPaths) {
      if (catFilter && !lp.categoryIds.includes(catFilter)) continue;
      const mTitle = matchesAnyQuery(lp.titleFa, queries).matched || matchesAnyQuery(lp.titleEn, queries).matched;
      const mDesc = matchesAnyQuery(lp.descriptionFa, queries).matched;
      const mStage = lp.stages.find(
        (st) => matchesAnyQuery(st.titleFa, queries).matched || matchesAnyQuery(st.descriptionFa, queries).matched
      );
      if (mTitle || mDesc || mStage) {
        matchedLearningPaths.push(lp);
        const reasons: string[] = [];
        if (mTitle) reasons.push('تطابق در عنوان مسیر یادگیری');
        if (mStage) reasons.push(`گام مسیر: ${mStage.titleFa}`);
        if (mDesc && reasons.length === 0) reasons.push('تطابق در شرح مسیر یادگیری');
        items.push({
          id: `lp-${lp.id}`,
          scope: 'learning-paths',
          titleFa: lp.titleFa,
          subtitleEn: lp.titleEn,
          snippetFa: mStage ? mStage.descriptionFa : lp.descriptionFa,
          path: `/learning-paths#${lp.slug}`,
          matchedFieldLabelFa: 'مسیر یادگیری ساختاریافته',
          matchReasonsFa: reasons,
          score: computeTitleRankScore(lp.titleFa, lp.titleEn, trimmed, mTitle ? 54 : 28),
        });
      }
    }
  }

  const matchedCompetencies: Competency[] = [];
  if ((scope === 'all' || scope === 'competencies') && !diffFilter) {
    for (const comp of allCompetencies) {
      if (catFilter && !comp.relatedCategoryIds.includes(catFilter)) continue;
      const mTitle =
        matchesAnyQuery(comp.titleFa, queries).matched ||
        matchesAnyQuery(comp.titleEn, queries).matched ||
        matchesAnyQuery(comp.code, queries).matched;
      const mDesc = matchesAnyQuery(comp.descriptionFa, queries).matched;
      const mOutcome = comp.outcomes.find(
        (o) => matchesAnyQuery(o.titleFa, queries).matched || matchesAnyQuery(o.descriptionFa, queries).matched
      );
      if (mTitle || mDesc || mOutcome) {
        matchedCompetencies.push(comp);
        const reasons: string[] = [];
        if (mTitle) reasons.push(`تطابق با صلاحیت ${comp.code}`);
        if (mOutcome) reasons.push(`پیامد آموزشی: ${mOutcome.titleFa}`);
        items.push({
          id: `comp-${comp.id}`,
          scope: 'competencies',
          titleFa: `${comp.code} · ${comp.titleFa}`,
          subtitleEn: comp.titleEn,
          snippetFa: mOutcome ? mOutcome.descriptionFa : comp.descriptionFa,
          path: '/learning-paths?tab=competencies',
          matchedFieldLabelFa: 'صلاحیت پره‌کلینیک',
          matchReasonsFa: reasons.length > 0 ? reasons : ['تطابق در شرح صلاحیت'],
          score: computeTitleRankScore(comp.titleFa, comp.titleEn, trimmed, mTitle ? 50 : 24),
        });
      }
    }
  }

  const matchedInstruments: InstrumentItem[] = [];
  if ((scope === 'all' || scope === 'instruments') && !diffFilter) {
    for (const inst of allInstruments) {
      if (catFilter && !inst.relatedCategoryIds.includes(catFilter)) continue;
      const mName = matchesAnyQuery(inst.nameFa, queries).matched || matchesAnyQuery(inst.nameEn, queries).matched;
      const mDesc =
        matchesAnyQuery(inst.categoryFa, queries).matched ||
        matchesAnyQuery(inst.identificationDescriptionFa, queries).matched ||
        matchesAnyQuery(inst.educationalPurposeFa, queries).matched;
      const matchedKw = (inst.keywords ?? []).find((kw) => matchesAnyQuery(kw, queries).matched);

      if (mName || mDesc || matchedKw) {
        matchedInstruments.push(inst);
        const primaryCat = inst.relatedCategoryIds[0]
          ? repository.getCategoryById(inst.relatedCategoryIds[0])
          : undefined;
        const reasons: string[] = [];
        if (mName) reasons.push('تطابق با نام ابزار');
        if (matchedKw) reasons.push(`کلیدواژه: ${matchedKw}`);
        if (mDesc && reasons.length === 0) reasons.push('تطابق در شرح کاربرد ابزار');

        items.push({
          id: `lib-inst-${inst.id}`,
          scope: 'instruments',
          titleFa: inst.nameFa,
          subtitleEn: inst.nameEn,
          snippetFa: inst.educationalPurposeFa,
          path: `/library?tab=instruments&item=${encodeURIComponent(inst.slug)}`,
          matchedFieldLabelFa: 'دایرهٔ ابزارها',
          matchReasonsFa: reasons,
          categoryId: primaryCat?.id,
          categoryTitleFa: primaryCat?.titleFa ?? inst.categoryFa,
          categorySlug: primaryCat?.slug,
          score: computeTitleRankScore(inst.nameFa, inst.nameEn, trimmed, mName ? 52 : 26),
        });
      }
    }
  }

  const matchedMaterials: MaterialItem[] = [];
  if ((scope === 'all' || scope === 'materials') && !diffFilter) {
    for (const mat of allMaterials) {
      if (catFilter && !mat.relatedCategoryIds.includes(catFilter)) continue;
      const mName = matchesAnyQuery(mat.nameFa, queries).matched || matchesAnyQuery(mat.nameEn, queries).matched;
      const mDesc =
        matchesAnyQuery(mat.classificationFa, queries).matched ||
        matchesAnyQuery(mat.compositionFa, queries).matched ||
        mat.physicalPropertiesFa.some((p) => matchesAnyQuery(p, queries).matched) ||
        mat.educationalApplicationsFa.some((a) => matchesAnyQuery(a, queries).matched);
      const matchedKw = (mat.keywords ?? []).find((kw) => matchesAnyQuery(kw, queries).matched);

      if (mName || mDesc || matchedKw) {
        matchedMaterials.push(mat);
        const primaryCat = mat.relatedCategoryIds[0]
          ? repository.getCategoryById(mat.relatedCategoryIds[0])
          : undefined;
        const reasons: string[] = [];
        if (mName) reasons.push('تطابق با نام ماده دندانی');
        if (matchedKw) reasons.push(`کلیدواژه: ${matchedKw}`);
        if (mDesc && reasons.length === 0) reasons.push('تطابق در ویژگی‌ها یا کاربرد ماده');

        items.push({
          id: `lib-mat-${mat.id}`,
          scope: 'materials',
          titleFa: mat.nameFa,
          subtitleEn: mat.nameEn,
          snippetFa: mat.educationalApplicationsFa[0] ?? mat.classificationFa,
          path: `/library?tab=materials&item=${encodeURIComponent(mat.slug)}`,
          matchedFieldLabelFa: 'دایرهٔ مواد دندانی',
          matchReasonsFa: reasons,
          categoryId: primaryCat?.id,
          categoryTitleFa: primaryCat?.titleFa ?? mat.classificationFa,
          categorySlug: primaryCat?.slug,
          score: computeTitleRankScore(mat.nameFa, mat.nameEn, trimmed, mName ? 52 : 26),
        });
      }
    }
  }

  const matchedTaskSet = new Set<string>();
  const matchedTasks: PracticalTask[] = [];
  const registerTask = (task: PracticalTask) => {
    if (!matchedTaskSet.has(task.id)) {
      matchedTaskSet.add(task.id);
      matchedTasks.push(task);
    }
  };

  for (const task of allTasks) {
    if (catFilter && task.categoryId !== catFilter) continue;
    if (diffFilter && task.difficulty !== diffFilter) continue;

    const category = repository.getCategoryById(task.categoryId);
    const isTitleMatch =
      matchesAnyQuery(task.titleFa, queries).matched || matchesAnyQuery(task.titleEn, queries).matched;
    const matchDescOrIntro =
      matchesAnyQuery(task.shortDescription, queries).matched ||
      matchesAnyQuery(task.fullIntroduction, queries).matched ||
      matchesAnyQuery(task.educationalRelevance, queries).matched ||
      matchesAnyQuery(task.modelRequirement, queries).matched;
    const matchedObjective = task.learningObjectives.find((obj) => matchesAnyQuery(obj, queries).matched);
    const matchedSection = task.sections.find(
      (sec) =>
        matchesAnyQuery(sec.titleFa, queries).matched ||
        matchesAnyQuery(sec.titleEn, queries).matched ||
        matchesAnyQuery(sec.content, queries).matched
    );
    const matchedGlossary = (task.glossary ?? []).find(
      (g) =>
        matchesAnyQuery(g.termFa, queries).matched ||
        matchesAnyQuery(g.termEn, queries).matched ||
        matchesAnyQuery(g.definitionFa, queries).matched
    );
    const matchedKw = (task.keywords ?? []).find((kw) => matchesAnyQuery(kw, queries).matched);

    if (
      (scope === 'all' || scope === 'tasks') &&
      (isTitleMatch || matchDescOrIntro || matchedObjective || matchedSection || matchedGlossary || matchedKw)
    ) {
      registerTask(task);
      const reasons: string[] = [];
      if (isTitleMatch) reasons.push('تطابق در عنوان تمرین');
      if (matchedObjective) reasons.push('هدف آموزشی مرتبط');
      if (matchedKw) reasons.push(`کلیدواژه: ${matchedKw}`);
      if (matchedGlossary) reasons.push(`واژه تمرین: ${matchedGlossary.termFa}`);
      if (matchedSection && reasons.length === 0) reasons.push(`بخش علمی: ${matchedSection.titleFa}`);
      if (matchDescOrIntro && reasons.length === 0) reasons.push('تطابق در معرفی یا شرح تمرین');

      items.push({
        id: `task-${task.id}`,
        scope: 'tasks',
        titleFa: task.titleFa,
        subtitleEn: task.titleEn,
        snippetFa: matchedObjective
          ? `هدف آموزشی: ${matchedObjective}`
          : matchedGlossary
            ? `واژه‌نامه: ${matchedGlossary.termFa} (${matchedGlossary.termEn})`
            : matchedSection
              ? `بخش آموزشی: ${matchedSection.titleFa}`
              : task.shortDescription,
        path: `/tasks/${task.slug}`,
        matchedFieldLabelFa: isTitleMatch ? 'عنوان تمرین عملی' : 'تمرین عملی فانتوم',
        matchReasonsFa: reasons,
        categoryId: category?.id,
        categoryTitleFa: category?.titleFa,
        categorySlug: category?.slug,
        difficulty: task.difficulty,
        score: computeTitleRankScore(
          task.titleFa,
          task.titleEn,
          trimmed,
          isTitleMatch ? 58 : matchedKw || matchedGlossary ? 35 : 22
        ),
      });
    }

    if (scope === 'all' || scope === 'instruments') {
      const matchedInstrument = task.requiredInstruments.find((inst) => matchesAnyQuery(inst, queries).matched);
      if (matchedInstrument) {
        registerTask(task);
        items.push({
          id: `inst-${task.id}`,
          scope: 'instruments',
          titleFa: `${matchedInstrument} — ${task.titleFa}`,
          subtitleEn: task.titleEn,
          snippetFa: 'یافت‌شده در فهرست ابزارهای موردنیاز تمرین',
          path: `/tasks/${task.slug}#sec-instruments`,
          matchedFieldLabelFa: 'ابزار موردنیاز تمرین',
          matchReasonsFa: [`ابزار تمرین: ${matchedInstrument}`],
          categoryId: category?.id,
          categoryTitleFa: category?.titleFa,
          categorySlug: category?.slug,
          difficulty: task.difficulty,
          score: 25,
        });
      }
    }

    if (scope === 'all' || scope === 'materials') {
      const matchedMaterial = task.requiredMaterials.find((mat) => matchesAnyQuery(mat, queries).matched);
      if (matchedMaterial) {
        registerTask(task);
        items.push({
          id: `mat-${task.id}`,
          scope: 'materials',
          titleFa: `${matchedMaterial} — ${task.titleFa}`,
          subtitleEn: task.titleEn,
          snippetFa: 'یافت‌شده در فهرست مواد مصرفی تمرین',
          path: `/tasks/${task.slug}#sec-materials`,
          matchedFieldLabelFa: 'ماده مصرفی تمرین',
          matchReasonsFa: [`ماده مصرفی تمرین: ${matchedMaterial}`],
          categoryId: category?.id,
          categoryTitleFa: category?.titleFa,
          categorySlug: category?.slug,
          difficulty: task.difficulty,
          score: 25,
        });
      }
    }

    if (scope === 'all' || scope === 'steps') {
      const matchedStep = task.steps.find(
        (step) =>
          matchesAnyQuery(step.titleFa, queries).matched ||
          matchesAnyQuery(step.titleEn, queries).matched ||
          matchesAnyQuery(step.explanation, queries).matched ||
          step.substeps.some((sub) => matchesAnyQuery(sub, queries).matched)
      );
      if (matchedStep) {
        registerTask(task);
        items.push({
          id: `step-${task.id}-${matchedStep.id}`,
          scope: 'steps',
          titleFa: `${matchedStep.titleFa} — ${task.titleFa}`,
          subtitleEn: matchedStep.titleEn,
          snippetFa: matchedStep.explanation,
          path: `/tasks/${task.slug}#sec-steps-overview`,
          matchedFieldLabelFa: 'مرحله آموزشی',
          matchReasonsFa: [`گام ${matchedStep.order}: ${matchedStep.titleFa}`],
          categoryId: category?.id,
          categoryTitleFa: category?.titleFa,
          categorySlug: category?.slug,
          difficulty: task.difficulty,
          score: computeTitleRankScore(matchedStep.titleFa, matchedStep.titleEn, trimmed, 30),
        });
      }
    }

    if (scope === 'all' || scope === 'mistakes') {
      const matchedMistake = task.commonMistakes.find(
        (mistake) =>
          matchesAnyQuery(mistake.title, queries).matched ||
          matchesAnyQuery(mistake.cause, queries).matched ||
          matchesAnyQuery(mistake.prevention, queries).matched
      );
      if (matchedMistake) {
        registerTask(task);
        items.push({
          id: `mistake-${task.id}-${matchedMistake.id}`,
          scope: 'mistakes',
          titleFa: `${matchedMistake.title} — ${task.titleFa}`,
          snippetFa: matchedMistake.cause,
          path: `/tasks/${task.slug}#sec-common-mistakes`,
          matchedFieldLabelFa: 'اشتباه رایج',
          matchReasonsFa: [`خطای آزمایشگاهی: ${matchedMistake.title}`],
          categoryId: category?.id,
          categoryTitleFa: category?.titleFa,
          categorySlug: category?.slug,
          difficulty: task.difficulty,
          score: 22,
        });
      }
    }

    if (scope === 'all' || scope === 'deliverables') {
      const matchedDeliverable = task.deliverables.find(
        (del) =>
          matchesAnyQuery(del.title, queries).matched || matchesAnyQuery(del.description, queries).matched
      );
      if (matchedDeliverable) {
        registerTask(task);
        items.push({
          id: `del-${task.id}-${matchedDeliverable.id}`,
          scope: 'deliverables',
          titleFa: `${matchedDeliverable.title} — ${task.titleFa}`,
          snippetFa: matchedDeliverable.description,
          path: `/tasks/${task.slug}#sec-deliverables`,
          matchedFieldLabelFa: 'مورد قابل تحویل',
          matchReasonsFa: [`تحویلی آزمایشگاه: ${matchedDeliverable.title}`],
          categoryId: category?.id,
          categoryTitleFa: category?.titleFa,
          categorySlug: category?.slug,
          difficulty: task.difficulty,
          score: 22,
        });
      }
    }
  }

  const matchedGlossaryTerms: GlossaryEntry[] = [];
  if ((scope === 'all' || scope === 'glossary') && !diffFilter) {
    for (const entry of allGlossary) {
      if (catFilter && entry.categoryId !== catFilter) continue;
      const matchTitle =
        matchesAnyQuery(entry.termFa, queries).matched ||
        matchesAnyQuery(entry.termEn, queries).matched ||
        matchesAnyQuery(entry.abbreviation, queries).matched;
      const matchDetails =
        matchesAnyQuery(entry.definitionFa, queries).matched ||
        (entry.synonymsFa ?? []).some((s) => matchesAnyQuery(s, queries).matched) ||
        (entry.synonymsEn ?? []).some((s) => matchesAnyQuery(s, queries).matched);

      if (matchTitle || matchDetails) {
        matchedGlossaryTerms.push(entry);
        const category = repository.getCategoryById(entry.categoryId);
        items.push({
          id: `gloss-${entry.id}`,
          scope: 'glossary',
          titleFa: entry.abbreviation ? `${entry.termFa} (${entry.abbreviation})` : entry.termFa,
          subtitleEn: entry.termEn,
          snippetFa: entry.definitionFa,
          path: `/library?tab=glossary&q=${encodeURIComponent(entry.termEn || entry.termFa)}`,
          matchedFieldLabelFa: 'واژه‌نامه تخصصی دوزبانه',
          matchReasonsFa: matchTitle ? ['تطابق عنوان اصطلاح دوزبانه'] : ['تطابق در تعریف یا مترادف واژه'],
          categoryId: category?.id,
          categoryTitleFa: category?.titleFa,
          categorySlug: category?.slug,
          score: computeTitleRankScore(entry.termFa, entry.termEn, trimmed, matchTitle ? 48 : 24),
        });
      }
    }
  }

  const matchedQuestions: KnowledgeCheckQuestion[] = [];
  if (scope === 'all' || scope === 'questions') {
    for (const q of allQuestions) {
      if (catFilter && q.categoryId !== catFilter) continue;
      if (diffFilter && q.difficulty !== diffFilter) continue;
      const matchPrompt =
        matchesAnyQuery(q.promptFa, queries).matched || matchesAnyQuery(q.promptEn, queries).matched;
      const matchAnswerOrOptions =
        matchesAnyQuery(q.correctAnswer, queries).matched ||
        matchesAnyQuery(q.explanationFa, queries).matched ||
        (q.options ?? []).some((opt) => matchesAnyQuery(opt, queries).matched);

      if (matchPrompt || matchAnswerOrOptions) {
        matchedQuestions.push(q);
        const category = repository.getCategoryById(q.categoryId);
        const linkedTask = repository.getTaskById(q.relatedTaskId);

        items.push({
          id: `quiz-${q.id}`,
          scope: 'questions',
          titleFa: q.promptFa,
          subtitleEn: linkedTask?.titleEn,
          snippetFa: q.explanationFa,
          path: `/library?tab=questions&item=${encodeURIComponent(q.id)}`,
          matchedFieldLabelFa: 'پرسش خودارزیابی',
          matchReasonsFa: matchPrompt ? ['تطابق در صورت پرسش'] : ['تطابق در پاسخ یا توضیح علمی سوال'],
          categoryId: category?.id,
          categoryTitleFa: category?.titleFa,
          categorySlug: category?.slug,
          difficulty: q.difficulty,
          score: computeTitleRankScore(
            q.promptFa,
            q.promptEn ?? q.promptFa,
            trimmed,
            matchPrompt ? 34 : 18
          ),
        });
      }
    }
  }

  const matchedReferences: Reference[] = [];
  if ((scope === 'all' || scope === 'references') && !catFilter && !diffFilter) {
    for (const ref of allReferences) {
      if (
        matchesAnyQuery(ref.title, queries).matched ||
        ref.authors.some((a) => matchesAnyQuery(a, queries).matched) ||
        matchesAnyQuery(ref.publisher, queries).matched ||
        matchesAnyQuery(ref.chapter, queries).matched
      ) {
        matchedReferences.push(ref);
        items.push({
          id: `ref-${ref.id}`,
          scope: 'references',
          titleFa: ref.title,
          subtitleEn: ref.authors.join('، '),
          snippetFa: `${ref.publisher} (${ref.publicationYear}) — ${ref.edition}`,
          path: '/library?tab=references',
          matchedFieldLabelFa: 'منبع علمی معتبر',
          matchReasonsFa: ['تطابق در عنوان یا نویسندگان منبع'],
          score: computeTitleRankScore(ref.title, ref.title, trimmed, 24),
        });
      }
    }
  }

  items.sort((a, b) => b.score - a.score);

  return {
    query: trimmed,
    totalCount: items.length,
    categories: matchedCategories,
    tasks: matchedTasks,
    atlasItems: matchedAtlasItems,
    learningPaths: matchedLearningPaths,
    competencies: matchedCompetencies,
    instruments: matchedInstruments,
    materials: matchedMaterials,
    glossaryTerms: matchedGlossaryTerms,
    questions: matchedQuestions,
    references: matchedReferences,
    items,
  };
}
