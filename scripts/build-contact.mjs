import { execSync } from 'child_process';
import fs from 'fs';

let source = execSync('git show HEAD:src/components/Contact.jsx', { encoding: 'utf8' });
source = source.replace(
  /\/\/ 2[\s\S]*?emailData\.success[\s\S]*?}\s*else\s*\{[\s\S]*?event\.target\.reset\(\);\s*\}/,
  "setResult('✓ Booking saved!');\n        event.target.reset();"
);
source = source.replace(/const Contact = /, 'const AlphaXContact = ');
source = source.replace(/export default Contact/, 'export default AlphaXContact');

const outPath = 'src/components/AlphaXContact.jsx';
fs.writeFileSync(outPath, source);

for (const stale of ['src/components/Contact.jsx', 'src/components/GetInTouch.jsx']) {
  try {
    fs.unlinkSync(stale);
  } catch {
    // ignore
  }
}

console.log('Wrote', outPath, source.length, 'bytes');
