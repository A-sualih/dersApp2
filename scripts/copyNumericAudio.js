const fs = require('fs');
const path = require('path');

const audioDir = path.join(__dirname, '..', 'assets', 'media', 'audio');
const files = fs.readdirSync(audioDir).filter(f => f.endsWith('.mp3'));

console.log('Found', files.length, 'audio files');

let copied = 0;
for (let i = 1; i <= 35; i++) {
  // Find file matching number i
  const found = files.find(f => {
    const m = f.match(/(\d+)\.mp3$/);
    return m && parseInt(m[1], 10) === i;
  });

  if (found) {
    const src = path.join(audioDir, found);
    const dest = path.join(audioDir, `${i}.mp3`);
    fs.copyFileSync(src, dest);
    copied++;
    console.log(`[${i}] ${found} -> ${i}.mp3`);
  } else {
    console.error(`[${i}] NOT FOUND!`);
  }
}

console.log(`Successfully mapped and copied ${copied}/35 files!`);

