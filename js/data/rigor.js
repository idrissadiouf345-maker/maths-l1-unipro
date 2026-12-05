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
 },
 "T8": {
  "t": "Prouver l'égalité de deux ensembles : deux méthodes",
  "b": "Méthode 1, la double inclusion : on montre $A \\subset B$, puis $B \\subset A$. Méthode 2, les équivalences : on prend $x$ quelconque et on enchaîne $x \\in A \\iff \\dots \\iff x \\in B$. La seconde est plus courte, mais chaque équivalence doit être justifiée.",
  "e": "« Soit $x \\in E$. $x \\in A \\iff \\dots \\iff x \\in B$. Donc $A = B$. »"
 },
 "T9": {
  "t": "Les 4 propriétés d'une relation (et un piège)",
  "b": "Réflexive : $\\forall x,\\ x \\, R \\, x$. Symétrique : $x \\, R \\, y \\Rightarrow y \\, R \\, x$. Antisymétrique : ($x \\, R \\, y$ et $y \\, R \\, x$) $\\Rightarrow x = y$. Transitive : ($x \\, R \\, y$ et $y \\, R \\, z$) $\\Rightarrow x \\, R \\, z$. Équivalence = réflexive + symétrique + transitive. Ordre = réflexive + antisymétrique + transitive. Exemples : « $=$ » a les quatre propriétés ; « $\\leq$ » est réflexive, antisymétrique, transitive ; « $<$ » est antisymétrique et transitive seulement ; « divise » dans $\\mathbb{N}^*$ est un ordre ; « congruence modulo $n$ » est une équivalence. Piège : symétrique + transitive n'entraîne PAS réflexive (la relation vide sur $\\{1, 2\\}$ est symétrique et transitive, mais pas réflexive).",
  "e": "Dans $\\mathbb{R}$ : $1 \\leq 2$ mais $2 \\leq 1$ est faux, donc « $\\leq$ » n'est pas symétrique."
 },
 "T10": {
  "t": "Une équation, trois questions",
  "b": "Pour étudier $f : E \\to F$, on regarde toujours la même équation $f(x) = y$ d'inconnue $x$. Injective : a-t-elle AU PLUS une solution ? Surjective : a-t-elle AU MOINS une solution ? Bijective : a-t-elle EXACTEMENT une solution ?",
  "e": "$f(x) = x^2$ de $\\mathbb{R}$ dans $\\mathbb{R}$ : $x^2 = 4$ a deux solutions (pas injective) ; $x^2 = -1$ n'en a aucune (pas surjective)."
 },
 "T11": {
  "t": "Tout dépend des ensembles de départ et d'arrivée",
  "b": "Injective, surjective, bijective ne dépendent pas seulement de la formule de $f$, mais aussi de son ensemble de départ et de son ensemble d'arrivée. En réduisant le départ (restriction) on peut rendre une application injective ; en réduisant l'arrivée à l'image, on peut la rendre surjective.",
  "e": "$x \\mapsto x^2$ n'est ni injective ni surjective de $\\mathbb{R}$ dans $\\mathbb{R}$, mais elle est bijective de $[0, +\\infty[$ dans $[0, +\\infty[$."
 },
 "T12": {
  "t": "Trouver une racine évidente",
  "b": "Pour factoriser un polynôme, on cherche d'abord une racine « évidente » en testant des petites valeurs : $0$, $1$, $-1$, $2$, $-2$... Si le polynôme a des coefficients entiers, ses racines entières divisent son terme constant : pour $x^3 - 7x + 6$, teste les diviseurs de $6$ : $\\pm 1, \\pm 2, \\pm 3, \\pm 6$.",
  "e": "$P(1) = 1 - 7 + 6 = 0$ : $1$ est racine."
 },
 "T13": {
  "t": "Signe de $ax + b$ et valeurs interdites",
  "b": "$ax + b$ s'annule en $x = -\\dfrac{b}{a}$ : il a le signe de $a$ à droite de cette valeur et le signe contraire à gauche. Dans un tableau de signes, une valeur interdite (dénominateur nul) se marque par une double barre, et le crochet est toujours ouvert en cette valeur.",
  "e": "$2x + 1$ est négatif avant $-\\frac{1}{2}$ et positif après."
 },
 "T14": {
  "t": "Résoudre un problème en 5 étapes",
  "b": "1) Choisir l'inconnue. 2) Mettre le problème en équation. 3) Résoudre. 4) Vérifier dans l'énoncé. 5) Conclure par une phrase avec l'unité.",
  "e": "« Soit $x$ le nombre de kilomètres... Le trajet fait $12$ km. »"
 },
 "T15": {
  "t": "Forme canonique par $\\alpha$ et $\\beta$",
  "b": "$ax^2 + bx + c = a(x - \\alpha)^2 + \\beta$ avec $\\alpha = -\\dfrac{b}{2a}$ et $\\beta = f(\\alpha)$ (la valeur du trinôme en $\\alpha$). Le point $(\\alpha, \\beta)$ est le sommet de la parabole.",
  "e": "$x^2 - 10x + 16$ : $\\alpha = 5$, $\\beta = 25 - 50 + 16 = -9$, donc $(x - 5)^2 - 9$."
 },
 "T16": {
  "t": "Quand peut-on multiplier deux matrices ?",
  "b": "On peut multiplier $A$ par $B$ seulement si le nombre de colonnes de $A$ est égal au nombre de lignes de $B$. Si $A$ est $m \\times n$ et $B$ est $n \\times p$, alors $AB$ est $m \\times p$.",
  "e": "$(2 \\times 3)$ fois $(3 \\times 4)$ donne $(2 \\times 4)$."
 },
 "T17": {
  "t": "La méthode du professeur pour l'injectivité (6 étapes)",
  "b": "1) Écrire « Soient $x, x'$ tels que $f(x) = f(x')$ ». 2) Écrire l'égalité des deux expressions et faire disparaître les fractions (produit en croix). 3) Tout passer d'un côté pour obtenir « $= 0$ ». 4) Factoriser : sortir le facteur $(x - x')$. 5) Utiliser le produit nul : un facteur vaut $0$ ou l'autre. 6) Regarder le second facteur : s'il ne peut s'annuler que si $x = x'$, la fonction est injective ; s'il peut s'annuler avec $x \\neq x'$, elle ne l'est pas, et on donne un contre-exemple.",
  "e": "$f(x) = \\dfrac{2x}{x^2 + 1}$ donne $(x - x')(1 - xx') = 0$ ; comme $xx' = 1$ est possible avec $x \\neq x'$, $f$ n'est pas injective."
 },
 "T18": {
  "t": "Relations sur des couples : la méthode en 5 étapes",
  "b": "1) Recopier la définition de $(x, y) \\, R \\, (x', y')$ pour les couples qu'on utilise. 2) Tester les propriétés une par une (réflexive, symétrique, antisymétrique, transitive). 3) Pour la transitivité, numéroter les hypothèses ① $(x, y) \\, R \\, (x', y')$ et ② $(x', y') \\, R \\, (x'', y'')$, puis les combiner (addition, multiplication, enchaînement d'inégalités) pour obtenir $(x, y) \\, R \\, (x'', y'')$. 4) Pour montrer qu'une propriété est FAUSSE, donner un contre-exemple avec des nombres. 5) Conclure : équivalence (réflexive + symétrique + transitive), ordre (réflexive + antisymétrique + transitive), ou ni l'un ni l'autre. Ordre total : deux couples quelconques sont toujours comparables.",
  "e": "Pour $(x, y) \\, R \\, (x', y') \\iff x \\leq x' \\text{ et } y \\leq y'$ : $(1, 0)$ et $(0, 1)$ ne sont pas comparables, donc l'ordre n'est pas total."
 }
};

export const rigorBank = {
 "notion-1-a1": {
  "tools": [
   "T5",
   "T2",
   "T8"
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
      "Alors $x^2 - 3x + 2 = 0$.",
      "Être dans $A$ veut dire vérifier l'équation."
     ],
     [
      "Donc $(x - 1)(x - 2) = 0$.",
      "On factorise : en développant $(x-1)(x-2)$, on retrouve bien $x^2 - 3x + 2$."
     ],
     [
      "Donc $x = 1 \\text{ ou } x = 2$, c'est-à-dire $x \\in B$.",
      "Un produit est nul si l'un des facteurs est nul."
     ],
     [
      "Montrons maintenant que $B \\subset A$.",
      "On fait le chemin inverse : tout élément de $B$ est-il dans $A$ ?"
     ],
     [
      "$1^2 - 3 \\times 1 + 2 = 0$ et $2^2 - 3 \\times 2 + 2 = 0$.",
      "On vérifie que $1$ et $2$ satisfont bien l'équation."
     ]
    ],
    "c": "On a $A \\subset B$ et $B \\subset A$, donc $A = B$."
   },
   {
    "t": "Une équivalence entre parties : $\\mathcal{P}(A) \\subset \\mathcal{P}(B) \\iff A \\subset B$",
    "q": "Montrer que $\\mathcal{P}(A) \\subset \\mathcal{P}(B) \\iff A \\subset B$.",
    "lines": [
     [
      "($\\Rightarrow$) Supposons $\\mathcal{P}(A) \\subset \\mathcal{P}(B)$.",
      "On démontre d'abord le sens « de gauche à droite »."
     ],
     [
      "Comme $A \\subset A$, on a $A \\in \\mathcal{P}(A)$.",
      "$A$ est une partie de lui-même."
     ],
     [
      "Donc $A \\in \\mathcal{P}(B)$, c'est-à-dire $A \\subset B$.",
      "Par hypothèse, toute partie de $A$ est une partie de $B$."
     ],
     [
      "($\\Leftarrow$) Supposons $A \\subset B$. Soit $X \\in \\mathcal{P}(A)$, c'est-à-dire $X \\subset A$.",
      "Sens « de droite à gauche » : on prend une partie quelconque de $A$."
     ],
     [
      "Comme $X \\subset A$ et $A \\subset B$, on a $X \\subset B$, donc $X \\in \\mathcal{P}(B)$.",
      "L'inclusion est transitive : un petit paquet dans un paquet moyen, lui-même dans un grand paquet."
     ]
    ],
    "c": "Les deux sens sont démontrés : $\\mathcal{P}(A) \\subset \\mathcal{P}(B) \\iff A \\subset B$."
   },
   {
    "t": "Nombre de parties d'un ensemble fini",
    "q": "Montrer qu'un ensemble $E$ à $n$ éléments a exactement $2^n$ parties.",
    "lines": [
     [
      "Écrivons $E = \\{a_1, a_2, \\dots, a_n\\}$.",
      "On numérote les éléments."
     ],
     [
      "Une partie de $E$ est entièrement décrite en répondant, pour chaque $k$, à la question « $a_k$ est-il dans la partie ? ».",
      "Pour chaque élément : $2$ choix (dedans ou dehors)."
     ],
     [
      "Les $n$ choix sont indépendants : il y a $2 \\times 2 \\times \\dots \\times 2$ (n fois) possibilités.",
      "Principe de multiplication."
     ],
     [
      "Donc $|\\mathcal{P}(E)| = 2^n$.",
      "Vérification pour $n = 2$ : $\\{a, b\\}$ a bien $4$ parties."
     ]
    ],
    "c": "Un ensemble à $n$ éléments a exactement $2^n$ parties."
   }
  ]
 },
 "notion-1-a2": {
  "tools": [
   "T5",
   "T8"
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
   },
   {
    "t": "Lois de De Morgan",
    "q": "Montrer que $\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}$ (complémentaires dans $E$).",
    "lines": [
     [
      "Soit $x \\in E$. $x \\in \\overline{A \\cup B} \\iff x \\notin A \\cup B$",
      "Définition du complémentaire."
     ],
     [
      "$\\iff \\text{non}\\,(x \\in A \\text{ ou } x \\in B)$",
      "Définition de l'union."
     ],
     [
      "$\\iff x \\notin A \\text{ et } x \\notin B$",
      "Le contraire de « ou » est « et » : c'est la règle de négation de la logique."
     ],
     [
      "$\\iff x \\in \\overline{A} \\cap \\overline{B}$",
      "Définition de l'intersection."
     ]
    ],
    "c": "La loi de De Morgan sur les ensembles est la règle « non (P ou Q) = (non P) et (non Q) » appliquée aux éléments."
   },
   {
    "t": "Complémentaire et inclusion",
    "q": "Montrer que $A \\subset B \\iff \\overline{B} \\subset \\overline{A}$.",
    "lines": [
     [
      "($\\Rightarrow$) Supposons $A \\subset B$. Soit $x \\in \\overline{B}$, donc $x \\notin B$.",
      "On prend un élément quelconque hors de $B$."
     ],
     [
      "Si $x$ était dans $A$, il serait dans $B$ (car $A \\subset B$) : contradiction.",
      "Raisonnement par l'absurde."
     ],
     [
      "Donc $x \\notin A$, c'est-à-dire $x \\in \\overline{A}$ : on a montré $\\overline{B} \\subset \\overline{A}$.",
      "Conclusion du premier sens."
     ],
     [
      "($\\Leftarrow$) On applique ce qu'on vient de démontrer à $\\overline{B} \\subset \\overline{A}$ : on obtient $\\overline{\\overline{A}} \\subset \\overline{\\overline{B}}$, soit $A \\subset B$.",
      "Le complémentaire du complémentaire est l'ensemble de départ."
     ]
    ],
    "c": "$A \\subset B \\iff \\overline{B} \\subset \\overline{A}$."
   },
   {
    "t": "Cardinal d'un produit cartésien",
    "q": "Montrer que si $A$ a $p$ éléments et $B$ a $q$ éléments, alors $A \\times B$ a $p \\times q$ éléments.",
    "lines": [
     [
      "Fixons un élément $a \\in A$.",
      "On range les couples selon leur première coordonnée."
     ],
     [
      "Les couples de la forme $(a, b)$ sont au nombre de $q$ (un par élément $b$ de $B$).",
      "Pour chaque $a$, $q$ couples."
     ],
     [
      "Comme il y a $p$ éléments $a$, il y a $p \\times q$ couples en tout.",
      "On additionne $p$ fois le nombre $q$."
     ]
    ],
    "c": "$|A \\times B| = |A| \\times |B|$. Attention : $A \\times B \\neq B \\times A$ en général (par exemple $(1, 0) \\neq (0, 1)$)."
   }
  ]
 },
 "notion-1-b1": {
  "tools": [
   "T18",
   "T1",
   "T2",
   "T5",
   "T9"
  ],
  "proofs": [
   {
    "t": "Relation d'équivalence « avoir la même image »",
    "q": "Sur $\\mathbb{R}$, on pose $x \\, R \\, y \\iff x^2 - x = y^2 - y$. Montrer que $R$ est une relation d'équivalence et déterminer la classe de $x$.",
    "lines": [
     [
      "Réflexivité : pour tout $x$, $x^2 - x = x^2 - x$, donc $x \\, R \\, x$.",
      "Un nombre est toujours égal à lui-même."
     ],
     [
      "Symétrie : si $x \\, R \\, y$, alors $x^2 - x = y^2 - y$, donc $y^2 - y = x^2 - x$, donc $y \\, R \\, x$.",
      "On lit l'égalité à l'envers."
     ],
     [
      "Transitivité : si $x \\, R \\, y$ et $y \\, R \\, z$, alors $x^2 - x = y^2 - y = z^2 - z$, donc $x \\, R \\, z$.",
      "Si $a = b$ et $b = c$ alors $a = c$."
     ],
     [
      "Classe de $x$ : $y \\, R \\, x \\iff y^2 - x^2 - (y - x) = 0$",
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
   },
   {
    "t": "La congruence modulo 3 et ses classes",
    "q": "Sur $\\mathbb{Z}$, on pose $x \\equiv y \\iff x - y$ est un multiple de $3$. Montrer que c'est une relation d'équivalence et donner ses classes.",
    "lines": [
     [
      "Réflexivité : $x - x = 0 = 3 \\times 0$.",
      "Zéro est un multiple de $3$."
     ],
     [
      "Symétrie : si $x - y = 3k$, alors $y - x = 3(-k)$.",
      "L'opposé d'un multiple de $3$ est un multiple de $3$."
     ],
     [
      "Transitivité : si $x - y = 3k$ et $y - z = 3k'$, alors $x - z = 3(k + k')$.",
      "On additionne les deux égalités."
     ],
     [
      "Par division euclidienne, tout entier s'écrit $x = 3q + r$ avec $r \\in \\{0, 1, 2\\}$.",
      "Le reste $r$ est $0$, $1$ ou $2$."
     ],
     [
      "Si $x = 3q + r$ et $y = 3q' + r'$ : $x - y = 3(q - q') + (r - r')$, et $r - r' \\in \\{-2, \\dots, 2\\}$ n'est multiple de $3$ que s'il vaut $0$.",
      "Donc $x \\equiv y$ si et seulement si $x$ et $y$ ont le même reste."
     ]
    ],
    "c": "$\\equiv$ est une relation d'équivalence ayant $3$ classes : les multiples de $3$, les nombres de reste $1$, et ceux de reste $2$."
   },
   {
    "t": "La divisibilité est une relation d'ordre (partiel)",
    "q": "Sur $\\mathbb{N}^*$, on pose $x \\, R \\, y \\iff x$ divise $y$. Montrer que $R$ est une relation d'ordre. Est-il total ?",
    "lines": [
     [
      "Réflexivité : $x = x \\times 1$, donc $x$ divise $x$.",
      "Tout nombre se divise lui-même."
     ],
     [
      "Antisymétrie : si $x$ divise $y$ et $y$ divise $x$, alors $x \\leq y$ et $y \\leq x$, donc $x = y$.",
      "Un diviseur d'un entier strictement positif est inférieur ou égal à cet entier."
     ],
     [
      "Transitivité : si $y = xk$ et $z = yk'$, alors $z = x(kk')$.",
      "On remplace $y$ par $xk$."
     ],
     [
      "Ordre total ? $2$ ne divise pas $3$ et $3$ ne divise pas $2$ : ces deux nombres ne sont pas comparables.",
      "Un seul contre-exemple suffit."
     ]
    ],
    "c": "$R$ est une relation d'ordre, mais pas un ordre total."
   },
   {
    "t": "Relation sur les couples (preuve avec deux équations numérotées)",
    "q": "Sur $\\mathbb{R}^2$, on pose $(x, y) \\, R \\, (x', y') \\iff x + y' = x' + y$. Montrer que $R$ est une relation d'équivalence et donner la classe de $(0, 0)$.",
    "lines": [
     [
      "Réflexivité : $x + y = x + y$, donc $(x, y) \\, R \\, (x, y)$.",
      "Un couple est toujours en relation avec lui-même."
     ],
     [
      "Symétrie : si $(x, y) \\, R \\, (x', y')$, alors $x + y' = x' + y$, c'est-à-dire $x' + y = x + y'$, donc $(x', y') \\, R \\, (x, y)$.",
      "On lit l'égalité à l'envers : la condition est la même dans les deux sens."
     ],
     [
      "Transitivité : on suppose ① $x + y' = x' + y$ et ② $x' + y'' = x'' + y'$.",
      "Pour trois couples, on écrit deux équations numérotées."
     ],
     [
      "① + ② : $x + y' + x' + y'' = x' + y + x'' + y'$",
      "On additionne les deux égalités membre à membre."
     ],
     [
      "On simplifie $x'$ et $y'$ des deux côtés : $x + y'' = y + x''$.",
      "Ce qui apparaît des deux côtés se supprime."
     ],
     [
      "Donc $(x, y) \\, R \\, (x'', y'')$.",
      "C'est la définition de la relation entre le premier et le troisième couple."
     ],
     [
      "Classe de $(0, 0)$ : $(x, y) \\, R \\, (0, 0) \\iff x + 0 = 0 + y \\iff x = y$.",
      "On remplace $(x', y')$ par $(0, 0)$ dans la définition."
     ]
    ],
    "c": "$R$ est une relation d'équivalence, et la classe de $(0, 0)$ est la diagonale $\\{(x, x) \\mid x \\in \\mathbb{R}\\}$. (Exercice classique du même style que celui de ton tableau.)"
   },
   {
    "t": "Relation d'ordre sur les couples (ordre produit)",
    "q": "Sur $\\mathbb{R}^2$, on pose $(x, y) \\, R \\, (x', y') \\iff x \\leq x' \\text{ et } y \\leq y'$. Montrer que $R$ est une relation d'ordre. Est-elle totale ?",
    "lines": [
     [
      "Réflexivité : $x \\leq x$ et $y \\leq y$, donc $(x, y) \\, R \\, (x, y)$.",
      "Un couple est toujours comparable à lui-même."
     ],
     [
      "Antisymétrie : on suppose ① $(x, y) \\, R \\, (x', y')$ et ② $(x', y') \\, R \\, (x, y)$.",
      "On numérote les deux hypothèses."
     ],
     [
      "① donne $x \\leq x'$ et $y \\leq y'$ ; ② donne $x' \\leq x$ et $y' \\leq y$.",
      "On écrit ce que chaque hypothèse signifie."
     ],
     [
      "Donc $x = x'$ et $y = y'$, c'est-à-dire $(x, y) = (x', y')$.",
      "Si $x \\leq x'$ et $x' \\leq x$ alors $x = x'$ ; de même pour $y$."
     ],
     [
      "Transitivité : si ① $(x, y) \\, R \\, (x', y')$ et ② $(x', y') \\, R \\, (x'', y'')$, alors $x \\leq x' \\leq x''$ et $y \\leq y' \\leq y''$.",
      "On enchaîne les inégalités."
     ],
     [
      "Donc $x \\leq x''$ et $y \\leq y''$, c'est-à-dire $(x, y) \\, R \\, (x'', y'')$.",
      "C'est la définition entre le premier et le troisième couple."
     ],
     [
      "Ordre total ? Prenons $(1, 0)$ et $(0, 1)$. On a $1 \\leq 0$ faux, donc $(1, 0) \\, R \\, (0, 1)$ est faux ; et $1 \\leq 0$ faux aussi dans $(0, 1) \\, R \\, (1, 0)$.",
      "Un seul contre-exemple suffit : ces deux couples ne sont comparables dans aucun sens."
     ]
    ],
    "c": "$R$ est une relation d'ordre, mais pas un ordre total (c'est un ordre partiel)."
   },
   {
    "t": "Ordre lexicographique (comme le dictionnaire)",
    "q": "Sur $\\mathbb{R}^2$, on pose $(x, y) \\, R \\, (x', y') \\iff x < x' \\text{ ou } (x = x' \\text{ et } y \\leq y')$. Montrer que $R$ est un ordre total.",
    "lines": [
     [
      "Réflexivité : $x = x$ et $y \\leq y$, donc $(x, y) \\, R \\, (x, y)$.",
      "On est dans le second cas de la définition."
     ],
     [
      "Antisymétrie : on suppose ① $(x, y) \\, R \\, (x', y')$ et ② $(x', y') \\, R \\, (x, y)$.",
      "On numérote les hypothèses."
     ],
     [
      "Si $x < x'$, ② exigerait $x' < x$ ou $x' = x$ : impossible. Donc $x = x'$.",
      "On élimine le cas $x < x'$."
     ],
     [
      "Alors ① et ② donnent $y \\leq y'$ et $y' \\leq y$, donc $y = y'$.",
      "Même nombre de départ : on compare les deuxièmes coordonnées."
     ],
     [
      "Transitivité : on suppose ① $(x, y) \\, R \\, (x', y')$ et ② $(x', y') \\, R \\, (x'', y'')$. Cas $x < x'$ : ② donne $x' \\leq x''$, donc $x < x''$.",
      "Premier cas : la première coordonnée est déjà strictement plus petite."
     ],
     [
      "Cas $x = x'$ et $y \\leq y'$ : si $x' < x''$ alors $x < x''$ ; si $x' = x''$ et $y' \\leq y''$ alors $x = x''$ et $y \\leq y''$.",
      "Second cas : deux sous-cas selon ②. Dans tous, $(x, y) \\, R \\, (x'', y'')$."
     ],
     [
      "Totalité : si $x \\neq x'$, l'un des deux est strictement plus petit ; si $x = x'$, on compare $y$ et $y'$.",
      "Deux couples sont toujours comparables."
     ]
    ],
    "c": "$R$ est une relation d'ordre totale : c'est l'ordre du dictionnaire (on compare d'abord la première lettre, puis la seconde)."
   },
   {
    "t": "Relation d'équivalence avec un produit : $xy = x'y'$",
    "q": "Sur $\\mathbb{R}^2$, on pose $(x, y) \\, R \\, (x', y') \\iff xy = x'y'$. Montrer que $R$ est une relation d'équivalence et déterminer la classe de $(1, 1)$.",
    "lines": [
     [
      "Réflexivité : $xy = xy$, donc $(x, y) \\, R \\, (x, y)$.",
      "Un nombre est égal à lui-même."
     ],
     [
      "Symétrie : si $xy = x'y'$, alors $x'y' = xy$, donc $(x', y') \\, R \\, (x, y)$.",
      "On lit l'égalité à l'envers."
     ],
     [
      "Transitivité : ① $xy = x'y'$ et ② $x'y' = x''y''$ donnent $xy = x''y''$.",
      "Si $a = b$ et $b = c$ alors $a = c$ (ici $a = xy$, $b = x'y'$, $c = x''y''$)."
     ],
     [
      "Classe de $(1, 1)$ : $(x, y) \\, R \\, (1, 1) \\iff xy = 1 \\times 1 = 1$.",
      "On remplace $(x', y')$ par $(1, 1)$."
     ]
    ],
    "c": "$R$ est une relation d'équivalence, et la classe de $(1, 1)$ est $\\{(x, y) \\mid xy = 1\\}$, c'est-à-dire l'hyperbole $y = \\frac{1}{x}$ (avec $x \\neq 0$). Règle : une relation du type « $F(a) = F(b)$ » (même image) est toujours une relation d'équivalence."
   },
   {
    "t": "Équivalence avec un produit en croix : $xy' = x'y$",
    "q": "Sur $\\mathbb{R}^* \\times \\mathbb{R}$ (premier nombre non nul), on pose $(x, y) \\, R \\, (x', y') \\iff xy' = x'y$. Montrer que $R$ est une relation d'équivalence.",
    "lines": [
     [
      "Réflexivité : $xy = xy$, donc $(x, y) \\, R \\, (x, y)$.",
      "Dans la définition on remplace $(x', y')$ par $(x, y)$."
     ],
     [
      "Symétrie : si $xy' = x'y$, alors $x'y = xy'$, donc $(x', y') \\, R \\, (x, y)$.",
      "La condition est la même lue dans l'autre sens."
     ],
     [
      "Transitivité : ① $xy' = x'y$ et ② $x'y'' = x''y'$.",
      "On numérote les hypothèses."
     ],
     [
      "On multiplie ② par $x$ : $xx'y'' = xx''y'$. Puis, avec ①, $xx''y' = x''(xy') = x''x'y$.",
      "On remplace $xy'$ par $x'y$ grâce à ①."
     ],
     [
      "Donc $xx'y'' = x'x''y$, soit $x'(xy'' - x''y) = 0$.",
      "On met tout d'un côté et on factorise par $x'$."
     ],
     [
      "Comme $x' \\neq 0$, on obtient $xy'' = x''y$, c'est-à-dire $(x, y) \\, R \\, (x'', y'')$.",
      "On utilise l'hypothèse que le premier nombre est non nul : sans elle, on ne pourrait pas simplifier."
     ],
     [
      "Sur $\\mathbb{R}^2$ tout entier, la transitivité échoue : $(1, 0) \\, R \\, (0, 0)$ et $(0, 0) \\, R \\, (0, 1)$ mais $1 \\times 1 \\neq 0 \\times 0$, donc $(1, 0)$ n'est pas en relation avec $(0, 1)$.",
      "Contre-exemple : c'est pour cela qu'on exclut $x = 0$."
     ]
    ],
    "c": "$R$ est une relation d'équivalence sur $\\mathbb{R}^* \\times \\mathbb{R}$ : deux couples sont en relation quand ils ont le même rapport $\\frac{y}{x}$."
   },
   {
    "t": "Ni ordre ni équivalence : contre-exemples avec des couples",
    "q": "Sur $\\mathbb{R}^2$, on pose $(x, y) \\, R \\, (x', y') \\iff x \\leq x'$. Étudier réflexivité, symétrie, antisymétrie, transitivité.",
    "lines": [
     [
      "Réflexivité : $x \\leq x$, donc $(x, y) \\, R \\, (x, y)$ : vraie.",
      "On teste avec le couple en relation avec lui-même."
     ],
     [
      "Transitivité : $x \\leq x'$ et $x' \\leq x''$ donnent $x \\leq x''$ : vraie.",
      "On enchaîne les inégalités."
     ],
     [
      "Symétrie : $(0, 0) \\, R \\, (1, 0)$ est vrai ($0 \\leq 1$), mais $(1, 0) \\, R \\, (0, 0)$ est faux ($1 \\leq 0$) : fausse.",
      "Un contre-exemple avec des nombres suffit pour réfuter."
     ],
     [
      "Antisymétrie : $(1, 0) \\, R \\, (1, 5)$ et $(1, 5) \\, R \\, (1, 0)$ sont vrais (car $1 \\leq 1$), mais $(1, 0) \\neq (1, 5)$ : fausse.",
      "Deux couples différents peuvent avoir la même première coordonnée."
     ]
    ],
    "c": "$R$ est réflexive et transitive, mais ni symétrique ni antisymétrique : ce n'est ni une relation d'équivalence, ni une relation d'ordre. Elle ne regarde que la première coordonnée."
   },
   {
    "t": "Ni ordre ni équivalence : la longueur d'un couple",
    "q": "Sur $\\mathbb{R}^2$, on pose $(x, y) \\, R \\, (x', y') \\iff x^2 + y^2 \\leq x'^2 + y'^2$. Quelles propriétés a $R$ ?",
    "lines": [
     [
      "Réflexivité : $x^2 + y^2 \\leq x^2 + y^2$ : vraie.",
      "Une quantité est inférieure ou égale à elle-même."
     ],
     [
      "Transitivité : ① $x^2 + y^2 \\leq x'^2 + y'^2$ et ② $x'^2 + y'^2 \\leq x''^2 + y''^2$ donnent $x^2 + y^2 \\leq x''^2 + y''^2$ : vraie.",
      "On enchaîne les inégalités."
     ],
     [
      "Symétrie : $(0, 0) \\, R \\, (1, 0)$ vrai ($0 \\leq 1$) mais $(1, 0) \\, R \\, (0, 0)$ faux ($1 \\leq 0$) : fausse.",
      "Contre-exemple."
     ],
     [
      "Antisymétrie : $(1, 0) \\, R \\, (0, 1)$ et $(0, 1) \\, R \\, (1, 0)$ sont vrais ($1 \\leq 1$) mais $(1, 0) \\neq (0, 1)$ : fausse.",
      "Deux couples différents peuvent avoir la même « taille »."
     ]
    ],
    "c": "$R$ est réflexive et transitive uniquement : ce n'est ni une équivalence ni un ordre. (C'est un « préordre ».)"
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
      "Comme $x \\neq 2$, on a $x - 2 \\neq 0$.",
      "C'est cette condition qui rend la division possible."
     ],
     [
      "Donc $\\dfrac{1}{x - 2} existe$ : c'est un réel, et il est unique.",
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
      "Alors $a^2 = b^2$, donc $a^2 - b^2 = 0$.",
      "On met tout d'un côté."
     ],
     [
      "Donc $(a - b)(a + b) = 0$.",
      "Factorisation de 3ème : $a^2 - b^2 = (a - b)(a + b)$."
     ],
     [
      "Donc $a - b = 0 \\text{ ou } a + b = 0$.",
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
      "Soit $x \\in \\mathbb{R}$. $x \\in f^{-1}([1, 4]) \\iff f(x) \\in [1, 4]$",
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
      "Soit $y \\in F$. $y \\in f(A \\cup A') \\iff \\exists x \\in A \\cup A',\\ y = f(x)$",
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
   "T17",
   "T1",
   "T2",
   "T3",
   "T5",
   "T6",
   "T10",
   "T11"
  ],
  "proofs": [
   {
    "t": "L'exercice du professeur : la factorisation ne conclut pas toujours",
    "q": "Soit $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = \\dfrac{2x}{x^2 + 1}$. Étudier l'injectivité de $f$.",
    "lines": [
     [
      "Soient $x, x' \\in \\mathbb{R}$ tels que $f(x) = f(x')$.",
      "Début classique. La lettre $x'$ (« $x$ prime ») est un deuxième nombre, comme $y$ dans les autres preuves."
     ],
     [
      "$\\dfrac{2x}{x^2 + 1} = \\dfrac{2x'}{x'^2 + 1}$",
      "On écrit l'égalité. Les dénominateurs ne s'annulent jamais : $x^2 + 1 \\geq 1$."
     ],
     [
      "$\\Rightarrow 2x(x'^2 + 1) = 2x'(x^2 + 1)$",
      "Produit en croix, permis car les dénominateurs sont non nuls."
     ],
     [
      "$\\Rightarrow x(x'^2 + 1) = x'(x^2 + 1)$",
      "On divise les deux côtés par $2$."
     ],
     [
      "$\\Rightarrow xx'^2 + x = x'x^2 + x'$",
      "On développe."
     ],
     [
      "$\\Rightarrow xx'^2 - x'x^2 + x - x' = 0$",
      "On met tout d'un seul côté."
     ],
     [
      "$\\Rightarrow xx'(x' - x) + (x - x') = 0$",
      "On sort $xx'$ des deux premiers termes."
     ],
     [
      "$\\Rightarrow (x - x') - xx'(x - x') = 0$",
      "On remplace $x' - x$ par $-(x - x')$ pour faire apparaître le même facteur partout."
     ],
     [
      "$\\Rightarrow (x - x')(1 - xx') = 0$",
      "Facteur commun $(x - x')$ : c'est la grande factorisation de la preuve."
     ],
     [
      "$\\Rightarrow x - x' = 0 \\text{ ou } 1 - xx' = 0$",
      "Produit nul."
     ],
     [
      "$\\Rightarrow x = x' \\text{ ou } xx' = 1$",
      "Premier cas : ce qu'on voulait. Second cas : il ne donne PAS $x = x'$."
     ],
     [
      "Le second cas est possible avec $x \\neq x'$ : prenons $x = 2$ et $x' = \\dfrac{1}{2}$, car $xx' = 1$.",
      "Il faut donc chercher un contre-exemple : deux nombres différents dont le produit vaut $1$."
     ],
     [
      "$f(2) = \\dfrac{4}{5}$ et $f\\left(\\dfrac{1}{2}\\right) = \\dfrac{1}{\\frac{1}{4} + 1} = \\dfrac{4}{5}$.",
      "Vérification directe : les deux images sont égales."
     ]
    ],
    "c": "$2 \\neq \\frac{1}{2}$ mais $f(2) = f\\left(\\frac{1}{2}\\right)$ : $f$ n'est pas injective. Règle d'or : après la factorisation, regarde le second facteur. S'il ne peut jamais s'annuler (ou seulement quand $x = x'$), $f$ est injective. S'il peut s'annuler avec $x \\neq x'$, $f$ ne l'est pas."
   },
   {
    "t": "Rendre l'exercice injectif en réduisant l'ensemble de départ",
    "q": "Montrer que la restriction de $f(x) = \\dfrac{2x}{x^2 + 1}$ à $[-1, 1]$ est injective.",
    "lines": [
     [
      "Soient $x, x' \\in [-1, 1]$ tels que $f(x) = f(x')$.",
      "On reprend le début de la preuve précédente."
     ],
     [
      "Par le même calcul, $(x - x')(1 - xx') = 0$.",
      "La factorisation ne dépend pas de l'ensemble de départ."
     ],
     [
      "Si $xx' = 1$ : comme $|x| \\leq 1$ et $|x'| \\leq 1$, on a $|x||x'| \\leq 1$, avec égalité seulement si $|x| = |x'| = 1$.",
      "Un produit de deux nombres de valeur absolue au plus $1$ vaut au plus $1$."
     ],
     [
      "Comme $xx' = 1 > 0$, $x$ et $x'$ ont le même signe, donc $x = x' = 1$ ou $x = x' = -1$.",
      "Dans les deux cas $x = x'$."
     ],
     [
      "Dans tous les cas, $x = x'$.",
      "Les deux facteurs mènent à $x = x'$."
     ]
    ],
    "c": "La restriction de $f$ à $[-1, 1]$ est injective. (On l'a rendue injective en supprimant les nombres $x$ et $\\frac{1}{x}$ qui avaient la même image.)"
   },
   {
    "t": "Un deuxième exercice du même style : $x + \\frac{1}{x}$",
    "q": "Soit $f : \\mathbb{R}^* \\to \\mathbb{R}$, $f(x) = x + \\dfrac{1}{x}$. Étudier l'injectivité de $f$, puis celle de sa restriction à $[1, +\\infty[$.",
    "lines": [
     [
      "Soient $x, x' \\in \\mathbb{R}^*$ tels que $f(x) = f(x')$.",
      "Début classique, avec la notation de ton professeur."
     ],
     [
      "$x + \\dfrac{1}{x} = x' + \\dfrac{1}{x'}$",
      "On écrit l'égalité."
     ],
     [
      "$\\Rightarrow (x - x') + \\left(\\dfrac{1}{x} - \\dfrac{1}{x'}\\right) = 0$",
      "On regroupe les $x$ ensemble et les inverses ensemble."
     ],
     [
      "$\\Rightarrow (x - x') + \\dfrac{x' - x}{xx'} = 0$",
      "On met $\\frac{1}{x} - \\frac{1}{x'}$ au même dénominateur."
     ],
     [
      "$\\Rightarrow (x - x') - \\dfrac{x - x'}{xx'} = 0$",
      "On remplace $x' - x$ par $-(x - x')$ pour faire apparaître le même facteur partout."
     ],
     [
      "$\\Rightarrow (x - x')\\left(1 - \\dfrac{1}{xx'}\\right) = 0$",
      "Facteur commun $(x - x')$."
     ],
     [
      "$\\Rightarrow x = x' \\text{ ou } xx' = 1$",
      "Produit nul ; $1 - \\frac{1}{xx'} = 0$ équivaut à $xx' = 1$."
     ],
     [
      "Le second cas est possible avec $x \\neq x'$ : $x = 2$ et $x' = \\dfrac{1}{2}$.",
      "On cherche un contre-exemple : deux nombres différents de produit $1$."
     ],
     [
      "$f(2) = 2 + \\dfrac{1}{2} = \\dfrac{5}{2}$ et $f\\left(\\dfrac{1}{2}\\right) = \\dfrac{1}{2} + 2 = \\dfrac{5}{2}$.",
      "Vérification : les deux images sont égales."
     ],
     [
      "Sur $[1, +\\infty[$ : si $xx' = 1$ avec $x, x' \\geq 1$, alors $xx' \\geq x' \\geq 1$, avec égalité seulement si $x' = 1$ puis $x = 1$. Donc $x = x' = 1$.",
      "Dans ce cas le second facteur ne s'annule que si $x = x'$ : la restriction est injective."
     ]
    ],
    "c": "$f$ n'est pas injective sur $\\mathbb{R}^*$ (car $f(2) = f(\\frac{1}{2})$), mais sa restriction à $[1, +\\infty[$ l'est."
   },
   {
    "t": "Quand la factorisation donne $(x - x')(x + x')$",
    "q": "Soit $g : \\mathbb{R} \\to \\mathbb{R}$, $g(x) = \\dfrac{x^2}{x^2 + 1}$. Étudier l'injectivité de $g$.",
    "lines": [
     [
      "Soient $x, x' \\in \\mathbb{R}$ tels que $g(x) = g(x')$.",
      "Début classique."
     ],
     [
      "$\\dfrac{x^2}{x^2 + 1} = \\dfrac{x'^2}{x'^2 + 1}$",
      "On écrit l'égalité. Les dénominateurs sont toujours non nuls."
     ],
     [
      "$\\Rightarrow x^2(x'^2 + 1) = x'^2(x^2 + 1)$",
      "Produit en croix."
     ],
     [
      "$\\Rightarrow x^2x'^2 + x^2 = x'^2x^2 + x'^2$",
      "On développe."
     ],
     [
      "$\\Rightarrow x^2 = x'^2$",
      "Le terme $x^2x'^2$ est présent des deux côtés : il disparaît."
     ],
     [
      "$\\Rightarrow (x - x')(x + x') = 0$",
      "Différence de deux carrés : $a^2 - b^2 = (a - b)(a + b)$."
     ],
     [
      "$\\Rightarrow x = x' \\text{ ou } x = -x'$",
      "Produit nul."
     ],
     [
      "Le second cas est possible avec $x \\neq x'$ : $x = 1$ et $x' = -1$.",
      "Contre-exemple : deux nombres opposés."
     ],
     [
      "$g(1) = \\dfrac{1}{2} = g(-1)$.",
      "Vérification."
     ]
    ],
    "c": "$g$ n'est pas injective. Une fonction paire ($g(-x) = g(x)$) n'est jamais injective sur $\\mathbb{R}$."
   },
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
      "Soient $x, y \\in \\mathbb{R}$ tels que $x^3 + x = y^3 + y$.",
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
      "Or $x^2 + xy + y^2 = \\left(x + \\tfrac{y}{2}\\right)^2 + \\tfrac{3y^2}{4} \\geq 0$, donc le second facteur est $\\geq 1 > 0$.",
      "On écrit le second facteur comme un carré plus un positif : il ne peut jamais être nul."
     ],
     [
      "Le produit est nul et le second facteur est non nul, donc $x - y = 0$.",
      "Produit nul."
     ]
    ],
    "c": "$x = y$ : $f$ est injective."
   },
   {
    "t": "Une application strictement monotone est injective",
    "q": "Montrer qu'une fonction $f$ strictement croissante sur un intervalle $I$ est injective.",
    "lines": [
     [
      "Soient $x, y \\in I$ avec $x \\neq y$.",
      "On prouve la contraposée : « $x \\neq y \\Rightarrow f(x) \\neq f(y)$ »."
     ],
     [
      "Quitte à échanger les rôles de $x$ et $y$, on peut supposer $x < y$.",
      "Deux nombres différents sont toujours comparables."
     ],
     [
      "Comme $f$ est strictement croissante, $f(x) < f(y)$.",
      "C'est la définition de strictement croissante."
     ],
     [
      "Donc $f(x) \\neq f(y)$.",
      "Deux nombres tels que l'un est strictement plus petit sont différents."
     ]
    ],
    "c": "$f$ est injective. (Même résultat pour une fonction strictement décroissante.)"
   }
  ]
 },
 "notion-1-c4": {
  "tools": [
   "T4",
   "T6",
   "T10",
   "T11"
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
      "Soit $y \\in \\mathbb{R}$. $y \\in f(\\mathbb{R}) \\iff$ l'équation $x^2 - 4x - y = 0$ a une solution réelle.",
      "On cherche pour quels $y$ l'équation d'inconnue $x$ a une solution."
     ],
     [
      "Son discriminant est $\\Delta = 16 + 4y$.",
      "$a = 1$, $b = -4$, $c = -y$ : $\\Delta = b^2 - 4ac = 16 + 4y$."
     ],
     [
      "Il y a une solution $\\iff \\Delta \\geq 0 \\iff y \\geq -4$.",
      "Condition d'existence d'une racine réelle."
     ]
    ],
    "c": "$f(\\mathbb{R}) = [-4, +\\infty[ \\neq \\mathbb{R}$ : $f$ n'est pas surjective (par exemple $-5$ n'a pas d'antécédent). En revanche $x \\mapsto x^2 - 4x$ de $\\mathbb{R}$ dans $[-4, +\\infty[$ est surjective."
   },
   {
    "t": "Suite de l'exercice du professeur : quelle est l'image de $f$ ?",
    "q": "Soit $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = \\dfrac{2x}{x^2 + 1}$. Déterminer $f(\\mathbb{R})$. $f$ est-elle surjective ?",
    "lines": [
     [
      "Soit $y \\in \\mathbb{R}$. $f(x) = y \\iff 2x = y(x^2 + 1) \\iff yx^2 - 2x + y = 0$",
      "On résout l'équation d'inconnue $x$. Le dénominateur $x^2 + 1$ est toujours non nul."
     ],
     [
      "Si $y = 0$ : l'équation devient $-2x = 0$, de solution $x = 0$.",
      "Dans ce cas ce n'est plus une équation du second degré."
     ],
     [
      "Si $y \\neq 0$ : c'est une équation du second degré, de discriminant $\\Delta = 4 - 4y^2 = 4(1 - y^2)$.",
      "$a = y$, $b = -2$, $c = y$ : $\\Delta = b^2 - 4ac$."
     ],
     [
      "Il y a une solution réelle $\\iff \\Delta \\geq 0 \\iff y^2 \\leq 1 \\iff -1 \\leq y \\leq 1$.",
      "Condition d'existence d'un antécédent."
     ],
     [
      "Pour $y = 2$ : $2x^2 - 2x + 2 = 0$ n'a pas de solution car $\\Delta = -12 < 0$.",
      "Contre-exemple pour la surjectivité sur $\\mathbb{R}$."
     ]
    ],
    "c": "$f(\\mathbb{R}) = [-1, 1] \\neq \\mathbb{R}$ : $f$ n'est pas surjective de $\\mathbb{R}$ dans $\\mathbb{R}$. Elle l'est de $\\mathbb{R}$ dans $[-1, 1]$."
   }
  ]
 },
 "notion-1-c5": {
  "tools": [
   "T4",
   "T6",
   "T10",
   "T11"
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
      "Soit $y \\geq -4$. On résout $x^2 - 4x - y = 0$ avec $x \\geq 2$.",
      "On cherche les antécédents de $y$."
     ],
     [
      "$\\Delta = 16 + 4y \\geq 0$, donc $x = 2 \\pm \\sqrt{4 + y}$.",
      "Formule des racines : $\\frac{4 \\pm \\sqrt{16 + 4y}}{2} = 2 \\pm \\sqrt{4 + y}$."
     ],
     [
      "Pour $x \\geq 2$, seule $x = 2 + \\sqrt{4 + y}$ convient.",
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
      "Soient $x, y \\in E$ tels que $(g \\circ f)(x) = (g \\circ f)(y)$.",
      "Début classique."
     ],
     [
      "Alors $g(f(x)) = g(f(y))$.",
      "Définition de la composée."
     ],
     [
      "Comme $g$ est injective, $f(x) = f(y)$.",
      "On applique l'injectivité de $g$ aux éléments $f(x)$ et $f(y)$ de $F$."
     ],
     [
      "Comme $f$ est injective, $x = y$.",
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
      "Soient $x, y \\in E$ tels que $f(x) = f(y)$.",
      "On veut montrer $x = y$."
     ],
     [
      "Alors $g(f(x)) = g(f(y))$, c'est-à-dire $(g \\circ f)(x) = (g \\circ f)(y)$.",
      "On applique $g$ des deux côtés : des éléments égaux ont des images égales."
     ],
     [
      "Comme $g \\circ f$ est injective, $x = y$.",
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
   },
   {
    "t": "La composée de deux surjections est surjective",
    "q": "Montrer que si $f : E \\to F$ et $g : F \\to G$ sont surjectives, alors $g \\circ f$ est surjective.",
    "lines": [
     [
      "Soit $z \\in G$. On cherche un antécédent de $z$ par $g \\circ f$.",
      "On prend un élément quelconque de l'arrivée finale."
     ],
     [
      "Comme $g$ est surjective, il existe $y \\in F$ tel que $g(y) = z$.",
      "On remonte d'un cran : $z$ a un antécédent par $g$."
     ],
     [
      "Comme $f$ est surjective, il existe $x \\in E$ tel que $f(x) = y$.",
      "On remonte encore : $y$ a un antécédent par $f$."
     ],
     [
      "Alors $(g \\circ f)(x) = g(f(x)) = g(y) = z$.",
      "On vérifie que $x$ convient."
     ]
    ],
    "c": "Tout $z \\in G$ a un antécédent par $g \\circ f$ : $g \\circ f$ est surjective."
   },
   {
    "t": "Si $g \\circ f$ est surjective, alors $g$ est surjective",
    "q": "Montrer que si $g \\circ f$ est surjective, alors $g$ est surjective.",
    "lines": [
     [
      "Soit $z \\in G$.",
      "On prend un élément quelconque de l'arrivée de $g$."
     ],
     [
      "Comme $g \\circ f$ est surjective, il existe $x \\in E$ tel que $g(f(x)) = z$.",
      "C'est l'hypothèse."
     ],
     [
      "Posons $y = f(x)$, qui est un élément de $F$. Alors $g(y) = z$.",
      "On a trouvé un antécédent de $z$ par $g$."
     ]
    ],
    "c": "$g$ est surjective. (On ne peut rien dire de la surjectivité de $f$ seule.)"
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
      "Pour $y \\neq 2$ : $f(x) = y \\iff x = \\dfrac{3y + 1}{y - 2}$",
      "Résolution de l'équation $f(x) = y$ (voir les notions précédentes)."
     ],
     [
      "Donc $f^{-1}(y) = \\dfrac{3y + 1}{y - 2}$.",
      "La réciproque associe à $y$ son unique antécédent."
     ],
     [
      "Vérification : $f(f^{-1}(y)) = \\dfrac{2 \\cdot \\frac{3y+1}{y-2} + 1}{\\frac{3y+1}{y-2} - 3} = \\dfrac{\\frac{6y + 2 + y - 2}{y - 2}}{\\frac{3y + 1 - 3y + 6}{y - 2}}$",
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
      "Soit $z \\in G$. $(g \\circ f)(x) = z \\iff g(f(x)) = z$",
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
      "Développons : $a(x-1)^2 + b(x-1) + c = ax^2 + (-2a + b)x + (a - b + c)$",
      "$(x - 1)^2 = x^2 - 2x + 1$, puis on regroupe par puissances de $x$."
     ],
     [
      "Deux polynômes sont égaux si et seulement si leurs coefficients sont égaux : $a = 1,\\ -2a + b = 3,\\ a - b + c = 2$",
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
      "On reconnaît $8 = 2^3$ : $x^3 - 8 = x^3 - 2^3$.",
      "On fait apparaître deux cubes."
     ],
     [
      "Formule : $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ avec $a = x$ et $b = 2$.",
      "Identité à connaître."
     ],
     [
      "$x^3 - 8 = (x - 2)(x^2 + 2x + 4)$",
      "On remplace."
     ],
     [
      "Vérification : $(x - 2)(x^2 + 2x + 4) = x^3 + 2x^2 + 4x - 2x^2 - 4x - 8 = x^3 - 8$",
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
   "T2",
   "T12"
  ],
  "proofs": [
   {
    "t": "Si $P(a) = 0$, alors $(x - a)$ divise $P$",
    "q": "Montrer que $a$ est racine de $P$ si et seulement si $(x - a)$ divise $P$.",
    "lines": [
     [
      "Division de $P$ par $(x - a)$ : $P(x) = (x - a)Q(x) + R$, où $R$ est un nombre.",
      "Le reste a un degré strictement inférieur à $1$ : c'est une constante."
     ],
     [
      "On remplace $x$ par $a$ : $P(a) = 0 \\times Q(a) + R = R$.",
      "Le facteur $(x - a)$ s'annule en $x = a$."
     ],
     [
      "Donc $R = P(a)$.",
      "Le reste est exactement $P(a)$."
     ],
     [
      "Si $P(a) = 0$, alors $R = 0$ et $P(x) = (x - a)Q(x)$.",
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
      "Horner avec $1, 0, -7, 6$ et $a = 1$ : $1,\\ 0 + 1 = 1,\\ -7 + 1 = -6,\\ 6 - 6 = 0$",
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
   },
   {
    "t": "Factoriser par identification des coefficients",
    "q": "Sachant que $1$ est racine de $P(x) = x^3 - 7x + 6$, trouver $\\alpha, \\beta$ tels que $P(x) = (x - 1)(x^2 + \\alpha x + \\beta)$.",
    "lines": [
     [
      "Développons : $(x - 1)(x^2 + \\alpha x + \\beta) = x^3 + (\\alpha - 1)x^2 + (\\beta - \\alpha)x - \\beta$",
      "On multiplie chaque terme, puis on regroupe par puissances de $x$."
     ],
     [
      "On identifie avec $x^3 + 0x^2 - 7x + 6$ : $\\alpha - 1 = 0,\\ \\beta - \\alpha = -7,\\ -\\beta = 6$",
      "Deux polynômes sont égaux quand leurs coefficients sont égaux."
     ],
     [
      "Donc $\\alpha = 1$ et $\\beta = -6$. Cohérence : $\\beta - \\alpha = -6 - 1 = -7$.",
      "La troisième égalité sert de vérification."
     ]
    ],
    "c": "$P(x) = (x - 1)(x^2 + x - 6)$. C'est la même factorisation que par division, par une méthode différente."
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
   },
   {
    "t": "Le quotient et le reste sont uniques",
    "q": "Montrer que si $A = BQ + R = BQ' + R'$ avec $\\deg R < \\deg B$ et $\\deg R' < \\deg B$, alors $Q = Q'$ et $R = R'$.",
    "lines": [
     [
      "On soustrait les deux égalités : $B(Q - Q') = R' - R$.",
      "On regroupe les $Q$ d'un côté, les $R$ de l'autre."
     ],
     [
      "Le degré de $R' - R$ est strictement inférieur à $\\deg B$.",
      "La différence de deux restes reste « petite »."
     ],
     [
      "Si $Q \\neq Q'$, le degré de $B(Q - Q')$ est au moins $\\deg B$ : contradiction.",
      "Les degrés s'additionnent dans un produit."
     ],
     [
      "Donc $Q = Q'$, puis $R' - R = 0$, c'est-à-dire $R = R'$.",
      "On reporte dans l'égalité de départ."
     ]
    ],
    "c": "La division euclidienne donne un seul quotient et un seul reste."
   }
  ]
 },
 "notion-3-a1": {
  "tools": [
   "T3",
   "T5",
   "T14"
  ],
  "proofs": [
   {
    "t": "Équation avec condition d'existence",
    "q": "Résoudre dans $\\mathbb{R}$ : $\\dfrac{x + 1}{x - 2} = 3$.",
    "lines": [
     [
      "Condition d'existence : $x - 2 \\neq 0$, donc $x \\neq 2$.",
      "On commence toujours par dire pour quelles valeurs l'expression existe."
     ],
     [
      "Pour $x \\neq 2$ : $\\dfrac{x + 1}{x - 2} = 3 \\iff x + 1 = 3(x - 2)$",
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
   },
   {
    "t": "Un problème rédigé en 5 étapes",
    "q": "Un taxi facture $500$ FCFA de prise en charge plus $300$ FCFA par kilomètre. Un trajet coûte $4100$ FCFA. Quelle est sa longueur ?",
    "lines": [
     [
      "Inconnue : soit $x$ le nombre de kilomètres.",
      "On nomme ce qu'on cherche."
     ],
     [
      "Équation : $500 + 300x = 4100$.",
      "Prise en charge, plus prix du kilomètre fois le nombre de kilomètres."
     ],
     [
      "Résolution : $300x = 3600 \\iff x = 12$.",
      "On retire $500$, puis on divise par $300$."
     ],
     [
      "Vérification : $500 + 300 \\times 12 = 4100$.",
      "On remplace dans l'énoncé."
     ],
     [
      "Conclusion : le trajet fait $12$ km.",
      "On répond par une phrase, avec l'unité."
     ]
    ],
    "c": "Le trajet fait $12$ km."
   },
   {
    "t": "Équation avec une valeur absolue",
    "q": "Résoudre $|2x - 1| = 3$.",
    "lines": [
     [
      "$|u| = 3 \\iff u = 3 \\text{ ou } u = -3$",
      "Deux nombres ont pour valeur absolue $3$ : $3$ et $-3$."
     ],
     [
      "$2x - 1 = 3 \\iff x = 2$",
      "Premier cas."
     ],
     [
      "$2x - 1 = -3 \\iff x = -1$",
      "Second cas."
     ],
     [
      "Vérification : $|2 \\times 2 - 1| = 3$ et $|2 \\times (-1) - 1| = 3$.",
      "Les deux valeurs conviennent."
     ]
    ],
    "c": "$S = \\{-1, 2\\}$."
   }
  ]
 },
 "notion-3-b1": {
  "tools": [
   "T7",
   "T13"
  ],
  "proofs": [
   {
    "t": "Inéquation avec quotient (tableau de signes)",
    "q": "Résoudre dans $\\mathbb{R}$ : $\\dfrac{x - 1}{x + 2} \\geq 0$.",
    "lines": [
     [
      "Condition d'existence : $x \\neq -2$.",
      "Le dénominateur ne doit pas être nul."
     ],
     [
      "On ne multiplie PAS par $x + 2$.",
      "Son signe change selon $x$, donc le sens de l'inégalité changerait aussi : piège classique."
     ],
     [
      "$x - 1 \\geq 0 \\iff x \\geq 1$ et $x + 2 > 0 \\iff x > -2$.",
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
   },
   {
    "t": "Le signe de $ax + b$",
    "q": "Étudier le signe de $-2x + 6$.",
    "lines": [
     [
      "$-2x + 6 = 0 \\iff x = 3$",
      "Il s'annule en $x = -\\frac{b}{a} = 3$ : c'est là que son signe change."
     ],
     [
      "$-2x + 6 > 0 \\iff -2x > -6 \\iff x < 3$",
      "On divise par $-2$ : le sens de l'inégalité change."
     ],
     [
      "Donc $-2x + 6 < 0 \\iff x > 3$.",
      "Le contraire."
     ],
     [
      "Tableau : $+$ pour $x < 3$, $0$ en $x = 3$, $-$ pour $x > 3$.",
      "Comme $a = -2 < 0$, l'expression est positive puis négative."
     ]
    ],
    "c": "Règle : $ax + b$ a le signe de $a$ à droite de $-\\frac{b}{a}$ et le signe contraire à gauche."
   },
   {
    "t": "Inéquation avec valeur interdite",
    "q": "Résoudre $\\dfrac{2x + 1}{x - 3} \\leq 0$.",
    "lines": [
     [
      "Valeur interdite : $x \\neq 3$.",
      "Le dénominateur ne doit pas s'annuler."
     ],
     [
      "Le numérateur s'annule en $-\\frac{1}{2}$ ; le dénominateur en $3$.",
      "Ce sont les deux valeurs où un signe change."
     ],
     [
      "Pour $x < -\\frac{1}{2}$ : $(-)/(-) > 0$. Pour $-\\frac{1}{2} < x < 3$ : $(+)/(-) < 0$. Pour $x > 3$ : $(+)/(+) > 0$.",
      "On lit le tableau zone par zone avec la règle des signes."
     ],
     [
      "On veut $\\leq 0$ : on garde la zone négative et la valeur $-\\frac{1}{2}$ (quotient nul) ; on exclut $3$.",
      "Crochet fermé en $-\\frac{1}{2}$, crochet ouvert en $3$."
     ]
    ],
    "c": "$S = \\left[-\\dfrac{1}{2},\\ 3\\right[$."
   }
  ]
 },
 "notion-4-a1": {
  "tools": [
   "T1",
   "T5",
   "T15"
  ],
  "proofs": [
   {
    "t": "Démonstration de la formule du discriminant",
    "q": "Soit $ax^2 + bx + c = 0$ avec $a \\neq 0$. Retrouver la formule des solutions.",
    "lines": [
     [
      "On factorise par $a$ : $a\\left(x^2 + \\dfrac{b}{a}x + \\dfrac{c}{a}\\right) = 0$.",
      "On veut faire apparaître un carré."
     ],
     [
      "$x^2 + \\dfrac{b}{a}x = \\left(x + \\dfrac{b}{2a}\\right)^2 - \\dfrac{b^2}{4a^2}$",
      "Identité remarquable à l'envers : $(u + v)^2 = u^2 + 2uv + v^2$ avec $2uv = \\frac{b}{a}x$."
     ],
     [
      "Donc $ax^2 + bx + c = a\\left[\\left(x + \\dfrac{b}{2a}\\right)^2 - \\dfrac{b^2 - 4ac}{4a^2}\\right]$",
      "On regroupe les constantes : $\\frac{c}{a} - \\frac{b^2}{4a^2} = \\frac{4ac - b^2}{4a^2}$."
     ],
     [
      "Avec $\\Delta = b^2 - 4ac$ : l'équation devient $\\left(x + \\dfrac{b}{2a}\\right)^2 = \\dfrac{\\Delta}{4a^2}$.",
      "C'est la forme canonique. Un carré est toujours $\\geq 0$."
     ],
     [
      "Si $\\Delta < 0$ : aucune solution. Si $\\Delta = 0$ : $x = -\\dfrac{b}{2a}$. Si $\\Delta > 0$ : $x = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a}$.",
      "On discute selon le signe de $\\Delta$."
     ]
    ],
    "c": "On a démontré la formule du cours."
   },
   {
    "t": "Forme canonique par $\\alpha$ et $\\beta$ (cas $a \\neq 1$)",
    "q": "Mettre $2x^2 + 10x + 7$ sous forme canonique.",
    "lines": [
     [
      "$a = 2$, $b = 10$, $c = 7$.",
      "On repère les coefficients."
     ],
     [
      "$\\alpha = -\\dfrac{b}{2a} = -\\dfrac{10}{4} = -\\dfrac{5}{2}$",
      "La forme canonique est $a(x - \\alpha)^2 + \\beta$."
     ],
     [
      "$\\beta = f(\\alpha) = 2 \\times \\dfrac{25}{4} - 10 \\times \\dfrac{5}{2} + 7 = \\dfrac{25}{2} - 25 + 7 = -\\dfrac{11}{2}$",
      "$\\beta$ est la valeur du trinôme en $\\alpha$."
     ],
     [
      "Donc $2x^2 + 10x + 7 = 2\\left(x + \\dfrac{5}{2}\\right)^2 - \\dfrac{11}{2}$",
      "On remplace dans la forme canonique."
     ]
    ],
    "c": "Vérification : $2(x^2 + 5x + \\frac{25}{4}) - \\frac{11}{2} = 2x^2 + 10x + 7$. Le sommet de la parabole est $\\left(-\\frac{5}{2}, -\\frac{11}{2}\\right)$."
   },
   {
    "t": "Résoudre sans discriminant",
    "q": "Résoudre $9x^2 - 16 = 0$ puis $4x^2 + 12x + 9 = 0$.",
    "lines": [
     [
      "$9x^2 - 16 = (3x)^2 - 4^2 = (3x - 4)(3x + 4)$",
      "Différence de deux carrés."
     ],
     [
      "$(3x - 4)(3x + 4) = 0 \\iff x = \\dfrac{4}{3} \\text{ ou } x = -\\dfrac{4}{3}$",
      "Produit nul."
     ],
     [
      "$4x^2 + 12x + 9 = (2x + 3)^2$",
      "Identité remarquable : $(2x)^2 + 2 \\times 2x \\times 3 + 3^2$."
     ],
     [
      "$(2x + 3)^2 = 0 \\iff x = -\\dfrac{3}{2}$",
      "Un carré est nul seulement si ce qu'il contient est nul."
     ]
    ],
    "c": "$S_1 = \\left\\{-\\frac{4}{3}, \\frac{4}{3}\\right\\}$ et $S_2 = \\left\\{-\\frac{3}{2}\\right\\}$."
   },
   {
    "t": "Racine évidente puis produit des racines",
    "q": "Résoudre $2x^2 - 5x + 3 = 0$ sans calculer $\\Delta$.",
    "lines": [
     [
      "$f(1) = 2 - 5 + 3 = 0$ : $1$ est racine évidente.",
      "On teste $1$, $-1$, $2$..."
     ],
     [
      "Le produit des racines vaut $\\dfrac{c}{a} = \\dfrac{3}{2}$.",
      "Formule du produit."
     ],
     [
      "Donc l'autre racine est $x_2 = \\dfrac{3/2}{1} = \\dfrac{3}{2}$.",
      "$x_1 \\times x_2 = \\frac{3}{2}$ avec $x_1 = 1$."
     ],
     [
      "Vérification avec la somme : $1 + \\dfrac{3}{2} = \\dfrac{5}{2} = -\\dfrac{b}{a}$.",
      "La somme des racines vaut $-\\frac{b}{a} = \\frac{5}{2}$."
     ]
    ],
    "c": "$S = \\left\\{1, \\dfrac{3}{2}\\right\\}$."
   },
   {
    "t": "Démonstration de la somme et du produit des racines",
    "q": "Si $\\Delta \\geq 0$ et que $x_1, x_2$ sont les racines de $ax^2 + bx + c$, montrer que $x_1 + x_2 = -\\frac{b}{a}$ et $x_1 x_2 = \\frac{c}{a}$.",
    "lines": [
     [
      "$x_1 = \\dfrac{-b + \\sqrt{\\Delta}}{2a}, \\quad x_2 = \\dfrac{-b - \\sqrt{\\Delta}}{2a}$",
      "Les deux racines."
     ],
     [
      "$x_1 + x_2 = \\dfrac{-2b}{2a} = -\\dfrac{b}{a}$",
      "Les $\\sqrt{\\Delta}$ se compensent."
     ],
     [
      "$x_1 x_2 = \\dfrac{b^2 - \\Delta}{4a^2}$",
      "Produit $(u + v)(u - v) = u^2 - v^2$ avec $u = -b$ et $v = \\sqrt{\\Delta}$."
     ],
     [
      "$= \\dfrac{b^2 - (b^2 - 4ac)}{4a^2} = \\dfrac{4ac}{4a^2} = \\dfrac{c}{a}$",
      "On remplace $\\Delta$ par $b^2 - 4ac$."
     ]
    ],
    "c": "On a démontré $S = -\\frac{b}{a}$ et $P = \\frac{c}{a}$."
   }
  ]
 },
 "notion-4-b1": {
  "tools": [
   "T2",
   "T7",
   "T13"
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
   },
   {
    "t": "Une inéquation à ramener d'un seul côté",
    "q": "Résoudre $x^2 + 3x - 5 < -x + 2$.",
    "lines": [
     [
      "$x^2 + 3x - 5 < -x + 2 \\iff x^2 + 4x - 7 < 0$",
      "On met tout du même côté pour comparer à $0$."
     ],
     [
      "$\\Delta = 16 + 28 = 44$, racines $x = \\dfrac{-4 \\pm 2\\sqrt{11}}{2} = -2 \\pm \\sqrt{11}$",
      "$\\sqrt{44} = 2\\sqrt{11}$."
     ],
     [
      "$a = 1 > 0$ : le trinôme est négatif entre les racines.",
      "Règle du signe du trinôme."
     ]
    ],
    "c": "$S = \\left]-2 - \\sqrt{11},\\ -2 + \\sqrt{11}\\right[$."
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
      "Par définition, $(A + B)_{ij} = a_{ij} + b_{ij}$.",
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
  "tools": [
   "T16"
  ],
  "proofs": [
   {
    "t": "Calculer un produit avec la formule",
    "q": "Calculer $AB$ pour $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ et $B = \\begin{pmatrix} 0 & 1 \\\\ 5 & 2 \\end{pmatrix}$.",
    "lines": [
     [
      "Formule : $(AB)_{ij} = \\sum_{k} a_{ik} b_{kj}$",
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
      "$(AB)_{21} = 3 \\times 0 + 4 \\times 5 = 20$ et $(AB)_{22} = 3 \\times 1 + 4 \\times 2 = 11$",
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
      "Donc $AM = (ad - bc) I_2$.",
      "On obtient le déterminant fois la matrice identité."
     ],
     [
      "Si $ad - bc \\neq 0$ : $A \\times \\dfrac{1}{ad - bc} M = I_2$.",
      "On divise par le déterminant, ce qui est permis car il est non nul."
     ]
    ],
    "c": "$A^{-1} = \\dfrac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$ quand $ad - bc \\neq 0$."
   },
   {
    "t": "Quand le produit existe, et quelle taille a-t-il ?",
    "q": "$A$ est de dimension $2 \\times 3$ et $B$ de dimension $3 \\times 4$. Les produits $AB$ et $BA$ existent-ils ?",
    "lines": [
     [
      "Pour $AB$ : colonnes de $A$ = $3$ = lignes de $B$.",
      "Règle : $(m \\times n) \\cdot (n \\times p)$ est possible."
     ],
     [
      "Le résultat a les lignes de $A$ et les colonnes de $B$ : $AB$ est de dimension $2 \\times 4$.",
      "On garde les lignes de la première, les colonnes de la seconde."
     ],
     [
      "Pour $BA$ : colonnes de $B$ = $4$, lignes de $A$ = $2$ : $4 \\neq 2$.",
      "Les dimensions ne sont pas compatibles."
     ]
    ],
    "c": "$AB$ existe ($2 \\times 4$) mais $BA$ n'existe pas : l'ordre compte, même pour l'existence."
   },
   {
    "t": "Un système écrit avec des matrices",
    "q": "Résoudre $x + 2y = 4$ et $3x + 4y = 10$ avec des matrices.",
    "lines": [
     [
      "$A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix},\\ X = \\begin{pmatrix} x \\\\ y \\end{pmatrix},\\ B = \\begin{pmatrix} 4 \\\\ 10 \\end{pmatrix}$ : le système équivaut à $AX = B$.",
      "Le produit ligne par colonne redonne les deux équations."
     ],
     [
      "$\\det A = 1 \\times 4 - 2 \\times 3 = -2 \\neq 0$ : $A$ est inversible.",
      "Condition pour utiliser l'inverse."
     ],
     [
      "$A^{-1} = \\dfrac{1}{-2}\\begin{pmatrix} 4 & -2 \\\\ -3 & 1 \\end{pmatrix} = \\begin{pmatrix} -2 & 1 \\\\ \\tfrac{3}{2} & -\\tfrac{1}{2} \\end{pmatrix}$",
      "Formule de l'inverse $2 \\times 2$."
     ],
     [
      "$X = A^{-1}B = \\begin{pmatrix} -2 \\times 4 + 10 \\\\ \\tfrac{3}{2} \\times 4 - \\tfrac{1}{2} \\times 10 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$",
      "On multiplie les deux côtés de $AX = B$ par $A^{-1}$."
     ]
    ],
    "c": "$x = 2$ et $y = 1$. Vérification : $2 + 2 = 4$ et $6 + 4 = 10$."
   },
   {
    "t": "La distributivité $A(B + C) = AB + AC$",
    "q": "Montrer que $A(B + C) = AB + AC$ pour des matrices de dimensions compatibles.",
    "lines": [
     [
      "Le coefficient $(i, j)$ de $A(B + C)$ est $\\sum_k a_{ik}(b_{kj} + c_{kj})$.",
      "Formule du produit appliquée à la matrice $B + C$."
     ],
     [
      "$= \\sum_k a_{ik}b_{kj} + \\sum_k a_{ik}c_{kj}$",
      "On distribue dans la somme, comme avec des nombres."
     ],
     [
      "$= (AB)_{ij} + (AC)_{ij}$",
      "On reconnaît les coefficients de $AB$ et de $AC$."
     ]
    ],
    "c": "Les deux matrices ont les mêmes coefficients : $A(B + C) = AB + AC$."
   }
  ]
 }
};
