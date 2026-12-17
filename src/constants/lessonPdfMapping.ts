import { LessonPdfMapping, PdfPageMarker } from '../types';
import { QURAN_LESSONS, QuranLessonMeta } from './allAudioData';

/**
 * Adjust this offset if your Quran PDF has cover/index pages before Al-Fatihah (page 1).
 * Standard 604-page Madani Mushaf has offset = 0.
 */
export const MUSHAF_PAGE_OFFSET = 0;

/**
 * Standard Madani Mushaf (604-page) starting pages for Surahs 1-18.
 */
export const SURAH_START_PAGES: Record<string, { startPage: number; totalAyahs: number; nextPage: number }> = {
  'Al-Fatihah': { startPage: 1, totalAyahs: 7, nextPage: 2 },
  'Al-Baqarah': { startPage: 2, totalAyahs: 286, nextPage: 50 },
  'Al-Imran': { startPage: 50, totalAyahs: 200, nextPage: 77 },
  'An-Nisa': { startPage: 77, totalAyahs: 176, nextPage: 106 },
  'Al-Maidah': { startPage: 106, totalAyahs: 120, nextPage: 128 },
  'Al-Anam': { startPage: 128, totalAyahs: 165, nextPage: 151 },
  'Al-Araf': { startPage: 151, totalAyahs: 206, nextPage: 177 },
  'Al-Anfal': { startPage: 177, totalAyahs: 75, nextPage: 187 },
  'At-Taubah': { startPage: 187, totalAyahs: 129, nextPage: 208 },
  'Yunus': { startPage: 208, totalAyahs: 109, nextPage: 221 },
  'Hud': { startPage: 221, totalAyahs: 123, nextPage: 235 },
  'Yusuf': { startPage: 235, totalAyahs: 111, nextPage: 249 },
  'Ar-Rad': { startPage: 249, totalAyahs: 43, nextPage: 255 },
  'Ibrahim': { startPage: 255, totalAyahs: 52, nextPage: 262 },
  'Al-Hijr': { startPage: 262, totalAyahs: 99, nextPage: 267 },
  'An-Nahl': { startPage: 267, totalAyahs: 128, nextPage: 282 },
  'Al-Isra': { startPage: 282, totalAyahs: 111, nextPage: 293 },
  'Al-Kahf': { startPage: 293, totalAyahs: 110, nextPage: 305 },
};

export interface LessonPageConfig {
  startPage?: number;
  pageMarkers?: PdfPageMarker[];
}

/**
 * Optional manual overrides per lesson ID.
 */
export const LESSON_PAGE_CONFIGS: Record<string, LessonPageConfig> = {
  // Example: 'audio-quran-002': { startPage: 2 },
};

const QURAN_PDF_META = {
  pdfId: 'pdf-quran-mushaf',
  pdfKey: 'quran',
  pdfName: 'አል-ቁርአን አል-ከሪም (ሙስሐፍ).pdf',
};

function resolveMushafPageForLesson(lesson: QuranLessonMeta): number | undefined {
  const info = SURAH_START_PAGES[lesson.surah];
  if (!info) return undefined;

  const firstAyah = parseInt(lesson.ayahs.split('-')[0], 10);
  if (isNaN(firstAyah) || firstAyah <= 1) {
    return info.startPage + MUSHAF_PAGE_OFFSET;
  }

  const pageSpan = Math.max(1, info.nextPage - info.startPage);
  const progress = Math.min(1, Math.max(0, (firstAyah - 1) / info.totalAyahs));
  return info.startPage + Math.floor(progress * pageSpan) + MUSHAF_PAGE_OFFSET;
}

function buildMapping(lesson: QuranLessonMeta): LessonPdfMapping {
  const override = LESSON_PAGE_CONFIGS[lesson.id];
  const sortedMarkers = override?.pageMarkers
    ? [...override.pageMarkers].sort((a, b) => a.timeMs - b.timeMs)
    : undefined;

  const startPage = override?.startPage ?? resolveMushafPageForLesson(lesson);

  return {
    lessonId: lesson.id,
    pdfId: QURAN_PDF_META.pdfId,
    pdfKey: QURAN_PDF_META.pdfKey,
    pdfName: QURAN_PDF_META.pdfName,
    startPage,
    pageMarkers: sortedMarkers,
  };
}

/**
 * Complete mapping from every Quran audio lesson ID to the Mushaf PDF
 * and its Surah/Ayah starting page.
 */
export const LESSON_PDF_MAPPINGS: Record<string, LessonPdfMapping> = Object.fromEntries(
  QURAN_LESSONS.map((lesson) => [lesson.id, buildMapping(lesson)])
);

export function getLessonPdfMapping(
  lessonId?: string | null,
  categoryId?: string | null
): LessonPdfMapping | null {
  if (lessonId && LESSON_PDF_MAPPINGS[lessonId]) {
    return LESSON_PDF_MAPPINGS[lessonId];
  }

  if (lessonId?.startsWith('audio-quran-') || categoryId === 'quran-asma-huda') {
    return {
      lessonId: lessonId || 'unknown',
      ...QURAN_PDF_META,
      startPage: 2 + MUSHAF_PAGE_OFFSET,
    };
  }

  return null;
}

export function getSyncedPageForPosition(
  mapping: LessonPdfMapping | null,
  positionMs: number
): number | null {
  if (!mapping) return null;

  if (mapping.pageMarkers && mapping.pageMarkers.length > 0) {
    let matchedPage = mapping.pageMarkers[0].page;
    for (const marker of mapping.pageMarkers) {
      if (positionMs >= marker.timeMs) {
        matchedPage = marker.page;
      } else {
        break;
      }
    }
    return matchedPage;
  }

  if (typeof mapping.startPage === 'number' && mapping.startPage >= 1) {
    return mapping.startPage;
  }

  return null;
}
