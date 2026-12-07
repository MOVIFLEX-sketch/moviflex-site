// Le siège ballon n'apparaît sur la page Produits qu'au lancement (variable Netlify SIEGE_LANCEMENT=true).
module.exports = {
  // Identifiant YouTube (vidéo non répertoriée) du guide d'installation, en accès libre sur le site.
  videoInstallation: '',
  lance: process.env.SIEGE_LANCEMENT === 'true',
  // Une couleur = une photo et un lien Amazon (à renseigner). La première est affichée par défaut.
  couleurs: [
    { id: 'gris', nom: 'Gris bouclé', pastille: '#8d8d8d', image: '/images/siege-ballon.jpg', amazonUrl: '' },
    { id: 'taupe', nom: 'Velours côtelé taupe', pastille: '#8b7b6b', image: '/images/siege-ballon-taupe.jpg', amazonUrl: '' },
  ],
};
