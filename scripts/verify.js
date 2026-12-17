const fs = require('fs');
const path = require('path');

const content = fs.readFileSync('src/constants/bundledAssets.ts', 'utf8');
const lines = content.split('\n');
let count = 0;
lines.forEach(line => {
  const m = line.match(/require\(['"]([^'"]+)['"]\)/);
  if (m) {
    count++;
    const target = path.resolve('src/constants', m[1]);
    if (!fs.existsSync(target)) {
      console.error('MISSING:', target);
      process.exit(1);
    }
  }
});

console.log(`VERIFICATION SUCCESS: All ${count} assets exist and resolve!`);

