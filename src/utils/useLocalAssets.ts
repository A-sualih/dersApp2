import { Asset } from 'expo-asset';
import { useEffect, useState } from 'react';

// Import all local assets statically (Metro requires this)
const pdfAsset = require('../../assets/media/pdf/عقيدة_أهل_السنة_والجماعة_ابن_عثيمين_1.pdf');

// Static imports for all audio files - አልሙእተቀዱ ሶሂህወልጀማዐህ (ክፍል 1-21)
const audioModules = [
  require('../../assets/media/audio/1 عقيدة_أهل_السنة_والجماعة_-converted.mp3'),
  require('../../assets/media/audio/بأ_خينا_أبى_فيصل_أحمد_أول_حفظه_الله_4-converted.mp3'),
  require('../../assets/media/audio/3 عقيدة_أهل_السنة_والجماعة_-converted.mp3'),
  require('../../assets/media/audio/عقيدة اهل السنة  والجما عة 4️⃣-converted.mp3'),
  require('../../assets/media/audio/عقيد ة  أهل السنة   والجما   عة 5️⃣-converted.mp3'),
  require('../../assets/media/audio/عقيدة أهل السنة والجما عة   6️⃣-converted.mp3'),
  require('../../assets/media/audio/عقيدة  أهل السنة  والجما  عة 7️⃣-converted.mp3'),
  require('../../assets/media/audio/عقيدة اهل السنة والجما عة8️⃣-converted.mp3'),
  require('../../assets/media/audio/عقيدة  اهل السنة ولجما عة9️⃣-converted.mp3'),
  require('../../assets/media/audio/عقيدة_اهل_السنة_ولجما_عة1️⃣0️⃣-converted.mp3'),
  require('../../assets/media/audio/1️⃣1️⃣-converted.mp3'),
  require('../../assets/media/audio/عقيدة اهل السنة والجما عة1️⃣2️⃣-converted.mp3'),
  require('../../assets/media/audio/عقيدة اهل السنة ولجما عة1️⃣3️⃣-converted.mp3'),
  require('../../assets/media/audio/عقيدة_اهل_السنة_والجما_عة1️⃣4️⃣-converted.mp3'),
  require('../../assets/media/audio/عقيدة_اهل_السنة_والجما_عة1️⃣5️⃣_-converted.mp3'),
  require('../../assets/media/audio/عقيدة_اهل_السنة_والجما_عة1️⃣6️⃣-converted.mp3'),
  require('../../assets/media/audio/عقيدة_اهل_السنة_والجما_عة1️⃣7️⃣-converted.mp3'),
  require('../../assets/media/audio/عقيدة_اهل_السنة_والجما_عة1️⃣8️⃣-converted.mp3'),
  require('../../assets/media/audio/عقيدة_اهل_السنة_والجما_عة_1️⃣9️⃣-converted.mp3'),
  require('../../assets/media/audio/عقيدة اهل السنة والجما عة2️⃣0️⃣-converted.mp3'),
  require('../../assets/media/audio/عقدة اهل السنة والجما عة 2️⃣1️⃣.mp3'),
];

const PART_NUMBERS = Array.from({ length: 21 }, (_, i) => i + 1);

// Audio file names for mapping
const audioFileNames = PART_NUMBERS.map(n => `አልሙእተቀዱ ሶሂህ${n}.mp3`);

// Sequential display names
const displayNames = PART_NUMBERS.map(n => `አልሙእተቀዱ ሶሂህ${n}`);

// Map modules to asset info
const audioAssets = audioModules.map((asset, index) => {
  const partNumber = PART_NUMBERS[index];
  const fileName = audioFileNames[index];
  const displayName = displayNames[index];
  return {
    id: `audio-part-${partNumber}`,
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
          id: 'book-almueteqedusohih-pdf',
          name: 'አልሙእተቀዱ ሶሂህወልጀማዐህ.pdf',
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
        console.log(`✅ Loaded ${loadedAssets.length} local assets instantly (1 PDF + ${audioAssets.length} audio files)`);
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
  };
};
