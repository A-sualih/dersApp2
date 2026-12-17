import { Category } from '../types';
import { ALL_AUDIO_FILES, COURSE_FILES } from './allAudioData';

export const DRIVE_FILES = [...ALL_AUDIO_FILES];
export const ALL_FILES = DRIVE_FILES;

export const CATEGORIES: Category[] = [
  {
    id: 'masail-jahiliyyah-2',
    title: 'ሸርሑ መሳኢሊል ጃሂሊያ — ክፍል 2 (71-141)',
    description: 'ደርሱን የሚያስቀራው ኡስታዝ አቡ አመቲላህ ሀሰን حفظه الله تعالى ورعاه',
    files: COURSE_FILES,
  },
];
