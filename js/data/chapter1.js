// Chapitre 1 : Ensembles, Relations et Applications
// Conforme au programme de Licence 1 Génie Informatique

export const chapter1Data = {
  id: "chapitre-1",
  title: "Chapitre 1 : Ensembles, Relations et Applications",
  subtitle: "Fondements logiques et algébriques pour l'informatique",
  icon: "fas fa-project-diagram",
  description: "Maîtriser le langage des ensembles, la structure des relations binaires et le comportement fondamental des applications (injections, surjections, bijections).",
  currentResumePoint: "notion-1-c4", // Reprise directe à la Surjection
  parts: [
    {
      id: "part-1-a",
      title: "Partie A : Les Ensembles",
      status: "reviewed", // Déjà étudié par l'utilisateur
      badge: "Déjà étudié (Accessible pour révision)",
      notions: [
        {
          id: "notion-1-a1",
          title: "Définition, appartenance, inclusion et ensemble des parties",
          tag: "Bases des ensembles",
          definition: {
            formal: "Un **ensemble** $E$ est une collection bien définie d'objets distincts, appelés **éléments**. On note $x \\in E$ pour signifier que $x$ appartient à $E$, et $x \\notin E$ pour la non-appartenance. L'**ensemble vide**, noté $\\emptyset$ ou $\\{\\}$, est l'unique ensemble ne contenant aucun élément. Un ensemble $A$ est **inclus** dans $B$ (noté $A \\subseteq B$ ou $A \\subset B$) si tout élément de $A$ appartient aussi à $B$ : $\\forall x, (x \\in A \\implies x \\in B)$. Deux ensembles sont **égaux** ($A = B$) si et seulement si $A \\subseteq B$ et $B \\subseteq A$ (principe de double inclusion). L'**ensemble des parties** de $E$, noté $\\mathcal{P}(E)$, est l'ensemble de tous les sous-ensembles de $E$.",
            simple: "Imagine un ensemble comme une boîte d'étiquettes ou un conteneur en programmation (comme un `Set` en informatique). Dans un ensemble, il n'y a pas d'ordre et pas de doublon. L'inclusion signifie simplement qu'une boîte est entièrement contenue dans une autre. L'ensemble des parties $\\mathcal{P}(E)$ est la collection de toutes les manières possibles de former des sous-groupes avec les éléments de $E$."
          },
          intuition: {
            meaning: "En génie informatique, les ensembles modélisent les domaines de données, les types de variables, les tables de bases de données relationnelles et les ensembles d'états d'un automate.",
            useCase: "Spécification formelle, vérification de types, requêtes SQL (DISTINCT, IN), modélisation des graphes.",
            howToRecognize: "Dans un exercice, on te donne des définitions en extension (ex: $A = \\{1, 2, 3\\}$) ou en compréhension (ex: $A = \\{x \\in \\mathbb{R} \\mid x^2 - 4 = 0\\}$). Pour montrer que $A = B$, tu dois presque toujours procéder par **double inclusion**."
          },
          formulas: [
            {
              latex: "A \\subseteq B \\iff (\\forall x \\in E, x \\in A \\implies x \\in B)",
              explanation: "Pour tout élément $x$, si $x$ est dans $A$, alors il est obligatoirement dans $B$.",
              conditions: "Les ensembles $A$ et $B$ sont des sous-ensembles d'un univers de référence $E$.",
              examples: [
                "Si $A = \\{2, 4\\}$ et $B = \\{1, 2, 3, 4, 5\\}$, alors $2 \\in B$ et $4 \\in B$, donc $A \\subseteq B$.",
                "Pour tout ensemble $E$, on a toujours $\\emptyset \\subseteq E$ et $E \\subseteq E$."
              ]
            },
            {
              latex: "\\text{Card}(\\mathcal{P}(E)) = 2^n \\quad \\text{où } n = \\text{Card}(E)",
              explanation: "Le nombre de sous-ensembles d'un ensemble fini à $n$ éléments est exactement $2^n$.",
              conditions: "$E$ doit être un ensemble fini de cardinal $n$.",
              examples: [
                "Si $E = \\{a, b\\}$ ($n=2$), $\\mathcal{P}(E) = \\{\\emptyset, \\{a\\}, \\{b\\}, \\{a, b\\}\\}$ et $\\text{Card}(\\mathcal{P}(E)) = 2^2 = 4$.",
                "Si $E = \\emptyset$ ($n=0$), $\\mathcal{P}(\\emptyset) = \\{\\emptyset\\}$ et $\\text{Card}(\\mathcal{P}(\\emptyset)) = 2^0 = 1$."
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Écriture explicite de l'ensemble des parties",
              enonce: "Soit $E = \\{1, 2, 3\\}$. Déterminer son cardinal, puis expliciter l'ensemble $\\mathcal{P}(E)$.",
              target: "Calculer $\\text{Card}(E)$, déterminer le cardinal théorique de $\\mathcal{P}(E)$, et lister tous ses éléments.",
              method: "1. Compter les éléments de $E$. 2. Appliquer la formule $2^n$. 3. Lister les sous-ensembles par taille croissante : de taille 0 (vide), de taille 1 (singletons), de taille 2 (paires), et de taille 3 ($E$ lui-même).",
              calculations: [
                "Taille de $E$ : $E$ contient 3 éléments distincts, donc $n = \\text{Card}(E) = 3$.",
                "Cardinal attendu : $\\text{Card}(\\mathcal{P}(E)) = 2^3 = 8$.",
                "Sous-ensemble à 0 élément : $\\emptyset$.",
                "Sous-ensembles à 1 élément : $\\{1\\}, \\{2\\}, \\{3\\}$.",
                "Sous-ensembles à 2 éléments : $\\{1, 2\\}, \\{1, 3\\}, \\{2, 3\\}$.",
                "Sous-ensemble à 3 éléments : $\\{1, 2, 3\\} = E$."
              ],
              reasoning: "En procédant par taille croissante, on s'assure d'une énumération exhaustive sans aucun oubli.",
              result: "\\mathcal{P}(E) = \\{\\emptyset, \\{1\\}, \\{2\\}, \\{3\\}, \\{1, 2\\}, \\{1, 3\\}, \\{2, 3\\}, \\{1, 2, 3\\}\\}",
              validation: "Nous avons exactement 8 éléments dans $\\mathcal{P}(E)$, ce qui concorde avec $2^3 = 8$."
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Démonstration d'égalité par double inclusion",
              enonce: "Soit $A = \\{x \\in \\mathbb{R} \\mid x^2 - 3x + 2 = 0\\}$ et $B = \\{1, 2\\}$. Démontrer avec rigueur que $A = B$.",
              target: "Démontrer que $A \\subseteq B$ et $B \\subseteq A$.",
              method: "Principe de la double inclusion : 1. Prendre un élément quelconque $x \\in A$ et prouver qu'il est dans $B$. 2. Prendre un élément $y \\in B$ et prouver qu'il est dans $A$.",
              calculations: [
                "Étape 1 ($A \\subseteq B$) : Soit $x \\in A$. Par définition de $A$, $x^2 - 3x + 2 = 0$. Le discriminant est $\\Delta = (-3)^2 - 4(1)(2) = 9 - 8 = 1 > 0$. Les racines sont $x_1 = \\frac{3 - 1}{2} = 1$ et $x_2 = \\frac{3 + 1}{2} = 2$. Donc $x \\in \\{1, 2\\} = B$. Cela prouve que $A \\subseteq B$.",
                "Étape 2 ($B \\subseteq A$) : Soit $y \\in B$. Donc $y = 1$ ou $y = 2$. Si $y=1$, $1^2 - 3(1) + 2 = 0$, donc $1 \\in A$. Si $y=2$, $2^2 - 3(2) + 2 = 4 - 6 + 2 = 0$, donc $2 \\in A$. Dans les deux cas, $y \\in A$. Donc $B \\subseteq A$."
              ],
              reasoning: "Chaque sens d'inclusion vérifie la clause d'appartenance selon la définition mathématique.",
              result: "Comme $A \\subseteq B$ et $B \\subseteq A$, on en déduit que $A = B$.",
              validation: "L'équation polynomiale du second degré admet exactement deux racines réelles, 1 et 2, ce qui forme précisément le sous-ensemble $B$."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Preuve générale sur l'ensemble des parties",
              enonce: "Soient deux ensembles $A$ et $B$. Démontrer que $A \\subseteq B \\iff \\mathcal{P}(A) \\subseteq \\mathcal{P}(B)$.",
              target: "Démontrer une équivalence logique (sens direct $\\implies$ puis sens réciproque $\\impliedby$).",
              method: "Séparer en deux implications : Sens direct : supposer $A \\subseteq B$ et montrer que tout élément de $\\mathcal{P}(A)$ est dans $\\mathcal{P}(B)$. Sens réciproque : supposer $\\mathcal{P}(A) \\subseteq \\mathcal{P}(B)$ et exploiter le fait que $A \\in \\mathcal{P}(A)$.",
              calculations: [
                "Sens direct $(\\implies)$ : Supposons $A \\subseteq B$. Soit $X \\in \\mathcal{P}(A)$. Par définition de l'ensemble des parties, cela signifie $X \\subseteq A$. Comme $A \\subseteq B$, par transitivité de l'inclusion, on a $X \\subseteq B$. Par conséquent, $X \\in \\mathcal{P}(B)$. Cela prouve que $\\mathcal{P}(A) \\subseteq \\mathcal{P}(B)$.",
                "Sens réciproque $(\\impliedby)$ : Supposons que $\\mathcal{P}(A) \\subseteq \\mathcal{P}(B)$. On sait que pour tout ensemble, $A \\subseteq A$, donc par définition, $A \\in \\mathcal{P}(A)$. Comme $\\mathcal{P}(A) \\subseteq \\mathcal{P}(B)$, on en déduit directement que $A \\in \\mathcal{P}(B)$. Or dire que $A \\in \\mathcal{P}(B)$ signifie précisément que $A \\subseteq B$."
              ],
              reasoning: "L'astuce fondamentale du sens réciproque consiste à tester l'inclusion avec l'ensemble $A$ lui-même, élément de $\\mathcal{P}(A)$.",
              result: "L'équivalence $A \\subseteq B \\iff \\mathcal{P}(A) \\subseteq \\mathcal{P}(B)$ est rigoureusement établie.",
              validation: "Les deux implications ont été démontrées sans aucune hypothèse restrictive sur la finitude des ensembles."
            }
          ],
          frequentErrors: [
            {
              error: "Confondre appartenance $(\\in)$ et inclusion $(\\subseteq)$. Écrire par exemple $2 \\subseteq \\{1, 2, 3\\}$ ou $\\{2\\} \\in \\{1, 2, 3\\}$.",
              whyFalse: "$\\in$ relie un élément à un ensemble. $\\subseteq$ relie deux ensembles.",
              howToAvoid: "Vérifie toujours la nature des objets : un nombre $x$ appartient à un ensemble ($2 \\in \\{1, 2\\}$), tandis qu'un ensemble de nombres est inclus dans un autre ensemble ($\\{2\\} \\subseteq \\{1, 2\\}$)."
            },
            {
              error: "Oublier l'ensemble vide $\\emptyset$ ou l'ensemble total $E$ dans $\\mathcal{P}(E)$.",
              whyFalse: "Pour tout ensemble $E$, $\\emptyset \\subseteq E$ et $E \\subseteq E$, ils sont donc toujours éléments de $\\mathcal{P}(E)$.",
              howToAvoid: "Commence toujours l'écriture de $\\mathcal{P}(E)$ par $\\emptyset$ et termine par $E$."
            }
          ],
          exercises: [
            {
              id: "exo-1-a1-1",
              level: "Facile",
              question: "Soit $E = \\{0, 1\\}$. Écrire l'ensemble $\\mathcal{P}(E)$ et donner son cardinal.",
              solution: "Calculons d'abord le cardinal : $n = 2$, donc $\\text{Card}(\\mathcal{P}(E)) = 2^2 = 4$. Les sous-ensembles sont : le sous-ensemble vide $\\emptyset$, les singletons $\\{0\\}$ et $\\{1\\}$, et la paire totale $\\{0, 1\\}$. Ainsi : $\\mathcal{P}(E) = \\{\\emptyset, \\{0\\}, \\{1\\}, \\{0, 1\\}\\}$."
            },
            {
              id: "exo-1-a1-2",
              level: "Facile",
              question: "Déterminer si les affirmations suivantes sont vraies ou fausses : 1) $\\emptyset \\in \\mathcal{P}(\\{a\\})$ ; 2) $\\emptyset \\subseteq \\{a, b\\}$ ; 3) $\\{a\\} \\in \\{a, b\\}$.",
              solution: "1) Vrai : car $\\emptyset \\subseteq \\{a\\}$, donc $\\emptyset \\in \\mathcal{P}(\\{a\\})$. 2) Vrai : l'ensemble vide est inclus dans tout ensemble. 3) Faux : $a \\in \\{a, b\\}$, mais le sous-ensemble $\\{a\\} \\subseteq \\{a, b\\}$, il n'est pas un élément de $\\{a, b\\}$."
            },
            {
              id: "exo-1-a1-3",
              level: "Intermédiaire",
              question: "Soit $E$ un ensemble à 4 éléments. Combien d'éléments de $\\mathcal{P}(E)$ contiennent exactement 2 éléments ?",
              solution: "Le nombre de sous-ensembles à $k$ éléments parmi $n$ est donné par le coefficient binomial $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$. Ici $n = 4$ et $k = 2$. On a donc $\\binom{4}{2} = \\frac{4 \\times 3}{2 \\times 1} = 6$. Il y a donc exactement 6 sous-ensembles de taille 2."
            },
            {
              id: "exo-1-a1-4",
              level: "Intermédiaire",
              question: "Soient $A = \\{x \\in \\mathbb{Z} \\mid |x| \\le 2\\}$ et $B = \\{-2, -1, 0, 1, 2\\}$. Démontrer que $A = B$.",
              solution: "Pour $x \\in \\mathbb{Z}$, l'inégalité $|x| \\le 2$ équivaut à $-2 \\le x \\le 2$. Comme $x$ est un entier relatif, les seules valeurs possibles sont $-2, -1, 0, 1, 2$. Donc tout élément de $A$ est dans $B$ ($A \\subseteq B$) et tout élément de $B$ vérifie bien son appartenance à $\\mathbb{Z}$ et $|x| \\le 2$ ($B \\subseteq A$). Par double inclusion, $A = B$."
            },
            {
              id: "exo-1-a1-5",
              level: "Difficile",
              question: "Combien d'éléments possède l'ensemble $\\mathcal{P}(\\mathcal{P}(\\mathcal{P}(\\emptyset)))$ ? Écrire explicitement ces éléments.",
              solution: "1. $\\emptyset$ a 0 élément. $\\mathcal{P}(\\emptyset) = \\{\\emptyset\\}$ a $2^0 = 1$ élément. 2. $\\mathcal{P}(\\mathcal{P}(\\emptyset)) = \\mathcal{P}(\\{\\emptyset\\}) = \\{\\emptyset, \\{\\emptyset\\}\\}$ a $2^1 = 2$ éléments. 3. $\\mathcal{P}(\\mathcal{P}(\\mathcal{P}(\\emptyset)))$ aura $2^2 = 4$ éléments. Les 4 éléments sont : $\\emptyset$, le singleton $\\{\\emptyset\\}$, le singleton $\\{\\{\\emptyset\\}\\}$, et la paire $\\{\\emptyset, \\{\\emptyset\\}\\}$. Donc : $\\mathcal{P}(\\mathcal{P}(\\mathcal{P}(\\emptyset))) = \\{\\emptyset, \\{\\emptyset\\}, \\{\\{\\emptyset\\}\\}, \\{\\emptyset, \\{\\emptyset\\}\\}\\}$."
            },
            {
              id: "exo-1-a1-6",
              level: "Difficile",
              question: "Démontrer que si $\\mathcal{P}(A) = \\mathcal{P}(B)$, alors $A = B$.",
              solution: "Supposons $\\mathcal{P}(A) = \\mathcal{P}(B)$. On sait que $A \\in \\mathcal{P}(A)$. Puisque $\\mathcal{P}(A) = \\mathcal{P}(B)$, on a $A \\in \\mathcal{P}(B)$, ce qui signifie par définition que $A \\subseteq B$. De manière symétrique, $B \\in \\mathcal{P}(B) = \\mathcal{P}(A)$, donc $B \\in \\mathcal{P}(A)$, ce qui signifie $B \\subseteq A$. Par double inclusion, $A = B$."
            }
          ],
          summary: "• $x \\in E$ (élément à ensemble) vs $A \\subseteq B$ (ensemble à ensemble).<br>• Double inclusion pour prouver $A = B$ : montrer $A \\subseteq B$ et $B \\subseteq A$.<br>• L'ensemble des parties $\\mathcal{P}(E)$ contient tous les sous-ensembles de $E$.<br>• Si $\\text{Card}(E) = n$, alors $\\text{Card}(\\mathcal{P}(E)) = 2^n$."
        },
        {
          id: "notion-1-a2",
          title: "Opérations : Union, Intersection, Différence, Complémentaire et Produit cartésien",
          tag: "Opérations fondamentales",
          definition: {
            formal: "Soient $A$ et $B$ deux sous-ensembles d'un univers $E$. L'**union** est $A \\cup B = \\{x \\in E \\mid x \\in A \\text{ ou } x \\in B\\}$. L'**intersection** est $A \\cap B = \\{x \\in E \\mid x \\in A \\text{ et } x \\in B\\}$. Si $A \\cap B = \\emptyset$, $A$ et $B$ sont dits **disjoints**. La **différence** est $A \\setminus B = \\{x \\in E \\mid x \\in A \\text{ et } x \\notin B\\}$. Le **complémentaire** de $A$ dans $E$, noté $C_E(A)$ ou $\\overline{A}$ ou $A^c$, est $E \\setminus A$. Le **produit cartésien** de deux ensembles $A$ et $B$, noté $A \\times B$, est l'ensemble des couples ordonnés : $A \\times B = \\{(a, b) \\mid a \\in A \\text{ et } b \\in B\\}$.",
            simple: "L'union réunit tout le monde (comme l'opérateur logique `OU`). L'intersection ne garde que les éléments communs aux deux (comme l'opérateur `ET`). La différence $A \\setminus B$ enlève de $A$ tous les éléments qui sont aussi dans $B$. Le complémentaire est tout ce qui n'est pas dans $A$ au sein de l'univers. Le produit cartésien fabrique toutes les paires possibles (comme une double boucle imbriquée `for x in A: for y in B:`)."
          },
          intuition: {
            meaning: "Ce sont les bases exactes de l'algèbre de Boole, des requêtes de bases de données (UNION, JOIN, EXCEPT), et des filtres de données.",
            useCase: "Algèbre relationnelle (SQL), indexation, filtrage de flux de données, probabilités.",
            howToRecognize: "Dès que tu as des conditions logiques combinées, applique les lois de De Morgan : $\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}$ et $\\overline{A \\cap B} = \\overline{A} \\cup \\overline{B}$."
          },
          formulas: [
            {
              latex: "\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B} \\quad \\text{et} \\quad \\overline{A \\cap B} = \\overline{A} \\cup \\overline{B}",
              explanation: "Lois de De Morgan : le complémentaire d'une union est l'intersection des complémentaires, et inversement.",
              conditions: "$A$ et $B$ doivent être inclus dans un même univers $E$.",
              examples: [
                "Si $E = \\{1, 2, 3, 4, 5\\}$, $A = \\{1, 2\\}$, $B = \\{2, 3\\}$, alors $A \\cup B = \\{1, 2, 3\\}$, son complémentaire est $\\{4, 5\\}$. $\\overline{A} = \\{3, 4, 5\\}$, $\\overline{B} = \\{1, 4, 5\\}$, leur intersection est bien $\\{4, 5\\}$."
              ]
            },
            {
              latex: "\\text{Card}(A \\cup B) = \\text{Card}(A) + \\text{Card}(B) - \\text{Card}(A \\cap B)",
              explanation: "Formule du crible de Poincaré pour deux ensembles finis : on soustrait l'intersection pour ne pas compter deux fois les éléments communs.",
              conditions: "$A$ et $B$ sont des ensembles finis.",
              examples: [
                "Si $\\text{Card}(A) = 15$, $\\text{Card}(B) = 20$ et $\\text{Card}(A \\cap B) = 5$, alors $\\text{Card}(A \\cup B) = 15 + 20 - 5 = 30$."
              ]
            },
            {
              latex: "\\text{Card}(A \\times B) = \\text{Card}(A) \\times \\text{Card}(B)",
              explanation: "Le nombre de couples dans le produit cartésien est le produit des cardinaux.",
              conditions: "$A$ et $B$ finis.",
              examples: [
                "Si $A = \\{0, 1\\}$ et $B = \\{x, y, z\\}$, $\\text{Card}(A \\times B) = 2 \\times 3 = 6$ couples."
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Calcul explicite des opérations élémentaires",
              enonce: "Soit l'univers $E = \\{1, 2, 3, 4, 5, 6, 7, 8\\}$. On considère $A = \\{1, 2, 3, 4, 5\\}$ et $B = \\{4, 5, 6, 7\\}$. Déterminer $A \\cup B$, $A \\cap B$, $A \\setminus B$, $B \\setminus A$, et $\\overline{A}$.",
              target: "Identifier sans ambiguïté les éléments de chaque opération ensembliste.",
              method: "Appliquer directement les définitions en rassemblant ou filtrant les éléments.",
              calculations: [
                "$A \\cup B$ : rassemblement de tous les éléments sans doublon $\\implies \\{1, 2, 3, 4, 5, 6, 7\\}$.",
                "$A \\cap B$ : éléments présents à la fois dans $A$ et dans $B$ $\\implies \\{4, 5\\}$.",
                "$A \\setminus B$ : éléments qui sont dans $A$ mais pas dans $B$ $\\implies \\{1, 2, 3\\}$.",
                "$B \\setminus A$ : éléments dans $B$ mais pas dans $A$ $\\implies \\{6, 7\\}$.",
                "$\\overline{A} = E \\setminus A$ : tous les éléments de l'univers non présents dans $A$ $\\implies \\{6, 7, 8\\}$."
              ],
              reasoning: "Chaque élément de l'univers est examiné au regard des critères logiques.",
              result: "$A \\cup B = \\{1, 2, 3, 4, 5, 6, 7\\}$, $A \\cap B = \\{4, 5\\}$, $A \\setminus B = \\{1, 2, 3\\}$, $B \\setminus A = \\{6, 7\\}$, $\\overline{A} = \\{6, 7, 8\\}$.",
              validation: "On vérifie $\\text{Card}(A \\cup B) = 5 + 4 - 2 = 7$, ce qui correspond bien aux 7 éléments trouvés."
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Vérification formelle de la distributivité",
              enonce: "Montrer par la méthode des propriétés logiques que pour tous ensembles $A, B, C$, on a $A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$.",
              target: "Démontrer l'égalité en utilisant l'équivalence logique des prédicats d'appartenance.",
              method: "Utiliser la distributivité du 'ET' logique $(\\land)$ sur le 'OU' logique $(\\lor)$.",
              calculations: [
                "Soit $x$ un élément quelconque.",
                "$x \\in A \\cap (B \\cup C) \\iff (x \\in A) \\land (x \\in B \\cup C)$",
                "$\\iff (x \\in A) \\land ((x \\in B) \\lor (x \\in C))$",
                "Par distributivité de $\\land$ sur $\\lor$ en logique formelle :",
                "$\\iff ((x \\in A) \\land (x \\in B)) \\lor ((x \\in A) \\land (x \\in C))$",
                "$\\iff (x \\in A \\cap B) \\lor (x \\in A \\cap C)$",
                "$\\iff x \\in (A \\cap B) \\cup (A \\cap C)$."
              ],
              reasoning: "Puisque l'équivalence est conservée à chaque étape pour tout $x$, les deux ensembles contiennent exactement les mêmes éléments.",
              result: "$A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$.",
              validation: "La distributivité de l'intersection sur l'union découle directement de la logique booléenne des propositions."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Application du crible de Poincaré à un problème informatique",
              enonce: "Dans une promotion de 100 étudiants de Licence 1 Génie Informatique, 60 étudient Python, 50 étudient le C, et 30 étudient les deux langages. 1) Combien d'étudient au moins un de ces deux langages ? 2) Combien n'étudient aucun de ces deux langages ? 3) Combien étudient uniquement le C ?",
              target: "Résoudre un problème de dénombrement ensembliste appliqué.",
              method: "Poser $E$ l'ensemble des 100 étudiants, $P$ l'ensemble de ceux qui font Python, et $C$ l'ensemble de ceux qui font C. Utiliser la formule du crible et les propriétés de la différence.",
              calculations: [
                "Données : $\\text{Card}(E) = 100$, $\\text{Card}(P) = 60$, $\\text{Card}(C) = 50$, $\\text{Card}(P \\cap C) = 30$.",
                "1) Au moins un des deux : c'est $\\text{Card}(P \\cup C)$.<br>$\\text{Card}(P \\cup C) = \\text{Card}(P) + \\text{Card}(C) - \\text{Card}(P \\cap C) = 60 + 50 - 30 = 80$.",
                "2) Aucun des deux : c'est le complémentaire $\\overline{P \\cup C}$.<br>$\\text{Card}(\\overline{P \\cup C}) = \\text{Card}(E) - \\text{Card}(P \\cup C) = 100 - 80 = 20$.",
                "3) Uniquement le C : c'est $\\text{Card}(C \\setminus P)$.<br>Comme $P \\cap C \\subseteq C$, on a $\\text{Card}(C \\setminus P) = \\text{Card}(C) - \\text{Card}(P \\cap C) = 50 - 30 = 20$."
              ],
              reasoning: "Chaque question correspond à une partition précise de l'univers visualisable par un diagramme de Venn.",
              result: "1) 80 étudiants font au moins un langage ; 2) 20 n'en font aucun ; 3) 20 étudient uniquement le langage C.",
              validation: "Total : 30 (uniquement Python) + 30 (les deux) + 20 (uniquement C) + 20 (aucun) = 100 étudiants. La somme redonne l'univers complet."
            }
          ],
          frequentErrors: [
            {
              error: "Écrire $\\text{Card}(A \\cup B) = \\text{Card}(A) + \\text{Card}(B)$ sans vérifier que $A \\cap B = \\emptyset$.",
              whyFalse: "Si $A$ et $B$ ont des éléments communs, ils sont comptés deux fois.",
              howToAvoid: "Ajoute systématiquement $-\\text{Card}(A \\cap B)$ dès que les ensembles ne sont pas expressément déclarés disjoints."
            },
            {
              error: "Confondre produit cartésien $A \\times B$ et intersection $A \\cap B$.",
              whyFalse: "Le produit cartésien crée des couples $(a, b)$ de dimension 2, alors que l'intersection extrait des éléments individuels.",
              howToAvoid: "Rappelle-toi que les éléments de $A \\times B$ sont toujours des couples notés avec des parenthèses $(a, b)$."
            }
          ],
          exercises: [
            {
              id: "exo-1-a2-1",
              level: "Facile",
              question: "Soit $A = \\{1, 2\\}$ et $B = \\{x, y\\}$. Donner l'ensemble $A \\times B$ et son cardinal.",
              solution: "$A \\times B = \\{(1, x), (1, y), (2, x), (2, y)\\}$. Il contient $2 \\times 2 = 4$ couples ordonnés."
            },
            {
              id: "exo-1-a2-2",
              level: "Facile",
              question: "Simplifier l'expression ensembliste $(A \\cap B) \\cup (A \\cap \\overline{B})$.",
              solution: "Par factorisation par $A$ (distributivité de l'intersection) : $(A \\cap B) \\cup (A \\cap \\overline{B}) = A \\cap (B \\cup \\overline{B})$. Or $B \\cup \\overline{B} = E$ (l'univers). Donc $A \\cap E = A$."
            },
            {
              id: "exo-1-a2-3",
              level: "Intermédiaire",
              question: "Démontrer que $A \\setminus B = A \\cap \\overline{B}$.",
              solution: "Soit $x$ quelconque : $x \\in A \\setminus B \\iff (x \\in A) \\land (x \\notin B) \\iff (x \\in A) \\land (x \\in \\overline{B}) \\iff x \\in A \\cap \\overline{B}$. Les deux ensembles sont donc égaux."
            },
            {
              id: "exo-1-a2-4",
              level: "Intermédiaire",
              question: "Si $\\text{Card}(A) = 8$, $\\text{Card}(B) = 12$ et $\\text{Card}(A \\cup B) = 15$, calculer $\\text{Card}(A \\cap B)$.",
              solution: "D'après le crible de Poincaré : $\\text{Card}(A \\cap B) = \\text{Card}(A) + \\text{Card}(B) - \\text{Card}(A \\cup B) = 8 + 12 - 15 = 5$."
            },
            {
              id: "exo-1-a2-5",
              level: "Difficile",
              question: "Démontrer que pour trois ensembles quelconques, $A \\setminus (B \\cap C) = (A \\setminus B) \\cup (A \\setminus C)$.",
              solution: "En utilisant $X \\setminus Y = X \\cap \\overline{Y}$ : $A \\setminus (B \\cap C) = A \\cap (\\overline{B \\cap C})$. D'après De Morgan, $\\overline{B \\cap C} = \\overline{B} \\cup \\overline{C}$. Donc l'expression devient $A \\cap (\\overline{B} \\cup \\overline{C})$. Par distributivité : $(A \\cap \\overline{B}) \\cup (A \\cap \\overline{C}) = (A \\setminus B) \\cup (A \\setminus C)$."
            },
            {
              id: "exo-1-a2-6",
              level: "Difficile",
              question: "Démontrer que $(A \\subseteq B) \\iff (A \\cup B = B) \\iff (A \\cap B = A)$.",
              solution: "1) Si $A \\subseteq B$, alors tout élément de $A \\cup B$ est dans $B$ car $A \\subseteq B$ et $B \\subseteq B$, donc $A \\cup B = B$. 2) Si $A \\cup B = B$, comme $A \\subseteq A \\cup B$, alors $A \\subseteq B$, d'où $A \\cap B = A$. 3) Si $A \\cap B = A$, comme $A \\cap B \\subseteq B$, on a directement $A \\subseteq B$. Les trois propositions sont donc rigoureusement équivalentes."
            }
          ],
          summary: "• Union $A \\cup B$ (ou), Intersection $A \\cap B$ (et).<br>• Différence : $A \\setminus B = A \\cap \\overline{B}$.<br>• Lois de De Morgan : inverser l'opération quand on prend le complémentaire.<br>• Cardinal de l'union : $\\text{Card}(A \\cup B) = \\text{Card}(A) + \\text{Card}(B) - \\text{Card}(A \\cap B)$."
        }
      ]
    },
    {
      id: "part-1-b",
      title: "Partie B : Les Relations Binaires",
      status: "reviewed", // Déjà étudié par l'utilisateur
      badge: "Déjà étudié (Accessible pour révision)",
      notions: [
        {
          id: "notion-1-b1",
          title: "Relations binaires, propriétés fondamentales et relations d'équivalence",
          tag: "Relations & Équivalences",
          definition: {
            formal: "Une **relation binaire** $\\mathcal{R}$ d'un ensemble $E$ vers un ensemble $F$ est un sous-ensemble du produit cartésien $E \\times F$. Si $E = F$, $\\mathcal{R}$ est une relation binaire sur $E$. On note $x \\mathcal{R} y$ pour $(x, y) \\in \\mathcal{R}$.<br>Une relation $\\mathcal{R}$ sur $E$ est dite :<br>• **Réflexive** si : $\\forall x \\in E, x \\mathcal{R} x$.<br>• **Symétrique** si : $\\forall x, y \\in E, x \\mathcal{R} y \\implies y \\mathcal{R} x$.<br>• **Antisymétrique** si : $\\forall x, y \\in E, (x \\mathcal{R} y \\text{ et } y \\mathcal{R} x) \\implies x = y$.<br>• **Transitive** si : $\\forall x, y, z \\in E, (x \\mathcal{R} y \\text{ et } y \\mathcal{R} z) \\implies x \\mathcal{R} z$.<br>Une relation est une **relation d'équivalence** si elle est à la fois réflexive, symétrique et transitive. La **classe d'équivalence** d'un élément $x$, notée $\\text{cl}(x)$ ou $\\dot{x}$, est l'ensemble $\\{y \\in E \\mid x \\mathcal{R} y\\}$.",
            simple: "Une relation est simplement une règle qui lie certains éléments entre eux (par exemple 'est égal à', 'est inférieur ou égal à', 'a la même taille que'). Une relation d'équivalence regroupe les éléments qui se ressemblent sous un certain critère en paquets fermés appelés classes d'équivalence, formant une partition de l'ensemble."
          },
          intuition: {
            meaning: "En informatique, les relations d'équivalence fondent l'arithmétique modulaire (cryptographie RSA, hachage), les types abstraits, et les partitions de graphes.",
            useCase: "Algorithmes de clustering, tables de hachage, automates finis minimaux (équivalence de Nerode).",
            howToRecognize: "Dès que l'on demande d'étudier une relation, structure ta rédaction en testant systématiquement : 1. Réflexivité, 2. Symétrie, 3. Antisymétrie, 4. Transitivité."
          },
          formulas: [
            {
              latex: "x \\equiv y \\pmod n \\iff n \\mid (x - y)",
              explanation: "Congruence modulo $n$ : relation d'équivalence standard sur $\\mathbb{Z}$. $x$ et $y$ ont le même reste par la division euclidienne par $n$.",
              conditions: "$n \\in \\mathbb{N}^*$, $x, y \\in \\mathbb{Z}$.",
              examples: [
                "$17 \\equiv 5 \\pmod{12}$ car $17 - 5 = 12$, divisible par 12 (très utilisé pour les heures d'une horloge).",
                "$x \\equiv y \\pmod 2$ sépare les entiers en deux classes : les pairs et les impairs."
              ]
            },
            {
              latex: "E / \\mathcal{R} = \\{\\text{cl}(x) \\mid x \\in E\\}",
              explanation: "L'ensemble quotient est l'ensemble des classes d'équivalence. Les classes forment une partition de $E$ (elles sont non vides, deux à deux disjointes, et leur union forme $E$).",
              conditions: "$\\mathcal{R}$ doit être une relation d'équivalence sur $E$.",
              examples: [
                "Pour la parité sur $\\mathbb{Z}$, $\\mathbb{Z}/\\mathcal{R} = \\{\\text{Pairs}, \\text{Impairs}\\}$."
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Étude des propriétés de la relation d'égalité",
              enonce: "Soit $E = \\mathbb{R}$. Soit la relation $\\mathcal{R}$ définie par $x \\mathcal{R} y \\iff x = y$. Vérifier ses propriétés.",
              target: "Déterminer si l'égalité est réflexive, symétrique, antisymétrique et transitive.",
              method: "Tester chaque définition l'une après l'autre.",
              calculations: [
                "1. Réflexivité : Pour tout $x \\in \\mathbb{R}$, on a bien $x = x$. Donc $\\mathcal{R}$ est réflexive.",
                "2. Symétrie : Si $x = y$, alors $y = x$. Donc $\\mathcal{R}$ est symétrique.",
                "3. Antisymétrie : Si $x = y$ et $y = x$, on a bien $x = y$. Donc $\\mathcal{R}$ est aussi antisymétrique !",
                "4. Transitivité : Si $x = y$ et $y = z$, alors $x = z$. Donc $\\mathcal{R}$ est transitive."
              ],
              reasoning: "L'égalité mathématique est la seule relation standard à être simultanément symétrique et antisymétrique.",
              result: "L'égalité est une relation d'équivalence (réflexive, symétrique, transitive) et également une relation d'ordre.",
              validation: "Chaque classe d'équivalence est un singleton : $\\text{cl}(x) = \\{x\\}$."
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Relation de congruence modulo 3 sur les entiers",
              enonce: "Sur $\\mathbb{Z}$, on définit la relation $\\mathcal{R}$ par : $x \\mathcal{R} y \\iff 3 \\mid (x - y)$ (c'est-à-dire $x - y$ est un multiple de 3). Démontrer que $\\mathcal{R}$ est une relation d'équivalence et déterminer les classes d'équivalence.",
              target: "Prouver la réflexivité, symétrie, transitivité, et expliciter les classes.",
              method: "Utiliser la définition arithmétique de la divisibilité ($k \\in \\mathbb{Z}$).",
              calculations: [
                "Réflexivité : Soit $x \\in \\mathbb{Z}$. $x - x = 0 = 3 \\times 0$. Comme $0 \\in \\mathbb{Z}$, $3 \\mid (x - x)$, donc $x \\mathcal{R} x$. Réflexive.",
                "Symétrie : Soient $x, y \\in \\mathbb{Z}$ tels que $x \\mathcal{R} y$. Alors il existe $k \\in \\mathbb{Z}$ tel que $x - y = 3k$. Alors $y - x = -(x - y) = 3(-k)$. Comme $-k \\in \\mathbb{Z}$, $3 \\mid (y - x)$, donc $y \\mathcal{R} x$. Symétrique.",
                "Transitivité : Soient $x, y, z \\in \\mathbb{Z}$ tels que $x \\mathcal{R} y$ et $y \\mathcal{R} z$. Alors $x - y = 3k$ et $y - z = 3k'$. En additionnant : $(x - y) + (y - z) = 3k + 3k' \\implies x - z = 3(k + k')$. Comme $k+k' \\in \\mathbb{Z}$, $3 \\mid (x - z)$, donc $x \\mathcal{R} z$. Transitive.",
                "Classes d'équivalence : Tout entier $x$ s'écrit par division euclidienne par 3 sous la forme $x = 3q + r$ avec le reste $r \\in \\{0, 1, 2\\}$. Il y a donc 3 classes distinctes : $\\text{cl}(0) = 3\\mathbb{Z}$ (multiples de 3), $\\text{cl}(1) = 3\\mathbb{Z} + 1$, et $\\text{cl}(2) = 3\\mathbb{Z} + 2$."
              ],
              reasoning: "Les restes possibles modulo 3 partitionnent l'ensemble des entiers relatifs en exactement 3 sous-ensembles infinis disjoints.",
              result: "$\\mathcal{R}$ est une relation d'équivalence sur $\\mathbb{Z}$. L'ensemble quotient $\\mathbb{Z}/3\\mathbb{Z}$ contient 3 classes : $\\{\\dot{0}, \\dot{1}, \\dot{2}\\}$.",
              validation: "La réunion de ces 3 ensembles redonne bien $\\mathbb{Z}$ sans chevauchement."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Relation d'ordre partiel et total",
              enonce: "Une relation $\\le$ est dite d'ordre si elle est réflexive, antisymétrique et transitive. Elle est d'ordre total si $\\forall x, y, (x \\le y \\text{ ou } y \\le x)$. Étudier la relation d'inclusion $\\subseteq$ sur $\\mathcal{P}(\\{1, 2\\})$. Est-elle d'ordre total ou partiel ?",
              target: "Vérifier les axiomes de l'ordre et tester la comparabilité de tous les éléments.",
              method: "Montrer réflexivité, antisymétrie, transitivité de l'inclusion, puis chercher un contre-exemple de comparabilité.",
              calculations: [
                "1. Réflexivité : Pour tout ensemble $A$, $A \\subseteq A$. Vrai.",
                "2. Antisymétrie : Si $A \\subseteq B$ et $B \\subseteq A$, par principe de double inclusion, $A = B$. Vrai.",
                "3. Transitivité : Si $A \\subseteq B$ et $B \\subseteq C$, alors tout élément de $A$ est dans $B$, donc dans $C$, d'où $A \\subseteq C$. Vrai.",
                "Conclusion d'ordre : L'inclusion est bien une relation d'ordre sur $\\mathcal{P}(\\{1, 2\\})$.",
                "Total ou partiel ? Prenons $A = \\{1\\}$ et $B = \\{2\\}$. A-t-on $A \\subseteq B$ ? Non car $1 \\notin B$. A-t-on $B \\subseteq A$ ? Non car $2 \\notin A$.",
                "Les ensembles $\\{1\\}$ et $\\{2\\}$ ne sont donc pas comparables."
              ],
              reasoning: "Dès lors qu'il existe au moins une paire d'éléments non comparables, l'ordre ne peut pas être qualifié de total.",
              result: "L'inclusion est une relation d'ordre **partiel** sur l'ensemble des parties.",
              validation: "Sur $\\mathbb{R}$, l'ordre $\\le$ habituel est total car pour tous réels $x$ et $y$, on a toujours $x \\le y$ ou $y \\le x$. Pour les ensembles, l'ordre est en général partiel."
            }
          ],
          frequentErrors: [
            {
              error: "Confondre 'antisymétrique' et 'non symétrique'. Penser qu'antisymétrique signifie 'jamais symétrique'.",
              whyFalse: "L'antisymétrie signifie : si deux éléments sont reliés dans les deux sens ($x \\mathcal{R} y$ et $y \\mathcal{R} x$), ils sont obligatoirement égaux ($x = y$).",
              howToAvoid: "Rappelle-toi de l'inégalité large $\\le$ : si $x \\le y$ et $y \\le x$, alors $x = y$. C'est le modèle parfait d'une relation antisymétrique."
            }
          ],
          exercises: [
            {
              id: "exo-1-b1-1",
              level: "Facile",
              question: "La relation 'est strictement inférieur à' ($<$) sur $\\mathbb{R}$ est-elle réflexive ?",
              solution: "Non, car pour tout $x \\in \\mathbb{R}$, $x < x$ est faux. Elle est antiréflexive."
            },
            {
              id: "exo-1-b1-2",
              level: "Facile",
              question: "La relation 'avoir le même âge' entre êtres humains est-elle une relation d'équivalence ?",
              solution: "Oui : chacun a le même âge que lui-même (réflexive), si A a le même âge que B alors B a le même âge que A (symétrique), et si A a le même âge que B qui a le même âge que C alors A a le même âge que C (transitive)."
            },
            {
              id: "exo-1-b1-3",
              level: "Intermédiaire",
              question: "Sur $\\mathbb{R}$, on définit $x \\mathcal{R} y \\iff x^2 = y^2$. Démontrer que c'est une relation d'équivalence et expliciter la classe d'équivalence de 5.",
              solution: "1. Réflexivité : $x^2 = x^2$ (vrai). 2. Symétrie : si $x^2 = y^2$ alors $y^2 = x^2$ (vrai). 3. Transitivité : si $x^2 = y^2$ et $y^2 = z^2$ alors $x^2 = z^2$ (vrai). C'est donc une relation d'équivalence. Pour la classe de 5 : $y \\in \\text{cl}(5) \\iff y^2 = 5^2 = 25 \\iff y = 5$ ou $y = -5$. Donc $\\text{cl}(5) = \\{-5, 5\\}$."
            },
            {
              id: "exo-1-b1-4",
              level: "Intermédiaire",
              question: "La relation 'est divisible par' sur $\\mathbb{N}^*$ est-elle une relation d'ordre ?",
              solution: "1. Réflexive : $a \\mid a$ car $a = a \\times 1$. 2. Antisymétrique : sur $\\mathbb{N}^*$, si $a \\mid b$ et $b \\mid a$, alors $a = b$. 3. Transitive : si $a \\mid b$ et $b \\mid c$, alors $a \\mid c$. C'est donc une relation d'ordre partiel (par exemple 2 et 3 ne se divisent pas l'un l'autre)."
            },
            {
              id: "exo-1-b1-5",
              level: "Difficile",
              question: "Démontrer que deux classes d'équivalence $\\text{cl}(a)$ et $\\text{cl}(b)$ sont soit confondues, soit disjointes.",
              solution: "Supposons que $\\text{cl}(a) \\cap \\text{cl}(b) \\ne \\emptyset$. Il existe alors un élément $c \\in \\text{cl}(a) \\cap \\text{cl}(b)$. Donc $a \\mathcal{R} c$ et $b \\mathcal{R} c$. Par symétrie, $c \\mathcal{R} b$. Par transitivité, $a \\mathcal{R} c$ et $c \\mathcal{R} b \\implies a \\mathcal{R} b$. Soit maintenant $x \\in \\text{cl}(b)$, donc $b \\mathcal{R} x$. Comme $a \\mathcal{R} b$, par transitivité $a \\mathcal{R} x$, donc $x \\in \\text{cl}(a)$, ce qui prouve $\\text{cl}(b) \\subseteq \\text{cl}(a)$. Par symétrie du raisonnement, $\\text{cl}(a) \\subseteq \\text{cl}(b)$, d'où $\\text{cl}(a) = \\text{cl}(b)$."
            },
            {
              id: "exo-1-b1-6",
              level: "Difficile",
              question: "Soit $E$ un ensemble fini à $n$ éléments. Combien y a-t-il de relations binaires réflexives sur $E$ ?",
              solution: "Une relation binaire sur $E$ est une partie de $E \\times E$. Le produit cartésien contient $n^2$ couples. Parmi eux, il y a $n$ couples diagonaux $(x, x)$ qui DOIVENT obligatoirement appartenir à la relation pour qu'elle soit réflexive. Il reste $n^2 - n$ couples non-diagonaux $(x, y)$ avec $x \\ne y$. Pour chacun de ces $n^2 - n$ couples, on a 2 choix (l'inclure ou non). Il y a donc $2^{n^2 - n}$ relations binaires réflexives possibles."
            }
          ],
          summary: "• Relation binaire : sous-ensemble de $E \\times F$.<br>• Relation d'équivalence : Réflexive + Symétrique + Transitive.<br>• Les classes d'équivalence forment une partition de l'ensemble.<br>• Relation d'ordre : Réflexive + Antisymétrique + Transitive."
        }
      ]
    },
    {
      id: "part-1-c",
      title: "Partie C : Les Applications (Cœur du Chapitre)",
      status: "in_progress", // En cours d'étude par l'utilisateur !
      badge: "Reprise ici : Notion C.5 (Surjection) et C.6 (Bijection)",
      notions: [
        {
          id: "notion-1-c1",
          title: "C.1 - Généralités : Définition, ensemble de départ, ensemble d'arrivée, image et antécédent",
          tag: "Généralités (Révision)",
          definition: {
            formal: "Soient $E$ et $F$ deux ensembles. Une **application** (ou fonction partout définie) $f$ de $E$ dans $F$, notée $f : E \\to F$, est une relation associant à **chaque** élément $x \\in E$ un **unique** élément noté $f(x) \\in F$. $E$ est l'**ensemble de départ** (ou domaine), $F$ est l'**ensemble d'arrivée** (ou codomaine). Si $y = f(x)$, $y$ est l'**image** de $x$ par $f$, et $x$ est un **antécédent** de $y$ par $f$. Pour $A \\subseteq E$, l'**image directe** est $f(A) = \\{f(x) \\mid x \\in A\\}$. Pour $B \\subseteq F$, l'**image réciproque** est $f^{-1}(B) = \\{x \\in E \\mid f(x) \\in B\\}$.",
            simple: "Une application est comme une fonction informatique pure : pour chaque entrée valide $x$ de l'ensemble de départ, elle renvoie une et une seule sortie $y$ dans l'ensemble d'arrivée. Un élément de départ a TOUJOURS exactement 1 image. En revanche, un élément d'arrivée peut avoir 0, 1 ou plusieurs antécédents !"
          },
          intuition: {
            meaning: "C'est la brique constitutive de toute la programmation fonctionnelle, du calcul lambda et des transformations de données.",
            useCase: "Fonctions en code, compilateurs (parse tree -> bytecode), chiffrement, requêtes map().",
            howToRecognize: "Vérifie toujours les deux critères stricts : 1) Est-ce défini pour TOUS les éléments du départ ? 2) Est-ce que chaque entrée n'a qu'UNE SEULE flèche qui part d'elle ?"
          },
          formulas: [
            {
              latex: "\\forall x \\in E, \\quad \\exists ! y \\in F, \\quad y = f(x)",
              explanation: "Le symbole $\\exists !$ signifie 'il existe un unique'. Tout élément de départ a exactement une image.",
              conditions: "Définit la validité d'une application de $E$ vers $F$.",
              examples: [
                "$f : \\mathbb{R} \\to \\mathbb{R}, x \\mapsto x^2$ est une application car tout réel possède un unique carré.",
                "$g : \\mathbb{R} \\to \\mathbb{R}, x \\mapsto \\frac{1}{x}$ n'est PAS une application de $\\mathbb{R}$ dans $\\mathbb{R}$ car 0 n'a pas d'image. (Elle le devient si l'on restreint le départ à $\\mathbb{R}^*$)."
              ]
            },
            {
              latex: "f^{-1}(B) = \\{x \\in E \\mid f(x) \\in B\\}",
              explanation: "Attention : $f^{-1}(B)$ ici désigne l'image réciproque d'un ensemble, elle existe TOUJOURS, même si la fonction n'est pas bijective !",
              conditions: "$B$ est une partie de l'ensemble d'arrivée $F$.",
              examples: [
                "Pour $f(x) = x^2$ de $\\mathbb{R}$ dans $\\mathbb{R}$, $f^{-1}(\\{4\\}) = \\{-2, 2\\}$.",
                "Pour la même fonction, $f^{-1}(\\{-9\\}) = \\emptyset$ car aucun carré réel ne vaut $-9$."
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Image et antécédents d'une fonction simple",
              enonce: "Soit $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = 3x - 5$. 1) Calculer l'image de 4. 2) Déterminer les antécédents éventuels de 10.",
              target: "Distinguer le calcul direct d'image et la résolution pour trouver les antécédents.",
              method: "Pour l'image, substituer $x$. Pour les antécédents, résoudre l'équation $f(x) = y$.",
              calculations: [
                "1) Image de 4 : $f(4) = 3(4) - 5 = 12 - 5 = 7$.",
                "2) Antécédents de 10 : On résout $f(x) = 10 \\iff 3x - 5 = 10 \\iff 3x = 15 \\iff x = 5$."
              ],
              reasoning: "Une équation du premier degré admet ici une solution unique.",
              result: "L'image de 4 est 7. L'unique antécédent de 10 est 5.",
              validation: "Vérification : $f(5) = 3(5) - 5 = 10$, le calcul est vérifié."
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Détermination d'une image réciproque d'intervalle",
              enonce: "Soit $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = x^2$. Déterminer l'image réciproque de l'intervalle $B = [1, 4]$, c'est-à-dire $f^{-1}([1, 4])$.",
              target: "Trouver tous les réels dont le carré appartient à $[1, 4]$.",
              method: "Résoudre la double inégalité $1 \\le x^2 \\le 4$.",
              calculations: [
                "On cherche les $x \\in \\mathbb{R}$ tels que $1 \\le x^2 \\le 4$.",
                "Par passage à la racine carrée pour des quantités positives : $\\sqrt{1} \\le |x| \\le \\sqrt{4} \\iff 1 \\le |x| \\le 2$.",
                "L'encadrement $1 \\le |x| \\le 2$ se décompose en deux plages réelles :",
                "Cas $x > 0$ : $x \\in [1, 2]$.",
                "Cas $x < 0$ : $x \\in [-2, -1]$."
              ],
              reasoning: "Puisque $(-x)^2 = x^2$, la fonction est paire, donc les antécédents sont symétriques par rapport à l'origine.",
              result: "$f^{-1}([1, 4]) = [-2, -1] \\cup [1, 2]$.",
              validation: "Prenons $x = -1.5$ : $(-1.5)^2 = 2.25 \\in [1, 4]$. Prenons $x = 0$ : $0^2 = 0 \\notin [1, 4]$."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Propriété générale de l'image réciproque sur l'intersection",
              enonce: "Démontrer que pour toute application $f : E \\to F$ et toutes parties $B_1, B_2 \\subseteq F$, on a $f^{-1}(B_1 \\cap B_2) = f^{-1}(B_1) \\cap f^{-1}(B_2)$.",
              target: "Prouver l'égalité de deux ensembles via des équivalences logiques.",
              method: "Partir d'un élément $x \\in E$ quelconque et dérouler les définitions logiques.",
              calculations: [
                "Soit $x \\in E$.",
                "$x \\in f^{-1}(B_1 \\cap B_2) \\iff f(x) \\in (B_1 \\cap B_2)$ (par définition de l'image réciproque)",
                "$\\iff (f(x) \\in B_1) \\land (f(x) \\in B_2)$ (par définition de l'intersection)",
                "$\\iff (x \\in f^{-1}(B_1)) \\land (x \\in f^{-1}(B_2))$ (définitions d'images réciproques)",
                "$\\iff x \\in \\left( f^{-1}(B_1) \\cap f^{-1}(B_2) \\right)$."
              ],
              reasoning: "Chaque étape est une équivalence stricte grâce au fait que $f(x)$ est un élément unique bien défini.",
              result: "$f^{-1}(B_1 \\cap B_2) = f^{-1}(B_1) \\cap f^{-1}(B_2)$.",
              validation: "Attention : cette propriété est toujours vraie pour l'image réciproque, alors que pour l'image directe, $f(A_1 \\cap A_2)$ n'est en général qu'inclus dans $f(A_1) \\cap f(A_2)$ !"
            }
          ],
          frequentErrors: [
            {
              error: "Croire que $f^{-1}(B)$ signifie qu'il existe une fonction inverse $f^{-1}$.",
              whyFalse: "La notation $f^{-1}(B)$ désigne l'image réciproque d'une partie $B$, elle s'applique à des ensembles et existe TOUJOURS, même si $f$ n'est pas inversible.",
              howToAvoid: "Distingue bien $f^{-1}(y)$ (qui n'existe que si $f$ est bijective) et $f^{-1}(\\{y\\})$ qui est l'ensemble (éventuellement vide) des antécédents."
            }
          ],
          exercises: [
            {
              id: "exo-1-c1-1",
              level: "Facile",
              question: "Soit $f : \\mathbb{Z} \\to \\mathbb{Z}$ définie par $f(n) = 2n + 1$. Quel est l'ensemble image $f(\\mathbb{Z})$ ?",
              solution: "Pour tout $n \\in \\mathbb{Z}$, $2n + 1$ est un nombre impair. Donc $f(\\mathbb{Z})$ est l'ensemble de tous les entiers relatifs impairs."
            },
            {
              id: "exo-1-c1-2",
              level: "Facile",
              question: "Déterminer les antécédents de 9 par $f : \\mathbb{R} \\to \\mathbb{R}, x \\mapsto x^2$.",
              solution: "On résout $x^2 = 9 \\iff x = 3$ ou $x = -3$. Il y a deux antécédents : -3 et 3."
            },
            {
              id: "exo-1-c1-3",
              level: "Intermédiaire",
              question: "Soit $f : \\mathbb{R} \\to \\mathbb{R}, x \\mapsto x^2 - 4x + 3$. Déterminer $f^{-1}(\\{0\\})$.",
              solution: "$x \\in f^{-1}(\\{0\\}) \\iff x^2 - 4x + 3 = 0$. $\\Delta = 16 - 12 = 4 = 2^2$. Les solutions sont $x_1 = \\frac{4-2}{2} = 1$ et $x_2 = \\frac{4+2}{2} = 3$. Donc $f^{-1}(\\{0\\}) = \\{1, 3\\}$."
            },
            {
              id: "exo-1-c1-4",
              level: "Intermédiaire",
              question: "Donner un exemple de relation qui n'est pas une application de $\\mathbb{R}$ dans $\\mathbb{R}$.",
              solution: "La relation $y^2 = x$ (racine avec deux signes) associe à 4 les valeurs 2 et -2 (deux images pour un élément de départ). De plus les réels négatifs n'ont aucune image réelle. Ce n'est donc pas une application."
            },
            {
              id: "exo-1-c1-5",
              level: "Difficile",
              question: "Donner un contre-exemple montrant que pour l'image directe, $f(A_1 \\cap A_2) \\ne f(A_1) \\cap f(A_2)$ en général.",
              solution: "Soit $f : \\mathbb{R} \\to \\mathbb{R}, x \\mapsto x^2$. Choisissons $A_1 = \\{-2\\}$ et $A_2 = \\{2\\}$. On a $A_1 \\cap A_2 = \\emptyset$, donc $f(A_1 \\cap A_2) = f(\\emptyset) = \\emptyset$. Cependant, $f(A_1) = \\{4\\}$ et $f(A_2) = \\{4\\}$, donc $f(A_1) \\cap f(A_2) = \\{4\\}$. On a bien $\\emptyset \\ne \\{4\\}$. On a seulement $f(A_1 \\cap A_2) \\subseteq f(A_1) \\cap f(A_2)$."
            },
            {
              id: "exo-1-c1-6",
              level: "Difficile",
              question: "Démontrer que $A \\subseteq f^{-1}(f(A))$ pour toute partie $A \\subseteq E$.",
              solution: "Soit $x \\in A$. Par définition de l'image directe, $f(x) \\in f(A)$. Posons $B = f(A)$. On a donc $f(x) \\in B$. Par définition de l'image réciproque, $x \\in f^{-1}(B) = f^{-1}(f(A))$. L'inclusion est donc démontrée."
            }
          ],
          summary: "• Application : chaque élément de départ a exactement 1 image.<br>• Image directe : $f(A) = \\{f(x) \\mid x \\in A\\}$.<br>• Image réciproque : $f^{-1}(B) = \\{x \\in E \\mid f(x) \\in B\\}$.<br>• Un élément d'arrivée peut avoir 0, 1 ou plusieurs antécédents."
        },
        {
          id: "notion-1-c2",
          title: "C.2 - Restriction et Prolongement d'une application",
          tag: "Restriction & Prolongement",
          definition: {
            formal: "Soit $f : E \\to F$ une application. Soit $A \\subseteq E$. La **restriction** de $f$ à $A$, notée $f|_A$ ou $f_{|A}$, est l'application $f|_A : A \\to F$ définie par $\\forall x \\in A, f|_A(x) = f(x)$. Inversement, si $g : A \\to F$ et $A \\subseteq E$, on dit qu'une application $h : E \\to F$ est un **prolongement** de $g$ à $E$ si $h|_A = g$, c'est-à-dire si $\\forall x \\in A, h(x) = g(x)$.",
            simple: "Restreindre une application, c'est réduire son terrain de jeu (son ensemble de départ) sans changer la formule de calcul. Prolonger une application, c'est l'étendre à un domaine plus vaste en lui attribuant des valeurs cohérentes là où elle n'était pas définie auparavant."
          },
          intuition: {
            meaning: "En informatique, la restriction correspond au filtrage des entrées admissibles (validation de formulaires, sous-typage). Le prolongement correspond à la gestion des valeurs par défaut ou au prolongement par continuité.",
            useCase: "Spécification de sous-types, fonctions partielles transformées en fonctions totales, prolongement par zéro en traitement du signal.",
            howToRecognize: "Dès que l'on change l'ensemble de départ pour rendre une propriété vraie (par exemple rendre une fonction injective en évitant les doublons)."
          },
          formulas: [
            {
              latex: "f|_A : A \\to F, \\quad x \\mapsto f(x) \\quad (A \\subseteq E)",
              explanation: "Même règle d'association, mais le domaine de définition est restreint au sous-ensemble $A$.",
              conditions: "$A$ doit être un sous-ensemble du domaine initial $E$.",
              examples: [
                "$f : \\mathbb{R} \\to \\mathbb{R}, x \\mapsto x^2$ n'est pas injective. Mais sa restriction $f|_{\\mathbb{R}^+} : \\mathbb{R}^+ \\to \\mathbb{R}$ est injective !"
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Restriction d'une fonction numérique",
              enonce: "Soit $f : \\mathbb{R} \\to \\mathbb{R}, x \\mapsto |x|$. Définir la restriction de $f$ à $\\mathbb{R}^+$ et à $\\mathbb{R}^-$.",
              target: "Exprimer explicitement la restriction en supprimant la valeur absolue selon le signe.",
              method: "Appliquer la définition de la valeur absolue sur chaque sous-domaine.",
              calculations: [
                "Pour $x \\in \\mathbb{R}^+$, par définition $|x| = x$. Donc $f|_{\\mathbb{R}^+}(x) = x$.",
                "Pour $x \\in \\mathbb{R}^-$, par définition $|x| = -x$. Donc $f|_{\\mathbb{R}^-}(x) = -x$."
              ],
              reasoning: "Sur chaque sous-intervalle, la fonction admet une écriture polynomiale sans valeur absolue.",
              result: "$f|_{\\mathbb{R}^+}(x) = x$ (fonction identité) et $f|_{\\mathbb{R}^-}(x) = -x$.",
              validation: "Pour $x = -4 \\in \\mathbb{R}^-$, $f|_{\\mathbb{R}^-}(-4) = -(-4) = 4 = |-4|$."
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Prolongement par continuité",
              enonce: "Soit la fonction $g : \\mathbb{R}^* \\to \\mathbb{R}$ définie par $g(x) = \\frac{x^2 - 1}{x - 1}$. Peut-on prolonger $g$ en une application continue sur $\\mathbb{R}$ ?",
              target: "Déterminer la valeur au point singulier $x = 1$.",
              method: "Simplifier l'expression pour $x \\ne 1$ par factorisation d'identité remarquable.",
              calculations: [
                "Pour tout $x \\ne 1$, on a $x^2 - 1 = (x - 1)(x + 1)$.",
                "Donc $g(x) = \\frac{(x - 1)(x + 1)}{x - 1} = x + 1$.",
                "Lorsque $x \\to 1$, la limite vaut $\\lim_{x \\to 1} (x + 1) = 2$."
              ],
              reasoning: "En attribuant la valeur 2 au point 1, on comble le 'trou' de manière parfaitement continue.",
              result: "Le prolongement est $h : \\mathbb{R} \\to \\mathbb{R}$ défini par $h(x) = x + 1$ pour tout $x \\in \\mathbb{R}$ (avec $h(1) = 2$).",
              validation: "Pour tout $x \\in \\mathbb{R}^* \\setminus \\{1\\}$, $h(x) = g(x)$, donc $h$ prolonge bien $g$."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Unicité et non-unicité du prolongement",
              enonce: "Soit $E = \\{1, 2\\}$, $F = \\{a, b\\}$ et $A = \\{1\\}$. Soit $g : A \\to F$ définie par $g(1) = a$. Combien de prolongements distincts de $g$ à $E$ peut-on construire ?",
              target: "Dénombrer les prolongements possibles d'une application finie.",
              method: "Analyser les choix possibles pour les éléments de $E \\setminus A$.",
              calculations: [
                "Un prolongement $h : E \\to F$ doit vérifier $h(1) = g(1) = a$. Ce choix est fixé (1 seule possibilité).",
                "Pour l'élément $2 \\in E \\setminus A$, $h(2)$ peut être n'importe quel élément de $F = \\{a, b\\}$.",
                "Il y a donc 2 choix possibles : soit $h(2) = a$, soit $h(2) = b$."
              ],
              reasoning: "Chaque choix d'image pour les nouveaux éléments crée une application différente.",
              result: "Il existe exactement 2 prolongements distincts : $h_1 = \\{(1, a), (2, a)\\}$ et $h_2 = \\{(1, a), (2, b)\\}$.",
              validation: "Dans le cas général, si $\\text{Card}(F) = m$ et qu'on prolonge de $k$ éléments, il y a $m^k$ prolongements possibles."
            }
          ],
          frequentErrors: [
            {
              error: "Penser qu'un prolongement est unique sans condition supplémentaire.",
              whyFalse: "Un prolongement n'est unique que si l'on impose des contraintes fortes (comme la continuité ou la linéarité). En théorie générale des ensembles, il y a autant de prolongements que d'images possibles pour les nouveaux éléments.",
              howToAvoid: "Vérifie toujours si l'énoncé demande 'un' prolongement ou 'le' prolongement sous contrainte."
            }
          ],
          exercises: [
            {
              id: "exo-1-c2-1",
              level: "Facile",
              question: "Soit $f : \\mathbb{R} \\to \\mathbb{R}, x \\mapsto 2x + 3$. Écrire explicitement la restriction $f|_{[0, 1]}$.",
              solution: "C'est l'application $g : [0, 1] \\to \\mathbb{R}$ définie par $g(x) = 2x + 3$ pour tout $x \\in [0, 1]$."
            },
            {
              id: "exo-1-c2-2",
              level: "Facile",
              question: "Si $f : E \\to F$ et $A \\subseteq B \\subseteq E$, simplifier $(f|_B)|_A$.",
              solution: "La restriction d'une restriction à un sous-ensemble encore plus petit donne directement la restriction au sous-ensemble final : $(f|_B)|_A = f|_A$."
            },
            {
              id: "exo-1-c2-3",
              level: "Intermédiaire",
              question: "Proposer un prolongement de la fonction $f(x) = \\frac{\\sin(x)}{x}$ définie sur $\\mathbb{R}^*$ à $\\mathbb{R}$ tout entier.",
              solution: "On sait que $\\lim_{x \\to 0} \\frac{\\sin(x)}{x} = 1$. Le prolongement par continuité naturel est la fonction $\\text{sinc} : \\mathbb{R} \\to \\mathbb{R}$ définie par $\\text{sinc}(x) = \\frac{\\sin(x)}{x}$ si $x \\ne 0$ et $\\text{sinc}(0) = 1$."
            },
            {
              id: "exo-1-c2-4",
              level: "Intermédiaire",
              question: "Soit $f : \\mathbb{R} \\to \\mathbb{R}, x \\mapsto x^2$. Trouver un sous-ensemble $A \\subset \\mathbb{R}$ maximal tel que $f|_A$ soit injective.",
              solution: "La fonction carré prend deux fois la même valeur pour $x$ et $-x$. Pour éviter tout doublon, on peut choisir $A = \\mathbb{R}^+ = [0, +\\infty[$ (ou alternativement $A = \\mathbb{R}^- = ]-\\infty, 0]$)."
            },
            {
              id: "exo-1-c2-5",
              level: "Difficile",
              question: "Soient $A, B$ deux parties de $E$ telles que $E = A \\cup B$. Soient $f : A \\to F$ et $g : B \\to F$. À quelle condition nécessaire et suffisante existe-t-il une application $h : E \\to F$ prolongeant à la fois $f$ et $g$ ?",
              solution: "Pour que $h$ soit bien définie sur l'intersection $A \\cap B$, les deux fonctions doivent coïncider sur cette zone commune. La condition nécessaire et suffisante est donc : $\\forall x \\in A \\cap B, f(x) = g(x)$ (c'est-à-dire $f|_{A \\cap B} = g|_{A \\cap B}$)."
            },
            {
              id: "exo-1-c2-6",
              level: "Difficile",
              question: "Combien y a-t-il de prolongements possibles d'une fonction $f : A \\to B$ à un ensemble $E \\supset A$, où $\\text{Card}(E) = n$, $\\text{Card}(A) = k$ et $\\text{Card}(B) = m$ ?",
              solution: "Il y a $n - k$ éléments dans $E \\setminus A$ auxquels on doit attribuer une image dans $B$. Pour chacun des $n - k$ éléments, il y a $m$ choix indépendants. Il y a donc exactement $m^{n - k}$ prolongements possibles."
            }
          ],
          summary: "• Restriction $f|_A$ : on rétrécit le domaine de départ à $A$.<br>• Prolongement : on étend le domaine à un sur-ensemble.<br>• Un prolongement nécessite de définir l'image de tous les nouveaux points."
        },
        {
          "id": "notion-1-c2b",
          "title": "C.3 - Image directe et image réciproque",
          "tag": "Image directe & réciproque",
          "definition": {
            "formal": "Soit $f : E \\to F$ une application.<br>• L'**image directe** d'une partie $A \\subseteq E$ est l'ensemble des images des éléments de $A$ :<br>$$f(A) = \\{ f(x) \\mid x \\in A \\} = \\{ y \\in F \\mid \\exists x \\in A,\\ y = f(x) \\}$$<br>• L'**image réciproque** d'une partie $B \\subseteq F$ est l'ensemble des éléments de $E$ dont l'image appartient à $B$ :<br>$$f^{-1}(B) = \\{ x \\in E \\mid f(x) \\in B \\}$$<br>On a $f(A) \\subseteq F$ et $f^{-1}(B) \\subseteq E$. La notation $f^{-1}(B)$ a un sens pour **toute** application $f$, bijective ou non.",
            "simple": "L'image directe, c'est « où vont atterrir les éléments de $A$ ? » : on part d'un groupe de départ et on note tous les points d'arrivée touchés. L'image réciproque, c'est « qui arrive dans $B$ ? » : on part d'un groupe d'arrivée et on cherche tous les éléments de départ dont la flèche y tombe."
          },
          "intuition": {
            "meaning": "L'image directe suit les flèches vers l'avant (du départ vers l'arrivée). L'image réciproque remonte les flèches vers l'arrière, mais sans exiger qu'on puisse « revenir » de façon unique : elle renvoie simplement le paquet de tous les éléments concernés.",
            "useCase": "Requêtes de filtrage dans une base de données (garder les lignes dont la valeur est dans un intervalle), étude des valeurs prises par une fonction, résolution d'inéquations du type $f(x) \\in B$.",
            "howToRecognize": "Si l'énoncé donne un groupe $A$ du côté du départ et demande $f(A)$ : image directe. S'il donne un groupe $B$ du côté de l'arrivée et demande $f^{-1}(B)$ : image réciproque. Ne la confonds pas avec la fonction réciproque $f^{-1}$, qui n'existe que pour une bijection."
          },
          "formulas": [
            {
              "latex": "f(A) = \\{ f(x) \\mid x \\in A \\} \\qquad f^{-1}(B) = \\{ x \\in E \\mid f(x) \\in B \\}",
              "explanation": "À gauche : on applique $f$ à tous les éléments de $A$. À droite : on garde les éléments de $E$ dont l'image tombe dans $B$.",
              "conditions": "$A \\subseteq E$ et $B \\subseteq F$.",
              "examples": [
                "$f(x) = x^2$ de $\\mathbb{R}$ dans $\\mathbb{R}$ : $f([-2, 3]) = [0, 9]$ et $f^{-1}([1, 4]) = [-2, -1] \\cup [1, 2]$."
              ]
            },
            {
              "latex": "f(A \\cup A') = f(A) \\cup f(A') \\qquad f^{-1}(B \\cup B') = f^{-1}(B) \\cup f^{-1}(B') \\qquad f^{-1}(B \\cap B') = f^{-1}(B) \\cap f^{-1}(B')",
              "explanation": "L'image directe et l'image réciproque « passent » à travers l'union. L'image réciproque passe aussi à travers l'intersection.",
              "conditions": "Valable pour toute application $f$.",
              "examples": [
                "Avec $f(x) = x^2$ : $f^{-1}([1, 4] \\cap [2, 9]) = f^{-1}([2, 4]) = [-2, -\\sqrt{2}] \\cup [\\sqrt{2}, 2]$."
              ]
            },
            {
              "latex": "f(A \\cap A') \\subseteq f(A) \\cap f(A') \\qquad A \\subseteq f^{-1}(f(A)) \\qquad f(f^{-1}(B)) \\subseteq B",
              "explanation": "Trois inclusions qui peuvent être strictes. L'égalité n'est garantie que sous des hypothèses sur $f$.",
              "conditions": "Égalité dans les deux premières si $f$ est injective ; dans la troisième si $f$ est surjective.",
              "examples": [
                "$f(x) = x^2$, $A = [-2, -1]$ et $A' = [1, 2]$ : $A \\cap A' = \\emptyset$ donc $f(A \\cap A') = \\emptyset$, mais $f(A) \\cap f(A') = [1, 4]$."
              ]
            }
          ],
          "examples": [
            {
              "level": "Niveau 1 : Découverte",
              "title": "Image directe et réciproque d'une fonction affine",
              "enonce": "Soit $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = 2x + 1$. Calculer $f(A)$ pour $A = [0, 3]$ et $f^{-1}(B)$ pour $B = [-1, 5]$.",
              "target": "Les deux paquets $f(A)$ (côté arrivée) et $f^{-1}(B)$ (côté départ).",
              "method": "Pour l'image directe, on calcule les valeurs aux bords (la fonction est croissante). Pour l'image réciproque, on résout une double inégalité.",
              "calculations": [
                "Image directe : $f$ est croissante car le coefficient $2$ est positif. Le plus petit résultat vient de $0$, le plus grand de $3$.",
                "$f(0) = 1$ et $f(3) = 7$, donc $f(A) = [1, 7]$.",
                "Image réciproque : on cherche les $x$ tels que $-1 \\leq 2x + 1 \\leq 5$.",
                "On retire $1$ : $-2 \\leq 2x \\leq 4$. On divise par $2$ : $-1 \\leq x \\leq 2$."
              ],
              "reasoning": "L'image directe part de A et regarde où on arrive. L'image réciproque part de B et regarde d'où on vient.",
              "result": "f(A) = [1, 7] \\quad \\text{et} \\quad f^{-1}(B) = [-1, 2]",
              "validation": "$f(-1) = -1$ et $f(2) = 5$ sont bien aux bords de $B$, et $f(0) = 1 \\in B$ avec $0 \\in [-1, 2]$."
            },
            {
              "level": "Niveau 2 : Intermédiaire",
              "title": "Avec un ensemble fini",
              "enonce": "Soit $f : \\{1,2,3,4,5\\} \\to \\{a,b,c,d\\}$ avec $f(1) = a$, $f(2) = a$, $f(3) = b$, $f(4) = c$, $f(5) = c$. Calculer $f(\\{1,2,4\\})$, $f^{-1}(\\{a,d\\})$ et $f^{-1}(\\{d\\})$.",
              "target": "Trois paquets obtenus en suivant les flèches dans un sens ou dans l'autre.",
              "method": "On dessine les flèches et on les suit.",
              "calculations": [
                "$f(\\{1,2,4\\})$ : $f(1) = a$, $f(2) = a$, $f(4) = c$. On obtient $\\{a, c\\}$ (le $a$ n'est écrit qu'une fois).",
                "$f^{-1}(\\{a,d\\})$ : qui arrive sur $a$ ? $1$ et $2$. Qui arrive sur $d$ ? Personne. Donc $\\{1, 2\\}$.",
                "$f^{-1}(\\{d\\})$ : personne n'arrive sur $d$, donc $\\emptyset$."
              ],
              "reasoning": "Une image réciproque peut être vide : ce n'est pas un problème, c'est simplement qu'aucune flèche n'arrive dans B.",
              "result": "f(\\{1,2,4\\}) = \\{a, c\\},\\ f^{-1}(\\{a,d\\}) = \\{1, 2\\},\\ f^{-1}(\\{d\\}) = \\emptyset",
              "validation": "$f^{-1}(F) = E$ : en prenant tout l'arrivée, on retrouve tous les éléments de départ."
            },
            {
              "level": "Niveau 3 : Universitaire",
              "title": "Les inclusions peuvent être strictes",
              "enonce": "Soit $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2$. Avec $A = [0, 1]$ et $B = [-4, 4]$, montrer que $A \\subsetneq f^{-1}(f(A))$ et $f(f^{-1}(B)) \\subsetneq B$.",
              "target": "Deux inclusions strictes, c'est-à-dire sans égalité.",
              "method": "On calcule chaque ensemble étape par étape.",
              "calculations": [
                "$f(A) = f([0, 1]) = [0, 1]$.",
                "$f^{-1}([0, 1]) = \\{x \\mid 0 \\leq x^2 \\leq 1\\} = [-1, 1]$, qui contient strictement $A = [0, 1]$.",
                "$f^{-1}(B) = \\{x \\mid -4 \\leq x^2 \\leq 4\\} = [-2, 2]$.",
                "$f([-2, 2]) = [0, 4]$, qui est strictement inclus dans $B = [-4, 4]$."
              ],
              "reasoning": "La première égalité échoue car $f$ n'est pas injective ($-x$ et $x$ ont la même image). La seconde échoue car $f$ n'est pas surjective (les négatifs ne sont pas atteints).",
              "result": "A \\subsetneq f^{-1}(f(A)) \\quad \\text{et} \\quad f(f^{-1}(B)) \\subsetneq B",
              "validation": "Test : $-1 \\in f^{-1}(f(A))$ mais $-1 \\notin A$. Et $-3 \\in B$ mais $-3$ n'est l'image de rien."
            }
          ],
          "frequentErrors": [
            {
              "error": "Confondre $f^{-1}(B)$ (image réciproque) avec la fonction réciproque $f^{-1}$.",
              "whyFalse": "L'image réciproque existe pour toute application : c'est un ensemble de points de départ. La fonction réciproque n'existe que si $f$ est bijective.",
              "howToAvoid": "Regarde ce qu'il y a entre parenthèses : un ENSEMBLE $B$ (image réciproque) ou un ÉLÉMENT $y$ (fonction réciproque)."
            },
            {
              "error": "Croire que $f(A \\cap A') = f(A) \\cap f(A')$ toujours.",
              "whyFalse": "Avec $f(x) = x^2$, $A = [-2, -1]$ et $A' = [1, 2]$ : $A \\cap A' = \\emptyset$ mais $f(A) \\cap f(A') = [1, 4]$.",
              "howToAvoid": "Retiens : seule l'inclusion $\\subseteq$ est sûre. L'égalité demande que $f$ soit injective."
            },
            {
              "error": "Penser que l'image réciproque d'un ensemble non vide est toujours non vide.",
              "whyFalse": "Si aucune flèche n'arrive dans $B$, alors $f^{-1}(B) = \\emptyset$. Exemple : $f(x) = x^2$ et $B = [-5, -1]$.",
              "howToAvoid": "Demande-toi toujours : « est-ce que $B$ est atteint par $f$ ? »"
            }
          ],
          "exercises": [
            {
              "id": "exo-1-c2b-1",
              "level": "Facile",
              "question": "Soit $f(x) = x + 5$ de $\\mathbb{R}$ dans $\\mathbb{R}$. Déterminer $f([1, 3])$.",
              "solution": "La fonction ajoute $5$, elle est croissante : $f(1) = 6$ et $f(3) = 8$. Donc $f([1, 3]) = [6, 8]$."
            },
            {
              "id": "exo-1-c2b-2",
              "level": "Facile",
              "question": "Soit $f(x) = 3x$ de $\\mathbb{R}$ dans $\\mathbb{R}$. Déterminer $f^{-1}([0, 6])$.",
              "solution": "On cherche les $x$ tels que $0 \\leq 3x \\leq 6$. On divise par $3$ : $0 \\leq x \\leq 2$. Donc $f^{-1}([0, 6]) = [0, 2]$."
            },
            {
              "id": "exo-1-c2b-3",
              "level": "Intermédiaire",
              "question": "Soit $f(x) = x^2$ de $\\mathbb{R}$ dans $\\mathbb{R}$. Déterminer $f([-3, 2])$.",
              "solution": "Le carré est minimal en $x = 0$ (qui est dans $[-3, 2]$) où il vaut $0$. Le plus grand carré est atteint au point le plus éloigné de $0$, c'est-à-dire $x = -3$, où il vaut $9$. Donc $f([-3, 2]) = [0, 9]$."
            },
            {
              "id": "exo-1-c2b-4",
              "level": "Intermédiaire",
              "question": "Soit $f(x) = |x|$ de $\\mathbb{R}$ dans $\\mathbb{R}$. Déterminer $f^{-1}(]1, 3[)$.",
              "solution": "On cherche les $x$ tels que $1 < |x| < 3$. Soit $1 < x < 3$, soit $-3 < x < -1$. Donc $f^{-1}(]1, 3[) = ]-3, -1[ \\cup ]1, 3[$."
            },
            {
              "id": "exo-1-c2b-5",
              "level": "Difficile",
              "question": "Montrer que $f(A \\cup A') = f(A) \\cup f(A')$ pour toute application $f : E \\to F$ et toutes parties $A, A'$ de $E$.",
              "solution": "Soit $y \\in F$. $y \\in f(A \\cup A')$ équivaut à : il existe $x \\in A \\cup A'$ tel que $y = f(x)$. Cela équivaut à : (il existe $x \\in A$ tel que $y = f(x)$) OU (il existe $x \\in A'$ tel que $y = f(x)$), c'est-à-dire $y \\in f(A)$ ou $y \\in f(A')$, soit $y \\in f(A) \\cup f(A')$. Les deux ensembles ont les mêmes éléments : ils sont égaux."
            },
            {
              "id": "exo-1-c2b-6",
              "level": "Difficile",
              "question": "Montrer que $f^{-1}(B \\cap B') = f^{-1}(B) \\cap f^{-1}(B')$ pour toutes parties $B, B'$ de $F$.",
              "solution": "Soit $x \\in E$. $x \\in f^{-1}(B \\cap B')$ équivaut à $f(x) \\in B \\cap B'$, c'est-à-dire à $f(x) \\in B$ ET $f(x) \\in B'$, c'est-à-dire à $x \\in f^{-1}(B)$ ET $x \\in f^{-1}(B')$, soit $x \\in f^{-1}(B) \\cap f^{-1}(B')$."
            }
          ],
          "summary": "• $f(A)$ : image directe = ce qu'on obtient en appliquant $f$ à tous les éléments de $A$ (sous-ensemble de $F$).<br>• $f^{-1}(B)$ : image réciproque = tous les éléments de $E$ dont l'image est dans $B$ (sous-ensemble de $E$).<br>• $f^{-1}(B)$ existe toujours, même si $f$ n'est pas bijective.<br>• Passent à l'union : $f(A \\cup A')$ et $f^{-1}(B \\cup B')$. $f^{-1}$ passe aussi à l'intersection.<br>• Inclusions : $f(A \\cap A') \\subseteq f(A) \\cap f(A')$, $A \\subseteq f^{-1}(f(A))$, $f(f^{-1}(B)) \\subseteq B$."
        },
        {
          id: "notion-1-c3",
          title: "C.4 - Application Injective (Injection)",
          tag: "Injection",
          definition: {
            formal: "Une application $f : E \\to F$ est **injective** (ou est une **injection**) si deux éléments distincts de l'ensemble de départ ont toujours des images distinctes :<br>$$\\forall x_1, x_2 \\in E, \\quad x_1 \\ne x_2 \\implies f(x_1) \\ne f(x_2)$$<br>Par contraposée, la définition opérationnelle la plus utilisée pour les démonstrations est :<br>$$\\forall x_1, x_2 \\in E, \\quad f(x_1) = f(x_2) \\implies x_1 = x_2$$<br>De manière équivalente, $f$ est injective si et seulement si tout élément $y \\in F$ possède **au plus un antécédent** dans $E$ (c'est-à-dire 0 ou 1 antécédent).",
            simple: "Une fonction injective ne crée **jamais de collision**. Deux entrées différentes ne donneront JAMAIS la même sortie. Deux personnes différentes ne peuvent pas avoir le même numéro de carte d'identité ou le même identifiant unique (ID) en base de données. Dans un diagramme sagittal, aucune cible d'arrivée ne reçoit plus d'une flèche."
          },
          intuition: {
            meaning: "C'est le principe fondamental de l'unicité et de la non-perte d'information. Si une fonction est injective, on peut retrouver sans ambiguïté l'entrée d'origine dès qu'une sortie est produite.",
            useCase: "Clés primaires en base de données (Primary Key), fonctions de hachage parfaites, encodage sans perte, transmission de messages sécurisés.",
            howToRecognize: "Dans un exercice, pour prouver qu'une fonction $f$ est injective : écris toujours la ligne de départ : *'Soient $x_1, x_2 \\in E$ tels que $f(x_1) = f(x_2)$'*, puis manipule les équations jusqu'à obtenir obligatoirement $x_1 = x_2$. Pour prouver qu'elle ne l'est pas, trouve un **contre-exemple** (deux valeurs différentes qui donnent la même image)."
          },
          formulas: [
            {
              latex: "f(x_1) = f(x_2) \\implies x_1 = x_2",
              explanation: "Formule de démonstration standard de l'injectivité : si les images sont égales, les antécédents étaient nécessairement identiques.",
              conditions: "$x_1$ et $x_2$ doivent appartenir à l'ensemble de départ $E$.",
              examples: [
                "Pour $f(x) = 2x + 1$ sur $\\mathbb{R}$ : $2x_1 + 1 = 2x_2 + 1 \\implies 2x_1 = 2x_2 \\implies x_1 = x_2$. Elle est injective.",
                "Pour $g(x) = x^2$ sur $\\mathbb{R}$ : $g(-2) = 4$ et $g(2) = 4$. Or $-2 \\ne 2$, donc $g$ n'est pas injective !"
              ]
            },
            {
              latex: "\\text{Card}(E) \\le \\text{Card}(F) \\quad (\\text{Principe des tiroirs de Dirichlet})",
              explanation: "Si $E$ et $F$ sont finis et qu'il existe une injection de $E$ dans $F$, alors $E$ ne peut pas avoir plus d'éléments que $F$.",
              conditions: "Ensembles $E$ et $F$ finis.",
              examples: [
                "On ne peut pas ranger 11 chaussettes dans 10 tiroirs sans qu'au moins un tiroir contienne au moins 2 chaussettes."
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Preuve d'injectivité d'une fonction affine",
              enonce: "Soit $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = 5x - 7$. Démontrer que $f$ est injective.",
              target: "Prouver que $f(x_1) = f(x_2) \\implies x_1 = x_2$.",
              method: "Poser $f(x_1) = f(x_2)$ et isoler les variables.",
              calculations: [
                "Soient $x_1, x_2 \\in \\mathbb{R}$ tels que $f(x_1) = f(x_2)$.",
                "Cela signifie : $5x_1 - 7 = 5x_2 - 7$.",
                "Ajoutons 7 des deux côtés : $5x_1 = 5x_2$.",
                "Divisons par 5 (qui est non nul) : $x_1 = x_2$."
              ],
              reasoning: "Toutes les étapes algébriques sont des équivalences réversibles.",
              result: "Puisque $f(x_1) = f(x_2) \\implies x_1 = x_2$, l'application $f$ est injective.",
              validation: "Graphiquement, une droite non horizontale coupe toute droite horizontale au plus une fois (ici exactement une fois)."
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Impact crucial de l'ensemble de départ sur l'injectivité",
              enonce: "Soient $f : \\mathbb{R} \\to \\mathbb{R}, x \\mapsto x^2$ et $g : [0, +\\infty[ \\to \\mathbb{R}, x \\mapsto x^2$. Étudier l'injectivité de $f$ et de $g$.",
              target: "Comprendre le rôle déterminant du domaine de départ dans l'injectivité.",
              method: "Fournir un contre-exemple explicite pour $f$, et faire la preuve algébrique pour $g$.",
              calculations: [
                "Étude de $f$ sur $\\mathbb{R}$ : Choisissons $x_1 = 2$ et $x_2 = -2$.",
                "On a $x_1 \\ne x_2$. Calculons leurs images : $f(2) = 2^2 = 4$ et $f(-2) = (-2)^2 = 4$.",
                "Donc $f(2) = f(-2) = 4$ alors que $2 \\ne -2$. $f$ n'est pas injective.",
                "Étude de $g$ sur $[0, +\\infty[$ : Soient $x_1, x_2 \\in [0, +\\infty[$ tels que $g(x_1) = g(x_2)$.",
                "Alors $x_1^2 = x_2^2 \\implies x_1^2 - x_2^2 = 0 \\implies (x_1 - x_2)(x_1 + x_2) = 0$.",
                "Comme $x_1 \\ge 0$ et $x_2 \\ge 0$, la quantité $x_1 + x_2$ ne peut être nulle que si $x_1 = x_2 = 0$.",
                "Si $x_1$ et $x_2$ ne sont pas tous deux nuls, alors $x_1 + x_2 > 0$, ce qui impose $x_1 - x_2 = 0 \\implies x_1 = x_2$."
              ],
              reasoning: "En éliminant les réels négatifs du domaine de départ, on élimine les doublons de carrés.",
              result: "$f$ n'est PAS injective sur $\\mathbb{R}$, mais sa restriction $g$ EST injective sur $[0, +\\infty[$.",
              validation: "La même formule avec un ensemble de départ différent change complètement la nature de l'application."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Injectivité d'une fonction homographique rationnelle",
              enonce: "Soit $f : \\mathbb{R} \\setminus \\{2\\} \\to \\mathbb{R}$ définie par $f(x) = \\frac{3x + 1}{x - 2}$. Démontrer avec toute la rigueur universitaire que $f$ est injective.",
              target: "Manipuler une équation rationnelle avec fractions sans commettre d'erreur sur le domaine.",
              method: "Poser $x_1, x_2 \\in \\mathbb{R} \\setminus \\{2\\}$, poser $f(x_1) = f(x_2)$, effectuer le produit en croix et développer.",
              calculations: [
                "Soient $x_1, x_2 \\in \\mathbb{R} \\setminus \\{2\\}$ tels que $f(x_1) = f(x_2)$.",
                "On a : $\\frac{3x_1 + 1}{x_1 - 2} = \\frac{3x_2 + 1}{x_2 - 2}$.",
                "Comme $x_1 \\ne 2$ et $x_2 \\ne 2$, les dénominateurs sont non nuls. On applique le produit en croix :",
                "$(3x_1 + 1)(x_2 - 2) = (3x_2 + 1)(x_1 - 2)$.",
                "Développons le membre de gauche : $3x_1 x_2 - 6x_1 + x_2 - 2$.",
                "Développons le membre de droite : $3x_2 x_1 - 6x_2 + x_1 - 2$.",
                "L'égalité devient : $3x_1 x_2 - 6x_1 + x_2 - 2 = 3x_1 x_2 - 6x_2 + x_1 - 2$.",
                "Simplifions par $3x_1 x_2$ et par $-2$ des deux côtés : $-6x_1 + x_2 = -6x_2 + x_1$.",
                "Regroupons les termes en $x_1$ d'un côté et $x_2$ de l'autre : $-6x_1 - x_1 = -6x_2 - x_2 \\implies -7x_1 = -7x_2$.",
                "En divisant par $-7$, on obtient : $x_1 = x_2$."
              ],
              reasoning: "Les termes bilinéaires $3x_1 x_2$ et les constantes s'annulent exactement, réduisant l'expression à une relation linéaire stricte.",
              result: "Pour tous $x_1, x_2 \\in \\mathbb{R} \\setminus \\{2\\}$, $f(x_1) = f(x_2) \\implies x_1 = x_2$. Donc $f$ est injective.",
              validation: "Aucune division par zéro n'a été effectuée car 2 a été expressément exclu du domaine de départ."
            }
          ],
          frequentErrors: [
            {
              error: "Vouloir prouver l'injectivité en testant juste quelques valeurs numériques (ex: 'f(1) = 3 et f(2) = 5 donc c'est injectif').",
              whyFalse: "Tester des exemples ne prouve JAMAIS une propriété universelle $(\\forall x_1, x_2)$.",
              howToAvoid: "Fais toujours un calcul littéral formel avec $x_1$ et $x_2$ quelconques dans le domaine."
            },
            {
              error: "Oublier de vérifier le domaine de validité lors des simplifications algébriques.",
              whyFalse: "Diviser par une expression qui peut s'annuler invalide toute la démonstration.",
              howToAvoid: "Précise toujours : 'Puisque $x \\ne 2$, nous pouvons multiplier par le dénominateur'."
            }
          ],
          exercises: [
            {
              id: "exo-1-c3-1",
              level: "Facile",
              question: "L'application $f : \\mathbb{N} \\to \\mathbb{N}, n \\mapsto n + 5$ est-elle injective ?",
              solution: "Soient $n_1, n_2 \\in \\mathbb{N}$ tels que $f(n_1) = f(n_2)$. Alors $n_1 + 5 = n_2 + 5 \\implies n_1 = n_2$. Donc $f$ est injective."
            },
            {
              id: "exo-1-c3-2",
              level: "Facile",
              question: "L'application $g : \\mathbb{Z} \\to \\mathbb{N}, k \\mapsto |k|$ est-elle injective ?",
              solution: "Non. Contre-exemple : $g(-3) = |-3| = 3$ et $g(3) = |3| = 3$. On a $-3 \\ne 3$ mais $g(-3) = g(3)$. Elle n'est pas injective."
            },
            {
              id: "exo-1-c3-3",
              level: "Intermédiaire",
              question: "Démontrer que $f : \\mathbb{R} \\to \\mathbb{R}, x \\mapsto x^3$ est injective.",
              solution: "Soient $x_1, x_2 \\in \\mathbb{R}$ tels que $x_1^3 = x_2^3$. Alors $x_1^3 - x_2^3 = 0 \\iff (x_1 - x_2)(x_1^2 + x_1 x_2 + x_2^2) = 0$. Le facteur quadratique $x_1^2 + x_1 x_2 + x_2^2 = (x_1 + \\frac{x_2}{2})^2 + \\frac{3x_2^2}{4}$ est strictement positif sauf si $x_1 = x_2 = 0$. Dans tous les cas, cela impose $x_1 - x_2 = 0 \\implies x_1 = x_2$. $f$ est donc injective."
            },
            {
              id: "exo-1-c3-4",
              level: "Intermédiaire",
              question: "Soit $f : \\mathbb{N} \\times \\mathbb{N} \\to \\mathbb{N}$ définie par $f(a, b) = 2^a (2b + 1)$. Démontrer que $f$ est injective.",
              solution: "Soient $(a_1, b_1)$ et $(a_2, b_2)$ tels que $2^{a_1}(2b_1 + 1) = 2^{a_2}(2b_2 + 1)$. Par unicité de la décomposition en facteurs premiers : $2^{a_1}$ est la plus grande puissance de 2 divisant le nombre, et $2b_1 + 1$ est sa partie impaire. On a donc nécessairement $a_1 = a_2$. En simplifiant par $2^{a_1}$, on obtient $2b_1 + 1 = 2b_2 + 1 \\implies 2b_1 = 2b_2 \\implies b_1 = b_2$. Donc $(a_1, b_1) = (a_2, b_2)$. $f$ est injective !"
            },
            {
              id: "exo-1-c3-5",
              level: "Difficile",
              question: "Démontrer que si la composée $g \\circ f$ est injective, alors $f$ est nécessairement injective.",
              solution: "Soient $x_1, x_2 \\in E$ tels que $f(x_1) = f(x_2)$. Appliquons $g$ aux deux membres : $g(f(x_1)) = g(f(x_2))$, ce qui s'écrit $(g \\circ f)(x_1) = (g \\circ f)(x_2)$. Comme $g \\circ f$ est supposée injective par hypothèse, cela implique directement que $x_1 = x_2$. Par conséquent, $f$ est injective."
            },
            {
              id: "exo-1-c3-6",
              level: "Difficile",
              question: "Soit $E$ un ensemble fini et $f : E \\to E$ une application. Démontrer que si $f$ est injective, alors pour toute partie $A \\subseteq E$, $\\text{Card}(f(A)) = \\text{Card}(A)$.",
              solution: "Comme $f$ est injective, elle ne crée aucune fusion d'éléments : pour deux éléments distincts $x, y \\in A$, $f(x) \\ne f(y)$. Chaque élément de $A$ produit une image distincte dans $f(A)$. Il y a donc une bijection entre $A$ et $f(A)$, d'où $\\text{Card}(f(A)) = \\text{Card}(A)$."
            }
          ],
          summary: "• Définition d'injection : $f(x_1) = f(x_2) \\implies x_1 = x_2$.<br>• Tout élément d'arrivée a au plus 1 antécédent (0 ou 1).<br>• Pas de doublons / pas de collisions.<br>• Pour prouver la non-injectivité : donner 1 contre-exemple clair."
        },
        {
          id: "notion-1-c4",
          title: "C.5 - Application Surjective (Surjection) — [POINT DE REPRISE]",
          tag: "Surjection (Reprise de cours)",
          isCurrentFocus: true, // Marqueur visuel de reprise
          definition: {
            formal: "Une application $f : E \\to F$ est **surjective** (ou est une **surjection**) si tout élément de l'ensemble d'arrivée $F$ possède **au moins un antécédent** dans l'ensemble de départ $E$ :<br>$$\\forall y \\in F, \\quad \\exists x \\in E, \\quad y = f(x)$$<br>En d'autres termes, l'ensemble image coïncide exactement avec l'ensemble d'arrivée :<br>$$f(E) = F$$<br>Autrement dit, pour tout $y \\in F$, l'équation $f(x) = y$ admet **au moins une solution** $x$ dans $E$.",
            simple: "Une fonction est surjective si **toute la cible d'arrivée est atteinte**. Il n'y a aucun élément 'oublié' ou 'orphelin' dans l'ensemble d'arrivée $F$. Chaque élément de $F$ reçoit **au moins une flèche** (1, 2, 3 flèches ou plus). En termes simples : l'ensemble d'arrivée est complètement couvert."
          },
          intuition: {
            meaning: "Dans le monde réel et en informatique, une surjection garantit qu'un système peut produire **toutes les sorties possibles** prévues par son cahier des charges.",
            useCase: "Générateurs pseudo-aléatoires qui doivent pouvoir couvrir tout l'espace d'états, convertisseurs de formats, tables de correspondance dans les bases de données (Foreign Key vers table référencée).",
            howToRecognize: "Dans un exercice, pour prouver qu'une fonction est surjective :<br>1. Soit un $y$ quelconque dans l'ensemble d'arrivée $F$.<br>2. On pose l'équation $f(x) = y$, où $x$ est l'inconnue.<br>3. On exprime $x$ en fonction de $y$ : $x = \\dots$<br>4. On VÉRIFIE impérativement que ce $x$ trouvé appartient bien à l'ensemble de départ $E$ !"
          },
          formulas: [
            {
              latex: "\\forall y \\in F, \\quad \\exists x \\in E, \\quad f(x) = y",
              explanation: "Pour chaque élément $y$ dans la cible $F$, on peut trouver au moins un $x$ dans le départ $E$ qui atterrit sur lui.",
              conditions: "L'existence de $x$ doit être valable pour ABSOLUMENT TOUT $y \\in F$, sans exception.",
              examples: [
                "$f : \\mathbb{R} \\to \\mathbb{R}, x \\mapsto 2x + 4$ est surjective car pour tout $y \\in \\mathbb{R}$, l'antécédent $x = \\frac{y - 4}{2}$ existe et est un nombre réel.",
                "$g : \\mathbb{R} \\to \\mathbb{R}, x \\mapsto x^2$ n'est PAS surjective car pour $y = -5 \\in \\mathbb{R}$, l'équation $x^2 = -5$ n'a aucune solution réelle ($-5$ n'a aucun antécédent)."
              ]
            },
            {
              latex: "\\text{Card}(E) \\ge \\text{Card}(F)",
              explanation: "Si $E$ et $F$ sont finis et qu'il existe une surjection de $E$ sur $F$, l'ensemble de départ doit avoir au moins autant d'éléments que l'arrivée.",
              conditions: "$E$ et $F$ doivent être des ensembles finis.",
              examples: [
                "On ne peut pas recouvrir 5 éléments d'arrivée avec seulement 3 éléments de départ."
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Preuve pas à pas de la surjectivité d'une fonction affine",
              enonce: "Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = 4x - 3$. Démontrer que $f$ est surjective.",
              target: "Montrer que tout réel $y$ possède au moins un antécédent réel $x$.",
              method: "Méthode standard : Poser $y \\in \\mathbb{R}$, résoudre l'équation $f(x) = y$ d'inconnue $x$, et vérifier que $x \\in \\mathbb{R}$.",
              calculations: [
                "Étape 1 : Soit $y$ un élément quelconque de l'ensemble d'arrivée $\\mathbb{R}$.",
                "Étape 2 : On cherche s'il existe $x \\in \\mathbb{R}$ tel que $f(x) = y$.",
                "Étape 3 : Écrivons l'équation : $4x - 3 = y$.",
                "Étape 4 : Isolons $x$ : $4x = y + 3 \\implies x = \\frac{y + 3}{4}$.",
                "Étape 5 : Vérification de l'appartenance au domaine de départ : Comme $y \\in \\mathbb{R}$, $y + 3$ est un réel, et diviser par 4 donne bien un nombre réel. Donc $x = \\frac{y+3}{4} \\in \\mathbb{R}$."
              ],
              reasoning: "Puisque nous avons pu exprimer $x$ pour n'importe quelle valeur de $y$ sans restriction, chaque $y$ admet au moins un antécédent.",
              result: "Pour tout $y \\in \\mathbb{R}$, il existe $x = \\frac{y+3}{4} \\in \\mathbb{R}$ tel que $f(x) = y$. Donc $f$ est surjective.",
              validation: "Calculons $f(x)$ avec cette valeur : $f\\left(\\frac{y+3}{4}\\right) = 4\\left(\\frac{y+3}{4}\\right) - 3 = (y + 3) - 3 = y$. Le résultat redonne exactement $y$ !"
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Rôle capital de l'ensemble d'arrivée et contre-exemple",
              enonce: "On considère la fonction carré $f(x) = x^2$.<br>1) Est-elle surjective si on la définit de $\\mathbb{R}$ dans $\\mathbb{R}$ ?<br>2) Est-elle surjective si on la définit de $\\mathbb{R}$ dans $[0, +\\infty[$ ?",
              target: "Comprendre que la surjectivité dépend directement de l'ensemble d'arrivée choisi.",
              method: "1) Fournir un contre-exemple d'élément sans antécédent. 2) Résoudre l'équation pour le nouvel ensemble d'arrivée.",
              calculations: [
                "Cas 1 : $f : \\mathbb{R} \\to \\mathbb{R}, x \\mapsto x^2$.",
                "Regardons l'ensemble d'arrivée : c'est $\\mathbb{R}$. Choisissons un élément négatif dans l'arrivée, par exemple $y = -1$.",
                "Cherchons ses antécédents : $x^2 = -1$. Or dans $\\mathbb{R}$, un carré est toujours positif ou nul ($x^2 \\ge 0$).",
                "Cette équation n'admet aucune solution dans $\\mathbb{R}$. L'élément $-1$ n'a aucun antécédent. Donc $f$ n'est PAS surjective de $\\mathbb{R}$ dans $\\mathbb{R}$.",
                "Cas 2 : $g : \\mathbb{R} \\to [0, +\\infty[, x \\mapsto x^2$.",
                "Ici, l'ensemble d'arrivée a été restreint aux réels positifs ou nuls. Soit $y \\in [0, +\\infty[$.",
                "Résolvons $x^2 = y$. Comme $y \\ge 0$, la racine carrée $\\sqrt{y}$ existe dans $\\mathbb{R}$.",
                "On a $x = \\sqrt{y}$ (et aussi $x = -\\sqrt{y}$) qui sont des réels bien définis.",
                "Comme $\\sqrt{y} \\in \\mathbb{R}$, tout $y \\in [0, +\\infty[$ possède au moins un antécédent (en réalité deux si $y > 0$, et un si $y = 0$)."
              ],
              reasoning: "En retirant de l'ensemble d'arrivée les éléments impossibles à atteindre (les négatifs), la fonction devient surjective !",
              result: "$f : \\mathbb{R} \\to \\mathbb{R}$ n'est PAS surjective, mais $g : \\mathbb{R} \\to [0, +\\infty[$ EST surjective.",
              validation: "C'est une règle générale : on peut TOUJOURS rendre une fonction surjective en remplaçant son ensemble d'arrivée par son image directe $f(E)$."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Surjectivité d'une fonction homographique avec exclusion de valeur",
              enonce: "Soit l'application $f : \\mathbb{R} \\setminus \\{1\\} \\to \\mathbb{R} \\setminus \\{2\\}$ définie par :<br>$$f(x) = \\frac{2x + 3}{x - 1}$$<br>Démontrer avec une rigueur mathématique totale que $f$ est surjective.",
              target: "Résoudre $f(x) = y$ en vérifiant soigneusement qu'aucune condition d'existence n'est violée et que l'antécédent $x$ n'est jamais égal à 1.",
              method: "1. Poser $y \\in \\mathbb{R} \\setminus \\{2\\}$. 2. Exprimer $x$ en fonction de $y$. 3. Vérifier que le dénominateur ne s'annule pas. 4. Prouver que $x \\ne 1$.",
              calculations: [
                "Étape 1 : Soit $y \\in \\mathbb{R} \\setminus \\{2\\}$. (Donc $y$ est un réel et $y \\ne 2$).",
                "Étape 2 : Résolvons $f(x) = y$ :",
                "$$\\frac{2x + 3}{x - 1} = y$$",
                "Pour $x \\ne 1$, multiplions par $(x - 1)$ : $2x + 3 = y(x - 1) = yx - y$.",
                "Regroupons les termes en $x$ à gauche : $2x - yx = -y - 3 \\iff x(2 - y) = -(y + 3)$.",
                "Comme $y \\in \\mathbb{R} \\setminus \\{2\\}$, on a $y \\ne 2$, donc $2 - y \\ne 0$.",
                "On peut donc diviser sans risque par $2 - y$ :",
                "$$x = \\frac{-(y + 3)}{2 - y} = \\frac{y + 3}{y - 2}$$",
                "Étape 3 : Vérifions impérativement que cet antécédent $x$ appartient bien à l'ensemble de départ, c'est-à-dire que $x \\ne 1$ !",
                "Raisonnons par l'absurde : supposons que $x = 1$.",
                "Alors $\\frac{y + 3}{y - 2} = 1 \\implies y + 3 = y - 2 \\implies 3 = -2$, ce qui est impossible (absurde) !",
                "Donc $x$ n'est JAMAIS égal à 1, ce qui garantit que $x \\in \\mathbb{R} \\setminus \\{1\\}$."
              ],
              reasoning: "L'exclusion de 2 dans l'ensemble d'arrivée permet de diviser par $y-2$, et cette valeur empêche précisément $x$ d'atteindre la valeur interdite 1.",
              result: "Pour tout $y \\in \\mathbb{R} \\setminus \\{2\\}$, il existe un unique antécédent $x = \\frac{y + 3}{y - 2} \\in \\mathbb{R} \\setminus \\{1\\}$ tel que $f(x) = y$. L'application $f$ est donc surjective.",
              validation: "Testons pour $y = 3 \\in \\mathbb{R} \\setminus \\{2\\}$ : $x = \\frac{3 + 3}{3 - 2} = 6$. Calculons $f(6) = \\frac{2(6) + 3}{6 - 1} = \\frac{15}{5} = 3$. L'antécédent de 3 est bien 6."
            }
          ],
          frequentErrors: [
            {
              error: "Trouver une formule pour $x$ en fonction de $y$ mais OUBLIER de vérifier que $x$ appartient à l'ensemble de départ $E$.",
              whyFalse: "Si le $x$ trouvé sort de l'ensemble de départ, ce n'est PAS un antécédent valide ! Exemple : pour $f : \\mathbb{N} \\to \\mathbb{N}, n \\mapsto n + 2$, l'équation $n + 2 = 1$ donne $n = -1$. Mais $-1 \\notin \\mathbb{N}$, donc 1 n'a pas d'antécédent dans $\\mathbb{N}$ !",
              howToAvoid: "Termine TOUJOURS la résolution par une phrase explicite : 'Comme $y \\in F$, alors $x = \\dots \\in E$'."
            },
            {
              error: "Confondre ensemble d'arrivée et ensemble image $f(E)$.",
              whyFalse: "L'ensemble d'arrivée est donné dans la définition de l'application ($F$). L'ensemble image est l'ensemble des valeurs réellement prises par $f$. La surjectivité est vraie précisément lorsque ces deux ensembles sont identiques.",
              howToAvoid: "Regarde toujours attentivement l'ensemble écrit après la flèche dans la notation $f : E \\to F$."
            }
          ],
          exercises: [
            {
              id: "exo-1-c4-1",
              level: "Facile",
              question: "L'application $f : \\mathbb{Z} \\to \\mathbb{Z}$ définie par $f(n) = n - 3$ est-elle surjective ?",
              solution: "Soit $m \\in \\mathbb{Z}$ quelconque. On résout $f(n) = m \\iff n - 3 = m \\iff n = m + 3$. Comme $m \\in \\mathbb{Z}$, $m + 3$ est bien un entier relatif ($n \\in \\mathbb{Z}$). Tout entier $m$ admet donc un antécédent dans $\\mathbb{Z}$. L'application est surjective."
            },
            {
              id: "exo-1-c4-2",
              level: "Facile",
              question: "L'application $g : \\mathbb{N} \\to \\mathbb{N}$ définie par $g(n) = n + 1$ est-elle surjective ?",
              solution: "Non. Cherchons l'antécédent de $0 \\in \\mathbb{N}$ : $n + 1 = 0 \\iff n = -1$. Or $-1 \\notin \\mathbb{N}$. L'élément 0 n'a aucun antécédent dans $\\mathbb{N}$. Donc $g$ n'est pas surjective."
            },
            {
              id: "exo-1-c4-3",
              level: "Intermédiaire",
              question: "Soit $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = x^3 - 1$. Démontrer que $f$ est surjective.",
              solution: "Soit $y \\in \\mathbb{R}$. Résolvons $x^3 - 1 = y \\iff x^3 = y + 1$. Tout nombre réel admet une racine cubique réelle unique : $x = \\sqrt[3]{y + 1}$. Comme $y \\in \\mathbb{R}$, $y + 1 \\in \\mathbb{R}$, et sa racine cubique est un nombre réel bien défini. Donc tout $y \\in \\mathbb{R}$ admet au moins un antécédent dans $\\mathbb{R}$. $f$ est surjective."
            },
            {
              id: "exo-1-c4-4",
              level: "Intermédiaire",
              question: "Soit $f : \\mathbb{R}^2 \\to \\mathbb{R}$ définie par $f(x, y) = x + y$. $f$ est-elle surjective ?",
              solution: "Soit $z \\in \\mathbb{R}$. On cherche un couple $(x, y) \\in \\mathbb{R}^2$ tel que $x + y = z$. Il suffit de poser par exemple $x = z$ et $y = 0$. On a bien $(z, 0) \\in \\mathbb{R}^2$ et $f(z, 0) = z + 0 = z$. Tout réel $z$ admet donc au moins un antécédent (en fait une infinité). $f$ est donc surjective."
            },
            {
              id: "exo-1-c4-5",
              level: "Difficile",
              question: "Démontrer que si la composée $g \\circ f : E \\to G$ est surjective, alors $g : F \\to G$ est nécessairement surjective.",
              solution: "Soit $z \\in G$. Puisque $g \\circ f$ est surjective par hypothèse, il existe au moins un élément $x \\in E$ tel que $(g \\circ f)(x) = z$. Par définition de la composition, cela signifie que $g(f(x)) = z$. Posons $y = f(x)$. Comme $x \\in E$ et $f : E \\to F$, on a $y \\in F$. Nous avons donc trouvé un élément $y \\in F$ tel que $g(y) = z$. Cela prouve que tout élément $z \\in G$ possède un antécédent dans $F$ par $g$. Donc $g$ est surjective."
            },
            {
              id: "exo-1-c4-6",
              level: "Difficile",
              question: "Soit $E$ un ensemble fini et $f : E \\to F$ une application surjective. Démontrer que $\\text{Card}(E) \\ge \\text{Card}(F)$, et donner une condition nécessaire et suffisante pour que $\\text{Card}(E) = \\text{Card}(F)$.",
              solution: "Puisque $f$ est surjective, tout élément $y \\in F$ possède au moins un antécédent, donc $\\text{Card}(f^{-1}(\\{y\\})) \\ge 1$. Les ensembles $f^{-1}(\\{y\\})$ forment une partition de $E$, donc $\\text{Card}(E) = \\sum_{y \\in F} \\text{Card}(f^{-1}(\\{y\\})) \\ge \\sum_{y \\in F} 1 = \\text{Card}(F)$. L'égalité $\\text{Card}(E) = \\text{Card}(F)$ a lieu si et seulement si pour tout $y \\in F$, $\\text{Card}(f^{-1}(\\{y\\})) = 1$, ce qui signifie exactement que $f$ est aussi injective, donc bijective."
            }
          ],
          summary: "• Surjection : $\\forall y \\in F, \\exists x \\in E, f(x) = y$.<br>• Tout élément d'arrivée a au moins 1 antécédent (1, 2, 3...).<br>• L'ensemble image couvre tout l'ensemble d'arrivée : $f(E) = F$.<br>• Méthode : résoudre $f(x) = y$ et prouver que $x \\in E$ pour tout $y \\in F$."
        },
        {
          id: "notion-1-c5",
          title: "C.6 - Application Bijective (Bijection)",
          tag: "Bijection",
          definition: {
            formal: "Une application $f : E \\to F$ est **bijective** (ou est une **bijection**) si elle est à la fois **injective** et **surjective** :<br>$$\\forall y \\in F, \\quad \\exists ! x \\in E, \\quad y = f(x)$$<br>Cela signifie que tout élément $y$ de l'ensemble d'arrivée $F$ possède un **unique antécédent** $x$ dans l'ensemble de départ $E$.",
            simple: "Une bijection est un **mariage parfait un-à-un** entre les éléments de $E$ et les éléments de $F$. Chaque élément de départ est relié à un élément d'arrivée exclusif, et chaque élément d'arrivée est relié à exactement un élément de départ. Dans un diagramme sagittal, chaque élément d'arrivée reçoit **exactement une flèche**."
          },
          intuition: {
            meaning: "C'est l'équivalence parfaite entre deux ensembles. Deux ensembles finis ont le même nombre d'éléments si et seulement s'il existe une bijection entre eux. En informatique, c'est la base du chiffrement réversible (AES), des tables d'encodage (ASCII/Unicode), et des structures de données isomorphes.",
            useCase: "Algorithmes de cryptographie réversible, dictionnaires bi-directionnels (Bimap), compression sans perte, calcul des cardinaux d'ensembles infinis (dénombrabilité).",
            howToRecognize: "Dans un exercice, tu as deux méthodes principales pour démontrer qu'une fonction est bijective :<br>• **Méthode 1 (Définition)** : Démontrer séparément que $f$ est injective, puis que $f$ est surjective.<br>• **Méthode 2 (Équation directe)** : Prendre $y \\in F$ quelconque et prouver que l'équation $f(x) = y$ admet une **unique solution** $x \\in E$."
          },
          formulas: [
            {
              latex: "\\forall y \\in F, \\quad \\exists ! x \\in E, \\quad f(x) = y",
              explanation: "Tout élément $y$ possède un et un seul antécédent $x$.",
              conditions: "Valable pour tout élément de l'ensemble d'arrivée $F$.",
              examples: [
                "$f : \\mathbb{R} \\to \\mathbb{R}, x \\mapsto 2x + 1$ est bijective (l'unique antécédent de $y$ est $x = \\frac{y-1}{2}$).",
                "$f : \\mathbb{R} \\to \\mathbb{R}^+, x \\mapsto x^2$ n'est pas bijective (pas injective car $f(-2)=f(2)=4$)."
              ]
            },
            {
              latex: "f \\text{ bijective et } E, F \\text{ finis} \\implies \\text{Card}(E) = \\text{Card}(F)",
              explanation: "Une bijection entre deux ensembles finis impose qu'ils aient strictement le même nombre d'éléments.",
              conditions: "Ensembles finis.",
              examples: [
                "S'il y a 30 étudiants et 30 ordinateurs et que chaque étudiant a son propre ordinateur, c'est une bijection."
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Preuve directe par l'unicité de la solution",
              enonce: "Soit $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = 3x + 6$. Démontrer que $f$ est bijective.",
              target: "Résoudre l'équation $f(x) = y$ et prouver qu'il existe une solution unique pour tout $y$.",
              method: "Poser $y \\in \\mathbb{R}$, exprimer $x$ et constater l'existence et l'unicité.",
              calculations: [
                "Soit $y \\in \\mathbb{R}$ un élément quelconque de l'ensemble d'arrivée.",
                "Considérons l'équation $f(x) = y$ d'inconnue $x \\in \\mathbb{R}$ :",
                "$$3x + 6 = y \\iff 3x = y - 6 \\iff x = \\frac{y - 6}{3}$$",
                "Pour tout $y \\in \\mathbb{R}$, le nombre $x = \\frac{y - 6}{3}$ est un réel bien défini et unique (car une équation de degré 1 à coefficient non nul admet une solution unique)."
              ],
              reasoning: "L'existence de $x$ garantit la surjectivité ; l'unicité de ce $x$ garantit l'injectivité.",
              result: "L'application $f$ est une bijection de $\\mathbb{R}$ sur $\\mathbb{R}$.",
              validation: "Chaque droite oblique non constante dans le plan cartésien réalise une bijection de $\\mathbb{R}$ dans $\\mathbb{R}$."
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Bijection sur des intervalles restreints",
              enonce: "Soit $f : [0, +\\infty[ \\to [0, +\\infty[$ définie par $f(x) = x^2$. Démontrer que $f$ est bijective.",
              target: "Démontrer l'injectivité et la surjectivité sur un domaine avec borne.",
              method: "Vérifier soigneusement les conditions de signe sur le domaine de départ et d'arrivée.",
              calculations: [
                "1. Injectivité : Soient $x_1, x_2 \\in [0, +\\infty[$ tels que $f(x_1) = f(x_2)$.",
                "Alors $x_1^2 = x_2^2$. En prenant la racine carrée des deux côtés : $\\sqrt{x_1^2} = \\sqrt{x_2^2} \\iff |x_1| = |x_2|$.",
                "Comme $x_1 \\ge 0$ et $x_2 \\ge 0$, on a $|x_1| = x_1$ et $|x_2| = x_2$, donc $x_1 = x_2$. $f$ est injective.",
                "2. Surjectivité : Soit $y \\in [0, +\\infty[$.",
                "On cherche $x \\in [0, +\\infty[$ tel que $x^2 = y$.",
                "Comme $y \\ge 0$, le réel $x = \\sqrt{y}$ existe et vérifie bien $x \\ge 0$, donc $x \\in [0, +\\infty[$.",
                "De plus, $(\\sqrt{y})^2 = y$. Tout élément $y \\ge 0$ possède un antécédent dans $[0, +\\infty[$. $f$ est surjective."
              ],
              reasoning: "La fonction carré, qui n'est ni injective ni surjective sur $\\mathbb{R}$, devient parfaitement bijective lorsqu'on restreint le départ et l'arrivée à $\\mathbb{R}^+$.",
              result: "$f$ est à la fois injective et surjective, donc elle réalise une bijection de $[0, +\\infty[$ sur $[0, +\\infty[$.",
              validation: "Sa fonction réciproque est la racine carrée $x \\mapsto \\sqrt{x}$."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Bijection d'une fonction homographique",
              enonce: "Démontrer que l'application $f : \\mathbb{R} \\setminus \\{3\\} \\to \\mathbb{R} \\setminus \\{1\\}$ définie par $f(x) = \\frac{x + 2}{x - 3}$ est une bijection.",
              target: "Démontrer que pour tout $y \\ne 1$, l'équation $f(x) = y$ possède une unique solution $x \\ne 3$.",
              method: "Résoudre rigoureusement l'équation littérale en éliminant les dénominateurs et en vérifiant l'exclusion des valeurs interdites.",
              calculations: [
                "Soit $y \\in \\mathbb{R} \\setminus \\{1\\}$. On résout $f(x) = y$ avec $x \\in \\mathbb{R} \\setminus \\{3\\}$ :",
                "$$\\frac{x + 2}{x - 3} = y \\iff x + 2 = y(x - 3) = yx - 3y$$",
                "$$x - yx = -3y - 2 \\iff x(1 - y) = -(3y + 2)$$",
                "Comme $y \\ne 1$, le coefficient $1 - y$ est strictement non nul. On peut diviser :",
                "$$x = \\frac{-(3y + 2)}{1 - y} = \\frac{3y + 2}{y - 1}$$",
                "Ce calcul montre l'existence et l'unicité de la solution algébrique.",
                "Reste à vérifier que $x \\ne 3$ :",
                "Supposons par l'absurde que $x = 3$. Alors $\\frac{3y + 2}{y - 1} = 3 \\implies 3y + 2 = 3(y - 1) = 3y - 3 \\implies 2 = -3$, absurde !",
                "Donc $x$ est toujours différent de 3."
              ],
              reasoning: "Pour tout $y \\in \\mathbb{R} \\setminus \\{1\\}$, il existe un unique antécédent $x \\in \\mathbb{R} \\setminus \\{3\\}$.",
              result: "L'application $f$ est une bijection de $\\mathbb{R} \\setminus \\{3\\}$ sur $\\mathbb{R} \\setminus \\{1\\}$.",
              validation: "Testons $y = 2$ : $x = \\frac{3(2) + 2}{2 - 1} = \\frac{8}{1} = 8$. Calculons $f(8) = \\frac{8 + 2}{8 - 3} = \\frac{10}{5} = 2$. C'est parfaitement exact."
            }
          ],
          frequentErrors: [
            {
              error: "Prouver seulement l'injectivité et affirmer que la fonction est bijective.",
              whyFalse: "Une bijection EXIGE impérativement les DEUX propriétés : injectivité ET surjectivité.",
              howToAvoid: "Fais une checklist : ai-je prouvé qu'il y a AU PLUS 1 antécédent (injection) ET AU MOINS 1 antécédent (surjection) ?"
            }
          ],
          exercises: [
            {
              id: "exo-1-c5-1",
              level: "Facile",
              question: "Soit $f : \\mathbb{R} \\to \\mathbb{R}, x \\mapsto -2x + 7$. Justifier rapidement pourquoi $f$ est bijective.",
              solution: "C'est une fonction affine avec un coefficient directeur $a = -2 \\ne 0$. Pour tout $y \\in \\mathbb{R}$, l'équation $-2x + 7 = y$ donne une unique solution $x = \\frac{7 - y}{2} \\in \\mathbb{R}$. Elle est donc bijective."
            },
            {
              id: "exo-1-c5-2",
              level: "Facile",
              question: "L'application $f : \\mathbb{N} \\to \\mathbb{N}, n \\mapsto n + 1$ est-elle bijective ?",
              solution: "Non. Elle est injective, mais elle n'est pas surjective car 0 n'a aucun antécédent dans $\\mathbb{N}$. Donc elle n'est pas bijective."
            },
            {
              id: "exo-1-c5-3",
              level: "Intermédiaire",
              question: "Soit $E = \\{1, 2, 3\\}$. Combien existe-t-il de bijections différentes de $E$ dans $E$ ?",
              solution: "Une bijection d'un ensemble fini à $n$ éléments dans lui-même est une permutation. Le nombre de bijections est $n! = 3! = 3 \\times 2 \\times 1 = 6$ bijections."
            },
            {
              id: "exo-1-c5-4",
              level: "Intermédiaire",
              question: "Démontrer que $f : ]0, +\\infty[ \\to \\mathbb{R}, x \\mapsto \\ln(x)$ est une bijection.",
              solution: "La fonction logarithme népérien $\\ln$ est strictement croissante sur $]0, +\\infty[$ donc injective. De plus, $\\lim_{x \\to 0^+} \\ln(x) = -\\infty$ et $\\lim_{x \\to +\\infty} \\ln(x) = +\\infty$. Comme elle est continue, le théorème des valeurs intermédiaires garantit que son image est $\\mathbb{R}$ tout entier (surjective). Elle est donc bijective."
            },
            {
              id: "exo-1-c5-5",
              level: "Difficile",
              question: "Soient $E$ et $F$ deux ensembles finis de même cardinal $n$. Démontrer que si une application $f : E \\to F$ est injective, alors elle est automatiquement bijective.",
              solution: "Puisque $f$ est injective, elle associe à $n$ éléments distincts de $E$, $n$ images distinctes dans $F$. L'ensemble image $f(E)$ possède donc $n$ éléments. Comme $f(E) \\subseteq F$ et que $\\text{Card}(F) = n$, on en déduit que $f(E) = F$. L'application est donc aussi surjective. Étant injective et surjective, $f$ est bijective. (Ce théorème est fondamental : pour des ensembles finis de même cardinal, injectif $\\iff$ surjectif $\\iff$ bijectif)."
            },
            {
              id: "exo-1-c5-6",
              level: "Difficile",
              question: "Construire une bijection explicite entre $\\mathbb{N}$ et $\\mathbb{Z}$.",
              solution: "On peut faire correspondre les entiers naturels pairs aux entiers positifs et les entiers naturels impairs aux entiers strictement négatifs. Définissons $f : \\mathbb{N} \\to \\mathbb{Z}$ par : $f(n) = \\frac{n}{2}$ si $n$ est pair, et $f(n) = -\\frac{n+1}{2}$ si $n$ est impair. Les valeurs prises sont $0, -1, 1, -2, 2, -3, 3, \\dots$, ce qui couvre $\\mathbb{Z}$ sans répétition ni oubli. $f$ est une bijection."
            }
          ],
          summary: "• Bijection = Injection + Surjection.<br>• Tout élément d'arrivée a exactement UN antécédent.<br>• Équivalence parfaite un-à-un.<br>• Pour des ensembles finis de même taille : injective $\\iff$ surjective $\\iff$ bijective."
        },
        {
          id: "notion-1-c6",
          title: "C.7 - Composition des Applications",
          tag: "Composition",
          definition: {
            formal: "Soient trois ensembles $E, F, G$, et deux applications $f : E \\to F$ et $g : F \\to G$. La **composée** de $f$ par $g$, notée $g \\circ f$ (lire « $g$ rond $f$ »), est l'application de $E$ dans $G$ définie par :<br>$$\\forall x \\in E, \\quad (g \\circ f)(x) = g(f(x))$$<br>ATTENTION à l'ordre d'évaluation : $f$ est appliquée en premier, puis $g$ est appliquée au résultat.",
            simple: "Composer deux fonctions, c'est brancher la sortie de la première sur l'entrée de la deuxième (comme un pipe `|` en ligne de commande Unix ou `g(f(x))` en programmation). Pour que ce branchement soit possible, il faut impérativement que les sorties de $f$ soient compatibles avec le domaine d'entrée de $g$."
          },
          intuition: {
            meaning: "C'est l'essence même de la modularité logicielle : combiner des fonctions simples pour construire des traitements complexes.",
            useCase: "Pipelines de données (ex: map-reduce), chaînes de filtres graphiques, middleware d'API web.",
            howToRecognize: "Règle mnémotechnique : $(g \\circ f)(x)$ s'évalue de **droite à gauche** : on calcule d'abord $f(x)$, puis on applique $g$."
          },
          formulas: [
            {
              latex: "(g \\circ f)(x) = g(f(x))",
              explanation: "Formule de définition de la composée.",
              conditions: "L'ensemble d'arrivée de $f$ doit être inclus dans l'ensemble de départ de $g$.",
              examples: [
                "Si $f(x) = x + 3$ et $g(y) = 2y$, alors $(g \\circ f)(x) = g(x + 3) = 2(x + 3) = 2x + 6$.",
                "$(f \\circ g)(x) = f(2x) = 2x + 3$. Note que $2x + 6 \\ne 2x + 3$ (la composition n'est pas commutative !)."
              ]
            },
            {
              latex: "h \\circ (g \\circ f) = (h \\circ g) \\circ f",
              explanation: "Associativité de la composition : le parenthésage n'a pas d'importance pour une chaîne de 3 applications.",
              conditions: "Les ensembles d'arrivée et de départ doivent concorder à chaque étape.",
              examples: [
                "Permet d'écrire simplement $h \\circ g \\circ f$ sans ambiguïté."
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Calcul direct et non-commutativité",
              enonce: "Soient $f, g : \\mathbb{R} \\to \\mathbb{R}$ définies par $f(x) = x^2$ et $g(x) = 3x + 1$. Calculer $(g \\circ f)(x)$ et $(f \\circ g)(x)$. Que constate-t-on ?",
              target: "Calculer les deux composées et observer la non-commutativité générale.",
              method: "Substituer l'expression de la fonction intérieure dans la fonction extérieure.",
              calculations: [
                "Calcul de $(g \\circ f)(x)$ :",
                "$(g \\circ f)(x) = g(f(x)) = g(x^2) = 3(x^2) + 1 = 3x^2 + 1$.",
                "Calcul de $(f \\circ g)(x)$ :",
                "$(f \\circ g)(x) = f(g(x)) = f(3x + 1) = (3x + 1)^2 = 9x^2 + 6x + 1$."
              ],
              reasoning: "Dans $(g \\circ f)$, on élève d'abord au carré puis on multiplie par 3 et ajoute 1. Dans $(f \\circ g)$, on applique d'abord la transformation affine avant d'élever tout le bloc au carré.",
              result: "$(g \\circ f)(x) = 3x^2 + 1$ et $(f \\circ g)(x) = 9x^2 + 6x + 1$. On constate que $g \\circ f \\ne f \\circ g$.",
              validation: "Testons avec $x = 1$ : $(g \\circ f)(1) = 3(1) + 1 = 4$. Tandis que $(f \\circ g)(1) = (3(1)+1)^2 = 16$. Les résultats sont bien différents."
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Préservation des propriétés par composition",
              enonce: "Soient $f : E \\to F$ et $g : F \\to G$. Démontrer que si $f$ et $g$ sont injectives, alors $g \\circ f$ est injective.",
              target: "Prouver la transmission de l'injectivité par composition.",
              method: "Partir de $(g \\circ f)(x_1) = (g \\circ f)(x_2)$ et appliquer successivement l'injectivité de $g$ puis de $f$.",
              calculations: [
                "Soient $x_1, x_2 \\in E$ tels que $(g \\circ f)(x_1) = (g \\circ f)(x_2)$.",
                "Par définition de la composition, cela signifie : $g(f(x_1)) = g(f(x_2))$.",
                "Puisque $g$ est injective, deux antécédents ayant la même image par $g$ sont égaux. Donc : $f(x_1) = f(x_2)$.",
                "Puisque $f$ est injective, deux antécédents ayant la même image par $f$ sont égaux. Donc : $x_1 = x_2$."
              ],
              reasoning: "Chaque étape déverrouille une couche de fonction grâce à l'hypothèse d'injectivité.",
              result: "Pour tous $x_1, x_2 \\in E$, $(g \\circ f)(x_1) = (g \\circ f)(x_2) \\implies x_1 = x_2$. Donc $g \\circ f$ est injective.",
              validation: "De façon analogue, la composée de deux surjections est une surjection, et la composée de deux bijections est une bijection."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Déduction des propriétés individuelles à partir de la composée",
              enonce: "Soient $f : E \\to F$ et $g : F \\to G$. Démontrer rigoureusement que :<br>1) Si $g \\circ f$ est injective, alors $f$ est injective.<br>2) Si $g \\circ f$ est surjective, alors $g$ est surjective.",
              target: "Démontrer deux théorèmes fondamentaux liant la composée à ses composantes.",
              method: "Raisonner directement avec les définitions logiques de l'injectivité et de la surjectivité.",
              calculations: [
                "Preuve de 1) ($f$ injective) :",
                "Soient $x_1, x_2 \\in E$ tels que $f(x_1) = f(x_2)$.",
                "Appliquons l'application $g$ aux deux membres : $g(f(x_1)) = g(f(x_2))$.",
                "C'est-à-dire $(g \\circ f)(x_1) = $(g \\circ f)(x_2)$.",
                "Or, par hypothèse, $g \\circ f$ est injective. Cela impose donc immédiatement : $x_1 = x_2$.",
                "Conclusion : $f$ est injective.",
                "Preuve de 2) ($g$ surjective) :",
                "Soit $z \\in G$ un élément quelconque.",
                "Puisque $g \\circ f$ est surjective par hypothèse, il existe $x \\in E$ tel que $(g \\circ f)(x) = z$.",
                "C'est-à-dire $g(f(x)) = z$.",
                "Posons $y = f(x)$. Comme $x \\in E$ et $f : E \\to F$, on a $y \\in F$.",
                "Nous venons de trouver $y \\in F$ tel que $g(y) = z$.",
                "Conclusion : $g$ est surjective."
              ],
              reasoning: "Ces deux théorèmes montrent que dans une chaîne $g \\circ f$, l'injectivité est 'portée' par la première fonction ($f$) et la surjectivité par la dernière ($g$).",
              result: "$g \\circ f$ injective $\\implies f$ injective. Et $g \\circ f$ surjective $\\implies g$ surjective.",
              validation: "Attention : $g \\circ f$ injective n'implique pas que $g$ soit injective !"
            }
          ],
          frequentErrors: [
            {
              error: "Confondre $(g \\circ f)(x)$ avec $f(g(x))$.",
              whyFalse: "En mathématiques, $g \\circ f$ signifie $g(f(x))$, la fonction de droite est exécutée en premier.",
              howToAvoid: "Lis le symbole $\\circ$ de droite à gauche : 'on calcule $f$, PUIS on applique $g$'."
            },
            {
              error: "Croire que $f \\circ g = g \\circ f$.",
              whyFalse: "La composition n'est quasiment jamais commutative.",
              howToAvoid: "Calcule toujours explicitement les deux expressions séparément."
            }
          ],
          exercises: [
            {
              id: "exo-1-c6-1",
              level: "Facile",
              question: "Soit $f(x) = 2x$ et $g(x) = x - 5$. Calculer $(f \\circ g)(4)$ et $(g \\circ f)(4)$.",
              solution: "1) $(f \\circ g)(4) = f(g(4)) = f(4 - 5) = f(-1) = 2(-1) = -2$. 2) $(g \\circ f)(4) = g(f(4)) = g(2 \\times 4) = g(8) = 8 - 5 = 3$."
            },
            {
              id: "exo-1-c6-2",
              level: "Facile",
              question: "Soit $f : E \\to F$. Que vaut $f \\circ \\text{id}_E$ et $\\text{id}_F \\circ f$ où $\\text{id}$ est l'application identité ?",
              solution: "L'application identité laisse chaque élément inchangé. On a donc $f \\circ \\text{id}_E = f$ et $\\text{id}_F \\circ f = f$."
            },
            {
              id: "exo-1-c6-3",
              level: "Intermédiaire",
              question: "Soient $f(x) = \\frac{1}{x}$ sur $\\mathbb{R}^*$. Calculer $(f \\circ f)(x)$. Que peut-on en déduire ?",
              solution: "$(f \\circ f)(x) = f(f(x)) = f\\left(\\frac{1}{x}\\right) = \\frac{1}{\\frac{1}{x}} = x$. On a $f \\circ f = \\text{id}$. Une telle application est dite involutive."
            },
            {
              id: "exo-1-c6-4",
              level: "Intermédiaire",
              question: "Donner un contre-exemple montrant que $g \\circ f$ injective n'implique pas que $g$ soit injective.",
              solution: "Prenons $E = \\{1\\}$, $F = \\{a, b\\}$, et $G = \\{1\\}$. Définissons $f(1) = a$. Définissons $g(a) = 1$ et $g(b) = 1$. Alors $(g \\circ f)(1) = g(f(1)) = g(a) = 1$. L'application $g \\circ f : \\{1\\} \\to \\{1\\}$ est évidemment injective. Pourtant, $g$ n'est pas injective car $g(a) = g(b) = 1$ alors que $a \\ne b$."
            },
            {
              id: "exo-1-c6-5",
              level: "Difficile",
              question: "Démontrer que si $f : E \\to F$, $g : F \\to G$ sont deux bijections, alors $g \\circ f$ est une bijection.",
              solution: "Comme $f$ et $g$ sont bijections, elles sont toutes deux injectives et surjectiques. La composée de deux injections étant injective, $g \\circ f$ est injective. La composée de deux surjections étant surjective, $g \\circ f$ est surjective. Étant à la fois injective et surjective, $g \\circ f$ est une bijection."
            },
            {
              id: "exo-1-c6-6",
              level: "Difficile",
              question: "Soit $f : E \\to E$ telle que $f \\circ f \\circ f = f$. Démontrer que $f$ est injective si et seulement si $f$ est surjective.",
              solution: "Si $f$ est injective : $f(f(f(x))) = f(x) \\implies f(f(x)) = x$ par injectivité de $f$. Cela montre que $f \\circ f = \\text{id}_E$. Une application dont le carré est l'identité est une bijection, donc $f$ est surjective. Réciproquement, si $f$ est surjective : pour tout $y \\in E$, $y = f(x)$. Alors $f(f(y)) = f(f(f(x))) = f(x) = y$, donc $f \\circ f = \\text{id}_E$, ce qui prouve que $f$ est injective. Les deux propriétés sont donc équivalentes."
            }
          ],
          summary: "• $(g \\circ f)(x) = g(f(x))$ (de droite à gauche).<br>• En général : $g \\circ f \\ne f \\circ g$ (non commutative).<br>• Composition associative : $h \\circ (g \\circ f) = (h \\circ g) \\circ f$.<br>• Si $g \\circ f$ est injective $\\implies f$ est injective. Si $g \\circ f$ est surjective $\\implies g$ est surjective."
        },
        {
          id: "notion-1-c7",
          title: "C.8 - Application Réciproque d'une Bijection",
          tag: "Application Réciproque",
          definition: {
            formal: "Soit $f : E \\to F$ une application **bijective**. L'**application réciproque** de $f$, notée $f^{-1}$ (lire « $f$ moins un »), est l'unique application de $F$ dans $E$ telle que :<br>$$\\forall y \\in F, \\quad \\forall x \\in E, \\quad f^{-1}(y) = x \\iff f(x) = y$$<br>Elle vérifie les relations fondamentales d'inversion :<br>$$f^{-1} \\circ f = \\text{id}_E \\quad \\text{et} \\quad f \\circ f^{-1} = \\text{id}_F$$",
            simple: "L'application réciproque est la commande 'Annuler' (Ctrl+Z) de la fonction. Elle prend l'arrivée et remonte le chemin en sens inverse pour retrouver le point de départ exact. Elle ne peut exister QUE si la fonction d'origine est une bijection, car il faut que chaque élément d'arrivée ait un antécédent (surjection) et qu'il n'y en ait qu'un seul sans ambiguïté (injection)."
          },
          intuition: {
            meaning: "C'est le décryptage d'un message chiffré, le décodage d'un signal reçu, ou l'inversion d'un calcul en robotique.",
            useCase: "Algorithmes de déchiffrement (ex: décoder avec la clé privée), fonctions réciproques en maths et en programmation (exp/ln, cos/arccos, sqrt/square).",
            howToRecognize: "Pour déterminer l'expression analytique de $f^{-1}(y)$ :<br>1. On écrit l'équation $y = f(x)$.<br>2. On isole $x$ par calcul algébrique pour obtenir $x = \\text{expression de } y$.<br>3. Cette expression est précisément la formule de $f^{-1}(y)$ !"
          },
          formulas: [
            {
              latex: "f^{-1} \\circ f = \\text{id}_E \\quad \\text{et} \\quad f \\circ f^{-1} = \\text{id}_F",
              explanation: "Composer une bijection avec sa réciproque redonne l'élément de départ inchangé.",
              conditions: "$f$ doit impérativement être bijective de $E$ sur $F$.",
              examples: [
                "$\\ln(e^x) = x$ pour tout $x \\in \\mathbb{R}$.",
                "$e^{\\ln(y)} = y$ pour tout $y > 0$."
              ]
            },
            {
              latex: "(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}",
              explanation: "La réciproque d'une composée inverse l'ordre des applications (comme enfiler ses chaussettes puis ses chaussures : pour défaire, on enlève d'abord ses chaussures puis ses chaussettes !).",
              conditions: "$f : E \\to F$ et $g : F \\to G$ doivent être bijectives.",
              examples: [
                "Si $f$ code et $g$ compresse, pour restaurer les données il faut d'abord décompresser ($g^{-1}$) puis décoder ($f^{-1}$)."
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Calcul de la réciproque d'une fonction affine",
              enonce: "Soit $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = 5x - 10$. Justifier que $f$ admet une réciproque et expliciter la formule de $f^{-1}$.",
              target: "Trouver l'application réciproque par inversion algébrique de la relation.",
              method: "1. Vérifier la bijection. 2. Exprimer $x$ en fonction de $y$.",
              calculations: [
                "$f$ est une fonction affine de coefficient $5 \\ne 0$, c'est donc une bijection de $\\mathbb{R}$ dans $\\mathbb{R}$. Elle admet une réciproque $f^{-1} : \\mathbb{R} \\to \\mathbb{R}$.",
                "Pour trouver $f^{-1}$, posons $y = f(x)$ :",
                "$$y = 5x - 10 \\iff y + 10 = 5x \\iff x = \\frac{y + 10}{5} = \\frac{1}{5}y + 2$$",
                "On remplace $x$ par $f^{-1}(y)$."
              ],
              reasoning: "L'opération inverse de 'multiplier par 5 puis retrancher 10' est 'ajouter 10 puis diviser par 5'.",
              result: "$f^{-1} : \\mathbb{R} \\to \\mathbb{R}$ est définie par $f^{-1}(y) = \\frac{y + 10}{5}$ (ou $f^{-1}(x) = \\frac{x + 10}{5}$).",
              validation: "Vérifions : $(f^{-1} \\circ f)(x) = f^{-1}(5x - 10) = \\frac{(5x - 10) + 10}{5} = \\frac{5x}{5} = x$. L'inversion est parfaite."
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Réciproque d'une fonction homographique",
              enonce: "Soit $f : \\mathbb{R} \\setminus \\{1\\} \\to \\mathbb{R} \\setminus \\{2\\}$ définie par $f(x) = \\frac{2x + 1}{x - 1}$. Déterminer l'application réciproque $f^{-1}$.",
              target: "Calculer formellement l'expression de la réciproque pour une fraction rationnelle.",
              method: "Poser $y = f(x)$, isoler $x$, et vérifier l'ensemble de départ et d'arrivée de la réciproque.",
              calculations: [
                "L'ensemble de départ de $f^{-1}$ est l'ensemble d'arrivée de $f$, c'est-à-dire $\\mathbb{R} \\setminus \\{2\\}$.",
                "Posons $y = \\frac{2x + 1}{x - 1}$ pour $y \\ne 2$ :",
                "$$y(x - 1) = 2x + 1 \\iff yx - y = 2x + 1$$",
                "$$yx - 2x = y + 1 \\iff x(y - 2) = y + 1$$",
                "Puisque $y \\ne 2$, $y - 2 \\ne 0$. On divise :",
                "$$x = \\frac{y + 1}{y - 2}$$"
              ],
              reasoning: "Cette formule donne directement l'unique antécédent de chaque $y \\ne 2$.",
              result: "$f^{-1} : \\mathbb{R} \\setminus \\{2\\} \\to \\mathbb{R} \\setminus \\{1\\}$ est définie par $f^{-1}(y) = \\frac{y + 1}{y - 2}$.",
              validation: "Remarquons que la valeur interdite pour $f^{-1}$ est 2, ce qui correspond bien à l'exclusion du domaine."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Preuve formelle de la réciproque d'une composée",
              enonce: "Soient $f : E \\to F$ et $g : F \\to G$ deux bijections. Démontrer avec la définition axiomatique que $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$.",
              target: "Prouver qu'une application candidate est bien l'inverse en testant la composition avec l'identité.",
              method: "L'inverse d'une application $u$ est l'unique application $v$ telle que $v \\circ u = \\text{id}$ et $u \\circ v = \\text{id}$. On teste donc $v = f^{-1} \\circ g^{-1}$ avec $u = g \\circ f$.",
              calculations: [
                "Calculons $(f^{-1} \\circ g^{-1}) \\circ (g \\circ f)$ :",
                "Par associativité de la composition :",
                "$$= f^{-1} \\circ (g^{-1} \\circ g) \\circ f$$",
                "Comme $g^{-1} \\circ g = \\text{id}_F$, on a :",
                "$$= f^{-1} \\circ \\text{id}_F \\circ f = f^{-1} \\circ f = \\text{id}_E$$.",
                "Calculons maintenant dans l'autre sens $(g \\circ f) \\circ (f^{-1} \\circ g^{-1})$ :",
                "$$= g \\circ (f \\circ f^{-1}) \\circ g^{-1}$$",
                "Comme $f \\circ f^{-1} = \\text{id}_F$, on a :",
                "$$= g \\circ \\text{id}_F \\circ g^{-1} = g \\circ g^{-1} = \\text{id}_G$$."
              ],
              reasoning: "Puisque l'application $f^{-1} \\circ g^{-1}$ composée à gauche et à droite avec $g \\circ f$ donne l'identité, elle est, par unicité de l'inverse, l'application réciproque exacte.",
              result: "$(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$.",
              validation: "La formule confirme l'inversion de l'ordre des opérations lors du retour en arrière."
            }
          ],
          frequentErrors: [
            {
              error: "Confondre $f^{-1}(x)$ avec $\\frac{1}{f(x)}$ (l'inverse arithmétique).",
              whyFalse: "$f^{-1}$ est la fonction réciproque (qui annule $f$). $\\frac{1}{f(x)}$ est l'inverse multiplicatif du nombre $f(x)$. Exemple : la réciproque de $f(x) = 2x$ est $f^{-1}(x) = \\frac{x}{2}$, ce n'est PAS $\\frac{1}{2x}$ !",
              howToAvoid: "Fais attention à la notation : $f^{-1}$ désigne une opération fonctionnelle d'inversion, pas une puissance négative sur la valeur numérique."
            }
          ],
          exercises: [
            {
              id: "exo-1-c7-1",
              level: "Facile",
              question: "Soit $f : \\mathbb{R} \\to \\mathbb{R}, x \\mapsto 3x - 9$. Déterminer $f^{-1}(0)$ et $f^{-1}(6)$.",
              solution: "On sait que $f^{-1}(y) = \\frac{y + 9}{3}$. Donc $f^{-1}(0) = \\frac{0 + 9}{3} = 3$ et $f^{-1}(6) = \\frac{6 + 9}{3} = 5$."
            },
            {
              id: "exo-1-c7-2",
              level: "Facile",
              question: "Quelle est la réciproque de la fonction $f : \\mathbb{R} \\to \\mathbb{R}, x \\mapsto x^3$ ?",
              solution: "Puisque pour tout réel $y = x^3$, on a de façon unique $x = \\sqrt[3]{y}$, la fonction réciproque est la racine cubique : $f^{-1}(y) = \\sqrt[3]{y}$."
            },
            {
              id: "exo-1-c7-3",
              level: "Intermédiaire",
              question: "Soit $f : [1, +\\infty[ \\to [0, +\\infty[$ définie par $f(x) = (x - 1)^2$. Déterminer l'expression de $f^{-1}$.",
              solution: "Soit $y \\in [0, +\\infty[$. On résout $y = (x - 1)^2$ pour $x \\ge 1$. En prenant la racine carrée positive : $\\sqrt{y} = x - 1 \\implies x = 1 + \\sqrt{y}$. Donc $f^{-1} : [0, +\\infty[ \\to [1, +\\infty[$ est définie par $f^{-1}(y) = 1 + \\sqrt{y}$."
            },
            {
              id: "exo-1-c7-4",
              level: "Intermédiaire",
              question: "Démontrer que si $f$ est une bijection, alors $(f^{-1})^{-1} = f$.",
              solution: "Par définition de la réciproque, $f^{-1}(y) = x \\iff f(x) = y$. En posant $g = f^{-1}$, on a $g(y) = x \\iff g^{-1}(x) = y$. Par identification immédiate, $g^{-1}(x) = f(x)$, donc $(f^{-1})^{-1} = f$."
            },
            {
              id: "exo-1-c7-5",
              level: "Difficile",
              question: "Soit $f : \\mathbb{R} \\to \\mathbb{R}$ une bijection telle que pour tout $x \\in \\mathbb{R}$, $f(x) + f^{-1}(x) = 2x$. Déterminer $f(x)$.",
              solution: "Testons la fonction identité $f(x) = x$. Alors $f^{-1}(x) = x$ et $f(x) + f^{-1}(x) = 2x$, ce qui fonctionne. Plus généralement, pour tout $x$, si l'on applique $f$, la relation impose que la courbe symétrique par rapport à la première bissectrice soit la courbe elle-même, ce qui force $f(x) = x$ (car toute déviation d'un côté imposerait une contradiction sur la croissance)."
            },
            {
              id: "exo-1-c7-6",
              level: "Difficile",
              question: "Démontrer que la courbe représentative de $f^{-1}$ dans un repère orthonormé est la symétrique de celle de $f$ par rapport à la droite d'équation $y = x$.",
              solution: "Soit $M(a, b)$ un point du plan. $M \\in \\mathcal{C}_f \\iff b = f(a)$. Puisque $f$ est bijective, $b = f(a) \\iff a = f^{-1}(b)$. Or, dire que $a = f^{-1}(b)$ signifie que le point $M'(b, a)$ appartient à la courbe $\\mathcal{C}_{f^{-1}}$. Or les coordonnées $(a, b)$ et $(b, a)$ sont les coordonnées de points symétriques par rapport à la première bissectrice $y = x$ (la droite d'invariance des coordonnées où $x=y$). Donc les deux courbes sont symétriques par rapport à $y = x$."
            }
          ],
          summary: "• $f^{-1}$ existe SI ET SEULEMENT SI $f$ est bijective.<br>• $f^{-1}(y) = x \\iff f(x) = y$.<br>• $f^{-1} \\circ f = \\text{id}_E$ et $f \\circ f^{-1} = \\text{id}_F$.<br>• Réciproque d'une composée : $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$.<br>• Symétrie graphique par rapport à la droite $y = x$."
        }
      ]
    }
  ]
};
