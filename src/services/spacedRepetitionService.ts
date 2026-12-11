import {
  defaultContentRepository,
  type ContentRepository,
} from '@/src/services/contentRepository';
import type { FlashcardItem, FlashcardSourceType } from '@/src/types/content';
import type {
  CustomFlashcardRecord,
  FlashcardProgressRecord,
  FlashcardRating,
  UserLocalState,
} from '@/src/types/user';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export interface FlashcardDeckSummary {
  deckId: string;
  titleFa: string;
  titleEn: string;
  sourceType: FlashcardSourceType | 'all';
  totalCount: number;
  dueCount: number;
  learnedCount: number;
  suspendedCount: number;
}

/**
 * Transparent SM-2-inspired spaced repetition calculation.
 * - again -> resets repetitions to 0, schedules 10 minutes / < 1 day (intervalDays = 0, due in 10 min)
 * - hard -> small ease adjustment, interval 1 day (first time) or ~1.2x previous
 * - good -> standard SM-2 progression (1 day -> 6 days -> interval * EF)
 * - easy -> boosted interval & higher ease factor
 */
export function computeNextSm2CardState(
  cardId: string,
  previous: FlashcardProgressRecord | undefined,
  rating: FlashcardRating,
  nowDate: Date = new Date()
): FlashcardProgressRecord {
  const nowIso = nowDate.toISOString();
  const prevEase = previous?.easeFactor ?? 2.5;
  const prevInterval = previous?.intervalDays ?? 0;
  const prevReps = previous?.repetitions ?? 0;
  const prevLapses = previous?.lapses ?? 0;

  let easeFactor = prevEase;
  let intervalDays = prevInterval;
  let repetitions = prevReps;
  let lapses = prevLapses;
  let dueMs = nowDate.getTime();

  if (rating === 'again') {
    repetitions = 0;
    intervalDays = 0;
    lapses = prevLapses + 1;
    easeFactor = Math.max(1.3, Number((prevEase - 0.2).toFixed(2)));
    dueMs = nowDate.getTime() + 10 * 60 * 1000; // Re-queue after 10 minutes
  } else if (rating === 'hard') {
    repetitions = Math.max(1, prevReps);
    intervalDays = prevReps === 0 ? 1 : Math.max(1, Math.round(prevInterval * 1.2));
    easeFactor = Math.max(1.3, Number((prevEase - 0.14).toFixed(2)));
    dueMs = nowDate.getTime() + intervalDays * MS_PER_DAY;
  } else if (rating === 'good') {
    repetitions = prevReps + 1;
    if (repetitions === 1) {
      intervalDays = 1;
    } else if (repetitions === 2) {
      intervalDays = 6;
    } else {
      intervalDays = Math.max(1, Math.round(prevInterval * prevEase));
    }
    dueMs = nowDate.getTime() + intervalDays * MS_PER_DAY;
  } else {
    // easy
    repetitions = prevReps + 1;
    if (repetitions === 1) {
      intervalDays = 4;
    } else if (repetitions === 2) {
      intervalDays = 10;
    } else {
      intervalDays = Math.max(2, Math.round(prevInterval * prevEase * 1.3));
    }
    easeFactor = Math.min(3.0, Number((prevEase + 0.15).toFixed(2)));
    dueMs = nowDate.getTime() + intervalDays * MS_PER_DAY;
  }

  return {
    cardId,
    easeFactor,
    intervalDays,
    repetitions,
    lapses,
    dueAt: new Date(dueMs).toISOString(),
    lastReviewedAt: nowIso,
    lastRating: rating,
    suspended: previous?.suspended ?? false,
  };
}

export function isCardDue(
  cardId: string,
  progressMap: Record<string, FlashcardProgressRecord> | undefined,
  nowDate: Date = new Date()
): boolean {
  const rec = progressMap?.[cardId];
  if (!rec) return true; // Never studied -> ready in queue
  if (rec.suspended) return false;
  return new Date(rec.dueAt).getTime() <= nowDate.getTime();
}

export function buildAllFlashcards(
  customCards: CustomFlashcardRecord[] = [],
  repository: ContentRepository = defaultContentRepository
): FlashcardItem[] {
  const cards: FlashcardItem[] = [];

  // 1. Glossary terms -> terminology cards
  for (const term of repository.getGlossaryTerms()) {
    cards.push({
      id: `fc-gloss-${term.id}`,
      deckId: 'deck-glossary',
      sourceType: 'glossary',
      categoryId: term.categoryId,
      frontFa: term.abbreviation
        ? `${term.termFa} (${term.abbreviation})`
        : term.termFa,
      frontEn: term.termEn,
      backFa: term.definitionFa,
      relatedTaskId: term.relatedTaskIds[0],
      referenceIds: term.referenceIds,
    });
  }

  // 2. Instruments -> identification & function cards
  for (const inst of repository.getInstruments()) {
    cards.push({
      id: `fc-inst-${inst.id}`,
      deckId: 'deck-instruments',
      sourceType: 'instrument',
      categoryId: inst.relatedCategoryIds[0] ?? 'cat-operative',
      frontFa: `ابزار: ${inst.nameFa}`,
      frontEn: inst.nameEn,
      backFa: inst.identificationDescriptionFa,
      backDetailFa: inst.educationalPurposeFa,
      imageId: inst.imageIds[0],
      relatedTaskId: inst.relatedTaskIds[0],
      referenceIds: inst.referenceIds,
    });
  }

  // 3. Materials -> properties & handling cards
  for (const mat of repository.getMaterials()) {
    cards.push({
      id: `fc-mat-${mat.id}`,
      deckId: 'deck-materials',
      sourceType: 'material',
      categoryId: mat.relatedCategoryIds[0] ?? 'cat-dental-materials',
      frontFa: `ماده دندانی: ${mat.nameFa}`,
      frontEn: mat.nameEn,
      backFa: mat.compositionFa ?? mat.classificationFa,
      backDetailFa: mat.educationalApplicationsFa.slice(0, 2).join(' · '),
      imageId: mat.imageIds[0],
      relatedTaskId: mat.relatedTaskIds[0],
      referenceIds: mat.referenceIds,
    });
  }

  // 4. Atlas visual recognition cards
  for (const atlas of repository.getAtlasItems()) {
    cards.push({
      id: `fc-atlas-${atlas.id}`,
      deckId: 'deck-atlas',
      sourceType: 'atlas',
      categoryId: atlas.relatedCategoryIds[0] ?? 'cat-dental-anatomy',
      frontFa: `شناسایی نما: ${atlas.titleFa}`,
      frontEn: atlas.titleEn,
      backFa: atlas.descriptionFa,
      backDetailFa: atlas.structuredCallouts
        .slice(0, 2)
        .map((c) => `${c.labelFa}: ${c.noteFa}`)
        .join(' | '),
      imageId: atlas.imageId,
      relatedTaskId: atlas.relatedTaskIds[0],
      referenceIds: atlas.referenceIds,
    });
  }

  // 5. Key procedural safety / conceptual overview cards per task (first 40 core tasks or all tasks with conceptualOverview)
  for (const task of repository.getTasks()) {
    if (task.conceptualOverview) {
      cards.push({
        id: `fc-task-${task.id}`,
        deckId: 'deck-concepts',
        sourceType: 'task-concept',
        categoryId: task.categoryId,
        frontFa: `تصویر ذهنی کلیدی در: ${task.titleFa}`,
        frontEn: task.titleEn,
        backFa: task.conceptualOverview,
        backDetailFa: task.commonMistakes[0]
          ? `خطای رایج مهم: ${task.commonMistakes[0].title}`
          : undefined,
        imageId: task.images[0],
        relatedTaskId: task.id,
        referenceIds: task.referenceIds,
      });
    }
  }

  // 6. User custom flashcards
  for (const custom of customCards) {
    cards.push({
      id: custom.id,
      deckId: 'deck-custom',
      sourceType: 'custom',
      categoryId: custom.categoryId,
      frontFa: custom.frontFa,
      frontEn: custom.frontEn,
      backFa: custom.backFa,
      backDetailFa: custom.backDetailFa,
      referenceIds: [],
    });
  }

  return cards;
}

export function summarizeDecks(
  allCards: FlashcardItem[],
  state: UserLocalState,
  nowDate: Date = new Date()
): FlashcardDeckSummary[] {
  const deckDefs: {
    deckId: string;
    titleFa: string;
    titleEn: string;
    sourceType: FlashcardSourceType | 'all';
  }[] = [
    { deckId: 'all', titleFa: 'همه کارت‌های فعال', titleEn: 'All Active Cards', sourceType: 'all' },
    { deckId: 'deck-glossary', titleFa: 'واژه‌نامه تخصصی دوزبانه', titleEn: 'Bilingual Glossary', sourceType: 'glossary' },
    { deckId: 'deck-instruments', titleFa: 'ابزارشناسی آزمایشگاهی', titleEn: 'Dental Instruments', sourceType: 'instrument' },
    { deckId: 'deck-materials', titleFa: 'مواد دندانی و کاربردها', titleEn: 'Dental Materials', sourceType: 'material' },
    { deckId: 'deck-atlas', titleFa: 'کارت‌های تصویری اطلس', titleEn: 'Visual Atlas Cards', sourceType: 'atlas' },
    { deckId: 'deck-concepts', titleFa: 'مفاهیم کلیدی تمرین‌ها', titleEn: 'Procedural Concepts', sourceType: 'task-concept' },
    { deckId: 'deck-custom', titleFa: 'کارت‌های شخصی من', titleEn: 'My Custom Cards', sourceType: 'custom' },
  ];

  const progressMap = state.flashcardProgress ?? {};

  return deckDefs.map((def) => {
    const subset =
      def.sourceType === 'all'
        ? allCards
        : allCards.filter((c) => c.sourceType === def.sourceType);
    let dueCount = 0;
    let learnedCount = 0;
    let suspendedCount = 0;

    for (const card of subset) {
      const rec = progressMap[card.id];
      if (rec?.suspended) {
        suspendedCount += 1;
        continue;
      }
      if (isCardDue(card.id, progressMap, nowDate)) {
        dueCount += 1;
      }
      if (rec && rec.repetitions > 0) {
        learnedCount += 1;
      }
    }

    return {
      deckId: def.deckId,
      titleFa: def.titleFa,
      titleEn: def.titleEn,
      sourceType: def.sourceType,
      totalCount: subset.length,
      dueCount,
      learnedCount,
      suspendedCount,
    };
  });
}

export function getDueCards(
  cards: FlashcardItem[],
  progressMap: Record<string, FlashcardProgressRecord> | undefined,
  nowDate: Date = new Date()
): FlashcardItem[] {
  const due = cards.filter((c) => isCardDue(c.id, progressMap, nowDate));
  // Prioritize previously reviewed due cards before never-reviewed cards so SM-2 reviews aren't buried
  return due.sort((a, b) => {
    const recA = progressMap?.[a.id];
    const recB = progressMap?.[b.id];
    if (recA && !recB) return -1;
    if (!recA && recB) return 1;
    if (recA && recB) {
      return new Date(recA.dueAt).getTime() - new Date(recB.dueAt).getTime();
    }
    return 0;
  });
}
