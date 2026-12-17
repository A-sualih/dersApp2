// renameAudio.js – copy audio files to simple numeric names (1.mp3 … 21.mp3)
const fs = require('fs');
const path = require('path');
const srcDir = path.join(__dirname, '..', 'assets', 'media', 'audio');
const files = fs.readdirSync(srcDir).filter(f => f.toLowerCase().endsWith('.mp3'));
files.sort(); // keep alphabetical order
files.forEach((file, idx) => {
  const src = path.join(srcDir, file);
  const dest = path.join(srcDir, `${idx + 1}.mp3`);
  if (fs.existsSync(dest)) {
    console.log(`Skipping existing ${dest}`);
  } else {
    fs.copyFileSync(src, dest);
    console.log(`Created ${dest}`);
  }
});
console.log('Done');

