import { Asset } from 'expo-asset';

// Import Quran Mushaf PDF statically
const pdfAssets: Record<string, any> = {
  quran: require('../../assets/media/pdf/القرآن - اللغة العربية (كبير) Arabic-compressed (1) (1).pdf'),
};

// Import audio files statically - Qaria Asma Huda (153 lessons)
const audioAssets: Record<string, any> = {
  quran_001: require('../../assets/media/audio/Tajwid_AH2005-P01-L001_Al-Fatihah_1-7.mp3'),
  quran_002: require('../../assets/media/audio/Tajwid_AH2005-P01-L002_Al-Baqarah_1-5.mp3'),
  quran_003: require('../../assets/media/audio/Tajwid_AH2005-P01-L003_Al-Baqarah_6-7.mp3'),
  quran_004: require('../../assets/media/audio/Tajwid_AH2005-P01-L004_Al-Baqarah_8-16.mp3'),
  quran_005: require('../../assets/media/audio/Tajwid_AH2005-P01-L005_Al-Baqarah_17-20.mp3'),
  quran_006: require('../../assets/media/audio/Tajwid_AH2005-P01-L006_Al-Baqarah_21-25.mp3'),
  quran_007: require('../../assets/media/audio/Tajwid_AH2005-P01-L007_Al-Baqarah_26-29.mp3'),
  quran_008: require('../../assets/media/audio/Tajwid_AH2005-P01-L008_Al-Baqarah_30-39.mp3'),
  quran_009: require('../../assets/media/audio/Tajwid_AH2005-P01-L009_Al-Baqarah_40-48.mp3'),
  quran_010: require('../../assets/media/audio/Tajwid_AH2005-P01-L010_Al-Baqarah_49-59.mp3'),
  quran_011: require('../../assets/media/audio/Tajwid_AH2005-P01-L011_Al-Baqarah_60-62.mp3'),
  quran_012: require('../../assets/media/audio/Tajwid_AH2005-P01-L012_Al-Baqarah_63-73.mp3'),
  quran_013: require('../../assets/media/audio/Tajwid_AH2005-P01-L013_Al-Baqarah_74-82.mp3'),
  quran_014: require('../../assets/media/audio/Tajwid_AH2005-P01-L014_Al-Baqarah_83-91.mp3'),
  quran_015: require('../../assets/media/audio/Tajwid_AH2005-P01-L015_Al-Baqarah_92-103.mp3'),
  quran_016: require('../../assets/media/audio/Tajwid_AH2005-P01-L016_Al-Baqarah_104-112.mp3'),
  quran_017: require('../../assets/media/audio/Tajwid_AH2005-P01-L017_Al-Baqarah_113-121.mp3'),
  quran_018: require('../../assets/media/audio/Tajwid_AH2005-P01-L018_Al-Baqarah_122-129.mp3'),
  quran_019: require('../../assets/media/audio/Tajwid_AH2005-P01-L019_Al-Baqarah_130-141.mp3'),
  quran_020: require('../../assets/media/audio/Tajwid_AH2005-P02-L020_Al-Baqarah_142-152.mp3'),
  quran_021: require('../../assets/media/audio/Tajwid_AH2005-P02-L021_Al-Baqarah_153-162.mp3'),
  quran_022: require('../../assets/media/audio/Tajwid_AH2005-P02-L022_Al-Baqarah_163-171.mp3'),
  quran_023: require('../../assets/media/audio/Tajwid_AH2005-P02-L023_Al-Baqarah_172-176.mp3'),
  quran_024: require('../../assets/media/audio/Tajwid_AH2005-P02-L024_Al-Baqarah_177-182.mp3'),
  quran_025: require('../../assets/media/audio/Tajwid_AH2005-P02-L025_Al-Baqarah_183-188.mp3'),
  quran_026: require('../../assets/media/audio/Tajwid_AH2005-P02-L026_Al-Baqarah_189-196.mp3'),
  quran_027: require('../../assets/media/audio/Tajwid_AH2005-P02-L027_Al-Baqarah_197-203.mp3'),
  quran_028: require('../../assets/media/audio/Tajwid_AH2005-P02-L028_Al-Baqarah_204-214.mp3'),
  quran_029: require('../../assets/media/audio/Tajwid_AH2005-P02-L029_Al-Baqarah_215-220.mp3'),
  quran_030: require('../../assets/media/audio/Tajwid_AH2005-P02-L030_Al-Baqarah_221-228.mp3'),
  quran_031: require('../../assets/media/audio/Tajwid_AH2005-P02-L031_Al-Baqarah_229-233.mp3'),
  quran_032: require('../../assets/media/audio/Tajwid_AH2005-P02-L032_Al-Baqarah_234-242.mp3'),
  quran_033: require('../../assets/media/audio/Tajwid_AH2005-P02-L033_Al-Baqarah_243-252.mp3'),
  quran_034: require('../../assets/media/audio/Tajwid_AH2005-P03-L034_Al-Baqarah_253-260.mp3'),
  quran_035: require('../../assets/media/audio/Tajwid_AH2005-P03-L035_Al-Baqarah_261-266.mp3'),
  quran_036: require('../../assets/media/audio/Tajwid_AH2005-P03-L036_Al-Baqarah_267-274.mp3'),
  quran_037: require('../../assets/media/audio/Tajwid_AH2005-P03-L037_Al-Baqarah_275-281.mp3'),
  quran_038: require('../../assets/media/audio/Tajwid_AH2005-P03-L038_Al-Baqarah_282-283.mp3'),
  quran_039: require('../../assets/media/audio/Tajwid_AH2005-P03-L039_Al-Baqarah_284-286.mp3'),
  quran_040: require('../../assets/media/audio/Tajwid_AH2005-P03-L040_Al-Imran_1-13.mp3'),
  quran_041: require('../../assets/media/audio/Tajwid_AH2005-P03-L041_Al-Imran_14-22.mp3'),
  quran_042: require('../../assets/media/audio/Tajwid_AH2005-P03-L042_Al-Imran_23-32.mp3'),
  quran_043: require('../../assets/media/audio/Tajwid_AH2005-P03-L043_Al-Imran_33-44.mp3'),
  quran_044: require('../../assets/media/audio/Tajwid_AH2005-P03-L044_Al-Imran_45-63.mp3'),
  quran_045: require('../../assets/media/audio/Tajwid_AH2005-P03-L045_Al-Imran_64-77.mp3'),
  quran_046: require('../../assets/media/audio/Tajwid_AH2005-P03-L046_Al-Imran_78-91.mp3'),
  quran_047: require('../../assets/media/audio/Tajwid_AH2005-P04-L047_Al-Imran_92-109.mp3'),
  quran_048: require('../../assets/media/audio/Tajwid_AH2005-P04-L048_Al-Imran_110-120.mp3'),
  quran_049: require('../../assets/media/audio/Tajwid_AH2005-P04-L049_Al-Imran_121-143.mp3'),
  quran_050: require('../../assets/media/audio/Tajwid_AH2005-P04-L050_Al-Imran_144-155.mp3'),
  quran_051: require('../../assets/media/audio/Tajwid_AH2005-P04-L051_Al-Imran_156-168.mp3'),
  quran_052: require('../../assets/media/audio/Tajwid_AH2005-P04-L052_Al-Imran_169-185.mp3'),
  quran_053: require('../../assets/media/audio/Tajwid_AH2005-P04-L053_Al-Imran_186-200.mp3'),
  quran_054: require('../../assets/media/audio/Tajwid_AH2005-P04-L054_An-Nisa_1-6.mp3'),
  quran_055: require('../../assets/media/audio/Tajwid_AH2005-P04-L055_An-Nisa_7-14.mp3'),
  quran_056: require('../../assets/media/audio/Tajwid_AH2005-P04-L056_An-Nisa_15-25.mp3'),
  quran_057: require('../../assets/media/audio/Tajwid_AH2005-P05-L057_An-Nisa_26-35.mp3'),
  quran_058: require('../../assets/media/audio/Tajwid_AH2005-P05-L058_An-Nisa_36-50.mp3'),
  quran_059: require('../../assets/media/audio/Tajwid_AH2005-P05-L059_An-Nisa_51-70.mp3'),
  quran_060: require('../../assets/media/audio/Tajwid_AH2005-P05-L060_An-Nisa_71-85.mp3'),
  quran_061: require('../../assets/media/audio/Tajwid_AH2005-P05-L061_An-Nisa_86-93.mp3'),
  quran_062: require('../../assets/media/audio/Tajwid_AH2005-P05-L062_An-Nisa_94-104.mp3'),
  quran_063: require('../../assets/media/audio/Tajwid_AH2005-P05-L063_An-Nisa_105-122.mp3'),
  quran_064: require('../../assets/media/audio/Tajwid_AH2005-P05-L064_An-Nisa_123-134.mp3'),
  quran_065: require('../../assets/media/audio/Tajwid_AH2005-P05-L065_An-Nisa_135-147.mp3'),
  quran_066: require('../../assets/media/audio/Tajwid_AH2005-P06-L066_An-Nisa_148-162.mp3'),
  quran_067: require('../../assets/media/audio/Tajwid_AH2005-P06-L067_An-Nisa_163-176.mp3'),
  quran_068: require('../../assets/media/audio/Tajwid_AH2005-P06-L068_Al-Maidah_1-5.mp3'),
  quran_069: require('../../assets/media/audio/Tajwid_AH2005-P06-L069_Al-Maidah_6-14.mp3'),
  quran_070: require('../../assets/media/audio/Tajwid_AH2005-P06-L070_Al-Maidah_15-26.mp3'),
  quran_071: require('../../assets/media/audio/Tajwid_AH2005-P06-L071_Al-Maidah_27-40.mp3'),
  quran_072: require('../../assets/media/audio/Tajwid_AH2005-P06-L072_Al-Maidah_41-50.mp3'),
  quran_073: require('../../assets/media/audio/Tajwid_AH2005-P06-L073_Al-Maidah_51-66.mp3'),
  quran_074: require('../../assets/media/audio/Tajwid_AH2005-P06-L074_Al-Maidah_67-82.mp3'),
  quran_075: require('../../assets/media/audio/Tajwid_AH2005-P07-L075_Al-Maidah_83-93.mp3'),
  quran_076: require('../../assets/media/audio/Tajwid_AH2005-P07-L076_Al-Maidah_94-108.mp3'),
  quran_077: require('../../assets/media/audio/Tajwid_AH2005-P07-L077_Al-Maidah_109-120.mp3'),
  quran_078: require('../../assets/media/audio/Tajwid_AH2005-P07-L078_Al-Anam_1-19.mp3'),
  quran_079: require('../../assets/media/audio/Tajwid_AH2005-P07-L079_Al-Anam_20-39.mp3'),
  quran_080: require('../../assets/media/audio/Tajwid_AH2005-P07-L080_Al-Anam_40-59.mp3'),
  quran_081: require('../../assets/media/audio/Tajwid_AH2005-P07-L081_Al-Anam_60-73.mp3'),
  quran_082: require('../../assets/media/audio/Tajwid_AH2005-P07-L082_Al-Anam_74-92.mp3'),
  quran_083: require('../../assets/media/audio/Tajwid_AH2005-P07-L083_Al-Anam_93-110.mp3'),
  quran_084: require('../../assets/media/audio/Tajwid_AH2005-P08-L084_Al-Anam_111-127.mp3'),
  quran_085: require('../../assets/media/audio/Tajwid_AH2005-P08-L085_Al-Anam_128-140.mp3'),
  quran_086: require('../../assets/media/audio/Tajwid_AH2005-P08-L086_Al-Anam_141-150.mp3'),
  quran_087: require('../../assets/media/audio/Tajwid_AH2005-P08-L087_Al-Anam_151-165.mp3'),
  quran_088: require('../../assets/media/audio/Tajwid_AH2005-P08-L088_Al-Araf_1-25.mp3'),
  quran_089: require('../../assets/media/audio/Tajwid_AH2005-P08-L089_Al-Araf_26-39.mp3'),
  quran_090: require('../../assets/media/audio/Tajwid_AH2005-P08-L090_Al-Araf_40-53.mp3'),
  quran_091: require('../../assets/media/audio/Tajwid_AH2005-P08-L091_Al-Araf_54-72.mp3'),
  quran_092: require('../../assets/media/audio/Tajwid_AH2005-P08-L092_Al-Araf_73-102.mp3'),
  quran_093: require('../../assets/media/audio/Tajwid_AH2005-P09-L093_Al-Araf_103-137.mp3'),
  quran_094: require('../../assets/media/audio/Tajwid_AH2005-P09-L094_Al-Araf_138-154.mp3'),
  quran_095: require('../../assets/media/audio/Tajwid_AH2005-P09-L095_Al-Araf_155-168.mp3'),
  quran_096: require('../../assets/media/audio/Tajwid_AH2005-P09-L096_Al-Araf_169-187.mp3'),
  quran_097: require('../../assets/media/audio/Tajwid_AH2005-P09-L097_Al-Araf_188-206.mp3'),
  quran_098: require('../../assets/media/audio/Tajwid_AH2005-P09-L098_Al-Anfal_1-19.mp3'),
  quran_099: require('../../assets/media/audio/Tajwid_AH2005-P09-L099_Al-Anfal_20-40.mp3'),
  quran_100: require('../../assets/media/audio/Tajwid_AH2005-P10-L100_Al-Anfal_41-58.mp3'),
  quran_101: require('../../assets/media/audio/Tajwid_AH2005-P10-L101_Al-Anfal_59-75.mp3'),
  quran_102: require('../../assets/media/audio/Tajwid_AH2005-P10-L102_At-Taubah_1-15.mp3'),
  quran_103: require('../../assets/media/audio/Tajwid_AH2005-P10-L103_At-Taubah_16-28.mp3'),
  quran_104: require('../../assets/media/audio/Tajwid_AH2005-P10-L104_At-Taubah_29-37.mp3'),
  quran_105: require('../../assets/media/audio/Tajwid_AH2005-P10-L105_At-Taubah_38-52.mp3'),
  quran_106: require('../../assets/media/audio/Tajwid_AH2005-P10-L106_At-Taubah_53-63.mp3'),
  quran_107: require('../../assets/media/audio/Tajwid_AH2005-P10-L107_At-Taubah_64-74.mp3'),
  quran_108: require('../../assets/media/audio/Tajwid_AH2005-P10-L108_At-Taubah_75-93.mp3'),
  quran_109: require('../../assets/media/audio/Tajwid_AH2005-P11-L109_At-Taubah_94-106.mp3'),
  quran_112: require('../../assets/media/audio/Tajwid_AH2005-P11-L112_Yunus_1-20.mp3'),
  quran_113: require('../../assets/media/audio/Tajwid_AH2005-P11-L113_Yunus_21-30.mp3'),
  quran_114: require('../../assets/media/audio/Tajwid_AH2005-P11-L114_Yunus_31-53.mp3'),
  quran_115: require('../../assets/media/audio/Tajwid_AH2005-P11-L115_Yunus_54-74.mp3'),
  quran_116: require('../../assets/media/audio/Tajwid_AH2005-P11-L116_Yunus_75-109.mp3'),
  quran_117: require('../../assets/media/audio/Tajwid_AH2005-P12-L117_Hud_1-24.mp3'),
  quran_118: require('../../assets/media/audio/Tajwid_AH2005-P12-L118_Hud_25-49.mp3'),
  quran_119: require('../../assets/media/audio/Tajwid_AH2005-P12-L119_Hud_50-83.mp3'),
  quran_120: require('../../assets/media/audio/Tajwid_AH2005-P12-L120_Hud_84-101.mp3'),
  quran_121: require('../../assets/media/audio/Tajwid_AH2005-P12-L121_Hud_102-123.mp3'),
  quran_122: require('../../assets/media/audio/Tajwid_AH2005-P12-L122_Yusuf_1-18.mp3'),
  quran_123: require('../../assets/media/audio/Tajwid_AH2005-P12-L123_Yusuf_19-35.mp3'),
  quran_124: require('../../assets/media/audio/Tajwid_AH2005-P12-L124_Yusuf_36-57.mp3'),
  quran_125: require('../../assets/media/audio/Tajwid_AH2005-P13-L125_Yusuf_58-87.mp3'),
  quran_126: require('../../assets/media/audio/Tajwid_AH2005-P13-L126_Yusuf_88-111.mp3'),
  quran_127: require('../../assets/media/audio/Tajwid_AH2005-P13-L127_Ar-Rad_1-18.mp3'),
  quran_128: require('../../assets/media/audio/Tajwid_AH2005-P13-L128_Ar-Rad_19-43.mp3'),
  quran_129: require('../../assets/media/audio/Tajwid_AH2005-P13-L129_Ibrahim_1-17.mp3'),
  quran_130: require('../../assets/media/audio/Tajwid_AH2005-P13-L130_Ibrahim_18-34.mp3'),
  quran_131: require('../../assets/media/audio/Tajwid_AH2005-P13-L131_Ibrahim_35-52.mp3'),
  quran_132: require('../../assets/media/audio/Tajwid_AH2005-P14-L132_Al-Hijr_1-50.mp3'),
  quran_133: require('../../assets/media/audio/Tajwid_AH2005-P14-L133_Al-Hijr_51-99.mp3'),
  quran_134: require('../../assets/media/audio/Tajwid_AH2005-P14-L134_An-Nahl_1-21.mp3'),
  quran_135: require('../../assets/media/audio/Tajwid_AH2005-P14-L135_An-Nahl_22-40.mp3'),
  quran_136: require('../../assets/media/audio/Tajwid_AH2005-P14-L136_An-Nahl_41-64.mp3'),
  quran_137: require('../../assets/media/audio/Tajwid_AH2005-P14-L137_An-Nahl_65-79.mp3'),
  quran_138: require('../../assets/media/audio/Tajwid_AH2005-P14-L138_An-Nahl_80-95.mp3'),
  quran_139: require('../../assets/media/audio/Tajwid_AH2005-P14-L139_An-Nahl_96-113.mp3'),
  quran_140: require('../../assets/media/audio/Tajwid_AH2005-P14-L140_An-Nahl_114-128.mp3'),
  quran_141: require('../../assets/media/audio/Tajwid_AH2005-P15-L141_Al-Isra_1-10.mp3'),
  quran_142: require('../../assets/media/audio/Tajwid_AH2005-P15-L142_Al-Isra_11-22.mp3'),
  quran_143: require('../../assets/media/audio/Tajwid_AH2005-P15-L143_Al-Isra_23-39.mp3'),
  quran_144: require('../../assets/media/audio/Tajwid_AH2005-P15-L144_Al-Isra_40-60.mp3'),
  quran_145: require('../../assets/media/audio/Tajwid_AH2005-P15-L145_Al-Isra_61-65.mp3'),
  quran_146: require('../../assets/media/audio/Tajwid_AH2005-P15-L146_Al-Isra_66-77.mp3'),
  quran_147: require('../../assets/media/audio/Tajwid_AH2005-P15-L147_Al-Isra_78-93.mp3'),
  quran_148: require('../../assets/media/audio/Tajwid_AH2005-P15-L148_Al-Isra_94-111.mp3'),
  quran_149: require('../../assets/media/audio/Tajwid_AH2005-P15-L149_Al-Kahf_1-8.mp3'),
  quran_150: require('../../assets/media/audio/Tajwid_AH2005-P15-L150_Al-Kahf_9-26.mp3'),
  quran_151: require('../../assets/media/audio/Tajwid_AH2005-P15-L151_Al-Kahf_27-44.mp3'),
  quran_152: require('../../assets/media/audio/Tajwid_AH2005-P15-L152_Al-Kahf_45-59.mp3'),
  quran_153: require('../../assets/media/audio/Tajwid_AH2005-P15-L153_Al-Kahf_60-82.mp3'),
  quran_154: require('../../assets/media/audio/Tajwid_AH2005-P16-L154_Al-Kahf_83-99.mp3'),
  quran_155: require('../../assets/media/audio/Tajwid_AH2005-P16-L155_Al-Kahf_100-110.mp3'),
};
const audioAssetsList = Object.values(audioAssets);

function resolveAudioModule(keyOrNumber: string | number): any {
  if (typeof keyOrNumber === 'string' && audioAssets[keyOrNumber]) {
    return audioAssets[keyOrNumber];
  }
  const num = typeof keyOrNumber === 'number'
    ? keyOrNumber
    : parseInt(String(keyOrNumber).replace(/\D/g, ''), 10);
  if (!isNaN(num)) {
    const padded = String(num).padStart(3, '0');
    return audioAssets['quran_' + padded] || audioAssets['quran_' + num];
  }
  return undefined;
}

export async function getAudioUri(keyOrNumber: string | number): Promise<string> {
  const asset = resolveAudioModule(keyOrNumber);
  if (!asset) {
    console.warn(`Audio part ${keyOrNumber} is out of range`);
    return '';
  }
  try {
    const assetObj = Asset.fromModule(asset);
    if (!assetObj.downloaded) {
      await assetObj.downloadAsync();
    }
    return assetObj.localUri || assetObj.uri || '';
  } catch (error) {
    console.error(`Error loading audio ${keyOrNumber}:`, error);
    return '';
  }
}

export function getAudioUriSync(keyOrNumber: string | number): string {
  const asset = resolveAudioModule(keyOrNumber);
  if (!asset) {
    console.warn(`Audio part ${keyOrNumber} is out of range`);
    return '';
  }
  const assetObj = Asset.fromModule(asset);
  return assetObj.localUri || assetObj.uri || '';
}

export async function getPdfUri(pdfKey: string = 'quran'): Promise<string> {
  const asset = pdfAssets[pdfKey] || pdfAssets.quran;
  try {
    const assetObj = Asset.fromModule(asset);
    if (!assetObj.downloaded) {
      await assetObj.downloadAsync();
    }
    return assetObj.localUri || assetObj.uri || '';
  } catch (error) {
    console.error(`Error loading PDF ${pdfKey}:`, error);
    return '';
  }
}

export function getPdfUriSync(pdfKey: string = 'quran'): string {
  const asset = pdfAssets[pdfKey] || pdfAssets.quran;
  const assetObj = Asset.fromModule(asset);
  return assetObj.localUri || assetObj.uri || '';
}

export async function preloadAllAssets(): Promise<void> {
  try {
    console.log('Preloading essential assets...');
    for (const key of Object.keys(pdfAssets)) {
      const pdfAssetObj = Asset.fromModule(pdfAssets[key]);
      if (!pdfAssetObj.downloaded) {
        await pdfAssetObj.downloadAsync();
      }
    }
    console.log('✅ PDF assets preloaded successfully');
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
