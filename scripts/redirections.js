// Écrit _site/_redirects. Par défaut : version provisoire.
// Au lancement (Netlify → Environment variables) :
//   SIEGE_LANCEMENT=true, SIEGE_CODE=…, SIEGE_AVIS_URL=… (facultatif tant que le lien manque)
const fs = require('fs');
const path = require('path');

function generer(env, lire) {
  if (env.SIEGE_LANCEMENT !== 'true') return lire('_redirects.provisoire');
  const code = (env.SIEGE_CODE || '').trim();
  if (!code) throw new Error('SIEGE_LANCEMENT=true mais SIEGE_CODE est vide.');
  const avis = (env.SIEGE_AVIS_URL || '').trim() || '/produits/';
  if (avis !== '/produits/' && !/^https:\/\/\S+$/.test(avis)) throw new Error('SIEGE_AVIS_URL doit commencer par https://');
  return lire('_redirects.lancement')
    .replace(/^#.*\n/gm, '')
    .split('<CODE>').join(encodeURIComponent(code))
    .split('<LIEN_AVIS>').join(avis);
}

module.exports = generer;

if (require.main === module) {
  const racine = path.join(__dirname, '..');
  const contenu = generer(process.env, (f) => fs.readFileSync(path.join(racine, 'redirections', f), 'utf8').replace(/\r\n/g, '\n'));
  fs.writeFileSync(path.join(racine, '_site', '_redirects'), contenu);
  console.log(`_redirects écrit (${process.env.SIEGE_LANCEMENT === 'true' ? 'LANCEMENT' : 'provisoire'}).`);
}
