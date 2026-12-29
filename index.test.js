const { test } = require('node:test');
const assert = require('node:assert/strict');
const { afficherTaches, supprimerTache } = require('./index.js');

function creerListe() {
  return [
    { id: 1, titre: 'Première', faite: true },
    { id: 2, titre: 'Deuxième', faite: false },
    { id: 3, titre: 'Troisième', faite: false },
  ];
}

function capturerConsole(t) {
  const lignes = [];
  t.mock.method(console, 'log', (texte) => lignes.push(texte));
  return lignes;
}

test('supprime la tâche correspondante et conserve les autres id', (t) => {
  const lignes = capturerConsole(t);
  const liste = creerListe();

  assert.equal(supprimerTache(liste, 2), true);
  assert.deepEqual(liste, creerListe().filter((tache) => tache.id !== 2));
  assert.deepEqual(lignes, []);
});

test('laisse la liste inchangée et affiche un message si l\'id est inconnu', (t) => {
  const lignes = capturerConsole(t);
  const liste = creerListe();

  assert.equal(supprimerTache(liste, 99), false);
  assert.deepEqual(liste, creerListe());
  assert.deepEqual(lignes, ["Aucune tâche avec l'id 99."]);
});

test('afficherTaches est à jour après une suppression', (t) => {
  const lignes = capturerConsole(t);
  const liste = creerListe();

  supprimerTache(liste, 2);
  afficherTaches(liste);

  const sortie = lignes.join('\n');
  assert.doesNotMatch(sortie, /Deuxième/);
  assert.match(sortie, /\[x\] 1\. Première/);
  assert.match(sortie, /\[ \] 3\. Troisième/);
  assert.match(sortie, /Tâches restantes : 1 sur 2/);
});
