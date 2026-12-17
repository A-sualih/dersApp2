const fs = require('fs');
const path = require('path');

const audioDir = path.resolve(__dirname, '../assets/media/audio');
const files = fs.readdirSync(audioDir);

function parseLessonNum(filename) {
  const m = filename.match(/(?:الاعتقاد|الاعتقد)\s*(\d+)/i);
  if (m) return parseInt(m[1], 10);
  return null;
}

const map = {};
files.forEach(f => {
  const num = parseLessonNum(f);
  if (num !== null) map[num] = f;
});

for (let i = 1; i <= 30; i++) {
  if (!map[i]) throw new Error('Missing lesson ' + i);
}

// 1. Generate bundledAssets.ts
const audioLines = [];
for (let i = 1; i <= 30; i++) {
  audioLines.push(`  ${i}: require('../../assets/media/audio/${map[i]}'),`);
}

const bundledAssetsContent = `import { Asset } from 'expo-asset';

// Import PDF - لمعة الاعتقاد
const pdfAsset = require('../../assets/media/pdf/Lu (2).pdf');

// Import audio files (30 files) - لمعة الاعتقاد (sorted by number 1-30)
const audioAssets: Record<number, any> = {
${audioLines.join('\n')}
};

const audioAssetsList = Object.values(audioAssets);

/**
 * Get the URI for a bundled audio file by part number (1-30)
 * In production builds, ensures the asset is downloaded before returning URI
 */
export async function getAudioUri(partNumber: number): Promise<string> {
  const asset = audioAssets[partNumber];

  if (!asset) {
    console.warn(\`Audio part \${partNumber} is out of range (1-30)\`);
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
    console.warn(\`Audio part \${partNumber} is out of range (1-30)\`);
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
 * Preload essential assets at app startup safely
 */
export async function preloadAllAssets(): Promise<void> {
  try {
    console.log('Preloading essential assets...');

    // Preload PDF safely
    const pdfAssetObj = Asset.fromModule(pdfAsset);
    if (!pdfAssetObj.downloaded) {
      await pdfAssetObj.downloadAsync();
    }

    console.log('✅ PDF asset preloaded successfully');
  } catch (error) {
    console.warn('Non-fatal error preloading assets:', error);
  }
}

/**
 * Get all audio URIs (1-30) - returns empty strings until assets are loaded
 */
export function getAllAudioUrisSync(): string[] {
  return audioAssetsList.map((asset) => {
    const assetObj = Asset.fromModule(asset);
    return assetObj.localUri || assetObj.uri || '';
  });
}
`;

fs.writeFileSync(path.resolve(__dirname, '../src/constants/bundledAssets.ts'), bundledAssetsContent, 'utf8');
console.log('✅ Generated src/constants/bundledAssets.ts');

// 2. Generate useLocalAssets.ts
const audioModuleLines = [];
for (let i = 1; i <= 30; i++) {
  audioModuleLines.push(`  require('../../assets/media/audio/${map[i]}'),`);
}

const useLocalAssetsContent = `import { Asset } from 'expo-asset';
import { useEffect, useState } from 'react';

// Import all local assets statically (Metro requires this)
const pdfAsset = require('../../assets/media/pdf/Lu (2).pdf');

// Static imports for all audio files - ሉምዐቱል ኢዕቲቃድ (sorted by number 1-30)
const audioModules = [
${audioModuleLines.join('\n')}
];

// Audio file names for mapping (sorted by number 1-30)
const audioFileNames = Array.from({ length: 30 }, (_, i) => \`ሉምዐቱል ኢዕቲቃድ \${i + 1}.mp3\`);

// Sequential display names (1-30)
const displayNames = Array.from({ length: 30 }, (_, i) => \`ሉምዐቱል ኢዕቲቃድ \${i + 1}\`);

// Map modules to asset info
const audioAssets = audioModules.map((asset, index) => {
  const fileName = audioFileNames[index];
  const displayName = displayNames[index];
  const partNumber = index + 1;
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

        // Load PDF - Get URI directly without downloading
        const pdfAssetObj = Asset.fromModule(pdfAsset);
        const pdfUri = pdfAssetObj.uri || pdfAssetObj.localUri;
        loadedAssets.push({
          id: 'book-lumat-al-itiqad-pdf',
          name: 'ሉምዐቱል ኢዕቲቃድ.pdf',
          localUri: pdfUri,
          type: 'pdf',
        });

        // Load all audio files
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
console.log('✅ Generated src/utils/useLocalAssets.ts');
