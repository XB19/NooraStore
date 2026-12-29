/** Une diapositive = une photo, son texte et sa destination. `focus` : zone de la photo à garder visible. */
export const HERO_SLIDES = [
  {
    photo: '/img/robe-wax-femme.jpg',
    focus: '50% 30%',
    label: 'Noora Store, Lomé',
    title: 'Des tissus qui portent une histoire',
    text: 'Wax, bazin et kenté choisis à la main, en pagne ou déjà cousus.',
    action: { label: 'Voir la boutique', to: '/catalogue' },
  },
  {
    photo: '/img/femmes-ceremonie.jpg',
    focus: '50% 40%',
    label: 'Vêtements femme',
    title: 'Belles ensemble, les jours de fête',
    text: 'Robes et ensembles de cérémonie pour les mariages, les baptêmes et les grandes occasions.',
    action: { label: 'Voir les tenues femme', to: '/vetements-femme' },
  },
  {
    photo: '/img/wax-hollandais.jpg',
    focus: '50% 50%',
    label: 'Tissus',
    title: 'Le wax, pièce par pièce',
    text: 'Choisissez votre motif et comparez les prix au mètre avant de commander.',
    action: { label: 'Voir les tissus', to: '/tissus' },
  },
  {
    photo: '/img/homme-imprime.jpg',
    focus: '50% 30%',
    label: 'Atelier sur-mesure',
    title: 'Une tenue cousue pour vous',
    text: 'Donnez-nous vos mesures, notre atelier de Lomé s\'occupe du reste.',
    action: { label: 'Découvrir l\'atelier', to: '/#atelier' },
  },
  {
    photo: '/img/sac-kente.jpg',
    focus: '50% 25%',
    label: 'Accessoires',
    title: 'Le détail qui change tout',
    text: 'Sacs et foulards en tissu pour accompagner votre tenue.',
    action: { label: 'Voir les accessoires', to: '/accessoires' },
  },
]
