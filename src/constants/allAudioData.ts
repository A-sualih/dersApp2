import { DriveFile } from '../types';

export interface QuranLessonMeta {
  id: string;
  key: string;
  surah: string;
  ayahs: string;
  juz: number;
  lessonNum: number;
  displayName: string;
}

export const QURAN_LESSONS: QuranLessonMeta[] = [
  {
    "id": "audio-quran-001",
    "key": "quran_001",
    "surah": "Al-Fatihah",
    "ayahs": "1-7",
    "juz": 1,
    "lessonNum": 1,
    "displayName": "Al-Fatihah (1-7) • Juz 1"
  },
  {
    "id": "audio-quran-002",
    "key": "quran_002",
    "surah": "Al-Baqarah",
    "ayahs": "1-5",
    "juz": 1,
    "lessonNum": 2,
    "displayName": "Al-Baqarah (1-5) • Juz 1"
  },
  {
    "id": "audio-quran-003",
    "key": "quran_003",
    "surah": "Al-Baqarah",
    "ayahs": "6-7",
    "juz": 1,
    "lessonNum": 3,
    "displayName": "Al-Baqarah (6-7) • Juz 1"
  },
  {
    "id": "audio-quran-004",
    "key": "quran_004",
    "surah": "Al-Baqarah",
    "ayahs": "8-16",
    "juz": 1,
    "lessonNum": 4,
    "displayName": "Al-Baqarah (8-16) • Juz 1"
  },
  {
    "id": "audio-quran-005",
    "key": "quran_005",
    "surah": "Al-Baqarah",
    "ayahs": "17-20",
    "juz": 1,
    "lessonNum": 5,
    "displayName": "Al-Baqarah (17-20) • Juz 1"
  },
  {
    "id": "audio-quran-006",
    "key": "quran_006",
    "surah": "Al-Baqarah",
    "ayahs": "21-25",
    "juz": 1,
    "lessonNum": 6,
    "displayName": "Al-Baqarah (21-25) • Juz 1"
  },
  {
    "id": "audio-quran-007",
    "key": "quran_007",
    "surah": "Al-Baqarah",
    "ayahs": "26-29",
    "juz": 1,
    "lessonNum": 7,
    "displayName": "Al-Baqarah (26-29) • Juz 1"
  },
  {
    "id": "audio-quran-008",
    "key": "quran_008",
    "surah": "Al-Baqarah",
    "ayahs": "30-39",
    "juz": 1,
    "lessonNum": 8,
    "displayName": "Al-Baqarah (30-39) • Juz 1"
  },
  {
    "id": "audio-quran-009",
    "key": "quran_009",
    "surah": "Al-Baqarah",
    "ayahs": "40-48",
    "juz": 1,
    "lessonNum": 9,
    "displayName": "Al-Baqarah (40-48) • Juz 1"
  },
  {
    "id": "audio-quran-010",
    "key": "quran_010",
    "surah": "Al-Baqarah",
    "ayahs": "49-59",
    "juz": 1,
    "lessonNum": 10,
    "displayName": "Al-Baqarah (49-59) • Juz 1"
  },
  {
    "id": "audio-quran-011",
    "key": "quran_011",
    "surah": "Al-Baqarah",
    "ayahs": "60-62",
    "juz": 1,
    "lessonNum": 11,
    "displayName": "Al-Baqarah (60-62) • Juz 1"
  },
  {
    "id": "audio-quran-012",
    "key": "quran_012",
    "surah": "Al-Baqarah",
    "ayahs": "63-73",
    "juz": 1,
    "lessonNum": 12,
    "displayName": "Al-Baqarah (63-73) • Juz 1"
  },
  {
    "id": "audio-quran-013",
    "key": "quran_013",
    "surah": "Al-Baqarah",
    "ayahs": "74-82",
    "juz": 1,
    "lessonNum": 13,
    "displayName": "Al-Baqarah (74-82) • Juz 1"
  },
  {
    "id": "audio-quran-014",
    "key": "quran_014",
    "surah": "Al-Baqarah",
    "ayahs": "83-91",
    "juz": 1,
    "lessonNum": 14,
    "displayName": "Al-Baqarah (83-91) • Juz 1"
  },
  {
    "id": "audio-quran-015",
    "key": "quran_015",
    "surah": "Al-Baqarah",
    "ayahs": "92-103",
    "juz": 1,
    "lessonNum": 15,
    "displayName": "Al-Baqarah (92-103) • Juz 1"
  },
  {
    "id": "audio-quran-016",
    "key": "quran_016",
    "surah": "Al-Baqarah",
    "ayahs": "104-112",
    "juz": 1,
    "lessonNum": 16,
    "displayName": "Al-Baqarah (104-112) • Juz 1"
  },
  {
    "id": "audio-quran-017",
    "key": "quran_017",
    "surah": "Al-Baqarah",
    "ayahs": "113-121",
    "juz": 1,
    "lessonNum": 17,
    "displayName": "Al-Baqarah (113-121) • Juz 1"
  },
  {
    "id": "audio-quran-018",
    "key": "quran_018",
    "surah": "Al-Baqarah",
    "ayahs": "122-129",
    "juz": 1,
    "lessonNum": 18,
    "displayName": "Al-Baqarah (122-129) • Juz 1"
  },
  {
    "id": "audio-quran-019",
    "key": "quran_019",
    "surah": "Al-Baqarah",
    "ayahs": "130-141",
    "juz": 1,
    "lessonNum": 19,
    "displayName": "Al-Baqarah (130-141) • Juz 1"
  },
  {
    "id": "audio-quran-020",
    "key": "quran_020",
    "surah": "Al-Baqarah",
    "ayahs": "142-152",
    "juz": 2,
    "lessonNum": 20,
    "displayName": "Al-Baqarah (142-152) • Juz 2"
  },
  {
    "id": "audio-quran-021",
    "key": "quran_021",
    "surah": "Al-Baqarah",
    "ayahs": "153-162",
    "juz": 2,
    "lessonNum": 21,
    "displayName": "Al-Baqarah (153-162) • Juz 2"
  },
  {
    "id": "audio-quran-022",
    "key": "quran_022",
    "surah": "Al-Baqarah",
    "ayahs": "163-171",
    "juz": 2,
    "lessonNum": 22,
    "displayName": "Al-Baqarah (163-171) • Juz 2"
  },
  {
    "id": "audio-quran-023",
    "key": "quran_023",
    "surah": "Al-Baqarah",
    "ayahs": "172-176",
    "juz": 2,
    "lessonNum": 23,
    "displayName": "Al-Baqarah (172-176) • Juz 2"
  },
  {
    "id": "audio-quran-024",
    "key": "quran_024",
    "surah": "Al-Baqarah",
    "ayahs": "177-182",
    "juz": 2,
    "lessonNum": 24,
    "displayName": "Al-Baqarah (177-182) • Juz 2"
  },
  {
    "id": "audio-quran-025",
    "key": "quran_025",
    "surah": "Al-Baqarah",
    "ayahs": "183-188",
    "juz": 2,
    "lessonNum": 25,
    "displayName": "Al-Baqarah (183-188) • Juz 2"
  },
  {
    "id": "audio-quran-026",
    "key": "quran_026",
    "surah": "Al-Baqarah",
    "ayahs": "189-196",
    "juz": 2,
    "lessonNum": 26,
    "displayName": "Al-Baqarah (189-196) • Juz 2"
  },
  {
    "id": "audio-quran-027",
    "key": "quran_027",
    "surah": "Al-Baqarah",
    "ayahs": "197-203",
    "juz": 2,
    "lessonNum": 27,
    "displayName": "Al-Baqarah (197-203) • Juz 2"
  },
  {
    "id": "audio-quran-028",
    "key": "quran_028",
    "surah": "Al-Baqarah",
    "ayahs": "204-214",
    "juz": 2,
    "lessonNum": 28,
    "displayName": "Al-Baqarah (204-214) • Juz 2"
  },
  {
    "id": "audio-quran-029",
    "key": "quran_029",
    "surah": "Al-Baqarah",
    "ayahs": "215-220",
    "juz": 2,
    "lessonNum": 29,
    "displayName": "Al-Baqarah (215-220) • Juz 2"
  },
  {
    "id": "audio-quran-030",
    "key": "quran_030",
    "surah": "Al-Baqarah",
    "ayahs": "221-228",
    "juz": 2,
    "lessonNum": 30,
    "displayName": "Al-Baqarah (221-228) • Juz 2"
  },
  {
    "id": "audio-quran-031",
    "key": "quran_031",
    "surah": "Al-Baqarah",
    "ayahs": "229-233",
    "juz": 2,
    "lessonNum": 31,
    "displayName": "Al-Baqarah (229-233) • Juz 2"
  },
  {
    "id": "audio-quran-032",
    "key": "quran_032",
    "surah": "Al-Baqarah",
    "ayahs": "234-242",
    "juz": 2,
    "lessonNum": 32,
    "displayName": "Al-Baqarah (234-242) • Juz 2"
  },
  {
    "id": "audio-quran-033",
    "key": "quran_033",
    "surah": "Al-Baqarah",
    "ayahs": "243-252",
    "juz": 2,
    "lessonNum": 33,
    "displayName": "Al-Baqarah (243-252) • Juz 2"
  },
  {
    "id": "audio-quran-034",
    "key": "quran_034",
    "surah": "Al-Baqarah",
    "ayahs": "253-260",
    "juz": 3,
    "lessonNum": 34,
    "displayName": "Al-Baqarah (253-260) • Juz 3"
  },
  {
    "id": "audio-quran-035",
    "key": "quran_035",
    "surah": "Al-Baqarah",
    "ayahs": "261-266",
    "juz": 3,
    "lessonNum": 35,
    "displayName": "Al-Baqarah (261-266) • Juz 3"
  },
  {
    "id": "audio-quran-036",
    "key": "quran_036",
    "surah": "Al-Baqarah",
    "ayahs": "267-274",
    "juz": 3,
    "lessonNum": 36,
    "displayName": "Al-Baqarah (267-274) • Juz 3"
  },
  {
    "id": "audio-quran-037",
    "key": "quran_037",
    "surah": "Al-Baqarah",
    "ayahs": "275-281",
    "juz": 3,
    "lessonNum": 37,
    "displayName": "Al-Baqarah (275-281) • Juz 3"
  },
  {
    "id": "audio-quran-038",
    "key": "quran_038",
    "surah": "Al-Baqarah",
    "ayahs": "282-283",
    "juz": 3,
    "lessonNum": 38,
    "displayName": "Al-Baqarah (282-283) • Juz 3"
  },
  {
    "id": "audio-quran-039",
    "key": "quran_039",
    "surah": "Al-Baqarah",
    "ayahs": "284-286",
    "juz": 3,
    "lessonNum": 39,
    "displayName": "Al-Baqarah (284-286) • Juz 3"
  },
  {
    "id": "audio-quran-040",
    "key": "quran_040",
    "surah": "Al-Imran",
    "ayahs": "1-13",
    "juz": 3,
    "lessonNum": 40,
    "displayName": "Al-Imran (1-13) • Juz 3"
  },
  {
    "id": "audio-quran-041",
    "key": "quran_041",
    "surah": "Al-Imran",
    "ayahs": "14-22",
    "juz": 3,
    "lessonNum": 41,
    "displayName": "Al-Imran (14-22) • Juz 3"
  },
  {
    "id": "audio-quran-042",
    "key": "quran_042",
    "surah": "Al-Imran",
    "ayahs": "23-32",
    "juz": 3,
    "lessonNum": 42,
    "displayName": "Al-Imran (23-32) • Juz 3"
  },
  {
    "id": "audio-quran-043",
    "key": "quran_043",
    "surah": "Al-Imran",
    "ayahs": "33-44",
    "juz": 3,
    "lessonNum": 43,
    "displayName": "Al-Imran (33-44) • Juz 3"
  },
  {
    "id": "audio-quran-044",
    "key": "quran_044",
    "surah": "Al-Imran",
    "ayahs": "45-63",
    "juz": 3,
    "lessonNum": 44,
    "displayName": "Al-Imran (45-63) • Juz 3"
  },
  {
    "id": "audio-quran-045",
    "key": "quran_045",
    "surah": "Al-Imran",
    "ayahs": "64-77",
    "juz": 3,
    "lessonNum": 45,
    "displayName": "Al-Imran (64-77) • Juz 3"
  },
  {
    "id": "audio-quran-046",
    "key": "quran_046",
    "surah": "Al-Imran",
    "ayahs": "78-91",
    "juz": 3,
    "lessonNum": 46,
    "displayName": "Al-Imran (78-91) • Juz 3"
  },
  {
    "id": "audio-quran-047",
    "key": "quran_047",
    "surah": "Al-Imran",
    "ayahs": "92-109",
    "juz": 4,
    "lessonNum": 47,
    "displayName": "Al-Imran (92-109) • Juz 4"
  },
  {
    "id": "audio-quran-048",
    "key": "quran_048",
    "surah": "Al-Imran",
    "ayahs": "110-120",
    "juz": 4,
    "lessonNum": 48,
    "displayName": "Al-Imran (110-120) • Juz 4"
  },
  {
    "id": "audio-quran-049",
    "key": "quran_049",
    "surah": "Al-Imran",
    "ayahs": "121-143",
    "juz": 4,
    "lessonNum": 49,
    "displayName": "Al-Imran (121-143) • Juz 4"
  },
  {
    "id": "audio-quran-050",
    "key": "quran_050",
    "surah": "Al-Imran",
    "ayahs": "144-155",
    "juz": 4,
    "lessonNum": 50,
    "displayName": "Al-Imran (144-155) • Juz 4"
  },
  {
    "id": "audio-quran-051",
    "key": "quran_051",
    "surah": "Al-Imran",
    "ayahs": "156-168",
    "juz": 4,
    "lessonNum": 51,
    "displayName": "Al-Imran (156-168) • Juz 4"
  },
  {
    "id": "audio-quran-052",
    "key": "quran_052",
    "surah": "Al-Imran",
    "ayahs": "169-185",
    "juz": 4,
    "lessonNum": 52,
    "displayName": "Al-Imran (169-185) • Juz 4"
  },
  {
    "id": "audio-quran-053",
    "key": "quran_053",
    "surah": "Al-Imran",
    "ayahs": "186-200",
    "juz": 4,
    "lessonNum": 53,
    "displayName": "Al-Imran (186-200) • Juz 4"
  },
  {
    "id": "audio-quran-054",
    "key": "quran_054",
    "surah": "An-Nisa",
    "ayahs": "1-6",
    "juz": 4,
    "lessonNum": 54,
    "displayName": "An-Nisa (1-6) • Juz 4"
  },
  {
    "id": "audio-quran-055",
    "key": "quran_055",
    "surah": "An-Nisa",
    "ayahs": "7-14",
    "juz": 4,
    "lessonNum": 55,
    "displayName": "An-Nisa (7-14) • Juz 4"
  },
  {
    "id": "audio-quran-056",
    "key": "quran_056",
    "surah": "An-Nisa",
    "ayahs": "15-25",
    "juz": 4,
    "lessonNum": 56,
    "displayName": "An-Nisa (15-25) • Juz 4"
  },
  {
    "id": "audio-quran-057",
    "key": "quran_057",
    "surah": "An-Nisa",
    "ayahs": "26-35",
    "juz": 5,
    "lessonNum": 57,
    "displayName": "An-Nisa (26-35) • Juz 5"
  },
  {
    "id": "audio-quran-058",
    "key": "quran_058",
    "surah": "An-Nisa",
    "ayahs": "36-50",
    "juz": 5,
    "lessonNum": 58,
    "displayName": "An-Nisa (36-50) • Juz 5"
  },
  {
    "id": "audio-quran-059",
    "key": "quran_059",
    "surah": "An-Nisa",
    "ayahs": "51-70",
    "juz": 5,
    "lessonNum": 59,
    "displayName": "An-Nisa (51-70) • Juz 5"
  },
  {
    "id": "audio-quran-060",
    "key": "quran_060",
    "surah": "An-Nisa",
    "ayahs": "71-85",
    "juz": 5,
    "lessonNum": 60,
    "displayName": "An-Nisa (71-85) • Juz 5"
  },
  {
    "id": "audio-quran-061",
    "key": "quran_061",
    "surah": "An-Nisa",
    "ayahs": "86-93",
    "juz": 5,
    "lessonNum": 61,
    "displayName": "An-Nisa (86-93) • Juz 5"
  },
  {
    "id": "audio-quran-062",
    "key": "quran_062",
    "surah": "An-Nisa",
    "ayahs": "94-104",
    "juz": 5,
    "lessonNum": 62,
    "displayName": "An-Nisa (94-104) • Juz 5"
  },
  {
    "id": "audio-quran-063",
    "key": "quran_063",
    "surah": "An-Nisa",
    "ayahs": "105-122",
    "juz": 5,
    "lessonNum": 63,
    "displayName": "An-Nisa (105-122) • Juz 5"
  },
  {
    "id": "audio-quran-064",
    "key": "quran_064",
    "surah": "An-Nisa",
    "ayahs": "123-134",
    "juz": 5,
    "lessonNum": 64,
    "displayName": "An-Nisa (123-134) • Juz 5"
  },
  {
    "id": "audio-quran-065",
    "key": "quran_065",
    "surah": "An-Nisa",
    "ayahs": "135-147",
    "juz": 5,
    "lessonNum": 65,
    "displayName": "An-Nisa (135-147) • Juz 5"
  },
  {
    "id": "audio-quran-066",
    "key": "quran_066",
    "surah": "An-Nisa",
    "ayahs": "148-162",
    "juz": 6,
    "lessonNum": 66,
    "displayName": "An-Nisa (148-162) • Juz 6"
  },
  {
    "id": "audio-quran-067",
    "key": "quran_067",
    "surah": "An-Nisa",
    "ayahs": "163-176",
    "juz": 6,
    "lessonNum": 67,
    "displayName": "An-Nisa (163-176) • Juz 6"
  },
  {
    "id": "audio-quran-068",
    "key": "quran_068",
    "surah": "Al-Maidah",
    "ayahs": "1-5",
    "juz": 6,
    "lessonNum": 68,
    "displayName": "Al-Maidah (1-5) • Juz 6"
  },
  {
    "id": "audio-quran-069",
    "key": "quran_069",
    "surah": "Al-Maidah",
    "ayahs": "6-14",
    "juz": 6,
    "lessonNum": 69,
    "displayName": "Al-Maidah (6-14) • Juz 6"
  },
  {
    "id": "audio-quran-070",
    "key": "quran_070",
    "surah": "Al-Maidah",
    "ayahs": "15-26",
    "juz": 6,
    "lessonNum": 70,
    "displayName": "Al-Maidah (15-26) • Juz 6"
  },
  {
    "id": "audio-quran-071",
    "key": "quran_071",
    "surah": "Al-Maidah",
    "ayahs": "27-40",
    "juz": 6,
    "lessonNum": 71,
    "displayName": "Al-Maidah (27-40) • Juz 6"
  },
  {
    "id": "audio-quran-072",
    "key": "quran_072",
    "surah": "Al-Maidah",
    "ayahs": "41-50",
    "juz": 6,
    "lessonNum": 72,
    "displayName": "Al-Maidah (41-50) • Juz 6"
  },
  {
    "id": "audio-quran-073",
    "key": "quran_073",
    "surah": "Al-Maidah",
    "ayahs": "51-66",
    "juz": 6,
    "lessonNum": 73,
    "displayName": "Al-Maidah (51-66) • Juz 6"
  },
  {
    "id": "audio-quran-074",
    "key": "quran_074",
    "surah": "Al-Maidah",
    "ayahs": "67-82",
    "juz": 6,
    "lessonNum": 74,
    "displayName": "Al-Maidah (67-82) • Juz 6"
  },
  {
    "id": "audio-quran-075",
    "key": "quran_075",
    "surah": "Al-Maidah",
    "ayahs": "83-93",
    "juz": 7,
    "lessonNum": 75,
    "displayName": "Al-Maidah (83-93) • Juz 7"
  },
  {
    "id": "audio-quran-076",
    "key": "quran_076",
    "surah": "Al-Maidah",
    "ayahs": "94-108",
    "juz": 7,
    "lessonNum": 76,
    "displayName": "Al-Maidah (94-108) • Juz 7"
  },
  {
    "id": "audio-quran-077",
    "key": "quran_077",
    "surah": "Al-Maidah",
    "ayahs": "109-120",
    "juz": 7,
    "lessonNum": 77,
    "displayName": "Al-Maidah (109-120) • Juz 7"
  },
  {
    "id": "audio-quran-078",
    "key": "quran_078",
    "surah": "Al-Anam",
    "ayahs": "1-19",
    "juz": 7,
    "lessonNum": 78,
    "displayName": "Al-Anam (1-19) • Juz 7"
  },
  {
    "id": "audio-quran-079",
    "key": "quran_079",
    "surah": "Al-Anam",
    "ayahs": "20-39",
    "juz": 7,
    "lessonNum": 79,
    "displayName": "Al-Anam (20-39) • Juz 7"
  },
  {
    "id": "audio-quran-080",
    "key": "quran_080",
    "surah": "Al-Anam",
    "ayahs": "40-59",
    "juz": 7,
    "lessonNum": 80,
    "displayName": "Al-Anam (40-59) • Juz 7"
  },
  {
    "id": "audio-quran-081",
    "key": "quran_081",
    "surah": "Al-Anam",
    "ayahs": "60-73",
    "juz": 7,
    "lessonNum": 81,
    "displayName": "Al-Anam (60-73) • Juz 7"
  },
  {
    "id": "audio-quran-082",
    "key": "quran_082",
    "surah": "Al-Anam",
    "ayahs": "74-92",
    "juz": 7,
    "lessonNum": 82,
    "displayName": "Al-Anam (74-92) • Juz 7"
  },
  {
    "id": "audio-quran-083",
    "key": "quran_083",
    "surah": "Al-Anam",
    "ayahs": "93-110",
    "juz": 7,
    "lessonNum": 83,
    "displayName": "Al-Anam (93-110) • Juz 7"
  },
  {
    "id": "audio-quran-084",
    "key": "quran_084",
    "surah": "Al-Anam",
    "ayahs": "111-127",
    "juz": 8,
    "lessonNum": 84,
    "displayName": "Al-Anam (111-127) • Juz 8"
  },
  {
    "id": "audio-quran-085",
    "key": "quran_085",
    "surah": "Al-Anam",
    "ayahs": "128-140",
    "juz": 8,
    "lessonNum": 85,
    "displayName": "Al-Anam (128-140) • Juz 8"
  },
  {
    "id": "audio-quran-086",
    "key": "quran_086",
    "surah": "Al-Anam",
    "ayahs": "141-150",
    "juz": 8,
    "lessonNum": 86,
    "displayName": "Al-Anam (141-150) • Juz 8"
  },
  {
    "id": "audio-quran-087",
    "key": "quran_087",
    "surah": "Al-Anam",
    "ayahs": "151-165",
    "juz": 8,
    "lessonNum": 87,
    "displayName": "Al-Anam (151-165) • Juz 8"
  },
  {
    "id": "audio-quran-088",
    "key": "quran_088",
    "surah": "Al-Araf",
    "ayahs": "1-25",
    "juz": 8,
    "lessonNum": 88,
    "displayName": "Al-Araf (1-25) • Juz 8"
  },
  {
    "id": "audio-quran-089",
    "key": "quran_089",
    "surah": "Al-Araf",
    "ayahs": "26-39",
    "juz": 8,
    "lessonNum": 89,
    "displayName": "Al-Araf (26-39) • Juz 8"
  },
  {
    "id": "audio-quran-090",
    "key": "quran_090",
    "surah": "Al-Araf",
    "ayahs": "40-53",
    "juz": 8,
    "lessonNum": 90,
    "displayName": "Al-Araf (40-53) • Juz 8"
  },
  {
    "id": "audio-quran-091",
    "key": "quran_091",
    "surah": "Al-Araf",
    "ayahs": "54-72",
    "juz": 8,
    "lessonNum": 91,
    "displayName": "Al-Araf (54-72) • Juz 8"
  },
  {
    "id": "audio-quran-092",
    "key": "quran_092",
    "surah": "Al-Araf",
    "ayahs": "73-102",
    "juz": 8,
    "lessonNum": 92,
    "displayName": "Al-Araf (73-102) • Juz 8"
  },
  {
    "id": "audio-quran-093",
    "key": "quran_093",
    "surah": "Al-Araf",
    "ayahs": "103-137",
    "juz": 9,
    "lessonNum": 93,
    "displayName": "Al-Araf (103-137) • Juz 9"
  },
  {
    "id": "audio-quran-094",
    "key": "quran_094",
    "surah": "Al-Araf",
    "ayahs": "138-154",
    "juz": 9,
    "lessonNum": 94,
    "displayName": "Al-Araf (138-154) • Juz 9"
  },
  {
    "id": "audio-quran-095",
    "key": "quran_095",
    "surah": "Al-Araf",
    "ayahs": "155-168",
    "juz": 9,
    "lessonNum": 95,
    "displayName": "Al-Araf (155-168) • Juz 9"
  },
  {
    "id": "audio-quran-096",
    "key": "quran_096",
    "surah": "Al-Araf",
    "ayahs": "169-187",
    "juz": 9,
    "lessonNum": 96,
    "displayName": "Al-Araf (169-187) • Juz 9"
  },
  {
    "id": "audio-quran-097",
    "key": "quran_097",
    "surah": "Al-Araf",
    "ayahs": "188-206",
    "juz": 9,
    "lessonNum": 97,
    "displayName": "Al-Araf (188-206) • Juz 9"
  },
  {
    "id": "audio-quran-098",
    "key": "quran_098",
    "surah": "Al-Anfal",
    "ayahs": "1-19",
    "juz": 9,
    "lessonNum": 98,
    "displayName": "Al-Anfal (1-19) • Juz 9"
  },
  {
    "id": "audio-quran-099",
    "key": "quran_099",
    "surah": "Al-Anfal",
    "ayahs": "20-40",
    "juz": 9,
    "lessonNum": 99,
    "displayName": "Al-Anfal (20-40) • Juz 9"
  },
  {
    "id": "audio-quran-100",
    "key": "quran_100",
    "surah": "Al-Anfal",
    "ayahs": "41-58",
    "juz": 10,
    "lessonNum": 100,
    "displayName": "Al-Anfal (41-58) • Juz 10"
  },
  {
    "id": "audio-quran-101",
    "key": "quran_101",
    "surah": "Al-Anfal",
    "ayahs": "59-75",
    "juz": 10,
    "lessonNum": 101,
    "displayName": "Al-Anfal (59-75) • Juz 10"
  },
  {
    "id": "audio-quran-102",
    "key": "quran_102",
    "surah": "At-Taubah",
    "ayahs": "1-15",
    "juz": 10,
    "lessonNum": 102,
    "displayName": "At-Taubah (1-15) • Juz 10"
  },
  {
    "id": "audio-quran-103",
    "key": "quran_103",
    "surah": "At-Taubah",
    "ayahs": "16-28",
    "juz": 10,
    "lessonNum": 103,
    "displayName": "At-Taubah (16-28) • Juz 10"
  },
  {
    "id": "audio-quran-104",
    "key": "quran_104",
    "surah": "At-Taubah",
    "ayahs": "29-37",
    "juz": 10,
    "lessonNum": 104,
    "displayName": "At-Taubah (29-37) • Juz 10"
  },
  {
    "id": "audio-quran-105",
    "key": "quran_105",
    "surah": "At-Taubah",
    "ayahs": "38-52",
    "juz": 10,
    "lessonNum": 105,
    "displayName": "At-Taubah (38-52) • Juz 10"
  },
  {
    "id": "audio-quran-106",
    "key": "quran_106",
    "surah": "At-Taubah",
    "ayahs": "53-63",
    "juz": 10,
    "lessonNum": 106,
    "displayName": "At-Taubah (53-63) • Juz 10"
  },
  {
    "id": "audio-quran-107",
    "key": "quran_107",
    "surah": "At-Taubah",
    "ayahs": "64-74",
    "juz": 10,
    "lessonNum": 107,
    "displayName": "At-Taubah (64-74) • Juz 10"
  },
  {
    "id": "audio-quran-108",
    "key": "quran_108",
    "surah": "At-Taubah",
    "ayahs": "75-93",
    "juz": 10,
    "lessonNum": 108,
    "displayName": "At-Taubah (75-93) • Juz 10"
  },
  {
    "id": "audio-quran-109",
    "key": "quran_109",
    "surah": "At-Taubah",
    "ayahs": "94-106",
    "juz": 11,
    "lessonNum": 109,
    "displayName": "At-Taubah (94-106) • Juz 11"
  },
  {
    "id": "audio-quran-112",
    "key": "quran_112",
    "surah": "Yunus",
    "ayahs": "1-20",
    "juz": 11,
    "lessonNum": 112,
    "displayName": "Yunus (1-20) • Juz 11"
  },
  {
    "id": "audio-quran-113",
    "key": "quran_113",
    "surah": "Yunus",
    "ayahs": "21-30",
    "juz": 11,
    "lessonNum": 113,
    "displayName": "Yunus (21-30) • Juz 11"
  },
  {
    "id": "audio-quran-114",
    "key": "quran_114",
    "surah": "Yunus",
    "ayahs": "31-53",
    "juz": 11,
    "lessonNum": 114,
    "displayName": "Yunus (31-53) • Juz 11"
  },
  {
    "id": "audio-quran-115",
    "key": "quran_115",
    "surah": "Yunus",
    "ayahs": "54-74",
    "juz": 11,
    "lessonNum": 115,
    "displayName": "Yunus (54-74) • Juz 11"
  },
  {
    "id": "audio-quran-116",
    "key": "quran_116",
    "surah": "Yunus",
    "ayahs": "75-109",
    "juz": 11,
    "lessonNum": 116,
    "displayName": "Yunus (75-109) • Juz 11"
  },
  {
    "id": "audio-quran-117",
    "key": "quran_117",
    "surah": "Hud",
    "ayahs": "1-24",
    "juz": 12,
    "lessonNum": 117,
    "displayName": "Hud (1-24) • Juz 12"
  },
  {
    "id": "audio-quran-118",
    "key": "quran_118",
    "surah": "Hud",
    "ayahs": "25-49",
    "juz": 12,
    "lessonNum": 118,
    "displayName": "Hud (25-49) • Juz 12"
  },
  {
    "id": "audio-quran-119",
    "key": "quran_119",
    "surah": "Hud",
    "ayahs": "50-83",
    "juz": 12,
    "lessonNum": 119,
    "displayName": "Hud (50-83) • Juz 12"
  },
  {
    "id": "audio-quran-120",
    "key": "quran_120",
    "surah": "Hud",
    "ayahs": "84-101",
    "juz": 12,
    "lessonNum": 120,
    "displayName": "Hud (84-101) • Juz 12"
  },
  {
    "id": "audio-quran-121",
    "key": "quran_121",
    "surah": "Hud",
    "ayahs": "102-123",
    "juz": 12,
    "lessonNum": 121,
    "displayName": "Hud (102-123) • Juz 12"
  },
  {
    "id": "audio-quran-122",
    "key": "quran_122",
    "surah": "Yusuf",
    "ayahs": "1-18",
    "juz": 12,
    "lessonNum": 122,
    "displayName": "Yusuf (1-18) • Juz 12"
  },
  {
    "id": "audio-quran-123",
    "key": "quran_123",
    "surah": "Yusuf",
    "ayahs": "19-35",
    "juz": 12,
    "lessonNum": 123,
    "displayName": "Yusuf (19-35) • Juz 12"
  },
  {
    "id": "audio-quran-124",
    "key": "quran_124",
    "surah": "Yusuf",
    "ayahs": "36-57",
    "juz": 12,
    "lessonNum": 124,
    "displayName": "Yusuf (36-57) • Juz 12"
  },
  {
    "id": "audio-quran-125",
    "key": "quran_125",
    "surah": "Yusuf",
    "ayahs": "58-87",
    "juz": 13,
    "lessonNum": 125,
    "displayName": "Yusuf (58-87) • Juz 13"
  },
  {
    "id": "audio-quran-126",
    "key": "quran_126",
    "surah": "Yusuf",
    "ayahs": "88-111",
    "juz": 13,
    "lessonNum": 126,
    "displayName": "Yusuf (88-111) • Juz 13"
  },
  {
    "id": "audio-quran-127",
    "key": "quran_127",
    "surah": "Ar-Rad",
    "ayahs": "1-18",
    "juz": 13,
    "lessonNum": 127,
    "displayName": "Ar-Rad (1-18) • Juz 13"
  },
  {
    "id": "audio-quran-128",
    "key": "quran_128",
    "surah": "Ar-Rad",
    "ayahs": "19-43",
    "juz": 13,
    "lessonNum": 128,
    "displayName": "Ar-Rad (19-43) • Juz 13"
  },
  {
    "id": "audio-quran-129",
    "key": "quran_129",
    "surah": "Ibrahim",
    "ayahs": "1-17",
    "juz": 13,
    "lessonNum": 129,
    "displayName": "Ibrahim (1-17) • Juz 13"
  },
  {
    "id": "audio-quran-130",
    "key": "quran_130",
    "surah": "Ibrahim",
    "ayahs": "18-34",
    "juz": 13,
    "lessonNum": 130,
    "displayName": "Ibrahim (18-34) • Juz 13"
  },
  {
    "id": "audio-quran-131",
    "key": "quran_131",
    "surah": "Ibrahim",
    "ayahs": "35-52",
    "juz": 13,
    "lessonNum": 131,
    "displayName": "Ibrahim (35-52) • Juz 13"
  },
  {
    "id": "audio-quran-132",
    "key": "quran_132",
    "surah": "Al-Hijr",
    "ayahs": "1-50",
    "juz": 14,
    "lessonNum": 132,
    "displayName": "Al-Hijr (1-50) • Juz 14"
  },
  {
    "id": "audio-quran-133",
    "key": "quran_133",
    "surah": "Al-Hijr",
    "ayahs": "51-99",
    "juz": 14,
    "lessonNum": 133,
    "displayName": "Al-Hijr (51-99) • Juz 14"
  },
  {
    "id": "audio-quran-134",
    "key": "quran_134",
    "surah": "An-Nahl",
    "ayahs": "1-21",
    "juz": 14,
    "lessonNum": 134,
    "displayName": "An-Nahl (1-21) • Juz 14"
  },
  {
    "id": "audio-quran-135",
    "key": "quran_135",
    "surah": "An-Nahl",
    "ayahs": "22-40",
    "juz": 14,
    "lessonNum": 135,
    "displayName": "An-Nahl (22-40) • Juz 14"
  },
  {
    "id": "audio-quran-136",
    "key": "quran_136",
    "surah": "An-Nahl",
    "ayahs": "41-64",
    "juz": 14,
    "lessonNum": 136,
    "displayName": "An-Nahl (41-64) • Juz 14"
  },
  {
    "id": "audio-quran-137",
    "key": "quran_137",
    "surah": "An-Nahl",
    "ayahs": "65-79",
    "juz": 14,
    "lessonNum": 137,
    "displayName": "An-Nahl (65-79) • Juz 14"
  },
  {
    "id": "audio-quran-138",
    "key": "quran_138",
    "surah": "An-Nahl",
    "ayahs": "80-95",
    "juz": 14,
    "lessonNum": 138,
    "displayName": "An-Nahl (80-95) • Juz 14"
  },
  {
    "id": "audio-quran-139",
    "key": "quran_139",
    "surah": "An-Nahl",
    "ayahs": "96-113",
    "juz": 14,
    "lessonNum": 139,
    "displayName": "An-Nahl (96-113) • Juz 14"
  },
  {
    "id": "audio-quran-140",
    "key": "quran_140",
    "surah": "An-Nahl",
    "ayahs": "114-128",
    "juz": 14,
    "lessonNum": 140,
    "displayName": "An-Nahl (114-128) • Juz 14"
  },
  {
    "id": "audio-quran-141",
    "key": "quran_141",
    "surah": "Al-Isra",
    "ayahs": "1-10",
    "juz": 15,
    "lessonNum": 141,
    "displayName": "Al-Isra (1-10) • Juz 15"
  },
  {
    "id": "audio-quran-142",
    "key": "quran_142",
    "surah": "Al-Isra",
    "ayahs": "11-22",
    "juz": 15,
    "lessonNum": 142,
    "displayName": "Al-Isra (11-22) • Juz 15"
  },
  {
    "id": "audio-quran-143",
    "key": "quran_143",
    "surah": "Al-Isra",
    "ayahs": "23-39",
    "juz": 15,
    "lessonNum": 143,
    "displayName": "Al-Isra (23-39) • Juz 15"
  },
  {
    "id": "audio-quran-144",
    "key": "quran_144",
    "surah": "Al-Isra",
    "ayahs": "40-60",
    "juz": 15,
    "lessonNum": 144,
    "displayName": "Al-Isra (40-60) • Juz 15"
  },
  {
    "id": "audio-quran-145",
    "key": "quran_145",
    "surah": "Al-Isra",
    "ayahs": "61-65",
    "juz": 15,
    "lessonNum": 145,
    "displayName": "Al-Isra (61-65) • Juz 15"
  },
  {
    "id": "audio-quran-146",
    "key": "quran_146",
    "surah": "Al-Isra",
    "ayahs": "66-77",
    "juz": 15,
    "lessonNum": 146,
    "displayName": "Al-Isra (66-77) • Juz 15"
  },
  {
    "id": "audio-quran-147",
    "key": "quran_147",
    "surah": "Al-Isra",
    "ayahs": "78-93",
    "juz": 15,
    "lessonNum": 147,
    "displayName": "Al-Isra (78-93) • Juz 15"
  },
  {
    "id": "audio-quran-148",
    "key": "quran_148",
    "surah": "Al-Isra",
    "ayahs": "94-111",
    "juz": 15,
    "lessonNum": 148,
    "displayName": "Al-Isra (94-111) • Juz 15"
  },
  {
    "id": "audio-quran-149",
    "key": "quran_149",
    "surah": "Al-Kahf",
    "ayahs": "1-8",
    "juz": 15,
    "lessonNum": 149,
    "displayName": "Al-Kahf (1-8) • Juz 15"
  },
  {
    "id": "audio-quran-150",
    "key": "quran_150",
    "surah": "Al-Kahf",
    "ayahs": "9-26",
    "juz": 15,
    "lessonNum": 150,
    "displayName": "Al-Kahf (9-26) • Juz 15"
  },
  {
    "id": "audio-quran-151",
    "key": "quran_151",
    "surah": "Al-Kahf",
    "ayahs": "27-44",
    "juz": 15,
    "lessonNum": 151,
    "displayName": "Al-Kahf (27-44) • Juz 15"
  },
  {
    "id": "audio-quran-152",
    "key": "quran_152",
    "surah": "Al-Kahf",
    "ayahs": "45-59",
    "juz": 15,
    "lessonNum": 152,
    "displayName": "Al-Kahf (45-59) • Juz 15"
  },
  {
    "id": "audio-quran-153",
    "key": "quran_153",
    "surah": "Al-Kahf",
    "ayahs": "60-82",
    "juz": 15,
    "lessonNum": 153,
    "displayName": "Al-Kahf (60-82) • Juz 15"
  },
  {
    "id": "audio-quran-154",
    "key": "quran_154",
    "surah": "Al-Kahf",
    "ayahs": "83-99",
    "juz": 16,
    "lessonNum": 154,
    "displayName": "Al-Kahf (83-99) • Juz 16"
  },
  {
    "id": "audio-quran-155",
    "key": "quran_155",
    "surah": "Al-Kahf",
    "ayahs": "100-110",
    "juz": 16,
    "lessonNum": 155,
    "displayName": "Al-Kahf (100-110) • Juz 16"
  }
];

export const PART_NUMBERS = QURAN_LESSONS.map((l) => l.lessonNum);

export const QURAN_FILES: DriveFile[] = [
  {
    id: 'pdf-quran-mushaf',
    name: 'አል-ቁርአን አል-ከሪም (ሙስሐፍ).pdf',
    type: 'pdf',
    url: 'quran',
  },
  ...QURAN_LESSONS.map((lesson) => ({
    id: lesson.id,
    name: lesson.displayName,
    type: 'audio' as const,
    url: lesson.key,
    pdfId: 'pdf-quran-mushaf',
  })),
];

export const ALL_AUDIO_FILES: DriveFile[] = [...QURAN_FILES];
