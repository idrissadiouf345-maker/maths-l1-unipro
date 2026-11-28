// Glossaire et Formulaire interactif
// Recherche rapide de définitions, formules et théorèmes

export const glossaryData = [
  {
    id: "g-ens",
    term: "Ensemble",
    category: "Chapitre 1 : Ensembles",
    definition: "Collection bien définie d'objets distincts appelés éléments ($x \\in E$).",
    formula: "x \\in E \\quad \\text{ou} \\quad x \\notin E"
  },
  {
    id: "g-inc",
    term: "Inclusion et Double Inclusion",
    category: "Chapitre 1 : Ensembles",
    definition: "$A$ est inclus dans $B$ si tout élément de $A$ est dans $B$. Deux ensembles sont égaux si et seulement si $A \\subseteq B$ et $B \\subseteq A$.",
    formula: "A \\subseteq B \\iff (\\forall x, x \\in A \\implies x \\in B)"
  },
  {
    id: "g-parties",
    term: "Ensemble des parties P(E)",
    category: "Chapitre 1 : Ensembles",
    definition: "L'ensemble de tous les sous-ensembles de $E$. Son cardinal vaut $2^n$ pour un ensemble à $n$ éléments.",
    formula: "\\text{Card}(\\mathcal{P}(E)) = 2^n"
  },
  {
    id: "g-poincare",
    term: "Crible de Poincaré (Union)",
    category: "Chapitre 1 : Ensembles",
    definition: "Cardinal de la réunion de deux ensembles finis sans double comptage de l'intersection.",
    formula: "\\text{Card}(A \\cup B) = \\text{Card}(A) + \\text{Card}(B) - \\text{Card}(A \\cap B)"
  },
  {
    id: "g-demorgan",
    term: "Lois de De Morgan",
    category: "Chapitre 1 : Ensembles",
    definition: "Complémentaire d'une union ou d'une intersection.",
    formula: "\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B} \\quad \\text{et} \\quad \\overline{A \\cap B} = \\overline{A} \\cup \\overline{B}"
  },
  {
    id: "g-relequiv",
    term: "Relation d'équivalence",
    category: "Chapitre 1 : Relations",
    definition: "Relation binaire réflexive, symétrique et transitive.",
    formula: "(x \\mathcal{R} x) \\land (x \\mathcal{R} y \\implies y \\mathcal{R} x) \\land (x \\mathcal{R} y \\land y \\mathcal{R} z \\implies x \\mathcal{R} z)"
  },
  {
    id: "g-injection",
    term: "Application Injective (Injection)",
    category: "Chapitre 1 : Applications",
    definition: "Deux éléments de départ distincts ont toujours des images distinctes (au plus 1 antécédent). Pas de collisions.",
    formula: "f(x_1) = f(x_2) \\implies x_1 = x_2"
  },
  {
    id: "g-surjection",
    term: "Application Surjective (Surjection)",
    category: "Chapitre 1 : Applications",
    definition: "Tout élément de l'ensemble d'arrivée possède au moins un antécédent (toute la cible est atteinte).",
    formula: "\\forall y \\in F, \\quad \\exists x \\in E, \\quad f(x) = y \\iff f(E) = F"
  },
  {
    id: "g-bijection",
    term: "Application Bijective (Bijection)",
    category: "Chapitre 1 : Applications",
    definition: "Application à la fois injective et surjective : tout élément d'arrivée a exactement un antécédent.",
    formula: "\\forall y \\in F, \\quad \\exists ! x \\in E, \\quad f(x) = y"
  },
  {
    id: "g-reciproque",
    term: "Application Réciproque",
    category: "Chapitre 1 : Applications",
    definition: "Inverse fonctionnel d'une bijection $f$. Elle vérifie $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$.",
    formula: "f^{-1}(y) = x \\iff f(x) = y \\quad \\text{et} \\quad f^{-1} \\circ f = \\text{id}_E"
  },
  {
    "id": "g-imagedirecte",
    "term": "Image directe",
    "category": "Chapitre 1 : Applications",
    "definition": "Pour $A \\subseteq E$, l'image directe de $A$ par $f$ est l'ensemble des images des éléments de $A$ : $f(A) = \\{f(x) \\mid x \\in A\\}$. C'est une partie de $F$.",
    "formula": "f(A) = \\{ f(x) \\mid x \\in A \\} = \\{ y \\in F \\mid \\exists x \\in A,\\ y = f(x) \\}"
  },
  {
    "id": "g-imagereciproque",
    "term": "Image réciproque",
    "category": "Chapitre 1 : Applications",
    "definition": "Pour $B \\subseteq F$, l'image réciproque de $B$ par $f$ est l'ensemble des éléments de $E$ dont l'image est dans $B$. C'est une partie de $E$, définie même si $f$ n'est pas bijective.",
    "formula": "f^{-1}(B) = \\{ x \\in E \\mid f(x) \\in B \\}"
  },
  {
    id: "g-degre",
    term: "Degré d'un polynôme",
    category: "Chapitre 2 : Polynômes",
    definition: "Le plus grand exposant de l'indéterminée ayant un coefficient non nul.",
    formula: "\\deg(P \\times Q) = \\deg(P) + \\deg(Q)"
  },
  {
    id: "g-idrem",
    term: "Identités Remarquables",
    category: "Chapitre 2 : Polynômes",
    definition: "Développements et factorisations usuelles du 2ème et 3ème degré.",
    formula: "a^2 - b^2 = (a-b)(a+b) \\quad \\text{et} \\quad a^3 - b^3 = (a-b)(a^2+ab+b^2)"
  },
  {
    id: "g-diveuc-poly",
    term: "Division Euclidienne des Polynômes",
    category: "Chapitre 2 : Polynômes",
    definition: "Décomposition unique en quotient et reste de degré strictement inférieur.",
    formula: "A(X) = B(X)Q(X) + R(X) \\quad \\text{avec} \\quad \\deg(R) < \\deg(B)"
  },
  {
    id: "g-theoreme-reste",
    term: "Théorème du Reste et Racines",
    category: "Chapitre 2 : Polynômes",
    definition: "$\\alpha$ est racine de $P$ si et seulement si $P(X)$ est divisible par $(X - \\alpha)$.",
    formula: "P(\\alpha) = 0 \\iff P(X) = (X - \\alpha)Q(X)"
  },
  {
    id: "g-ineq-sens",
    term: "Inversion de sens (Inéquations)",
    category: "Chapitre 3 : Inéquations",
    definition: "Multiplier ou diviser les deux côtés d'une inégalité par un nombre négatif inverse obligatoirement son sens.",
    formula: "A \\le B \\iff cA \\ge cB \\quad (\\text{pour } c < 0)"
  },
  {
    id: "g-canonique",
    term: "Forme Canonique du Second Degré",
    category: "Chapitre 4 : Second Degré",
    definition: "Écriture faisant apparaître le carré parfait et le sommet de la parabole.",
    formula: "P(x) = a\\left[\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{\\Delta}{4a^2}\\right]"
  },
  {
    id: "g-delta",
    term: "Discriminant Delta",
    category: "Chapitre 4 : Second Degré",
    definition: "Indicateur du nombre de racines réelles d'une équation du second degré.",
    formula: "\\Delta = b^2 - 4ac \\quad \\implies x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}"
  },
  {
    id: "g-viete",
    term: "Relations de Viète (Somme et Produit)",
    category: "Chapitre 4 : Second Degré",
    definition: "Somme et produit des racines d'un trinôme sans calculer les racines.",
    formula: "S = x_1 + x_2 = -\\frac{b}{a} \\quad \\text{et} \\quad P = x_1 x_2 = \\frac{c}{a}"
  },
  {
    id: "g-signe-trinome",
    term: "Théorème du Signe du Trinôme",
    category: "Chapitre 4 : Second Degré",
    definition: "Le trinôme est du signe de $a$ à l'extérieur des racines et du signe opposé de $a$ entre les racines.",
    formula: "\\text{Signe de } a \\text{ sur } ]-\\infty, x_1[ \\cup ]x_2, +\\infty[, \\quad \\text{Signe de } -a \\text{ sur } ]x_1, x_2["
  },
  {
    id: "g-matrice-prod",
    term: "Produit Matriciel",
    category: "Chapitre 5 : Matrices",
    definition: "Multiplication 'Ligne par Colonne'. Non commutative ($AB \\ne BA$).",
    formula: "c_{i, j} = \\sum_{k=1}^p a_{i, k} b_{k, j} \\quad (A_{n, p} \\times B_{p, m} = C_{n, m})"
  },
  {
    id: "g-matrice-det-inv",
    term: "Déterminant et Inverse 2x2",
    category: "Chapitre 5 : Matrices",
    definition: "Calcul de l'inversibilité et de l'inverse d'une matrice carrée d'ordre 2.",
    formula: "\\det(A) = ad - bc \\ne 0 \\implies A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}"
  }
];
