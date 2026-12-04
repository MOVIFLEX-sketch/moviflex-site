// Le siège ballon n'apparaît sur la page Produits qu'au lancement (variable Netlify SIEGE_LANCEMENT=true).
module.exports = { lance: process.env.SIEGE_LANCEMENT === 'true' };
