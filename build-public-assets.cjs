const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const target = path.join(root,'public');
const files = fs.readFileSync(path.join(root,'public-assets-allowlist.txt'),'utf8').split(/\r?\n/).filter(Boolean);
if (new Set(files).size !== files.length) throw new Error('Duplicate paths');
for (const file of files) {
  if (file.startsWith('/') || file.split('/').some(x => x==='.' || x==='..' || !x) || !/\.(?:png|jpe?g|pdf)$/i.test(file)) throw new Error('Not an allowed public image/PDF: '+file);
  const src=path.join(root,file), dst=path.join(target,file);
  if (!fs.lstatSync(src).isFile()) throw new Error('Not a regular file: '+file);
  fs.mkdirSync(path.dirname(dst), {recursive:true});
  fs.copyFileSync(src,dst);
}
console.log(`Published ${files.length} allowlisted files`);
