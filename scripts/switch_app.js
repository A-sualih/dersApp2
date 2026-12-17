const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const target = process.argv[2] || 'alwajiz';

const alwajizDirName = 'الوجيز في عقيدة السلف الصالح';
const jahiliyyahDirName = fs.readdirSync('assets/media').find((d) => d.includes('شرح')) || 'شرح مسائل\u00a0 الجاهلية';

function getAlwajizFiles() {
  const dir = path.join('assets/media', alwajizDirName);
  const files = fs.readdirSync(dir);
  const pdf = files.find((f) => f.endsWith('.pdf'));
  const mp3s = files
    .filter((f) => f.endsWith('.mp3'))
    .map((f) => {
      const m = f.match(/(\d+)/);
      return { f, num: m ? parseInt(m[1], 10) : 0 };
    })
    .sort((a, b) => a.num - b.num);
  return { dirName: alwajizDirName, pdf, mp3s };
}

function getJahiliyyahFiles(startPart, endPart) {
  const dir = path.join('assets/media', jahiliyyahDirName);
  const files = fs.readdirSync(dir);
  const pdf = files.find((f) => f.endsWith('.pdf'));
  const mp3s = files
    .filter((f) => f.endsWith('.mp3'))
    .map((f) => {
      if (f === 'record.mp3') return { f, num: 1 };
      const m = f.match(/\((\d+)\)/);
      return { f, num: m ? parseInt(m[1], 10) : 0 };
    })
    .filter((x) => x.num >= startPart && x.num <= endPart)
    .sort((a, b) => a.num - b.num);
  return { dirName: jahiliyyahDirName, pdf, mp3s };
}

const APPS = {
  alwajiz: {
    appName: 'አልወጂዝ',
    slug: 'alwajiz-abu-mujahid-foad',
    scheme: 'alwajiz',
    packageId: 'com.alwajiz.abumujahidfoad',
    categoryId: 'alwajiz-aqidah',
    categoryTitle: 'አልወጂዝ (ክፍል 1-57)',
    categoryDesc: 'በአቡ ሙጃሂድ ፉአድ • ደርሶች እና ኪታብ',
    pdfKey: 'alwajiz',
    pdfId: 'pdf-alwajiz',
    pdfDisplayName: 'አልወጂዝ (ኪታብ).pdf',
    lessonPrefix: 'አልወጂዝ ክፍል',
    iconTop: 'አል-ወጂዝ',
    iconBottom: 'በአቡ ሙጃሂድ ፉአድ',
    getFiles: getAlwajizFiles,
  },
  jahiliyyah1: {
    appName: 'መሳኢሉል ጃሂሊያ 1',
    slug: 'masail-jahiliyyah-1-abu-ametillah',
    scheme: 'masailjahiliyyah1',
    packageId: 'com.masailjahiliyyah1.abuametillah',
    categoryId: 'masail-jahiliyyah-1',
    categoryTitle: 'ሸርሑ መሳኢሊል ጃሂሊያ — ክፍል 1 (1-70)',
    categoryDesc: 'ደርሱን የሚያስቀራው ኡስታዝ አቡ አመቲላህ ሀሰን حفظه الله تعالى ورعاه',
    pdfKey: 'jahiliyyah',
    pdfId: 'pdf-masail-jahiliyyah',
    pdfDisplayName: 'ሸርሑ መሳኢሊል ጃሂሊያ (ኪታብ).pdf',
    lessonPrefix: 'መሳኢሉል ጃሂሊያ ክፍል',
    iconTop: 'መሳኢሉል ጃሂሊያ 1',
    iconBottom: 'ኡስታዝ አቡ አመቲላህ ሀሰን',
    getFiles: () => getJahiliyyahFiles(1, 70),
  },
  jahiliyyah2: {
    appName: 'መሳኢሉል ጃሂሊያ 2',
    slug: 'masail-jahiliyyah-2-abu-ametillah',
    scheme: 'masailjahiliyyah2',
    packageId: 'com.masailjahiliyyah2.abuametillah',
    categoryId: 'masail-jahiliyyah-2',
    categoryTitle: 'ሸርሑ መሳኢሊል ጃሂሊያ — ክፍል 2 (71-141)',
    categoryDesc: 'ደርሱን የሚያስቀራው ኡስታዝ አቡ አመቲላህ ሀሰን حفظه الله تعالى ورعاه',
    pdfKey: 'jahiliyyah',
    pdfId: 'pdf-masail-jahiliyyah',
    pdfDisplayName: 'ሸርሑ መሳኢሊል ጃሂሊያ (ኪታብ).pdf',
    lessonPrefix: 'መሳኢሉል ጃሂሊያ ክፍል',
    iconTop: 'መሳኢሉል ጃሂሊያ 2',
    iconBottom: 'ኡስታዝ አቡ አመቲላህ ሀሰን',
    getFiles: () => getJahiliyyahFiles(71, 141),
  },
};

const cfg = APPS[target];
if (!cfg) {
  console.error('Unknown target:', target, 'Valid targets:', Object.keys(APPS).join(', '));
  process.exit(1);
}

const { dirName, pdf, mp3s } = cfg.getFiles();
if (!pdf || mp3s.length === 0) {
  console.error('Missing PDF or MP3 files in assets/media/' + dirName);
  process.exit(1);
}

// 1. Write bundledAssets.ts (100% offline static requires)
const bundledContent = `import { Asset } from 'expo-asset';

// Import PDF statically for 100% offline playback
const pdfAssets: Record<string, any> = {
  ${cfg.pdfKey}: require('../../assets/media/${dirName}/${pdf}'),
};

// Import audio files statically (${mp3s.length} offline lessons)
const audioAssets: Record<string, any> = {
${mp3s.map((m) => `  ${cfg.pdfKey}_${m.num}: require('../../assets/media/${dirName}/${m.f}'),`).join('\n')}
};
const audioAssetsList = Object.values(audioAssets);

function resolveAudioModule(keyOrNumber: string | number): any {
  if (typeof keyOrNumber === 'string' && audioAssets[keyOrNumber]) {
    return audioAssets[keyOrNumber];
  }
  const num =
    typeof keyOrNumber === 'number'
      ? keyOrNumber
      : parseInt(String(keyOrNumber).replace(/\\D/g, ''), 10);
  if (!isNaN(num)) {
    return audioAssets['${cfg.pdfKey}_' + num];
  }
  return undefined;
}

export async function getCachedAudioUri(keyOrNumber: string | number): Promise<string> {
  return getAudioUri(keyOrNumber);
}

export async function getAudioUri(keyOrNumber: string | number): Promise<string> {
  const asset = resolveAudioModule(keyOrNumber);
  if (!asset) {
    console.warn(\`Audio part \${keyOrNumber} is out of range\`);
    return '';
  }
  try {
    const assetObj = Asset.fromModule(asset);
    if (!assetObj.downloaded) {
      await assetObj.downloadAsync();
    }
    return assetObj.localUri || assetObj.uri || '';
  } catch (error) {
    console.error(\`Error loading audio \${keyOrNumber}:\`, error);
    return '';
  }
}

export function getAudioUriSync(keyOrNumber: string | number): string {
  const asset = resolveAudioModule(keyOrNumber);
  if (!asset) {
    console.warn(\`Audio part \${keyOrNumber} is out of range\`);
    return '';
  }
  const assetObj = Asset.fromModule(asset);
  return assetObj.localUri || assetObj.uri || '';
}

export async function getPdfUri(pdfKey: string = '${cfg.pdfKey}'): Promise<string> {
  const asset = pdfAssets[pdfKey] || pdfAssets.${cfg.pdfKey};
  try {
    const assetObj = Asset.fromModule(asset);
    if (!assetObj.downloaded) {
      await assetObj.downloadAsync();
    }
    return assetObj.localUri || assetObj.uri || '';
  } catch (error) {
    console.error(\`Error loading PDF \${pdfKey}:\`, error);
    return '';
  }
}

export function getPdfUriSync(pdfKey: string = '${cfg.pdfKey}'): string {
  const asset = pdfAssets[pdfKey] || pdfAssets.${cfg.pdfKey};
  const assetObj = Asset.fromModule(asset);
  return assetObj.localUri || assetObj.uri || '';
}

export async function preloadAllAssets(): Promise<void> {
  try {
    for (const key of Object.keys(pdfAssets)) {
      const pdfAssetObj = Asset.fromModule(pdfAssets[key]);
      if (!pdfAssetObj.downloaded) {
        await pdfAssetObj.downloadAsync();
      }
    }
  } catch (error) {
    console.warn('Non-fatal error preloading assets:', error);
  }
}

export function getAllAudioUrisSync(): string[] {
  return audioAssetsList.map((asset) => {
    const assetObj = Asset.fromModule(asset);
    return assetObj.localUri || assetObj.uri || '';
  });
}
`;
fs.writeFileSync('src/constants/bundledAssets.ts', bundledContent, 'utf8');

// 2. Write allAudioData.ts
const partNumbers = mp3s.map((m) => m.num);
const allAudioContent = `import { DriveFile } from '../types';

export const PART_NUMBERS: number[] = ${JSON.stringify(partNumbers)};

export const COURSE_FILES: DriveFile[] = [
  {
    id: '${cfg.pdfId}',
    name: '${cfg.pdfDisplayName}',
    type: 'pdf',
    url: '${cfg.pdfKey}',
  },
  ...PART_NUMBERS.map((partNumber) => ({
    id: \`audio-${cfg.pdfKey}-\${partNumber}\`,
    name: \`${cfg.lessonPrefix} \${partNumber}\`,
    type: 'audio' as const,
    url: \`${cfg.pdfKey}_\${partNumber}\`,
    pdfId: '${cfg.pdfId}',
  })),
];

export const ALL_AUDIO_FILES: DriveFile[] = [...COURSE_FILES];
`;
fs.writeFileSync('src/constants/allAudioData.ts', allAudioContent, 'utf8');

// 3. Write mockData.ts
const mockContent = `import { Category } from '../types';
import { ALL_AUDIO_FILES, COURSE_FILES } from './allAudioData';

export const DRIVE_FILES = [...ALL_AUDIO_FILES];
export const ALL_FILES = DRIVE_FILES;

export const CATEGORIES: Category[] = [
  {
    id: '${cfg.categoryId}',
    title: '${cfg.categoryTitle}',
    description: '${cfg.categoryDesc}',
    files: COURSE_FILES,
  },
];
`;
fs.writeFileSync('src/constants/mockData.ts', mockContent, 'utf8');

// 4. Write lessonPdfMapping.ts
const mappingContent = `import { LessonPdfMapping, PdfPageMarker } from '../types';
import { PART_NUMBERS } from './allAudioData';

export interface LessonPageConfig {
  startPage?: number;
  pageMarkers?: PdfPageMarker[];
}

export const LESSON_PAGE_CONFIGS: Record<string, LessonPageConfig> = {
  // Add verified startPage / pageMarkers per lesson ID below:
  // 'audio-${cfg.pdfKey}-${partNumbers[0]}': { startPage: 1 },
};

const PDF_META = {
  pdfId: '${cfg.pdfId}',
  pdfKey: '${cfg.pdfKey}',
  pdfName: '${cfg.pdfDisplayName}',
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
    const id = \`audio-${cfg.pdfKey}-\${num}\`;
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
  if (lessonId?.startsWith('audio-${cfg.pdfKey}-') || categoryId === '${cfg.categoryId}') {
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
`;
fs.writeFileSync('src/constants/lessonPdfMapping.ts', mappingContent, 'utf8');

// 5. Update app.json
const appJson = JSON.parse(fs.readFileSync('app.json', 'utf8'));
appJson.expo.name = cfg.appName;
appJson.expo.slug = cfg.slug;
appJson.expo.scheme = cfg.scheme;
appJson.expo.ios.bundleIdentifier = cfg.packageId;
appJson.expo.android.package = cfg.packageId;
appJson.expo.android.adaptiveIcon.backgroundColor = '#0A321E';
if (Array.isArray(appJson.expo.plugins)) {
  for (const plugin of appJson.expo.plugins) {
    if (Array.isArray(plugin) && plugin[0] === 'expo-splash-screen' && plugin[1]) {
      plugin[1].image = './assets/images/splash-icon.png';
      plugin[1].imageWidth = 260;
      plugin[1].backgroundColor = '#0A321E';
      plugin[1].dark = { backgroundColor: '#0A321E' };
    }
  }
}
delete appJson.expo.owner;
if (appJson.expo.extra && appJson.expo.extra.eas) {
  delete appJson.expo.extra.eas;
}
delete appJson.expo.updates;
fs.writeFileSync('app.json', JSON.stringify(appJson, null, 2) + '\n', 'utf8');

// 6. Update package.json
const pkgJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
pkgJson.name = cfg.slug;
fs.writeFileSync('package.json', JSON.stringify(pkgJson, null, 2) + '\n', 'utf8');

// 7. Update Android native files
let gradle = fs.readFileSync('android/app/build.gradle', 'utf8');
gradle = gradle.replace(/applicationId\s+'[^']+'/, `applicationId '${cfg.packageId}'`);
fs.writeFileSync('android/app/build.gradle', gradle, 'utf8');

const stringsXml = `<resources>
  <string name="app_name">${cfg.appName}</string>
  <string name="expo_system_ui_user_interface_style" translatable="false">automatic</string>
  <string name="expo_runtime_version">1.0.0</string>
  <string name="expo_splash_screen_resize_mode" translatable="false">contain</string>
</resources>\n`;
fs.writeFileSync('android/app/src/main/res/values/strings.xml', stringsXml, 'utf8');

let manifest = fs.readFileSync('android/app/src/main/AndroidManifest.xml', 'utf8');
manifest = manifest.replace(/<data android:scheme="[^"]+"\/>/, `<data android:scheme="${cfg.scheme}"/>`);
fs.writeFileSync('android/app/src/main/AndroidManifest.xml', manifest, 'utf8');

// 8. Update fallback PDF keys in UI components
for (const file of ['app/pdf-viewer.tsx', 'src/components/LocalFileListItem.tsx', 'src/components/MiniPlayer.tsx']) {
  let txt = fs.readFileSync(file, 'utf8');
  txt = txt.replace(/\|\|\s*'(?:quran|qaswa|mukhtasar|qawaid|alwajiz|jahiliyyah)'/g, `|| '${cfg.pdfKey}'`);
  fs.writeFileSync(file, txt, 'utf8');
}

// 9. Update .easignore so only the active app's media folder is uploaded
let easIgnore = fs.readFileSync('.easignore', 'utf8');
easIgnore = easIgnore.replace(/\n# Active-app media filter[\s\S]*$/m, '');
const inactiveDir = dirName === alwajizDirName ? jahiliyyahDirName : alwajizDirName;
easIgnore += `\n# Active-app media filter\nassets/media/${inactiveDir}/\n`;
fs.writeFileSync('.easignore', easIgnore, 'utf8');

// 10. Generate bold Amharic icon
execSync(`powershell -ExecutionPolicy Bypass -File scripts/make_icon.ps1 -TopText "${cfg.iconTop}" -BottomText "${cfg.iconBottom}"`, { stdio: 'inherit' });

console.log(`✅ Switched project to [${target}] (${cfg.appName} / ${cfg.packageId}) with ${mp3s.length} offline MP3s + 1 PDF!`);
