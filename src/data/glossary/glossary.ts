import type { GlossaryEntry } from '@/src/types/content';
import { GLOSSARY_PART_1 } from './glossaryPart1';
import { GLOSSARY_PART_2 } from './glossaryPart2';
import { GLOSSARY_PART_3 } from './glossaryPart3';

/**
 * Complete centralized bilingual glossary across all 14 preclinical disciplines (527 terms).
 */
export const GLOSSARY_TERMS: GlossaryEntry[] = [
  ...GLOSSARY_PART_1,
  ...GLOSSARY_PART_2,
  ...GLOSSARY_PART_3,
];
