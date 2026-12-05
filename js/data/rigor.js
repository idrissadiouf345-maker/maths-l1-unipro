// Rédaction rigoureuse (comme en cours), expliquée ligne par ligne + rappels de 3ème

export const rigorTools = {
 "T1": {
  "t": "Factoriser une différence (identités de 3ème)",
  "b": "Le grand classique : $a^2 - b^2 = (a - b)(a + b)$. Donc $x^2 - y^2 = (x - y)(x + y)$. Pour les cubes : $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$. Astuce : dans une égalité comme $x^2 - 4x = y^2 - 4y$, on met tout d'un côté, on regroupe $x^2 - y^2$ et $-4x + 4y = -4(x - y)$, puis on sort le facteur $(x - y)$.",
  "e": "$x^2 - y^2 - 4(x - y) = (x - y)(x + y) - 4(x - y) = (x - y)(x + y - 4)$."
 },
 "T2": {
  "t": "Produit nul",
  "b": "Un produit est nul si et seulement si l'un de ses facteurs est nul : $A \\times B = 0 \\iff A = 0 \\text{ ou } B = 0$. C'est ce qui permet de conclure après une factorisation.",
  "e": "$(x - 1)(x - 2) = 0 \\iff x = 1 \\text{ ou } x = 2$."
 },
 "T3": {
  "t": "Produit en croix",
  "b": "Pour $b \\neq 0$ et $d \\neq 0$ : $\\dfrac{a}{b} = \\dfrac{c}{d} \\iff ad = bc$. Avant de l'utiliser, vérifie que les dénominateurs ne sont pas nuls : c'est la condition d'existence.",
  "e": "$\\dfrac{x}{3} = \\dfrac{2}{5} \\iff 5x = 6$."
 },
 "T4": {
  "t": "Résoudre « $f(x) = y$ d'inconnue $x$ »",
  "b": "Ici $y$ est un nombre fixé, et c'est $x$ qu'on cherche. On range tous les termes en $x$ d'un côté, on factorise par $x$, puis on divise en vérifiant que ce par quoi on divise n'est pas nul.",
  "e": "$2x + 1 = y(x - 3) \\iff 2x - yx = -3y - 1 \\iff x(2 - y) = -3y - 1 \\iff x = \\dfrac{3y + 1}{y - 2}$ (car $y \\neq 2$)."
 },
 "T5": {
  "t": "Lire $\\Rightarrow$ et $\\iff$",
  "b": "$P \\Rightarrow Q$ se lit « si $P$ alors $Q$ ». $P \\iff Q$ se lit « $P$ équivaut à $Q$ » : on peut aller dans les deux sens. Dans une démonstration, chaque flèche doit être justifiée. N'écris $\\iff$ que si tu peux revenir en arrière.",
  "e": "$x = 3 \\Rightarrow x^2 = 9$ est vrai, mais $x^2 = 9 \\Rightarrow x = 3$ est faux (il y a aussi $-3$)."
 },
 "T6": {
  "t": "Lire $\\forall$, $\\exists$, $\\exists !$",
  "b": "$\\forall$ se lit « pour tout », $\\exists$ « il existe au moins un », $\\exists !$ « il existe un et un seul ». Par exemple « $\\forall y \\in F,\\ \\exists x \\in E,\\ y = f(x)$ » veut dire : tout élément de $F$ est l'image d'au moins un élément de $E$.",
  "e": "Injective : $\\forall x, y \\in E,\\ f(x) = f(y) \\Rightarrow x = y$. Surjective : $\\forall y \\in F,\\ \\exists x \\in E,\\ y = f(x)$. Bijective : $\\forall y \\in F,\\ \\exists ! x \\in E,\\ y = f(x)$."
 },
 "T7": {
  "t": "Signe d'un produit ou d'un quotient",
  "b": "Un produit ou un quotient est positif quand les facteurs ont le même signe (nombre pair de signes $-$). On fait un tableau de signes : une ligne par facteur, puis une ligne pour le résultat.",
  "e": "$(x - 1)(x + 2)$ est négatif seulement pour $x$ entre $-2$ et $1$."
 }
};

export const rigorBank = {
 "notion-1-a1": {
  "tools": [
   "T5",
   "T2"
  ],
  "proofs": [
   {
    "t": "Montrer que deux ensembles sont égaux (double inclusion)",
    "q": "Soit $A = \\{x \\in \\mathbb{R} \\mid x^2 - 3x + 2 = 0\\}$ et $B = \\{1, 2\\}$. Montrer que $A = B$.",
    "lines": [
     [
      "Montrons d'abord que $A \\subset B$.",
      "On veut prouver que tout élément de $A$ est dans $B$."
     ],
     [
      "Soit $x \\in A$.",
      "On prend un élément quelconque de $A$ : on ne sait rien de lui, sauf qu'il est dans $A$."
     ],
     [
      "Alors §x^2 - 3x + 2 = 0.",
      "Être dans $A$ veut dire vérifier l'équation."
     ],
     [
      "Donc §(x - 1)(x - 2) = 0.",
      "On factorise : en développant $(x-1)(x-2)$, on retrouve bien $x^2 - 3x + 2$."
     ],
     [
      "Donc §x = 1 \\text{ ou } x = 2, c'est-à-dire $x \\in B$.",
      "Un produit est nul si l'un des facteurs est nul."
     ],
     [
      "Montrons maintenant que $B \\subset A$.",
      "On fait le chemin inverse : tout élément de $B$ est-il dans $A$ ?"
     ],
     [
      "$1^2 - 3 \\times 1 + 2 = 0 et §2^2 - 3 \\times 2 + 2 = 0.$",
      "On vérifie que $1$ et $2$ satisfont bien l'équation."
     ]
    ],
    "c": "On a $A \\subset B$ et $B \\subset A$, donc $A = B$."
   }
  ]
 },
 "notion-1-a2": {
  "tools": [
   "T5"
  ],
  "proofs": [
   {
    "t": "Démontrer une égalité d'ensembles par équivalences",
    "q": "Montrer que $A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$.",
    "lines": [
     [
      "Soit $x$ un élément quelconque.",
      "On raisonne sur un élément « générique »."
     ],
     [
      "$x \\in A \\cap (B \\cup C) \\iff x \\in A \\text{ et } x \\in B \\cup C$",
      "Définition de l'intersection."
     ],
     [
      "$\\iff x \\in A \\text{ et } (x \\in B \\text{ ou } x \\in C)$",
      "Définition de l'union."
     ],
     [
      "$\\iff (x \\in A \\text{ et } x \\in B) \\text{ ou } (x \\in A \\text{ et } x \\in C)$",
      "« et » se distribue sur « ou », comme la multiplication sur l'addition."
     ],
     [
      "$\\iff x \\in (A \\cap B) \\cup (A \\cap C)$",
      "On revient aux définitions de l'intersection, puis de l'union."
     ]
    ],
    "c": "Les deux ensembles ont exactement les mêmes éléments : ils sont égaux."
   }
  ]
 },
 "notion-1-b1": {
  "tools": [
   "T1",
   "T2",
   "T5"
  ],
  "proofs": [
   {
    "t": "Relation d'équivalence « avoir la même image »",
    "q": "Sur $\\mathbb{R}$, on pose $x \\, R \\, y \\iff x^2 - x = y^2 - y$. Montrer que $R$ est une relation d'équivalence et déterminer la classe de $x$.",
    "lines": [
     [
      "Réflexivité : pour tout $x$, §x^2 - x = x^2 - x, donc $x \\, R \\, x$.",
      "Un nombre est toujours égal à lui-même."
     ],
     [
      "Symétrie : si $x \\, R \\, y$, alors §x^2 - x = y^2 - y, donc §y^2 - y = x^2 - x, donc $y \\, R \\, x$.",
      "On lit l'égalité à l'envers."
     ],
     [
      "Transitivité : si $x \\, R \\, y$ et $y \\, R \\, z$, alors §x^2 - x = y^2 - y = z^2 - z, donc $x \\, R \\, z$.",
      "Si $a = b$ et $b = c$ alors $a = c$."
     ],
     [
      "Classe de $x$ : §y \\, R \\, x \\iff y^2 - x^2 - (y - x) = 0",
      "On met tout d'un côté."
     ],
     [
      "$\\iff (y - x)(y + x) - (y - x) = 0 \\iff (y - x)(y + x - 1) = 0$",
      "Factorisation : $a^2 - b^2$, puis facteur commun $(y - x)$."
     ],
     [
      "$\\iff y = x \\text{ ou } y = 1 - x$",
      "Produit nul."
     ]
    ],
    "c": "$R$ est une relation d'équivalence, et la classe de $x$ est $\\{x,\\ 1 - x\\}$."
   }
  ]
 },
 "notion-1-c1": {
  "tools": [
   "T6"
  ],
  "proofs": [
   {
    "t": "Vérifier qu'une application est bien définie",
    "q": "Soit $f : \\mathbb{R} \\setminus \\{2\\} \\to \\mathbb{R}$, $f(x) = \\dfrac{1}{x - 2}$. Pourquoi est-ce une application ?",
    "lines": [
     [
      "Soit $x \\in \\mathbb{R} \\setminus \\{2\\}$.",
      "On prend un élément quelconque de l'ensemble de départ."
     ],
     [
      "Comme $x \\neq 2$, on a §x - 2 \\neq 0.",
      "C'est cette condition qui rend la division possible."
     ],
     [
      "Donc §\\dfrac{1}{x - 2} existe : c'est un réel, et il est unique.",
      "À chaque $x$ du départ, on associe UNE seule valeur dans l'arrivée."
     ]
    ],
    "c": "Tout élément de l'ensemble de départ a une image et une seule : $f$ est une application. Si on avait pris $\\mathbb{R}$ comme départ, ce n'en serait pas une : $2$ n'aurait pas d'image."
   }
  ]
 },
 "notion-1-c2": {
  "tools": [
   "T1",
   "T2"
  ],
  "proofs": [
   {
    "t": "Une restriction injective (avec factorisation)",
    "q": "Montrer que $g : [0, +\\infty[ \\to \\mathbb{R}$, $g(x) = x^2$ est injective.",
    "lines": [
     [
      "Soient $a, b \\in [0, +\\infty[$ tels que $g(a) = g(b)$.",
      "Début classique de toute preuve d'injectivité."
     ],
     [
      "Alors §a^2 = b^2, donc §a^2 - b^2 = 0.",
      "On met tout d'un côté."
     ],
     [
      "Donc §(a - b)(a + b) = 0.",
      "Factorisation de 3ème : $a^2 - b^2 = (a - b)(a + b)$."
     ],
     [
      "Donc §a - b = 0 \\text{ ou } a + b = 0.",
      "Produit nul."
     ],
     [
      "Si $a + b = 0$, comme $a \\geq 0$ et $b \\geq 0$, on a forcément $a = b = 0$.",
      "Deux nombres positifs dont la somme est nulle sont nuls tous les deux."
     ],
     [
      "Dans tous les cas, $a = b$.",
      "Les deux cas mènent à la même conclusion."
     ]
    ],
    "c": "$g$ est injective. Sur $\\mathbb{R}$ tout entier, $a + b = 0$ est possible avec $a = 1$ et $b = -1$ : c'est pourquoi $x \\mapsto x^2$ n'est pas injective sur $\\mathbb{R}$."
   }
  ]
 },
 "notion-1-c2b": {
  "tools": [
   "T5",
   "T6"
  ],
  "proofs": [
   {
    "t": "Calculer une image réciproque",
    "q": "Soit $f(x) = x^2$ de $\\mathbb{R}$ dans $\\mathbb{R}$. Déterminer $f^{-1}([1, 4])$.",
    "lines": [
     [
      "Soit $x \\in \\mathbb{R}$. §x \\in f^{-1}([1, 4]) \\iff f(x) \\in [1, 4]",
      "Définition de l'image réciproque."
     ],
     [
      "$\\iff 1 \\leq x^2 \\leq 4$",
      "On remplace $f(x)$ par $x^2$."
     ],
     [
      "$\\iff 1 \\leq |x| \\leq 2$",
      "On passe à la racine carrée : les nombres sont positifs, et $\\sqrt{x^2} = |x|$."
     ],
     [
      "$\\iff x \\in [1, 2] \\text{ ou } x \\in [-2, -1]$",
      "$|x|$ est entre $1$ et $2$ : $x$ est soit positif, soit négatif."
     ]
    ],
    "c": "$f^{-1}([1, 4]) = [-2, -1] \\cup [1, 2]$."
   },
   {
    "t": "Image directe d'une réunion",
    "q": "Montrer que $f(A \\cup A') = f(A) \\cup f(A')$.",
    "lines": [
     [
      "Soit $y \\in F$. §y \\in f(A \\cup A') \\iff \\exists x \\in A \\cup A',\\ y = f(x)",
      "Définition de l'image directe."
     ],
     [
      "$\\iff (\\exists x \\in A,\\ y = f(x)) \\text{ ou } (\\exists x \\in A',\\ y = f(x))$",
      "Ce $x$ est dans $A$ ou dans $A'$."
     ],
     [
      "$\\iff y \\in f(A) \\text{ ou } y \\in f(A')$",
      "Définition de l'image directe, appliquée deux fois."
     ],
     [
      "$\\iff y \\in f(A) \\cup f(A')$",
      "Définition de la réunion."
     ]
    ],
    "c": "Les deux ensembles ont les mêmes éléments : égalité démontrée."
   }
  ]
 },
 "notion-1-c3": {
  "tools": [
   "T1",
   "T2",
   "T3",
   "T5",
   "T6"
  ],
  "proofs": [
   {
    "t": "Injectivité d'une fraction (produit en croix)",
    "q": "Montrer que $f : \\mathbb{R} \\setminus \\{3\\} \\to \\mathbb{R}$, $f(x) = \\dfrac{2x + 1}{x - 3}$ est injective.",
    "lines": [
     [
      "Soient $x, y \\in \\mathbb{R} \\setminus \\{3\\}$ tels que $f(x) = f(y)$.",
      "On suppose que deux éléments ont la même image."
     ],
     [
      "$\\dfrac{2x + 1}{x - 3} = \\dfrac{2y + 1}{y - 3}$",
      "On écrit l'égalité."
     ],
     [
      "$\\Rightarrow (2x + 1)(y - 3) = (2y + 1)(x - 3)$",
      "Produit en croix, permis car $x - 3 \\neq 0$ et $y - 3 \\neq 0$."
     ],
     [
      "$\\Rightarrow 2xy - 6x + y - 3 = 2xy - 6y + x - 3$",
      "On développe les deux côtés."
     ],
     [
      "$\\Rightarrow -6x + y = -6y + x$",
      "On simplifie $2xy$ et $-3$ des deux côtés."
     ],
     [
      "$\\Rightarrow 7y = 7x \\Rightarrow x = y$",
      "On regroupe les $x$ et les $y$, puis on divise par $7$."
     ]
    ],
    "c": "$f$ est injective."
   },
   {
    "t": "Injectivité avec factorisation",
    "q": "Montrer que $f : [2, +\\infty[ \\to \\mathbb{R}$, $f(x) = x^2 - 4x$ est injective.",
    "lines": [
     [
      "Soient $x, y \\geq 2$ tels que $f(x) = f(y)$.",
      "Début classique."
     ],
     [
      "$x^2 - 4x = y^2 - 4y \\Rightarrow x^2 - y^2 - 4(x - y) = 0$",
      "On met tout d'un côté et on regroupe."
     ],
     [
      "$\\Rightarrow (x - y)(x + y) - 4(x - y) = 0 \\Rightarrow (x - y)(x + y - 4) = 0$",
      "Factorisation : $x^2 - y^2 = (x-y)(x+y)$, puis facteur commun $(x - y)$."
     ],
     [
      "$\\Rightarrow x = y \\text{ ou } x + y = 4$",
      "Produit nul."
     ],
     [
      "Si $x + y = 4$ : comme $x \\geq 2$ et $y \\geq 2$, on a $x + y \\geq 4$, avec égalité seulement si $x = y = 2$. Donc $x = y$.",
      "On élimine le second cas : il n'arrive que si $x = y = 2$."
     ]
    ],
    "c": "Dans tous les cas $x = y$ : $f$ est injective."
   },
   {
    "t": "Montrer qu'une application n'est PAS injective",
    "q": "Montrer que $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2 - 4x$ n'est pas injective.",
    "lines": [
     [
      "$f(0) = 0$",
      "On calcule l'image de $0$."
     ],
     [
      "$f(4) = 16 - 16 = 0$",
      "Puis celle de $4$."
     ],
     [
      "$0 \\neq 4$ et pourtant $f(0) = f(4)$.",
      "Deux éléments différents, une même image : un seul contre-exemple suffit."
     ]
    ],
    "c": "$f$ n'est pas injective."
   },
   {
    "t": "Injectivité avec un cube (niveau difficile)",
    "q": "Montrer que $f(x) = x^3 + x$ est injective sur $\\mathbb{R}$.",
    "lines": [
     [
      "Soient $x, y \\in \\mathbb{R}$ tels que §x^3 + x = y^3 + y.",
      "Début classique."
     ],
     [
      "$\\Rightarrow x^3 - y^3 + x - y = 0$",
      "On met tout d'un côté."
     ],
     [
      "$\\Rightarrow (x - y)(x^2 + xy + y^2) + (x - y) = 0$",
      "On utilise $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$."
     ],
     [
      "$\\Rightarrow (x - y)(x^2 + xy + y^2 + 1) = 0$",
      "Facteur commun $(x - y)$."
     ],
     [
      "Or §x^2 + xy + y^2 = \\left(x + \\tfrac{y}{2}\\right)^2 + \\tfrac{3y^2}{4} \\geq 0, donc le second facteur est $\\geq 1 > 0$.",
      "On écrit le second facteur comme un carré plus un positif : il ne peut jamais être nul."
     ],
     [
      "Le produit est nul et le second facteur est non nul, donc §x - y = 0.",
      "Produit nul."
     ]
    ],
    "c": "$x = y$ : $f$ est injective."
   }
  ]
 },
 "notion-1-c4": {
  "tools": [
   "T4",
   "T6"
  ],
  "proofs": [
   {
    "t": "Surjectivité : on résout $f(x) = y$",
    "q": "Montrer que $f : \\mathbb{R} \\setminus \\{3\\} \\to \\mathbb{R} \\setminus \\{2\\}$, $f(x) = \\dfrac{2x + 1}{x - 3}$ est surjective.",
    "lines": [
     [
      "Soit $y \\in \\mathbb{R} \\setminus \\{2\\}$. Cherchons $x \\in \\mathbb{R} \\setminus \\{3\\}$ tel que $f(x) = y$.",
      "On prend un élément quelconque de l'arrivée et on cherche un antécédent."
     ],
     [
      "$f(x) = y \\iff 2x + 1 = y(x - 3)$",
      "On multiplie par $x - 3$, qui est non nul."
     ],
     [
      "$\\iff 2x - yx = -3y - 1 \\iff x(2 - y) = -3y - 1$",
      "On range les termes en $x$ d'un côté et on factorise par $x$."
     ],
     [
      "$\\iff x = \\dfrac{3y + 1}{y - 2}$",
      "On divise par $2 - y$, non nul car $y \\neq 2$."
     ],
     [
      "Ce $x$ est différent de $3$ : sinon $3y + 1 = 3(y - 2)$, soit $1 = -6$, ce qui est faux.",
      "IMPORTANT : on vérifie que la solution trouvée est bien dans l'ensemble de départ."
     ]
    ],
    "c": "Tout $y \\in \\mathbb{R} \\setminus \\{2\\}$ a un antécédent : $f$ est surjective."
   },
   {
    "t": "Déterminer l'image avec le discriminant",
    "q": "Soit $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2 - 4x$. Déterminer $f(\\mathbb{R})$ et dire si $f$ est surjective.",
    "lines": [
     [
      "Soit $y \\in \\mathbb{R}$. $y \\in f(\\mathbb{R}) \\iff$ l'équation §x^2 - 4x - y = 0 a une solution réelle.",
      "On cherche pour quels $y$ l'équation d'inconnue $x$ a une solution."
     ],
     [
      "Son discriminant est §\\Delta = 16 + 4y.",
      "$a = 1$, $b = -4$, $c = -y$ : $\\Delta = b^2 - 4ac = 16 + 4y$."
     ],
     [
      "Il y a une solution $\\iff \\Delta \\geq 0 \\iff y \\geq -4$.",
      "Condition d'existence d'une racine réelle."
     ]
    ],
    "c": "$f(\\mathbb{R}) = [-4, +\\infty[ \\neq \\mathbb{R}$ : $f$ n'est pas surjective (par exemple $-5$ n'a pas d'antécédent). En revanche $x \\mapsto x^2 - 4x$ de $\\mathbb{R}$ dans $[-4, +\\infty[$ est surjective."
   }
  ]
 },
 "notion-1-c5": {
  "tools": [
   "T4",
   "T6"
  ],
  "proofs": [
   {
    "t": "Bijectivité : une équation, une seule solution",
    "q": "Montrer que $f : \\mathbb{R} \\setminus \\{3\\} \\to \\mathbb{R} \\setminus \\{2\\}$, $f(x) = \\dfrac{2x + 1}{x - 3}$ est bijective.",
    "lines": [
     [
      "Soit $y \\in \\mathbb{R} \\setminus \\{2\\}$. On résout $f(x) = y$ d'inconnue $x \\in \\mathbb{R} \\setminus \\{3\\}$.",
      "Pour la bijectivité, on étudie UNE équation en demandant « exactement une solution »."
     ],
     [
      "$f(x) = y \\iff x = \\dfrac{3y + 1}{y - 2}$",
      "Calcul de la notion précédente : toutes les étapes sont des équivalences."
     ],
     [
      "Cette valeur existe (car $y \\neq 2$), est différente de $3$, et c'est la seule solution.",
      "Existence : surjectivité. Unicité : injectivité."
     ]
    ],
    "c": "$\\forall y \\in \\mathbb{R} \\setminus \\{2\\},\\ \\exists ! x \\in \\mathbb{R} \\setminus \\{3\\},\\ y = f(x)$ : $f$ est bijective."
   },
   {
    "t": "Bijectivité avec le discriminant",
    "q": "Montrer que $g : [2, +\\infty[ \\to [-4, +\\infty[$, $g(x) = x^2 - 4x$ est bijective.",
    "lines": [
     [
      "Soit $y \\geq -4$. On résout §x^2 - 4x - y = 0 avec $x \\geq 2$.",
      "On cherche les antécédents de $y$."
     ],
     [
      "$\\Delta = 16 + 4y \\geq 0, donc §x = 2 \\pm \\sqrt{4 + y}.$",
      "Formule des racines : $\\frac{4 \\pm \\sqrt{16 + 4y}}{2} = 2 \\pm \\sqrt{4 + y}$."
     ],
     [
      "Pour $x \\geq 2$, seule §x = 2 + \\sqrt{4 + y} convient.",
      "L'autre solution est $\\leq 2$ (et vaut $2$ seulement si $y = -4$, ce qui donne la même valeur)."
     ]
    ],
    "c": "Pour tout $y \\geq -4$ il y a exactement un antécédent dans $[2, +\\infty[$ : $g$ est bijective, et $g^{-1}(y) = 2 + \\sqrt{y + 4}$."
   }
  ]
 },
 "notion-1-c6": {
  "tools": [
   "T5",
   "T6"
  ],
  "proofs": [
   {
    "t": "La composée de deux injections est injective",
    "q": "Montrer que si $f : E \\to F$ et $g : F \\to G$ sont injectives, alors $g \\circ f$ est injective.",
    "lines": [
     [
      "Soient $x, y \\in E$ tels que §(g \\circ f)(x) = (g \\circ f)(y).",
      "Début classique."
     ],
     [
      "Alors §g(f(x)) = g(f(y)).",
      "Définition de la composée."
     ],
     [
      "Comme $g$ est injective, §f(x) = f(y).",
      "On applique l'injectivité de $g$ aux éléments $f(x)$ et $f(y)$ de $F$."
     ],
     [
      "Comme $f$ est injective, §x = y.",
      "On applique l'injectivité de $f$."
     ]
    ],
    "c": "$g \\circ f$ est injective."
   },
   {
    "t": "Si $g \\circ f$ est injective, alors $f$ l'est",
    "q": "Montrer que si $g \\circ f$ est injective, alors $f$ est injective.",
    "lines": [
     [
      "Soient $x, y \\in E$ tels que §f(x) = f(y).",
      "On veut montrer $x = y$."
     ],
     [
      "Alors §g(f(x)) = g(f(y)), c'est-à-dire §(g \\circ f)(x) = (g \\circ f)(y).",
      "On applique $g$ des deux côtés : des éléments égaux ont des images égales."
     ],
     [
      "Comme $g \\circ f$ est injective, §x = y.",
      "C'est l'hypothèse."
     ]
    ],
    "c": "$f$ est injective. (On ne peut rien en déduire sur $g$ seule.)"
   },
   {
    "t": "Calculer une composée",
    "q": "Soit $f(x) = 2x - 1$ et $g(x) = x^2$. Calculer $g \\circ f$ et $f \\circ g$.",
    "lines": [
     [
      "$(g \\circ f)(x) = g(f(x)) = g(2x - 1) = (2x - 1)^2$",
      "On remplace $x$ par $f(x)$ dans la formule de $g$."
     ],
     [
      "$= 4x^2 - 4x + 1$",
      "Identité remarquable $(a - b)^2 = a^2 - 2ab + b^2$."
     ],
     [
      "$(f \\circ g)(x) = f(x^2) = 2x^2 - 1$",
      "On remplace $x$ par $g(x)$ dans la formule de $f$."
     ]
    ],
    "c": "$g \\circ f \\neq f \\circ g$ : l'ordre compte."
   }
  ]
 },
 "notion-1-c7": {
  "tools": [
   "T4",
   "T3"
  ],
  "proofs": [
   {
    "t": "Déterminer la réciproque puis la vérifier",
    "q": "Soit $f : \\mathbb{R} \\setminus \\{3\\} \\to \\mathbb{R} \\setminus \\{2\\}$, $f(x) = \\dfrac{2x + 1}{x - 3}$ (bijective). Déterminer $f^{-1}$ et la vérifier.",
    "lines": [
     [
      "Pour $y \\neq 2$ : §f(x) = y \\iff x = \\dfrac{3y + 1}{y - 2}",
      "Résolution de l'équation $f(x) = y$ (voir les notions précédentes)."
     ],
     [
      "Donc §f^{-1}(y) = \\dfrac{3y + 1}{y - 2}.",
      "La réciproque associe à $y$ son unique antécédent."
     ],
     [
      "Vérification : §f(f^{-1}(y)) = \\dfrac{2 \\cdot \\frac{3y+1}{y-2} + 1}{\\frac{3y+1}{y-2} - 3} = \\dfrac{\\frac{6y + 2 + y - 2}{y - 2}}{\\frac{3y + 1 - 3y + 6}{y - 2}}",
      "On remplace $x$ par $f^{-1}(y)$ dans $f$ et on met sur le même dénominateur."
     ],
     [
      "$= \\dfrac{7y}{7} = y$",
      "Les dénominateurs $y - 2$ se simplifient."
     ]
    ],
    "c": "$f \\circ f^{-1} = \\mathrm{Id}$ : la réciproque est correcte."
   },
   {
    "t": "Réciproque d'une composée",
    "q": "Montrer que $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$ lorsque $f$ et $g$ sont bijectives.",
    "lines": [
     [
      "Soit $z \\in G$. §(g \\circ f)(x) = z \\iff g(f(x)) = z",
      "On cherche l'antécédent de $z$ par $g \\circ f$."
     ],
     [
      "$\\iff f(x) = g^{-1}(z)$",
      "On applique $g^{-1}$ (permis car $g$ est bijective)."
     ],
     [
      "$\\iff x = f^{-1}(g^{-1}(z))$",
      "On applique $f^{-1}$."
     ]
    ],
    "c": "On « défait » dans l'ordre inverse : d'abord $g$, puis $f$. C'est comme les chaussettes et les chaussures."
   }
  ]
 },
 "notion-2-a1": {
  "tools": [],
  "proofs": [
   {
    "t": "Identification des coefficients",
    "q": "Trouver $a, b, c$ tels que $x^2 + 3x + 2 = a(x - 1)^2 + b(x - 1) + c$ pour tout $x$.",
    "lines": [
     [
      "Développons : §a(x-1)^2 + b(x-1) + c = ax^2 + (-2a + b)x + (a - b + c)",
      "$(x - 1)^2 = x^2 - 2x + 1$, puis on regroupe par puissances de $x$."
     ],
     [
      "Deux polynômes sont égaux si et seulement si leurs coefficients sont égaux : §a = 1,\\ -2a + b = 3,\\ a - b + c = 2",
      "Principe d'identification : coefficient de $x^2$, de $x$, puis terme constant."
     ],
     [
      "Donc $a = 1$, puis $b = 3 + 2 = 5$, puis $c = 2 - 1 + 5 = 6$.",
      "On résout de proche en proche."
     ]
    ],
    "c": "$x^2 + 3x + 2 = (x - 1)^2 + 5(x - 1) + 6$. Vérification : $x^2 - 2x + 1 + 5x - 5 + 6 = x^2 + 3x + 2$."
   }
  ]
 },
 "notion-2-b1": {
  "tools": [
   "T1"
  ],
  "proofs": [
   {
    "t": "Factoriser une différence de cubes",
    "q": "Factoriser $x^3 - 8$.",
    "lines": [
     [
      "On reconnaît $8 = 2^3$ : §x^3 - 8 = x^3 - 2^3.",
      "On fait apparaître deux cubes."
     ],
     [
      "Formule : §a^3 - b^3 = (a - b)(a^2 + ab + b^2) avec $a = x$ et $b = 2$.",
      "Identité à connaître."
     ],
     [
      "$x^3 - 8 = (x - 2)(x^2 + 2x + 4)$",
      "On remplace."
     ],
     [
      "Vérification : §(x - 2)(x^2 + 2x + 4) = x^3 + 2x^2 + 4x - 2x^2 - 4x - 8 = x^3 - 8",
      "On redéveloppe pour contrôler."
     ]
    ],
    "c": "$x^3 - 8 = (x - 2)(x^2 + 2x + 4)$."
   },
   {
    "t": "Factoriser complètement",
    "q": "Factoriser $x^4 - 16$.",
    "lines": [
     [
      "$x^4 - 16 = (x^2)^2 - 4^2 = (x^2 - 4)(x^2 + 4)$",
      "Première différence de carrés."
     ],
     [
      "$x^2 - 4 = (x - 2)(x + 2)$",
      "Deuxième différence de carrés."
     ],
     [
      "$x^2 + 4$ ne se factorise pas dans $\\mathbb{R}$.",
      "Une somme de carrés ne se factorise pas dans les réels."
     ]
    ],
    "c": "$x^4 - 16 = (x - 2)(x + 2)(x^2 + 4)$."
   }
  ]
 },
 "notion-2-c1": {
  "tools": [
   "T2"
  ],
  "proofs": [
   {
    "t": "Si $P(a) = 0$, alors $(x - a)$ divise $P$",
    "q": "Montrer que $a$ est racine de $P$ si et seulement si $(x - a)$ divise $P$.",
    "lines": [
     [
      "Division de $P$ par $(x - a)$ : §P(x) = (x - a)Q(x) + R, où $R$ est un nombre.",
      "Le reste a un degré strictement inférieur à $1$ : c'est une constante."
     ],
     [
      "On remplace $x$ par $a$ : §P(a) = 0 \\times Q(a) + R = R.",
      "Le facteur $(x - a)$ s'annule en $x = a$."
     ],
     [
      "Donc §R = P(a).",
      "Le reste est exactement $P(a)$."
     ],
     [
      "Si $P(a) = 0$, alors $R = 0$ et §P(x) = (x - a)Q(x).",
      "Le polynôme se factorise par $(x - a)$."
     ]
    ],
    "c": "$P(a) = 0 \\iff (x - a)$ divise $P$."
   },
   {
    "t": "Factoriser un polynôme de degré 3",
    "q": "Factoriser $P(x) = x^3 - 7x + 6$.",
    "lines": [
     [
      "$P(1) = 1 - 7 + 6 = 0$",
      "On teste de petites valeurs : $1$ est racine."
     ],
     [
      "Horner avec $1, 0, -7, 6$ et $a = 1$ : §1,\\ 0 + 1 = 1,\\ -7 + 1 = -6,\\ 6 - 6 = 0",
      "Le reste est bien $0$ et le quotient a pour coefficients $1, 1, -6$."
     ],
     [
      "$P(x) = (x - 1)(x^2 + x - 6)$",
      "On écrit la factorisation."
     ],
     [
      "$x^2 + x - 6 = (x - 2)(x + 3)$",
      "Deux nombres de produit $-6$ et de somme $1$ : $3$ et $-2$."
     ]
    ],
    "c": "$P(x) = (x - 1)(x - 2)(x + 3)$."
   }
  ]
 },
 "notion-2-c2": {
  "tools": [],
  "proofs": [
   {
    "t": "Division euclidienne posée",
    "q": "Diviser $A(x) = x^3 + 2x^2 + 3$ par $B(x) = x^2 + 1$.",
    "lines": [
     [
      "$x^3 \\div x^2 = x ; x \\cdot B = x^3 + x$",
      "On divise les termes de plus haut degré."
     ],
     [
      "$A - xB = 2x^2 - x + 3$",
      "On soustrait."
     ],
     [
      "$2x^2 \\div x^2 = 2 ; 2 \\cdot B = 2x^2 + 2$",
      "On recommence avec ce qui reste."
     ],
     [
      "$(2x^2 - x + 3) - (2x^2 + 2) = -x + 1$",
      "Le reste $-x + 1$ est de degré $1$, strictement inférieur à celui de $B$ : on s'arrête."
     ]
    ],
    "c": "$A = B \\times (x + 2) + (-x + 1)$. Vérification : $(x^2 + 1)(x + 2) = x^3 + 2x^2 + x + 2$ ; en ajoutant $-x + 1$ on retrouve $x^3 + 2x^2 + 3$."
   }
  ]
 },
 "notion-3-a1": {
  "tools": [
   "T3",
   "T5"
  ],
  "proofs": [
   {
    "t": "Équation avec condition d'existence",
    "q": "Résoudre dans $\\mathbb{R}$ : $\\dfrac{x + 1}{x - 2} = 3$.",
    "lines": [
     [
      "Condition d'existence : §x - 2 \\neq 0, donc §x \\neq 2.",
      "On commence toujours par dire pour quelles valeurs l'expression existe."
     ],
     [
      "Pour $x \\neq 2$ : §\\dfrac{x + 1}{x - 2} = 3 \\iff x + 1 = 3(x - 2)",
      "On multiplie par $x - 2$, qui est non nul : c'est une équivalence."
     ],
     [
      "$\\iff x + 1 = 3x - 6 \\iff 7 = 2x \\iff x = \\dfrac{7}{2}$",
      "On développe, on range, on divise par $2$."
     ],
     [
      "$\\dfrac{7}{2} \\neq 2$ : la valeur trouvée respecte la condition d'existence.",
      "On vérifie toujours que la solution est autorisée."
     ]
    ],
    "c": "$S = \\left\\{\\dfrac{7}{2}\\right\\}$."
   }
  ]
 },
 "notion-3-b1": {
  "tools": [
   "T7"
  ],
  "proofs": [
   {
    "t": "Inéquation avec quotient (tableau de signes)",
    "q": "Résoudre dans $\\mathbb{R}$ : $\\dfrac{x - 1}{x + 2} \\geq 0$.",
    "lines": [
     [
      "Condition d'existence : §x \\neq -2.",
      "Le dénominateur ne doit pas être nul."
     ],
     [
      "On ne multiplie PAS par $x + 2$.",
      "Son signe change selon $x$, donc le sens de l'inégalité changerait aussi : piège classique."
     ],
     [
      "$x - 1 \\geq 0 \\iff x \\geq 1 et §x + 2 > 0 \\iff x > -2.$",
      "On étudie le signe de chaque facteur : une ligne par facteur dans le tableau."
     ],
     [
      "Pour $x < -2$ : numérateur $< 0$ et dénominateur $< 0$, donc quotient $> 0$.",
      "Deux signes $-$ donnent un $+$."
     ],
     [
      "Pour $-2 < x < 1$ : numérateur $< 0$ et dénominateur $> 0$, donc quotient $< 0$. Pour $x \\geq 1$ : quotient $\\geq 0$.",
      "On lit le tableau zone par zone."
     ]
    ],
    "c": "$S = ]-\\infty, -2[ \\cup [1, +\\infty[$. Le nombre $-2$ est exclu (interdit) et $1$ est inclus (le quotient vaut $0$)."
   }
  ]
 },
 "notion-4-a1": {
  "tools": [
   "T1",
   "T5"
  ],
  "proofs": [
   {
    "t": "Démonstration de la formule du discriminant",
    "q": "Soit $ax^2 + bx + c = 0$ avec $a \\neq 0$. Retrouver la formule des solutions.",
    "lines": [
     [
      "On factorise par $a$ : §a\\left(x^2 + \\dfrac{b}{a}x + \\dfrac{c}{a}\\right) = 0.",
      "On veut faire apparaître un carré."
     ],
     [
      "$x^2 + \\dfrac{b}{a}x = \\left(x + \\dfrac{b}{2a}\\right)^2 - \\dfrac{b^2}{4a^2}$",
      "Identité remarquable à l'envers : $(u + v)^2 = u^2 + 2uv + v^2$ avec $2uv = \\frac{b}{a}x$."
     ],
     [
      "Donc §ax^2 + bx + c = a\\left[\\left(x + \\dfrac{b}{2a}\\right)^2 - \\dfrac{b^2 - 4ac}{4a^2}\\right]",
      "On regroupe les constantes : $\\frac{c}{a} - \\frac{b^2}{4a^2} = \\frac{4ac - b^2}{4a^2}$."
     ],
     [
      "Avec §\\Delta = b^2 - 4ac : l'équation devient §\\left(x + \\dfrac{b}{2a}\\right)^2 = \\dfrac{\\Delta}{4a^2}.",
      "C'est la forme canonique. Un carré est toujours $\\geq 0$."
     ],
     [
      "Si $\\Delta < 0$ : aucune solution. Si $\\Delta = 0$ : §x = -\\dfrac{b}{2a}. Si $\\Delta > 0$ : §x = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a}.",
      "On discute selon le signe de $\\Delta$."
     ]
    ],
    "c": "On a démontré la formule du cours."
   }
  ]
 },
 "notion-4-b1": {
  "tools": [
   "T2",
   "T7"
  ],
  "proofs": [
   {
    "t": "Démonstration du signe du trinôme",
    "q": "Si $\\Delta > 0$, justifier que $ax^2 + bx + c$ a le signe de $a$ à l'extérieur des racines.",
    "lines": [
     [
      "$P(x) = ax^2 + bx + c = a(x - x_1)(x - x_2)$ avec $x_1 < x_2$.",
      "Factorisation grâce aux racines."
     ],
     [
      "Le signe de $P(x)$ est celui du produit de $a$, de $(x - x_1)$ et de $(x - x_2)$.",
      "On étudie le signe des trois facteurs."
     ],
     [
      "Si $x < x_1$ : $x - x_1 < 0$ et $x - x_2 < 0$, leur produit est positif : $P(x)$ a le signe de $a$.",
      "À gauche des racines."
     ],
     [
      "Si $x_1 < x < x_2$ : $x - x_1 > 0$ et $x - x_2 < 0$, produit négatif : $P(x)$ a le signe contraire de $a$.",
      "Entre les racines."
     ],
     [
      "Si $x > x_2$ : les deux facteurs sont positifs : $P(x)$ a le signe de $a$.",
      "À droite des racines."
     ]
    ],
    "c": "Signe de $a$ à l'extérieur des racines, signe contraire entre les racines."
   }
  ]
 },
 "notion-5-a1": {
  "tools": [],
  "proofs": [
   {
    "t": "Transposée d'une somme",
    "q": "Montrer que $(A + B)^T = A^T + B^T$.",
    "lines": [
     [
      "Soient $A = (a_{ij})$ et $B = (b_{ij})$ de même dimension.",
      "$a_{ij}$ est le nombre situé ligne $i$, colonne $j$."
     ],
     [
      "Par définition, §(A + B)_{ij} = a_{ij} + b_{ij}.",
      "L'addition se fait case par case."
     ],
     [
      "$\\left((A + B)^T\\right)_{ij} = (A + B)_{ji} = a_{ji} + b_{ji}$",
      "Transposer, c'est échanger les indices de ligne et de colonne."
     ],
     [
      "$(A^T)_{ij} + (B^T)_{ij} = a_{ji} + b_{ji}$",
      "Même calcul, par définition."
     ]
    ],
    "c": "Les deux matrices ont les mêmes coefficients : $(A + B)^T = A^T + B^T$."
   }
  ]
 },
 "notion-5-b1": {
  "tools": [],
  "proofs": [
   {
    "t": "Calculer un produit avec la formule",
    "q": "Calculer $AB$ pour $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ et $B = \\begin{pmatrix} 0 & 1 \\\\ 5 & 2 \\end{pmatrix}$.",
    "lines": [
     [
      "Formule : §(AB)_{ij} = \\sum_{k} a_{ik} b_{kj}",
      "Le coefficient ligne $i$, colonne $j$ s'obtient en multipliant terme à terme la ligne $i$ de $A$ par la colonne $j$ de $B$, puis en additionnant."
     ],
     [
      "$(AB)_{11} = 1 \\times 0 + 2 \\times 5 = 10$",
      "Ligne 1 de $A$ avec colonne 1 de $B$."
     ],
     [
      "$(AB)_{12} = 1 \\times 1 + 2 \\times 2 = 5$",
      "Ligne 1 de $A$ avec colonne 2 de $B$."
     ],
     [
      "$(AB)_{21} = 3 \\times 0 + 4 \\times 5 = 20 et §(AB)_{22} = 3 \\times 1 + 4 \\times 2 = 11$",
      "Même principe avec la ligne 2 de $A$."
     ]
    ],
    "c": "$AB = \\begin{pmatrix} 10 & 5 \\\\ 20 & 11 \\end{pmatrix}$."
   },
   {
    "t": "Démonstration de la formule de l'inverse 2×2",
    "q": "Soit $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$. Justifier la formule de $A^{-1}$.",
    "lines": [
     [
      "Posons $M = \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$.",
      "On propose un candidat."
     ],
     [
      "$AM = \\begin{pmatrix} ad - bc & -ab + ba \\\\ cd - dc & -cb + da \\end{pmatrix} = \\begin{pmatrix} ad - bc & 0 \\\\ 0 & ad - bc \\end{pmatrix}$",
      "Produit ligne par colonne : $-ab + ba = 0$ et $cd - dc = 0$."
     ],
     [
      "Donc §AM = (ad - bc) I_2.",
      "On obtient le déterminant fois la matrice identité."
     ],
     [
      "Si $ad - bc \\neq 0$ : §A \\times \\dfrac{1}{ad - bc} M = I_2.",
      "On divise par le déterminant, ce qui est permis car il est non nul."
     ]
    ],
    "c": "$A^{-1} = \\dfrac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$ quand $ad - bc \\neq 0$."
   }
  ]
 }
};
