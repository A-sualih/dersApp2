const fs = require('fs');
const path = require('path');

// 1. Read files and sort
const audioDir = path.resolve(__dirname, '../assets/media/audio');
const files = fs.readdirSync(audioDir);

function getNum(f) {
  const m = f.match(/(?:السالكين|ሳሊክ)\s*(\d+)/) || f.match(/(\d+)/);
  return m ? parseInt(m[1], 10) : null;
}

const map = {};
files.forEach(f => {
  const n = getNum(f);
  map[n] = f;
});

// Check all 36-85
for (let i = 36; i <= 85; i++) {
  if (!map[i]) {
    throw new Error('Missing audio part ' + i);
  }
}

// 2. Generate bundledAssets.ts
const bundledAssetsLines = [];
for (let i = 36; i <= 85; i++) {
  bundledAssetsLines.push(`  ${i}: require('../../assets/media/audio/${map[i]}'),`);
}

const bundledAssetsContent = `import { Asset } from 'expo-asset';

// Import PDF - منهاج السالكين السعدي
const pdfAsset = require('../../assets/media/pdf/منهاج السالكين السعدي.pdf');

// Import audio files (50 files) - منهاج السالكين (sorted by number 36-85)
const audioAssets: Record<number, any> = {
${bundledAssetsLines.join('\n')}
};

const audioAssetsList = Object.values(audioAssets);

/**
 * Get the URI for a bundled audio file by part number (36-85)
 * In production builds, ensures the asset is downloaded before returning URI
 */
export async function getAudioUri(partNumber: number): Promise<string> {
  const asset = audioAssets[partNumber];

  if (!asset) {
    console.warn(\`Audio part \${partNumber} is out of range (36-85)\`);
    return '';
  }

  try {
    const assetObj = Asset.fromModule(asset);

    // Ensure asset is downloaded in production
    if (!assetObj.downloaded) {
      await assetObj.downloadAsync();
    }

    return assetObj.localUri || assetObj.uri || '';
  } catch (error) {
    console.error(\`Error loading audio \${partNumber}:\`, error);
    return '';
  }
}

/**
 * Synchronous version - only use after ensuring asset is loaded
 * May return empty string if asset not ready
 */
export function getAudioUriSync(partNumber: number): string {
  const asset = audioAssets[partNumber];

  if (!asset) {
    console.warn(\`Audio part \${partNumber} is out of range (36-85)\`);
    return '';
  }

  const assetObj = Asset.fromModule(asset);
  return assetObj.localUri || assetObj.uri || '';
}

/**
 * Get the URI for the bundled PDF file
 * Downloads the asset if needed to ensure it's accessible
 */
export async function getPdfUri(): Promise<string> {
  try {
    const assetObj = Asset.fromModule(pdfAsset);

    // Download if not already downloaded
    if (!assetObj.downloaded) {
      await assetObj.downloadAsync();
    }

    return assetObj.localUri || assetObj.uri || '';
  } catch (error) {
    console.error('Error loading PDF:', error);
    return '';
  }
}

/**
 * Synchronous version that returns PDF URI immediately
 * May return empty string if asset not ready
 */
export function getPdfUriSync(): string {
  const assetObj = Asset.fromModule(pdfAsset);
  return assetObj.localUri || assetObj.uri || '';
}

/**
 * Preload all assets at app startup
 * Call this in your app root to ensure all assets are ready
 */
export async function preloadAllAssets(): Promise<void> {
  try {
    console.log('Preloading all assets...');

    // Preload PDF
    const pdfAssetObj = Asset.fromModule(pdfAsset);
    if (!pdfAssetObj.downloaded) {
      await pdfAssetObj.downloadAsync();
    }

    // Preload all audio files
    const audioPromises = audioAssetsList.map(async (asset) => {
      const assetObj = Asset.fromModule(asset);
      if (!assetObj.downloaded) {
        await assetObj.downloadAsync();
      }
    });

    await Promise.all(audioPromises);
    console.log('✅ All assets preloaded successfully');
  } catch (error) {
    console.error('Error preloading assets:', error);
  }
}

/**
 * Get all audio URIs (36-85) - returns empty strings until assets are loaded
 */
export function getAllAudioUrisSync(): string[] {
  return audioAssetsList.map((asset) => {
    const assetObj = Asset.fromModule(asset);
    return assetObj.localUri || assetObj.uri || '';
  });
}
`;

fs.writeFileSync(path.resolve(__dirname, '../src/constants/bundledAssets.ts'), bundledAssetsContent, 'utf8');
console.log('✅ Updated src/constants/bundledAssets.ts');

// 3. Generate allAudioData.ts
const allAudioDataContent = `import { DriveFile } from '../types';

// Generate audio files + PDF using bundled assets - መንሀጁ ሳሊኪን (منهاج السالكين)
// Note: URLs will be empty initially and populated when assets are accessed

const audioFiles: DriveFile[] = Array.from({ length: 50 }, (_, i) => {
  const partNumber = i + 36;
  return {
    id: \`audio-part-\${partNumber}\`,
    name: \`መንሀጁ ሳሊኪን \${partNumber}\`,
    type: 'audio' as const,
    url: '',
  };
});

export const ALL_AUDIO_FILES: DriveFile[] = [
  // PDF file - منهاج السالكين السعدي
  {
    id: 'book-menhaj-al-salikin-pdf',
    name: 'መንሀጁ ሳሊኪን.pdf',
    type: 'pdf',
    url: '', // Will be populated when accessed
  },
  // Audio files using bundled assets (50 files)
  // Sorted by sequence 36-85
  ...audioFiles,
];
`;

fs.writeFileSync(path.resolve(__dirname, '../src/constants/allAudioData.ts'), allAudioDataContent, 'utf8');
console.log('✅ Updated src/constants/allAudioData.ts');

// 4. Generate mockData.ts
const mockDataContent = `import { Category } from '../types';
import { ALL_AUDIO_FILES } from './allAudioData';

export const DRIVE_FILES = [...ALL_AUDIO_FILES];
export const ALL_FILES = DRIVE_FILES;

export const CATEGORIES: Category[] = [
  {
    id: 'menhaj-al-salikin',
    title: 'መንሀጁ ሳሊኪን - ክፍል 36-85',
    description: 'ከ 36 እስከ 85 የ ‹መንሀጁ ሳሊኪን› ደርሶች (ሸይኽ ሰዕዲ)',
    files: ALL_AUDIO_FILES,
  },
];
`;

fs.writeFileSync(path.resolve(__dirname, '../src/constants/mockData.ts'), mockDataContent, 'utf8');
console.log('✅ Updated src/constants/mockData.ts');

// 5. Generate audioDurations.ts
function getMp3ExactDuration(filePath) {
  const buf = fs.readFileSync(filePath);
  let pos = 0;
  if (buf.slice(0, 3).toString() === 'ID3') {
    const tagSize = ((buf[6] & 0x7f) << 21) | ((buf[7] & 0x7f) << 14) | ((buf[8] & 0x7f) << 7) | (buf[9] & 0x7f);
    pos = 10 + tagSize;
  }
  
  let frameCount = 0;
  let sampleRate = 44100;
  const bitrates = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
  const sampleRates = [44100, 48000, 32000];
  
  while (pos < buf.length - 4) {
    if (buf[pos] === 0xFF && (buf[pos+1] & 0xE0) === 0xE0) {
      const header = buf.readUInt32BE(pos);
      const mpegVer = (header >>> 19) & 3;
      const layer = (header >>> 17) & 3;
      const brIdx = (header >>> 12) & 0xF;
      const srIdx = (header >>> 10) & 3;
      const padding = (header >>> 9) & 1;
      
      if (mpegVer === 3 && layer === 1 && brIdx > 0 && brIdx < 15 && srIdx < 3) {
        const br = bitrates[brIdx] * 1000;
        sampleRate = sampleRates[srIdx];
        const frameLength = Math.floor((144 * br) / sampleRate) + padding;
        frameCount++;
        pos += frameLength;
        continue;
      }
    }
    pos++;
  }
  
  return Math.round((frameCount * 1152 / sampleRate) * 1000);
}

const durationLines = [];
for (let i = 36; i <= 85; i++) {
  const fullPath = path.join(audioDir, map[i]);
  const dur = getMp3ExactDuration(fullPath);
  durationLines.push(`  ${i}: ${dur},`);
}

const audioDurationsContent = `/**
 * Pre-calculated durations for audio files 36-85 (መንሀጁ ሳሊኪን)
 * These are hardcoded to show immediately without loading audio files
 */

// Duration in milliseconds for each audio file (parts 36-85)
const AUDIO_DURATIONS: Record<number, number> = {
${durationLines.join('\n')}
};

/**
 * Get the pre-calculated duration for an audio file by part number
 * Returns duration in milliseconds, or 2400000 (40m) fallback
 */
export function getAudioDuration(partNumber: number): number {
  return AUDIO_DURATIONS[partNumber] || 2400000;
}

/**
 * Format milliseconds to MM:SS format
 */
export function formatDuration(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return \`\${minutes}:\${seconds < 10 ? '0' : ''}\${seconds}\`;
}
`;

fs.writeFileSync(path.resolve(__dirname, '../src/utils/audioDurations.ts'), audioDurationsContent, 'utf8');
console.log('✅ Updated src/utils/audioDurations.ts');

// 6. Generate useLocalAssets.ts
const audioModulesLines = [];
for (let i = 36; i <= 85; i++) {
  audioModulesLines.push(`  require('../../assets/media/audio/${map[i]}'),`);
}

const useLocalAssetsContent = `import { Asset } from 'expo-asset';
import { useEffect, useState } from 'react';

// Import all local assets statically (Metro requires this)
const pdfAsset = require('../../assets/media/pdf/منهاج السالكين السعدي.pdf');

// Static imports for all audio files - መንሀጁ ሳሊኪን (sorted by number 36-85)
const audioModules = [
${audioModulesLines.join('\n')}
];

// Audio file names for mapping (sorted by number 36-85)
const audioFileNames = Array.from({ length: 50 }, (_, i) => \`መንሀጁ ሳሊኪን \${i + 36}.mp3\`);

// Sequential display names (36-85)
const displayNames = Array.from({ length: 50 }, (_, i) => \`መንሀጁ ሳሊኪን \${i + 36}\`);

// Map modules to asset info
const audioAssets = audioModules.map((asset, index) => {
  const fileName = audioFileNames[index];
  const displayName = displayNames[index];
  const partNumber = index + 36;
  return {
    id: \`audio-part-\${partNumber}\`,
    name: displayName,
    fileName: fileName,
    asset,
  };
});

interface AssetInfo {
  id: string;
  name: string;
  localUri: string | null;
  type: 'audio' | 'pdf';
}

export const useLocalAssets = () => {
  const [assets, setAssets] = useState<AssetInfo[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadAssets = async () => {
      try {
        setIsLoading(true);
        const loadedAssets: AssetInfo[] = [];

        // Load PDF - Get URI directly without downloading (it's already bundled)
        const pdfAssetObj = Asset.fromModule(pdfAsset);
        const pdfUri = pdfAssetObj.uri || pdfAssetObj.localUri;
        loadedAssets.push({
          id: 'book-menhaj-al-salikin-pdf',
          name: 'መንሀጁ ሳሊኪን.pdf',
          localUri: pdfUri,
          type: 'pdf',
        });

        // Load all audio files - Get URIs directly without downloading
        for (const audio of audioAssets) {
          const assetObj = Asset.fromModule(audio.asset);
          const audioUri = assetObj.uri || assetObj.localUri;
          loadedAssets.push({
            id: audio.id,
            name: audio.name,
            localUri: audioUri,
            type: 'audio',
          });
        }

        setAssets(loadedAssets);
        console.log(\`✅ Loaded \${loadedAssets.length} local assets instantly (1 PDF + \${audioAssets.length} audio files)\`);
      } catch (error) {
        console.error('Error loading local assets:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadAssets();
  }, []);

  const getAssetUri = (name: string) => {
    const asset = assets.find(a => a.name === name);
    return asset?.localUri || null;
  };

  const getPdfUri = () => {
    const pdfAsset = assets.find(a => a.type === 'pdf');
    return pdfAsset?.localUri || null;
  };

  return {
    assets,
    isLoading,
    getAssetUri,
    getPdfUri,
    audioCount: audioAssets.length,
    hasPdf: true,
  };
};
`;

fs.writeFileSync(path.resolve(__dirname, '../src/utils/useLocalAssets.ts'), useLocalAssetsContent, 'utf8');
console.log('✅ Updated src/utils/useLocalAssets.ts');
