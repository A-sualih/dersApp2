/**
 * Pre-calculated durations for audio files 1-21 (አልሙእተቀዱ ሶሂህወልጀማዐህ)
 * These are hardcoded to show immediately without loading audio files
 * Estimated from file sizes at ~128kbps (16000 bytes/sec)
 */

// Duration in milliseconds for each audio file (parts 1-21)
const AUDIO_DURATIONS: Record<number, number> = {
  1: 612963, // ~10.2 min
  2: 660852, // ~11.0 min
  3: 557093, // ~9.3 min
  4: 596349, // ~9.9 min
  5: 562383, // ~9.4 min
  6: 586266, // ~9.8 min
  7: 605466, // ~10.1 min
  8: 583464, // ~9.7 min
  9: 628186, // ~10.5 min
  10: 632267, // ~10.5 min
  11: 397635, // ~6.6 min
  12: 505920, // ~8.4 min
  13: 401586, // ~6.7 min
  14: 604930, // ~10.1 min
  15: 509975, // ~8.5 min
  16: 425280, // ~7.1 min
  17: 465893, // ~7.8 min
  18: 516584, // ~8.6 min
  19: 629172, // ~10.5 min
  20: 453668, // ~7.6 min
  21: 2352763, // ~39.2 min
};

/**
 * Get the pre-calculated duration for an audio file by part number
 * Returns duration in milliseconds, or 600000 (10m) fallback
 */
export function getAudioDuration(partNumber: number): number {
  return AUDIO_DURATIONS[partNumber] || 600000;
}

/**
 * Format milliseconds to MM:SS format
 */
export function formatDuration(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}
