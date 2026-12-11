import type { KnowledgeCheckQuestion } from '@/src/types/content';
import { KNOWLEDGE_QUESTIONS_PART_1 } from './questionsPart1';
import { KNOWLEDGE_QUESTIONS_PART_2 } from './questionsPart2';
import { KNOWLEDGE_QUESTIONS_PART_3 } from './questionsPart3';

/**
 * Complete PhantomYar centralized knowledge-check question bank (272 questions across 14 categories and all 14 question types).
 */
export const KNOWLEDGE_QUESTIONS: KnowledgeCheckQuestion[] = [
  ...KNOWLEDGE_QUESTIONS_PART_1,
  ...KNOWLEDGE_QUESTIONS_PART_2,
  ...KNOWLEDGE_QUESTIONS_PART_3,
];
