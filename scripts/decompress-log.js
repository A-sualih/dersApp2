const fs = require('fs');
const zlib = require('zlib');

try {
  const buf = fs.readFileSync('raw-log.gz');
  console.log('raw-log.gz magic:', buf[0].toString(16), buf[1].toString(16));
  try {
    const uncompressed = zlib.gunzipSync(buf);
    fs.writeFileSync('decompressed-log.txt', uncompressed.toString('utf-8'));
    console.log('Gunzip success! Length:', uncompressed.length);
  } catch (err1) {
    console.log('Gunzip failed:', err1.message);
    const uncompressed2 = zlib.inflateSync(buf);
    fs.writeFileSync('decompressed-log.txt', uncompressed2.toString('utf-8'));
    console.log('Inflate success! Length:', uncompressed2.length);
  }
} catch (e) {
  console.error('File read error:', e.message);
}
