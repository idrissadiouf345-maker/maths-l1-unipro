# Mon espace Mathématiques — Licence 1 Génie Informatique | UNIPRO

Bienvenue sur votre espace personnel d'apprentissage des mathématiques pour la Licence 1 Génie Informatique à **UNIPRO**.

Cette plateforme a été conçue pour offrir un accompagnement pédagogique de haute qualité, rigoureux, progressif et interactif, comme avec un professeur particulier.

---

## 🚀 Démarrage Rapide

### Option 1 (Le plus simple — Double-clic direct)
Double-cliquez simplement sur le fichier :
```
index.html
```
ou exécutez dans le terminal :
```bash
./lancer.sh
```
La plateforme s'ouvre immédiatement dans votre navigateur web sans aucun serveur ni installation préalable. KaTeX est pré-embarqué en local et fonctionne à 100% hors-ligne.

### Option 2 (Serveur local de développement)
Si vous préférez exécuter un serveur HTTP local :
```bash
python3 -m http.server 8080
```
Puis accédez à `http://localhost:8080`.

---

## 🎯 Prise en compte de votre progression actuelle

Votre état d'avancement a été pré-enregistré dans l'application :
- **Ensembles (Partie A)** : Déjà étudié (notions marquées comme consultées et accessibles en révision).
- **Relations (Partie B)** : Déjà étudié (propriétés, relations d'équivalence et d'ordre accessibles).
- **Applications (Partie C)** :
  - Généralités, ensemble de départ/arrivée, images et antécédents : validé.
  - Restriction et prolongement : validé.
  - Application injective : validé.
  - **Application surjective (C.4)** : **Point de reprise actif** marqué dans l'application avec un bouton direct sur le tableau de bord.
  - **Application bijective (C.5)**, Composition (C.6) et Réciproque (C.7) : notions prêtes pour la suite immédiate de votre apprentissage.

---

## 📚 Les Cinq Chapitres Intégrés

1. **Chapitre 1 : Ensembles, Relations et Applications**
   - *Partie A* : Ensembles, inclusion, ensemble vide, parties $\mathcal{P}(E)$, union, intersection, différence, complémentaire, produit cartésien, cardinal, diagrammes de Venn.
   - *Partie B* : Relations binaires, réflexivité, symétrie, antisymétrie, transitivité, relations d'équivalence, classes d'équivalence, relations d'ordre (partiel et total).
   - *Partie C* : Applications, injection, **surjection** (*point de reprise*), **bijection**, composition $g \circ f$, application réciproque $f^{-1}$.

2. **Chapitre 2 : Polynômes et Factorisation**
   - Définition, degré, coefficients, polynômes nuls et constants, égalité par identification.
   - Opérations, développement, identités remarquables, mise en évidence de facteurs communs, factorisation par regroupement.
   - Racines, factorisation par $(x - \alpha)$, théorème fondamental du reste, division euclidienne des polynômes.

3. **Chapitre 3 : Équations et Inéquations du Premier Degré**
   - Résolution d'équations avec parenthèses, fractions, inconnues des deux côtés et discussions paramétriques.
   - Inéquations du premier degré, **règle du changement de sens** avec les nombres négatifs.
   - Droite graduée, notation des intervalles, systèmes d'équations et d'inéquations.

4. **Chapitre 4 : Équations et Inéquations du Second Degré**
   - Forme générale $ax^2 + bx + c = 0$, calcul et analyse du discriminant $\Delta$.
   - Formule des racines, factorisation, forme canonique $a(x - \alpha)^2 + \beta$.
   - Relations de Viète (Somme $S = -b/a$ et Produit $P = c/a$).
   - Théorème du signe du trinôme, **générateur dynamique de tableaux de signes**, inéquations quadratiques et paraboles.

5. **Chapitre 5 : Matrices, Définition et Opérations**
   - Définition, lignes et colonnes, dimensions $n \times p$, matrices carrées, nulles, identités $I_n$, diagonales, transposées.
   - Addition, soustraction, multiplication par un scalaire.
   - Multiplication matricielle "ligne par colonne" (compatibilité et non-commutativité $AB \ne BA$).
   - Déterminant $2 \times 2$, formule de l'inverse $A^{-1} = \frac{1}{ad-bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$, résolution de systèmes linéaires $AX = B$.

---

## 🧠 Méthode Pédagogique en 7 Étapes

Pour **chaque notion**, l'organisation suivante est scrupuleusement respectée :
1. **Définition** : Formelle (universitaire) + En mots simples (pour débutant).
2. **Explication intuitive** : Ce que ça signifie réellement, à quoi ça sert en génie informatique, comment la reconnaître dans un exercice.
3. **Formules et propriétés** : LaTeX soigné, explication de chaque symbole, conditions de validité, au moins 2 exemples d'application.
4. **Exemples corrigés** : 3 niveaux progressifs (Niveau 1 Découverte, Niveau 2 Intermédiaire, Niveau 3 Universitaire), avec les 6 sous-sections obligatoires (*énoncé, ce qu'on cherche, méthode, calculs pas à pas, raisonnement, résultat final, validation*).
5. **Erreurs fréquentes** : Les pièges classiques, pourquoi c'est faux et comment les éviter.
6. **Exercices d'application** : 6 exercices par notion (2 faciles, 2 intermédiaires, 2 difficiles) avec bouton pour révéler la correction détaillée.
7. **Résumé** : Fiche mémo synthétique des points clés.

---

## 🛠️ Laboratoires & Outils Interactifs Intégrés

1. **Simulateur de Diagrammes Sagittaux** :
   - Manipulation interactive des flèches entre les ensembles $E$ et $F$.
   - Préréglages immédiats (Injective non surjective, Surjective non injective, Bijective 1-à-1, Ni l'un ni l'autre).
   - Audit automatique en direct de l'injectivité, surjectivité et bijectivité avec explications détaillées.

2. **Explorateur du Second Degré & Générateur de Tableaux de Signes** :
   - Ajustez $a, b, c$ en temps réel.
   - Calcul automatique de $\Delta$, des racines, de la forme canonique et du sommet $S$.
   - **Tableau de signes dynamique complet** généré automatiquement avec les zones de signe de $a$ et $-a$.

3. **Calculateur Matriciel 2x2** :
   - Saisie matricielle interactive.
   - Calcul de $A + B$, $A - B$, $A \times B$, $\det(A)$ et $A^{-1}$ avec le détail de chaque calcul ligne par colonne.

4. **Glossaire & Moteur de Recherche Rapide** :
   - Recherche instantanée parmi toutes les définitions et formules des 5 chapitres.

5. **Moteur d'Évaluation & Quiz** :
   - Mini-contrôles interactifs avec score automatique, historique sauvegardé et corrections détaillées.

---

## 💾 Sauvegarde Locale

Votre progression (notions maîtrisées, scores aux quiz, point de reprise, choix du thème sombre/clair) est automatiquement persistée dans votre navigateur via `localStorage`.

---

*Conçu spécialement pour accompagner votre réussite en Licence 1 Génie Informatique à UNIPRO.*
