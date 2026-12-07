// Vérifie que le siège ballon reste caché sur le site construit. Usage : npm run build && node scripts/test-siege.js
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const generer = require('./redirections.js');

const site = path.join(__dirname, '..', '_site');
const lire = (f) => fs.readFileSync(path.join(site, f), 'utf8');
const pages = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? pages(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
const cachees = ['siege-ballon/guide-installation/index.html', 'produits/siege-ballon/index.html'];

for (const f of cachees) assert.match(lire(f), /<meta name="robots" content="noindex, nofollow">/, f);
assert.doesNotMatch(lire('sitemap.xml'), /siege/i, 'sitemap');
for (const p of pages(site)) {
  const rel = path.relative(site, p).split(path.sep).join('/');
  if (cachees.includes(rel)) continue;
  assert.doesNotMatch(fs.readFileSync(p, 'utf8'), /si[eè]ge[ -]ballon|exercices-se|installation-se/i, `${rel} mentionne le siège ballon`);
  assert.doesNotMatch(fs.readFileSync(p, 'utf8'), /href="#" onclick="[^"]*modal-contact/, `${rel} : lien Contact vers #`);
}
const regles = lire('_redirects').split('\n').filter((l) => l.startsWith('/'));
assert.deepStrictEqual(regles.map((l) => l.split(/\s+/)), [['/installation-se', '/siege-ballon/guide-installation/', '302!'], ['/exercices-se', '/produits/', '302!'], ['/avis-se', '/produits/', '302!']]);

const modele = (f) => fs.readFileSync(path.join(__dirname, '..', 'redirections', f), 'utf8').replace(/\r\n/g, '\n');
const lancement = generer({ SIEGE_LANCEMENT: 'true', SIEGE_CODE: 'FICTIF 1' }, modele);
assert.match(lancement, /\/exercices-se\s+src=:src\s+\/app\/\?produit=siege-ballon&code=FICTIF%201&src=:src\s+302!/);
assert.doesNotMatch(lancement, /<CODE>|<LIEN_AVIS>|301/);
assert.ok(lancement.indexOf('src=:src') < lancement.indexOf('code=FICTIF%201            '), 'règle la plus spécifique en premier');
assert.throws(() => generer({ SIEGE_LANCEMENT: 'true' }, modele), /SIEGE_CODE/);
console.log('Site : tous les contrôles réussis.');
assert.ok(fs.existsSync(path.join(site, 'images', 'siege-ballon.jpg')), 'photo');
