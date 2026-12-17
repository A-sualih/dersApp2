import { Asset } from 'expo-asset';

// Import PDF statically for 100% offline playback
const pdfAssets: Record<string, any> = {
  jahiliyyah: require('../../assets/media/شرح مسائل  الجاهلية/شرح مسائل الجاهلية - الفوزان 334.pdf'),
};

// Import audio files statically (71 offline lessons)
const audioAssets: Record<string, any> = {
  jahiliyyah_71: require('../../assets/media/شرح مسائل  الجاهلية/record (71).mp3'),
  jahiliyyah_72: require('../../assets/media/شرح مسائل  الجاهلية/record (72).mp3'),
  jahiliyyah_73: require('../../assets/media/شرح مسائل  الجاهلية/record (73).mp3'),
  jahiliyyah_74: require('../../assets/media/شرح مسائل  الجاهلية/record (74).mp3'),
  jahiliyyah_75: require('../../assets/media/شرح مسائل  الجاهلية/record (75).mp3'),
  jahiliyyah_76: require('../../assets/media/شرح مسائل  الجاهلية/record (76).mp3'),
  jahiliyyah_77: require('../../assets/media/شرح مسائل  الجاهلية/record (77).mp3'),
  jahiliyyah_78: require('../../assets/media/شرح مسائل  الجاهلية/record (78).mp3'),
  jahiliyyah_79: require('../../assets/media/شرح مسائل  الجاهلية/record (79).mp3'),
  jahiliyyah_80: require('../../assets/media/شرح مسائل  الجاهلية/record (80).mp3'),
  jahiliyyah_81: require('../../assets/media/شرح مسائل  الجاهلية/record (81).mp3'),
  jahiliyyah_82: require('../../assets/media/شرح مسائل  الجاهلية/record (82).mp3'),
  jahiliyyah_83: require('../../assets/media/شرح مسائل  الجاهلية/record (83).mp3'),
  jahiliyyah_84: require('../../assets/media/شرح مسائل  الجاهلية/record (84).mp3'),
  jahiliyyah_85: require('../../assets/media/شرح مسائل  الجاهلية/record (85).mp3'),
  jahiliyyah_86: require('../../assets/media/شرح مسائل  الجاهلية/record (86).mp3'),
  jahiliyyah_87: require('../../assets/media/شرح مسائل  الجاهلية/record (87).mp3'),
  jahiliyyah_88: require('../../assets/media/شرح مسائل  الجاهلية/record (88).mp3'),
  jahiliyyah_89: require('../../assets/media/شرح مسائل  الجاهلية/record (89).mp3'),
  jahiliyyah_90: require('../../assets/media/شرح مسائل  الجاهلية/record (90).mp3'),
  jahiliyyah_91: require('../../assets/media/شرح مسائل  الجاهلية/record (91).mp3'),
  jahiliyyah_92: require('../../assets/media/شرح مسائل  الجاهلية/record (92).mp3'),
  jahiliyyah_93: require('../../assets/media/شرح مسائل  الجاهلية/record (93).mp3'),
  jahiliyyah_94: require('../../assets/media/شرح مسائل  الجاهلية/record (94).mp3'),
  jahiliyyah_95: require('../../assets/media/شرح مسائل  الجاهلية/record (95).mp3'),
  jahiliyyah_96: require('../../assets/media/شرح مسائل  الجاهلية/record (96).mp3'),
  jahiliyyah_97: require('../../assets/media/شرح مسائل  الجاهلية/record (97).mp3'),
  jahiliyyah_98: require('../../assets/media/شرح مسائل  الجاهلية/record (98).mp3'),
  jahiliyyah_99: require('../../assets/media/شرح مسائل  الجاهلية/record (99).mp3'),
  jahiliyyah_100: require('../../assets/media/شرح مسائل  الجاهلية/record (100).mp3'),
  jahiliyyah_101: require('../../assets/media/شرح مسائل  الجاهلية/record (101).mp3'),
  jahiliyyah_102: require('../../assets/media/شرح مسائل  الجاهلية/record (102).mp3'),
  jahiliyyah_103: require('../../assets/media/شرح مسائل  الجاهلية/record (103).mp3'),
  jahiliyyah_104: require('../../assets/media/شرح مسائل  الجاهلية/record (104).mp3'),
  jahiliyyah_105: require('../../assets/media/شرح مسائل  الجاهلية/record (105).mp3'),
  jahiliyyah_106: require('../../assets/media/شرح مسائل  الجاهلية/record (106).mp3'),
  jahiliyyah_107: require('../../assets/media/شرح مسائل  الجاهلية/record (107).mp3'),
  jahiliyyah_108: require('../../assets/media/شرح مسائل  الجاهلية/record (108).mp3'),
  jahiliyyah_109: require('../../assets/media/شرح مسائل  الجاهلية/record (109).mp3'),
  jahiliyyah_110: require('../../assets/media/شرح مسائل  الجاهلية/record (110).mp3'),
  jahiliyyah_111: require('../../assets/media/شرح مسائل  الجاهلية/record (111).mp3'),
  jahiliyyah_112: require('../../assets/media/شرح مسائل  الجاهلية/record (112).mp3'),
  jahiliyyah_113: require('../../assets/media/شرح مسائل  الجاهلية/record (113).mp3'),
  jahiliyyah_114: require('../../assets/media/شرح مسائل  الجاهلية/record (114).mp3'),
  jahiliyyah_115: require('../../assets/media/شرح مسائل  الجاهلية/record (115).mp3'),
  jahiliyyah_116: require('../../assets/media/شرح مسائل  الجاهلية/record (116).mp3'),
  jahiliyyah_117: require('../../assets/media/شرح مسائل  الجاهلية/record (117).mp3'),
  jahiliyyah_118: require('../../assets/media/شرح مسائل  الجاهلية/record (118).mp3'),
  jahiliyyah_119: require('../../assets/media/شرح مسائل  الجاهلية/record (119).mp3'),
  jahiliyyah_120: require('../../assets/media/شرح مسائل  الجاهلية/record (120).mp3'),
  jahiliyyah_121: require('../../assets/media/شرح مسائل  الجاهلية/record (121).mp3'),
  jahiliyyah_122: require('../../assets/media/شرح مسائل  الجاهلية/record (122).mp3'),
  jahiliyyah_123: require('../../assets/media/شرح مسائل  الجاهلية/record (123).mp3'),
  jahiliyyah_124: require('../../assets/media/شرح مسائل  الجاهلية/record (124).mp3'),
  jahiliyyah_125: require('../../assets/media/شرح مسائل  الجاهلية/record (125).mp3'),
  jahiliyyah_126: require('../../assets/media/شرح مسائل  الجاهلية/record (126).mp3'),
  jahiliyyah_127: require('../../assets/media/شرح مسائل  الجاهلية/record (127).mp3'),
  jahiliyyah_128: require('../../assets/media/شرح مسائل  الجاهلية/record (128).mp3'),
  jahiliyyah_129: require('../../assets/media/شرح مسائل  الجاهلية/record (129).mp3'),
  jahiliyyah_130: require('../../assets/media/شرح مسائل  الجاهلية/record (130).mp3'),
  jahiliyyah_131: require('../../assets/media/شرح مسائل  الجاهلية/record (131).mp3'),
  jahiliyyah_132: require('../../assets/media/شرح مسائل  الجاهلية/record (132).mp3'),
  jahiliyyah_133: require('../../assets/media/شرح مسائل  الجاهلية/record (133).mp3'),
  jahiliyyah_134: require('../../assets/media/شرح مسائل  الجاهلية/record (134).mp3'),
  jahiliyyah_135: require('../../assets/media/شرح مسائل  الجاهلية/record (135).mp3'),
  jahiliyyah_136: require('../../assets/media/شرح مسائل  الجاهلية/record (136).mp3'),
  jahiliyyah_137: require('../../assets/media/شرح مسائل  الجاهلية/record (137).mp3'),
  jahiliyyah_138: require('../../assets/media/شرح مسائل  الجاهلية/record (138).mp3'),
  jahiliyyah_139: require('../../assets/media/شرح مسائل  الجاهلية/record (139).mp3'),
  jahiliyyah_140: require('../../assets/media/شرح مسائل  الجاهلية/record (140).mp3'),
  jahiliyyah_141: require('../../assets/media/شرح مسائل  الجاهلية/record (141).mp3'),
};
const audioAssetsList = Object.values(audioAssets);

function resolveAudioModule(keyOrNumber: string | number): any {
  if (typeof keyOrNumber === 'string' && audioAssets[keyOrNumber]) {
    return audioAssets[keyOrNumber];
  }
  const num =
    typeof keyOrNumber === 'number'
      ? keyOrNumber
      : parseInt(String(keyOrNumber).replace(/\D/g, ''), 10);
  if (!isNaN(num)) {
    return audioAssets['jahiliyyah_' + num];
  }
  return undefined;
}

export async function getCachedAudioUri(keyOrNumber: string | number): Promise<string> {
  return getAudioUri(keyOrNumber);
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

export async function getPdfUri(pdfKey: string = 'jahiliyyah'): Promise<string> {
  const asset = pdfAssets[pdfKey] || pdfAssets.jahiliyyah;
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

export function getPdfUriSync(pdfKey: string = 'jahiliyyah'): string {
  const asset = pdfAssets[pdfKey] || pdfAssets.jahiliyyah;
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
