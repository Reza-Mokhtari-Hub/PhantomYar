import type { ContentStatus, DifficultyLevel, VerificationStatus } from '@/src/types/content';

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/**
 * Converts Latin digits to Persian digits for clean Persian UI presentation.
 */
export function toPersianDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

/**
 * Formats an ISO timestamp into a concise Persian date/time string.
 */
export function formatPersianDateTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return isoString;
    return new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return isoString;
  }
}

function normalizeSingleChar(ch: string): string {
  switch (ch) {
    case '\u064A': // ي
    case '\u0649': // ى
    case '\u06D2': // ے
    case '\u0626': // ئ
      return 'ی';
    case '\u0643': // ك
      return 'ک';
    case '\u0629': // ة
    case '\u06C0': // ۀ
      return 'ه';
    case '\u0622': // آ
    case '\u0623': // أ
    case '\u0625': // إ
    case '\u0671': // ٱ
      return 'ا';
    case '\u0624': // ؤ
      return 'و';
    default:
      break;
  }

  const code = ch.charCodeAt(0);
  if (code >= 0x06f0 && code <= 0x06f9) {
    return String(code - 0x06f0);
  }
  if (code >= 0x0660 && code <= 0x0669) {
    return String(code - 0x0660);
  }

  // Arabic diacritics & tatweel
  if ((code >= 0x064b && code <= 0x065f) || code === 0x0670 || code === 0x0640) {
    return '';
  }

  return ch.toLowerCase();
}

/**
 * Normalizes Persian, Arabic, and English text for accurate search matching:
 * - ي / ى -> ی
 * - ك -> ک
 * - ة / هٔ -> ه
 * - أ / إ / آ -> ا
 * - Removes Arabic diacritics (tashkeel) and tatweel
 * - Normalizes Persian/Arabic numerals to Latin 0-9
 * - Normalizes ZWNJ (نیم‌فاصله) to space or removes it when stripZwnj=true
 * - Collapses repeated spaces and trims leading/trailing whitespace
 * - Lowercases English characters
 */
export function normalizeForSearch(input: string, stripZwnj = false): string {
  if (!input) return '';

  let out = '';
  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i];
    if (ch === '\u200C') {
      if (!stripZwnj) out += ' ';
      continue;
    }
    out += normalizeSingleChar(ch);
  }

  return out.replace(/\s+/g, ' ').trim();
}

/**
 * Checks whether a candidate string matches a search query,
 * accounting for both spaced and ZWNJ-collapsed Persian spellings
 * as well as mixed Persian + English terms.
 */
export function matchesPersianQuery(candidate: string, query: string): boolean {
  const cleanQuery = normalizeForSearch(query, false);
  if (!cleanQuery) return false;

  const compactQuery = normalizeForSearch(query, true);
  const cleanCandidate = normalizeForSearch(candidate, false);
  const compactCandidate = normalizeForSearch(candidate, true);

  return cleanCandidate.includes(cleanQuery) || compactCandidate.includes(compactQuery);
}

export interface TextHighlightSegment {
  text: string;
  highlighted: boolean;
}

/**
 * Splits `text` into segments with accurate highlight flags even when the user
 * searches with Arabic characters (ي/ك), missing ZWNJ, or uppercase/lowercase English.
 */
export function getNormalizedMatchSegments(
  text: string,
  query: string
): TextHighlightSegment[] {
  if (!text) return [];
  const cleanQuery = normalizeForSearch(query, false);
  const compactQuery = normalizeForSearch(query, true);
  if (!cleanQuery) {
    return [{ text, highlighted: false }];
  }

  // Build index map from normalized characters back to original text indices
  const buildMap = (stripZwnj: boolean) => {
    let norm = '';
    const map: number[] = [];
    let prevWasSpace = true;

    for (let i = 0; i < text.length; i += 1) {
      const ch = text[i];
      if (ch === '\u200C') {
        if (!stripZwnj && !prevWasSpace) {
          norm += ' ';
          map.push(i);
          prevWasSpace = true;
        }
        continue;
      }
      if (/\s/.test(ch)) {
        if (!prevWasSpace) {
          norm += ' ';
          map.push(i);
          prevWasSpace = true;
        }
        continue;
      }
      const mapped = normalizeSingleChar(ch);
      for (const m of mapped) {
        norm += m;
        map.push(i);
        prevWasSpace = false;
      }
    }
    if (norm.endsWith(' ')) {
      norm = norm.slice(0, -1);
      map.pop();
    }
    return { norm, map };
  };

  let targetQuery = cleanQuery;
  let mapped = buildMap(false);
  let matchIdx = mapped.norm.indexOf(targetQuery);

  if (matchIdx === -1 && compactQuery) {
    targetQuery = compactQuery;
    mapped = buildMap(true);
    matchIdx = mapped.norm.indexOf(targetQuery);
  }

  if (matchIdx === -1 || mapped.map.length === 0) {
    return [{ text, highlighted: false }];
  }

  const origStart = mapped.map[matchIdx];
  const origEnd = mapped.map[matchIdx + targetQuery.length - 1] + 1;

  const segments: TextHighlightSegment[] = [];
  if (origStart > 0) {
    segments.push({ text: text.slice(0, origStart), highlighted: false });
  }
  segments.push({ text: text.slice(origStart, origEnd), highlighted: true });
  if (origEnd < text.length) {
    segments.push({ text: text.slice(origEnd), highlighted: false });
  }
  return segments;
}

export function getContentStatusLabel(status: ContentStatus): string {
  switch (status) {
    case 'planned':
      return 'در برنامه تدوین';
    case 'draft':
      return 'پیش‌نویس اولیه';
    case 'source-required':
      return 'نیازمند منبع علمی';
    case 'needs-review':
      return 'در انتظار بازبینی علمی';
    case 'reviewed':
      return 'بازبینی و تأیید شده';
  }
}

export function getVerificationStatusLabel(status: VerificationStatus): string {
  switch (status) {
    case 'source-verified':
      return 'منبع علمی تأییدشده';
    case 'source-unverified':
      return 'منبع در انتظار اعتبارسنجی';
    case 'faculty-review-pending':
      return 'در انتظار بازبینی اساتید';
    case 'faculty-reviewed':
      return 'بازبینی‌شده توسط هیئت علمی';
  }
}

export function getDifficultyLabel(difficulty: DifficultyLevel): string {
  switch (difficulty) {
    case 'introductory':
      return 'مقدماتی';
    case 'intermediate':
      return 'متوسط';
    case 'advanced':
      return 'پیشرفته';
  }
}
