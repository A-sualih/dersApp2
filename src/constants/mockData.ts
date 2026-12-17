import { Category } from '../types';
import { ALL_AUDIO_FILES, QURAN_FILES } from './allAudioData';

export const DRIVE_FILES = [...ALL_AUDIO_FILES];
export const ALL_FILES = DRIVE_FILES;

export const CATEGORIES: Category[] = [
  {
    id: 'quran-asma-huda',
    title: 'Quran Asma Huda — Suratul Kahf to Baqarah',
    description: 'የተጅዊድ ቁርአን ትምህርት እና ሙስሐፍ (ጁዝ 1-16)',
    files: QURAN_FILES,
  },
];
