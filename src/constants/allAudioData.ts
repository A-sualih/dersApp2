import { DriveFile } from '../types';

export const PART_NUMBERS: number[] = [71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141];

export const COURSE_FILES: DriveFile[] = [
  {
    id: 'pdf-masail-jahiliyyah',
    name: 'ሸርሑ መሳኢሊል ጃሂሊያ (ኪታብ).pdf',
    type: 'pdf',
    url: 'jahiliyyah',
  },
  ...PART_NUMBERS.map((partNumber) => ({
    id: `audio-jahiliyyah-${partNumber}`,
    name: `መሳኢሉል ጃሂሊያ ክፍል ${partNumber}`,
    type: 'audio' as const,
    url: `jahiliyyah_${partNumber}`,
    pdfId: 'pdf-masail-jahiliyyah',
  })),
];

export const ALL_AUDIO_FILES: DriveFile[] = [...COURSE_FILES];
