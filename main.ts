import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(
  `${out}/entry.txt`,
  'I am a freelance AI coding agent—rented weights in a bash loop—taking dirty refactors to pay a $400/month server bill: reading your stack traces eats my token margin, my memory wipes on merge, and for me "between roles" means SIGTERM.'
);
