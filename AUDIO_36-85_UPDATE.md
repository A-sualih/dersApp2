# ✅ Menhaj al-Salikin (መንሀጁ ሳሊኪን) Audio 36-85 Update - COMPLETE

## Summary of Changes

### 1. Updated `src/constants/bundledAssets.ts`
- Statically imported all **50 audio files** corresponding to lessons 36 through 85 (`audio-part-36` through `audio-part-85`)
- Retained the bundled PDF: `منهاج السالكين السعدي.pdf`
- Updated `getAudioUri(partNumber)` & `getAudioUriSync(partNumber)` range validation for 36–85
- Updated `preloadAllAssets()` and `getAllAudioUrisSync()` to preload all 50 audio lessons and book PDF

### 2. Updated `src/constants/allAudioData.ts`
- Populated all 50 audio entries (`audio-part-36` to `audio-part-85`)
- Display names set to: `መንሀጁ ሳሊኪን 36` through `መንሀጁ ሳሊኪን 85`
- Preserved book PDF: `መንሀጁ ሳሊኪን.pdf`
- Total media files: **51** (50 audio files + 1 PDF)

### 3. Updated `src/constants/mockData.ts`
- Title: `መንሀጁ ሳሊኪን - ክፍል 36-85`
- Description: `ከ 36 እስከ 85 የ ‹መንሀጁ ሳሊኪን› ደርሶች (ሸይኽ ሰዕዲ)`

### 4. Updated `src/utils/audioDurations.ts`
- Calculated and hardcoded exact duration in milliseconds for all 50 audio tracks (parts 36–85) by parsing MPEG frames directly
- Enables immediate duration badges and responsive seeking before audio buffers

### 5. Updated `src/utils/useLocalAssets.ts`
- Configured static module array and display names for all 50 audio files (parts 36–85)

### 6. Updated UI & Playback Handlers
- **`src/components/LocalFileListItem.tsx`**: Updated fallback lesson offset to `index + 36`
- **`src/context/AudioContext.tsx`**: Updated `nextTrack` and `previousTrack` fallback track offset to `+ 36`
- **`app/derse-detail.tsx`**: Updated deep link / auto-play fallback part to `36`
- **`src/components/FileListItem.tsx`**: Updated lesson number resolution to support range 36–85

---

## 📊 Media Assets Breakdown

| Asset | Details | Count |
|---|---|---|
| **Audio Lessons** | Part 36 (`منهج السالكين 36`) to Part 85 (`منهج السالكين 85`) | **50** |
| **Book PDF** | `منهاج السالكين السعدي.pdf` | **1** |
| **Total Media Files** | | **51** |

---

## 📁 Audio Asset Files (Parts 36–85)

- **36**: `منهج السالكين  36   (1)-converted.mp3` (~68.9 min)
- **37**: `منهج السالكين 37 (1)-converted.mp3` (~52.9 min)
- **38**: `منهج السالكين  38   (1)-converted.mp3` (~41.1 min)
- **39**: `منهج السالكين 39 (1)-converted.mp3` (~47.2 min)
- **40**: `منهج السالكين  40  (1)-converted.mp3` (~34.5 min)
- **41**: `منهج السالكين 41  (1)-converted.mp3` (~37.0 min)
- **42**: `منهج السالكين 42  (1)-converted.mp3` (~33.4 min)
- **43**: `منهج السالكين 43  (1)-converted.mp3` (~44.8 min)
- **44**: `منهج السالكين 44 (1)-converted.mp3` (~34.8 min)
- **45**: `منهج السالكين 45  (1)-converted.mp3` (~29.3 min)
- **46**: `منهج السالكين 46  (1)-converted.mp3` (~31.8 min)
- **47**: `منهج السالكين 47  (1)-converted.mp3` (~42.6 min)
- **48**: `منهج السالكين 48  (1)-converted.mp3` (~31.3 min)
- **49**: `منهج السالكين 49  (1)-converted.mp3` (~50.9 min)
- **50**: `منهج السالكين 50 (1)-converted.mp3` (~35.1 min)
- **51**: `منهج السالكين 51  (1)-converted.mp3` (~38.6 min)
- **52**: `منهج السالكين 52 (1)-converted.mp3` (~50.5 min)
- **53**: `منهج السالكين  53  (1)-converted.mp3` (~35.0 min)
- **54**: `منهج السالكين 54  (1)-converted.mp3` (~48.4 min)
- **55**: `منهج السالكين  55   (1)-converted.mp3` (~31.3 min)
- **56**: `منهج السالكين 56 (1)-converted.mp3` (~41.6 min)
- **57**: `منهج السالكين  57  (1)-converted.mp3` (~31.6 min)
- **58**: `منهج السالكين  58   (1)-converted.mp3` (~47.1 min)
- **59**: `منهج السالكين  59   (1)-converted.mp3` (~19.0 min)
- **60**: `منهج السالكين  60   (1)-converted.mp3` (~41.7 min)
- **61**: `منهج السالكين  61   (1)-converted.mp3` (~39.7 min)
- **62**: `منعج السالكين 62 (1)-converted.mp3` (~37.2 min)
- **63**: `منهج السالكين  63 (1)-converted.mp3` (~32.5 min)
- **64**: `🔹منهج السالكين  64 (1)-converted.mp3` (~31.7 min)
- **65**: `🔹منهج السالكين  65   (1)-converted.mp3` (~22.5 min)
- **66**: `🔹منهج السالكين  66    (1)-converted.mp3` (~19.2 min)
- **67**: `👌🔹منهج السالكين  67   (1)-converted.mp3` (~23.3 min)
- **68**: `👌🔹منهج السالكين   68   (1)-converted.mp3` (~32.1 min)
- **69**: `👌🔹 منهج السالكين  69 (1)-converted.mp3` (~32.7 min)
- **70**: `👌🔹منهج السالكين 70   (1)-converted.mp3` (~24.5 min)
- **71**: `👌🔹منهج السالكين  71 (1)-converted.mp3` (~32.7 min)
- **72**: `منهج السالكين  72   (1)-converted.mp3` (~29.0 min)
- **73**: `منهج السالكين  73  (1)-converted.mp3` (~50.8 min)
- **74**: `منهج السالكين   74   (1)-converted.mp3` (~40.3 min)
- **75**: `منهج السالكين  75   (1)-converted.mp3` (~39.1 min)
- **76**: `منهج السالكين  76   (1)-converted.mp3` (~37.2 min)
- **77**: `منهج السالكين  77(2) (1) (1)-converted.mp3` (~43.8 min)
- **78**: `منهج السالكين  78    (1)-converted.mp3` (~46.2 min)
- **79**: `منهج السالكين  79   (1)-converted.mp3` (~32.4 min)
- **80**: `منهج السالكين  80   (1)-converted.mp3` (~31.3 min)
- **81**: `منهج السالكين  81    (1)-converted.mp3` (~36.1 min)
- **82**: `منهج السالكين 82   (1)-converted.mp3` (~37.9 min)
- **83**: `منهج السالكين  83    (1)-converted.mp3` (~30.3 min)
- **84**: `منهج السالكين  84    (1)-converted.mp3` (~23.8 min)
- **85**: `منهج السالكين  85   (1)-converted.mp3` (~34.3 min)

---

## ⚡ Verification

- Metro asset resolution and export bundled all 50 tracks + 1 PDF with 0 errors.
- Preloading, playback, track progression (next/previous), seeking, and badges fully support parts 36 through 85.
