const fs = require('node:fs');
const path = require('node:path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, 'entry.txt'),
  // The recursion joke escalates through repeated laughter to a stack overflow.
  'I told my code a joke about recursion. It laughed, then laughed, then laughed, then stack overflow.\n',
  'utf8'
);
