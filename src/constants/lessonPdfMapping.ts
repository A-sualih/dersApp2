import { LessonPdfMapping, PdfPageMarker } from '../types';
import { PART_NUMBERS } from './allAudioData';

export interface LessonPageConfig {
  startPage?: number;
  pageMarkers?: PdfPageMarker[];
}

export const LESSON_PAGE_CONFIGS: Record<string, LessonPageConfig> = {
  // Add verified startPage / pageMarkers per lesson ID below:
  // 'audio-jahiliyyah-71': { startPage: 1 },
};

const PDF_META = {
  pdfId: 'pdf-masail-jahiliyyah',
  pdfKey: 'jahiliyyah',
  pdfName: 'ሸርሑ መሳኢሊል ጃሂሊያ (ኪታብ).pdf',
};

function buildMapping(lessonId: string): LessonPdfMapping {
  const config = LESSON_PAGE_CONFIGS[lessonId];
  const sortedMarkers = config?.pageMarkers
    ? [...config.pageMarkers].sort((a, b) => a.timeMs - b.timeMs)
    : undefined;

  return {
    lessonId,
    pdfId: PDF_META.pdfId,
    pdfKey: PDF_META.pdfKey,
    pdfName: PDF_META.pdfName,
    startPage: config?.startPage,
    pageMarkers: sortedMarkers,
  };
}

export const LESSON_PDF_MAPPINGS: Record<string, LessonPdfMapping> = Object.fromEntries(
  PART_NUMBERS.map((num) => {
    const id = `audio-jahiliyyah-${num}`;
    return [id, buildMapping(id)];
  })
);

export function getLessonPdfMapping(
  lessonId?: string | null,
  categoryId?: string | null
): LessonPdfMapping | null {
  if (lessonId && LESSON_PDF_MAPPINGS[lessonId]) {
    return LESSON_PDF_MAPPINGS[lessonId];
  }
  if (lessonId?.startsWith('audio-jahiliyyah-') || categoryId === 'masail-jahiliyyah-2') {
    return {
      lessonId: lessonId || 'unknown',
      ...PDF_META,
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
