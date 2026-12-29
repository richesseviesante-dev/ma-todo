const taches = [
  { id: 1, titre: 'Installer Git, Node.js et Docker', faite: true },
  { id: 2, titre: 'Créer le projet ma-todo', faite: true },
  { id: 3, titre: 'Ajouter une nouvelle fonctionnalité', faite: false },
];

function afficherTaches(liste) {
  console.log('Ma liste de tâches\n');
  const triees = [
    ...liste.filter((tache) => !tache.faite),
    ...liste.filter((tache) => tache.faite),
  ];
  for (const tache of triees) {
    console.log(`${tache.faite ? '[x]' : '[ ]'} ${tache.id}. ${tache.titre}`);
  }
  const restantes = liste.filter((tache) => !tache.faite).length;
  console.log(`\nTâches restantes : ${restantes} sur ${liste.length}`);
}

afficherTaches(taches);
