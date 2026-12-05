/* Bundle autonome Maths L1 Génie Informatique */
(function() {

// --- js/data/chapter1.js ---
// Chapitre 1 : Ensembles, Relations et Applications
// Conforme au programme de Licence 1 Génie Informatique

const chapter1Data = {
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


// --- js/data/chapter2.js ---
// Chapitre 2 : Polynômes et Factorisation
// Conforme au programme de Licence 1 Génie Informatique

const chapter2Data = {
  id: "chapitre-2",
  title: "Chapitre 2 : Polynômes et Factorisation",
  subtitle: "Structures polynomiales, techniques de factorisation et division euclidienne",
  icon: "fas fa-superscript",
  description: "Comprendre la structure d'un polynôme, maîtriser les opérations algébriques, les méthodes de factorisation et l'algorithme de division euclidienne.",
  parts: [
    {
      id: "part-2-a",
      title: "Partie A : Définition, Degré, Coefficients et Égalité",
      notions: [
        {
          id: "notion-2-a1",
          title: "Définition formelle, degré, coefficients et égalité de deux polynômes",
          tag: "Définition & Degré",
          definition: {
            formal: "Un **polynôme** à une indéterminée $X$ à coefficients dans $\\mathbb{K}$ (où $\\mathbb{K} = \\mathbb{R}$ ou $\\mathbb{C}$) est une expression formelle de la forme :<br>$$P(X) = a_n X^n + a_{n-1} X^{n-1} + \\dots + a_1 X + a_0 = \\sum_{k=0}^n a_k X^k$$<br>où les $a_k \\in \\mathbb{K}$ sont appelés les **coefficients** du polynôme. Si $a_n \\ne 0$, l'entier naturel $n$ est appelé le **degré** de $P$, noté $\\deg(P) = n$, et $a_n$ est le **coefficient dominant**. Le terme $a_0$ est le **terme constant**.<br>• Le **polynôme nul**, noté $0$, a tous ses coefficients nuls et son degré est conventionnellement fixé à $-\\infty$ (ou indéfini).<br>• Deux polynômes $P(X) = \\sum a_k X^k$ et $Q(X) = \\sum b_k X^k$ sont **égaux** si et seulement si tous leurs coefficients de même rang sont égaux : $\\forall k, a_k = b_k$.",
            simple: "Un polynôme est simplement une suite de puissances de $x$ pondérées par des nombres (comme $3x^2 - 5x + 2$). Le degré est la plus grande puissance de $x$ qui a un coefficient non nul. Deux polynômes sont identiques si et seulement si devant chaque puissance ($x^3, x^2, x^1$, constantes), il y a exactement le même nombre (principe d'identification des coefficients)."
          },
          intuition: {
            meaning: "En informatique, les polynômes sont les structures de base pour l'interpolation de courbes (courbes de Bézier en infographie 3D), la correction d'erreurs (codes de Reed-Solomon dans les QR codes et disques durs), et l'analyse de complexité algorithmique.",
            useCase: "Graphismes 3D, cryptographie, interpolation polynomiale (Lagrange), calcul symbolique.",
            howToRecognize: "Quand un énoncé dit 'Trouver les réels $a, b, c$ tels que...', tu développes tout et tu appliques l'**identification des coefficients** pour chaque puissance de $x$."
          },
          formulas: [
            {
              latex: "\\deg(P + Q) \\le \\max(\\deg(P), \\deg(Q))",
              explanation: "Le degré de la somme ne dépasse jamais le degré maximal (il peut diminuer en cas d'annulation des coefficients dominants).",
              conditions: "Pour deux polynômes quelconques non nuls.",
              examples: [
                "Si $P(X) = X^3 + 2X$ et $Q(X) = -X^3 + 4$, alors $P(X) + Q(X) = 2X + 4$, de degré 1 (strictement inférieur à 3)."
              ]
            },
            {
              latex: "\\deg(P \\times Q) = \\deg(P) + \\deg(Q)",
              explanation: "Le degré du produit est égal à la somme des degrés.",
              conditions: "Pour $P \\ne 0$ et $Q \\ne 0$.",
              examples: [
                "Un polynôme de degré 2 multiplié par un polynôme de degré 3 donne un polynôme de degré $2 + 3 = 5$."
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Identification du degré et des coefficients",
              enonce: "Soit $P(x) = 4x^3 - 7x^5 + 2x - 9$. Déterminer son degré, son coefficient dominant et son terme constant.",
              target: "Ordonner les puissances par ordre décroissant pour analyser le polynôme.",
              method: "Réécrire sous forme canonique ordonnée : du plus grand exposant au plus petit.",
              calculations: [
                "Réécriture ordonnée : $P(x) = -7x^5 + 4x^3 + 0x^2 + 2x - 9$.",
                "Plus haute puissance de $x$ : $x^5$ avec coefficient non nul $-7$."
              ],
              reasoning: "L'ordre d'écriture initial n'influence pas la nature intrinsèque des coefficients.",
              result: "Degré : $\\deg(P) = 5$. Coefficient dominant : $-7$. Terme constant : $-9$.",
              validation: "La puissance maximale présente avec coefficient non nul est bien 5."
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Identification des coefficients",
              enonce: "Déterminer les réels $a, b, c$ pour que le polynôme $P(x) = ax^2 + bx + c$ soit égal au polynôme développé de $Q(x) = (2x - 3)(x + 4)$.",
              target: "Développer $Q(x)$ puis égaliser coefficient par coefficient avec $P(x)$.",
              method: "Développement double distributivité puis système d'égalités.",
              calculations: [
                "Développement de $Q(x)$ :",
                "$Q(x) = 2x(x + 4) - 3(x + 4) = 2x^2 + 8x - 3x - 12 = 2x^2 + 5x - 12$.",
                "Par identification des coefficients avec $P(x) = ax^2 + bx + c$ :",
                "• Terme en $x^2$ : $a = 2$.",
                "• Terme en $x^1$ : $b = 5$.",
                "• Terme constant $x^0$ : $c = -12$."
              ],
              reasoning: "L'égalité de deux polynômes équivaut à l'égalité terme à terme de tous leurs coefficients respectifs.",
              result: "$a = 2, b = 5, c = -12$.",
              validation: "Vérifions pour $x = 0$ : $P(0) = -12$ et $Q(0) = (-3)(4) = -12$."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Égalité polynomiale et polynôme nul",
              enonce: "Démontrer que si un polynôme $P$ à coefficients réels de degré au plus $n$ s'annule en $n+1$ points distincts, alors $P$ est le polynôme nul.",
              target: "Prouver le théorème fondamental de rigidité des polynômes.",
              method: "Utiliser la factorisation par $(x - x_k)$ ou le nombre maximal de racines d'un polynôme de degré $n$.",
              calculations: [
                "Supposons par l'absurde que $P$ n'est pas le polynôme nul ($P \\ne 0$).",
                "Alors $P$ possède un degré bien défini $d = \\deg(P) \\in \\mathbb{N}$, avec $d \\le n$.",
                "Or, un polynôme non nul de degré $d$ dans un corps (comme $\\mathbb{R}$) admet au maximum $d$ racines distinctes.",
                "Par hypothèse, $P$ s'annule en $n+1$ points distincts $\\alpha_1, \\alpha_2, \\dots, \\alpha_{n+1}$.",
                "Il possède donc au moins $n+1$ racines distinctes.",
                "On aurait alors $n+1 \\le d \\le n$, ce qui est une contradiction mathématique ($n+1 \\le n$ impossible)."
              ],
              reasoning: "La contradiction prouve que l'hypothèse de départ $P \\ne 0$ est fausse.",
              result: "$P$ est nécessairement le polynôme nul ($P = 0$).",
              validation: "Ce théorème garantit l'unicité du polynôme d'interpolation de Lagrange de degré $n$ passant par $n+1$ points."
            }
          ],
          frequentErrors: [
            {
              error: "Dire que le degré du polynôme nul est 0.",
              whyFalse: "Un polynôme de degré 0 est un polynôme constant NON NUL (ex: $P(x) = 5$). Le polynôme nul n'a aucune puissance non nulle, son degré est $-\\infty$.",
              howToAvoid: "Rappelle-toi de la formule $\\deg(P \\times Q) = \\deg(P) + \\deg(Q)$. Si $\\deg(0) = 0$, alors $\\deg(0 \\times X) = 0 + 1 = 1$, ce qui serait absurde car $0 \\times X = 0$ !"
            }
          ],
          exercises: [
            {
              id: "exo-2-a1-1",
              level: "Facile",
              question: "Quel est le degré et le coefficient dominant de $P(x) = 8 - 3x^2 + 7x^4$ ?",
              solution: "En ordonnant : $P(x) = 7x^4 - 3x^2 + 8$. Le degré est 4 et le coefficient dominant est 7."
            },
            {
              id: "exo-2-a1-2",
              level: "Facile",
              question: "Déterminer le degré du produit $P(x) \\times Q(x)$ où $P(x) = 3x^2 - 1$ et $Q(x) = x^4 + 5x$.",
              solution: "$\\deg(P) = 2$ et $\\deg(Q) = 4$. Le degré du produit est $\\deg(P) + \\deg(Q) = 2 + 4 = 6$."
            },
            {
              id: "exo-2-a1-3",
              level: "Intermédiaire",
              question: "Trouver les constantes $a, b, c$ pour que $(x + 1)(ax^2 + bx + c) = 2x^3 + 5x^2 + 4x + 1$.",
              solution: "Développons : $ax^3 + (a+b)x^2 + (b+c)x + c$. Par identification : $a = 2$. $a+b = 5 \\implies 2+b = 5 \\implies b = 3$. $b+c = 4 \\implies 3+c = 4 \\implies c = 1$. Terme constant : $c = 1$ (cohérent). Donc $a=2, b=3, c=1$."
            },
            {
              id: "exo-2-a1-4",
              level: "Intermédiaire",
              question: "Soit $P(x) = (m - 2)x^3 + 4x^2 - 1$. Discuter du degré de $P$ selon les valeurs du paramètre réel $m$.",
              solution: "Si $m - 2 \\ne 0$ (soit $m \\ne 2$), le terme en $x^3$ ne s'annule pas, donc $\\deg(P) = 3$. Si $m = 2$, le terme en $x^3$ disparaît et $P(x) = 4x^2 - 1$, donc $\\deg(P) = 2$."
            },
            {
              id: "exo-2-a1-5",
              level: "Difficile",
              question: "Trouver tous les polynômes $P \\in \\mathbb{R}[X]$ tels que $(P(X))^2 = X^2 P(X) + 1$.",
              solution: "Analysons les degrés : supposons $P \\ne 0$ et notons $n = \\deg(P)$. Le degré du membre de gauche est $\\deg(P^2) = 2n$. Le degré du membre de droite est $\\deg(X^2 P + 1) = 2 + n$. L'égalité impose $2n = 2 + n \\iff n = 2$. Posons $P(X) = aX^2 + bX + c$ avec $a \\ne 0$. Le terme de plus haut degré de $P^2$ est $a^2 X^4$. Celui de $X^2 P$ est $a X^4$. Donc $a^2 = a \\implies a = 1$ (car $a \\ne 0$). En développant $(X^2 + bX + c)^2 = X^2(X^2 + bX + c) + 1$, on identifie : $2b = b \\implies b = 0$, et $b^2 + 2c = c \\implies 2c = c \\implies c = 0$. Mais alors le terme constant à gauche est $c^2 = 0$, tandis qu'à droite il vaut 1, d'où $0 = 1$, impossible ! Il n'existe donc aucun polynôme solution."
            },
            {
              id: "exo-2-a1-6",
              level: "Difficile",
              question: "Démontrer que si $P(X+1) - P(X) = 0$ pour un polynôme $P$, alors $P$ est un polynôme constant.",
              solution: "La condition $P(X+1) = P(X)$ implique par récurrence que pour tout entier $n \\in \\mathbb{N}$, $P(n) = P(0)$. Posons le polynôme $Q(X) = P(X) - P(0)$. Le polynôme $Q$ s'annule pour tous les entiers $n \\in \\mathbb{N}$. Il possède donc une infinité de racines distinctes. D'après le théorème sur les racines, un polynôme ayant une infinité de racines est nécessairement le polynôme nul. Donc $Q = 0$, c'est-à-dire $P(X) = P(0) = \\text{constante}$."
            }
          ],
          summary: "• Forme générale : $P(x) = \\sum a_k x^k$.<br>• Degré = plus haut exposant avec coefficient non nul.<br>• $\\deg(P \\times Q) = \\deg(P) + \\deg(Q)$.<br>• Deux polynômes sont égaux ssi tous leurs coefficients correspondants sont égaux (Identification)."
        }
      ]
    },
    {
      id: "part-2-b",
      title: "Partie B : Opérations et Techniques de Factorisation",
      notions: [
        {
          id: "notion-2-b1",
          title: "Développement, identités remarquables, facteur commun et regroupement",
          tag: "Techniques de Factorisation",
          definition: {
            formal: "**Développer** un produit de polynômes consiste à transformer ce produit en une somme de monômes en appliquant la distributivité. **Factoriser** un polynôme consiste à effectuer l'opération inverse : transformer une somme de monômes en un produit de polynômes de degrés strictement inférieurs.<br>Les techniques fondamentales sont :<br>1. La mise en évidence d'un **facteur commun** : $k \\cdot a + k \\cdot b = k(a + b)$.<br>2. Les **identités remarquables** (degrés 2 et 3).<br>3. La factorisation par **regroupement de termes** : grouper astucieusement les termes par paires pour faire apparaître un facteur commun caché.",
            simple: "Développer, c'est 'ouvrir les parenthèses' en multipliant tout. Factoriser, c'est 'remettre en parenthèses' pour transformer une addition en une multiplication. La factorisation est cruciale pour résoudre des équations (car un produit est nul si et seulement si l'un de ses facteurs est nul)."
          },
          intuition: {
            meaning: "Factoriser permet de trouver immédiatement les zéros (racines), d'étudier le signe d'une expression grâce à un tableau de signes, et de simplifier des fractions rationnelles.",
            useCase: "Optimisation de code (réduire le nombre de multiplications, schéma de Horner), cryptographie, traitement du signal.",
            howToRecognize: "Dès qu'on te demande 'Résoudre $P(x) = 0$' ou 'Étudier le signe de $P(x)$', ton premier réflexe absolu doit être de factoriser l'expression."
          },
          formulas: [
            {
              latex: "(a + b)^2 = a^2 + 2ab + b^2 \\quad \\text{et} \\quad (a - b)^2 = a^2 - 2ab + b^2",
              explanation: "Carré d'une somme et carré d'une différence.",
              conditions: "$a$ et $b$ désignent des nombres réels ou des expressions algébriques.",
              examples: [
                "$(2x + 3)^2 = 4x^2 + 12x + 9$",
                "$(x - 5)^2 = x^2 - 10x + 25$"
              ]
            },
            {
              latex: "a^2 - b^2 = (a - b)(a + b)",
              explanation: "Différence de deux carrés : l'identité remarquable la plus utile pour factoriser.",
              conditions: "Pour toutes expressions $a$ et $b$.",
              examples: [
                "$9x^2 - 16 = (3x)^2 - 4^2 = (3x - 4)(3x + 4)$",
                "$(2x + 1)^2 - 25 = ((2x + 1) - 5)((2x + 1) + 5) = (2x - 4)(2x + 6)$"
              ]
            },
            {
              latex: "a^3 - b^3 = (a - b)(a^2 + ab + b^2) \\quad \\text{et} \\quad a^3 + b^3 = (a + b)(a^2 - ab + b^2)",
              explanation: "Identités remarquables du troisième degré (différence et somme de cubes).",
              conditions: "$a, b \\in \\mathbb{R}$.",
              examples: [
                "$x^3 - 8 = x^3 - 2^3 = (x - 2)(x^2 + 2x + 4)$"
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Mise en évidence d'un facteur commun évident",
              enonce: "Factoriser l'expression $A(x) = (2x + 3)(x - 4) + (2x + 3)(3x + 1)$.",
              target: "Isoler le bloc commun $(2x + 3)$ et factoriser.",
              method: "Repérer le terme commun, le placer devant un grand crochet, puis réduire l'intérieur.",
              calculations: [
                "Terme commun repéré : $(2x + 3)$.",
                "$A(x) = (2x + 3) \\cdot [(x - 4) + (3x + 1)]$.",
                "Réduction à l'intérieur du crochet : $(x - 4) + (3x + 1) = 4x - 3$."
              ],
              reasoning: "On applique la distributivité dans le sens inverse : $k \\cdot u + k \\cdot v = k(u + v)$.",
              result: "$A(x) = (2x + 3)(4x - 3)$.",
              validation: "Testons $x = 0$ : dans l'expression initiale, $3(-4) + 3(1) = -12 + 3 = -9$. Dans la forme factorisée : $3(-3) = -9$. L'égalité concorde."
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Factorisation par différence de carrés complexes",
              enonce: "Factoriser complètement $B(x) = (3x - 2)^2 - (x + 5)^2$.",
              target: "Reconnaître la forme $a^2 - b^2 = (a - b)(a + b)$.",
              method: "Poser $a = 3x - 2$ et $b = x + 5$. Faire très attention aux signes en soustrayant le bloc $b$ !",
              calculations: [
                "Formule : $B(x) = [(3x - 2) - (x + 5)] \\cdot [(3x - 2) + (x + 5)]$.",
                "Calcul du premier facteur (attention au signe moins devant la parenthèse) :",
                "$(3x - 2) - (x + 5) = 3x - 2 - x - 5 = 2x - 7$.",
                "Calcul du second facteur :",
                "$(3x - 2) + (x + 5) = 3x - 2 + x + 5 = 4x + 3$."
              ],
              reasoning: "Ne pas oublier que le signe '$-$' s'applique à tous les termes à l'intérieur du deuxième bloc.",
              result: "$B(x) = (2x - 7)(4x + 3)$.",
              validation: "Vérifions pour $x = 1$ : initial : $(3-2)^2 - (1+5)^2 = 1^2 - 6^2 = 1 - 36 = -35$. Factorisé : $(2-7)(4+3) = (-5)(7) = -35$."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Factorisation par regroupement de termes",
              enonce: "Factoriser le polynôme du troisième degré $C(x) = x^3 - 3x^2 - 4x + 12$.",
              target: "Décomposer en produit de facteurs du premier degré sans formule cubique générale.",
              method: "Regrouper les termes deux par deux : $(x^3 - 3x^2) - (4x - 12)$, faire sortir un facteur dans chaque paquet, puis factoriser globalement.",
              calculations: [
                "Étape 1 : Regroupons par paires :",
                "$C(x) = (x^3 - 3x^2) - (4x - 12)$.",
                "Étape 2 : Factorisons $x^2$ dans le premier groupe et $4$ dans le second :",
                "$x^3 - 3x^2 = x^2(x - 3)$.",
                "$4x - 12 = 4(x - 3)$.",
                "L'expression devient : $C(x) = x^2(x - 3) - 4(x - 3)$.",
                "Étape 3 : On voit apparaître le facteur commun $(x - 3)$ !",
                "$C(x) = (x - 3)(x^2 - 4)$.",
                "Étape 4 : Le facteur $x^2 - 4$ est une différence de carrés : $x^2 - 2^2 = (x - 2)(x + 2)$."
              ],
              reasoning: "En poursuivant la factorisation jusqu'au bout, on obtient un produit de monômes simples.",
              result: "$C(x) = (x - 3)(x - 2)(x + 2)$.",
              validation: "Les racines de $C(x)$ se lisent instantanément : ce sont $3, 2, -2$."
            }
          ],
          frequentErrors: [
            {
              error: "Oublier de changer tous les signes lorsqu'on soustrait une parenthèse : écrire $(a) - (b + c) = a - b + c$.",
              whyFalse: "Le signe '$-$' se distribue sur chaque terme à l'intérieur de la parenthèse : $-(b + c) = -b - c$.",
              howToAvoid: "Garde systématiquement les parenthèses à l'intérieur du crochet : $[u - (v + w)] = [u - v - w]$."
            },
            {
              error: "S'arrêter en cours de route et laisser un facteur factorisable (ex: laisser $(x - 3)(x^2 - 4)$).",
              whyFalse: "La factorisation doit être menée à son terme maximal (facteurs irréductibles de degré 1 sur $\\mathbb{R}$ si possible).",
              howToAvoid: "Vérifie toujours si l'un des facteurs contient encore un terme en $x^2$ décomposable."
            }
          ],
          exercises: [
            {
              id: "exo-2-b1-1",
              level: "Facile",
              question: "Factoriser $P(x) = 5x^2 - 15x$.",
              solution: "On met $5x$ en facteur commun : $P(x) = 5x(x - 3)$."
            },
            {
              id: "exo-2-b1-2",
              level: "Facile",
              question: "Factoriser $Q(x) = 25x^2 - 49$.",
              solution: "C'est de la forme $a^2 - b^2$ avec $a = 5x$ et $b = 7$. Donc $Q(x) = (5x - 7)(5x + 7)$."
            },
            {
              id: "exo-2-b1-3",
              level: "Intermédiaire",
              question: "Factoriser $R(x) = (x + 2)^2 - 9(2x - 1)^2$.",
              solution: "On reconnaît $a^2 - b^2$ avec $a = (x + 2)$ et $b = 3(2x - 1) = 6x - 3$. Donc $R(x) = [(x + 2) - (6x - 3)][(x + 2) + (6x - 3)] = [x + 2 - 6x + 3][x + 2 + 6x - 3] = (-5x + 5)(7x - 1) = -5(x - 1)(7x - 1)$."
            },
            {
              id: "exo-2-b1-4",
              level: "Intermédiaire",
              question: "Factoriser par regroupement de termes $S(x) = 2x^3 + 4x^2 + 3x + 6$.",
              solution: "Regroupons : $(2x^3 + 4x^2) + (3x + 6) = 2x^2(x + 2) + 3(x + 2) = (x + 2)(2x^2 + 3)$. (Le facteur $2x^2 + 3$ n'est pas factorisable sur $\\mathbb{R}$ car il est strictement positif)."
            },
            {
              id: "exo-2-b1-5",
              level: "Difficile",
              question: "Factoriser complètement dans $\\mathbb{R}$ le polynôme $T(x) = x^4 - 16$.",
              solution: "$T(x) = (x^2)^2 - 4^2 = (x^2 - 4)(x^2 + 4)$. On factorise à nouveau la première parenthèse : $x^2 - 4 = (x - 2)(x + 2)$. Comme $x^2 + 4 > 0$ sur $\\mathbb{R}$, il n'a pas de racine réelle. La factorisation complète sur $\\mathbb{R}$ est donc : $T(x) = (x - 2)(x + 2)(x^2 + 4)$."
            },
            {
              id: "exo-2-b1-6",
              level: "Difficile",
              question: "Factoriser $x^4 + 4$ dans $\\mathbb{R}$ (Astuce de Sophie Germain).",
              solution: "Ajoutons et retranchons $4x^2$ : $x^4 + 4 = (x^4 + 4x^2 + 4) - 4x^2 = (x^2 + 2)^2 - (2x)^2$. On a maintenant une différence de carrés : $a^2 - b^2 = (a - b)(a + b)$ avec $a = x^2 + 2$ et $b = 2x$. Donc : $x^4 + 4 = (x^2 - 2x + 2)(x^2 + 2x + 2)$."
            }
          ],
          summary: "• Facteur commun : repérer les blocs identiques.<br>• Identités remarquables : $(a \\pm b)^2 = a^2 \\pm 2ab + b^2$ et $a^2 - b^2 = (a - b)(a + b)$.<br>• Regroupement de termes : grouper par paires pour révéler un facteur commun caché."
        }
      ]
    },
    {
      id: "part-2-c",
      title: "Partie C : Racines et Division Euclidienne",
      notions: [
        {
          id: "notion-2-c1",
          title: "Racines d'un polynôme et factorisation par (x - a)",
          tag: "Racines & Théorème fondamental",
          definition: {
            formal: "Soit $P \\in \\mathbb{K}[X]$. Un scalaire $\\alpha \\in \\mathbb{K}$ est une **racine** (ou un **zéro**) de $P$ si et seulement si $P(\\alpha) = 0$.<br>**Théorème fondamental de factorisation :**<br>$$\\alpha \\text{ est racine de } P \\iff P(X) \\text{ est divisible par } (X - \\alpha) \\iff \\exists Q \\in \\mathbb{K}[X], \\quad P(X) = (X - \\alpha) Q(X)$$<br>avec $\\deg(Q) = \\deg(P) - 1$.<br>Un nombre $\\alpha$ est une racine de **multiplicité $k$** si $P(X) = (X - \\alpha)^k Q(X)$ avec $Q(\\alpha) \\ne 0$.",
            simple: "Une racine est simplement un nombre qui fait tomber le résultat du polynôme à 0 quand on le remplace par $x$. Dès que tu trouves une racine $a$, tu as le droit MAGIQUE de factoriser ton polynôme en écrivant $P(x) = (x - a) \\times \\text{quelque chose}$."
          },
          intuition: {
            meaning: "Trouver une racine permet de 'casser' le degré d'un polynôme pour ramener un problème difficile (degré 3 ou plus) à un problème plus facile (degré 2, traitable avec $\\Delta$).",
            useCase: "Calcul des valeurs propres en algèbre linéaire (polynôme caractéristique $\\det(A - \\lambda I) = 0$), analyse de stabilité des systèmes discrets.",
            howToRecognize: "Devant un polynôme de degré 3, commence TOUJOURS par chercher une **racine évidente** parmi les petits entiers : $-2, -1, 0, 1, 2$ (qui divisent le terme constant)."
          },
          formulas: [
            {
              latex: "P(\\alpha) = 0 \\iff P(X) = (X - \\alpha) Q(X)",
              explanation: "Toute racine permet de sortir un facteur $(X - \\alpha)$.",
              conditions: "$\\alpha$ est un scalaire de $\\mathbb{K}$.",
              examples: [
                "Si $P(x) = x^3 - 7x + 6$, testons $x = 1$ : $P(1) = 1 - 7 + 6 = 0$. Donc $P(x)$ se factorise par $(x - 1)$."
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Test d'une racine candidate",
              enonce: "Soit $P(x) = x^3 - 2x^2 - 5x + 6$. Le nombre 3 est-il une racine de $P$ ?",
              target: "Calculer $P(3)$ et conclure.",
              method: "Remplacer $x$ par 3 dans l'expression et évaluer.",
              calculations: [
                "$P(3) = 3^3 - 2(3^2) - 5(3) + 6$",
                "$= 27 - 2(9) - 15 + 6$",
                "$= 27 - 18 - 15 + 6$",
                "$= 9 - 15 + 6 = 0$."
              ],
              reasoning: "Le résultat étant strictement nul, la condition de racine est vérifiée.",
              result: "Puisque $P(3) = 0$, $3$ est bien une racine de $P(x)$. Par conséquent, $P(x)$ est factorisable par $(x - 3)$.",
              validation: "Un calcul arithmétique direct confirme $P(3) = 0$."
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Factorisation complète via une racine évidente",
              enonce: "Soit $P(x) = x^3 - 4x^2 + x + 6$. 1) Trouver une racine évidente. 2) Factoriser complètement $P(x)$.",
              target: "Passer d'un polynôme de degré 3 à un produit de 3 facteurs de degré 1.",
              method: "1. Tester $1, -1, 2$. 2. Poser $P(x) = (x - \\alpha)(ax^2 + bx + c)$. 3. Déterminer les coefficients par identification. 4. Factoriser le second degré.",
              calculations: [
                "1) Recherche de racine évidente :",
                "Test $x = 1$ : $P(1) = 1 - 4 + 1 + 6 = 4 \\ne 0$.",
                "Test $x = -1$ : $P(-1) = (-1)^3 - 4(-1)^2 + (-1) + 6 = -1 - 4 - 1 + 6 = 0$ !",
                "Donc $\\alpha = -1$ est une racine évidente. $P(x)$ se factorise par $(x - (-1)) = (x + 1)$.",
                "2) Factorisation par identification :",
                "On pose $P(x) = (x + 1)(ax^2 + bx + c) = ax^3 + (a + b)x^2 + (b + c)x + c$.",
                "Par identification avec $x^3 - 4x^2 + x + 6$ :",
                "• $a = 1$",
                "• $a + b = -4 \\implies 1 + b = -4 \\implies b = -5$",
                "• $c = 6$",
                "On a donc $P(x) = (x + 1)(x^2 - 5x + 6)$.",
                "3) Factorisation du trinôme $x^2 - 5x + 6$ :",
                "$\\Delta = (-5)^2 - 4(1)(6) = 25 - 24 = 1 > 0$.",
                "Racines : $x_1 = \\frac{5 - 1}{2} = 2$ et $x_2 = \\frac{5 + 1}{2} = 3$.",
                "Donc $x^2 - 5x + 6 = (x - 2)(x - 3)$."
              ],
              reasoning: "En extrayant la première racine, le polynôme se réduit à un trinôme du second degré entièrement résoluble.",
              result: "$P(x) = (x + 1)(x - 2)(x - 3)$.",
              validation: "Les 3 racines sont $-1, 2, 3$. Vérifions le terme constant : $1 \\times (-2) \\times (-3) = 6$, ce qui correspond bien."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Théorème des racines rationnelles",
              enonce: "Démontrer que si une fraction irréductible $\\frac{p}{q}$ ($p, q$ entiers premiers entre eux, $q \\ne 0$) est racine d'un polynôme à coefficients entiers $P(x) = a_n x^n + \\dots + a_0$, alors $p$ divise nécessairement le terme constant $a_0$, et $q$ divise le coefficient dominant $a_n$.",
              target: "Démontrer un théorème fondamental de recherche de racines.",
              method: "Écrire l'équation $P(p/q) = 0$, multiplier par $q^n$ pour obtenir une relation d'entiers, et appliquer le lemme de Gauss.",
              calculations: [
                "L'égalité $P(p/q) = 0$ s'écrit :",
                "$$a_n \\left(\\frac{p}{q}\\right)^n + a_{n-1} \\left(\\frac{p}{q}\\right)^{n-1} + \\dots + a_1 \\left(\\frac{p}{q}\\right) + a_0 = 0$$",
                "Multiplions toute l'équation par $q^n$ :",
                "$$a_n p^n + a_{n-1} p^{n-1} q + \\dots + a_1 p q^{n-1} + a_0 q^n = 0$$",
                "1. Pour prouver que $p \\mid a_0$ : isolons le terme $a_0 q^n$ :",
                "$$a_0 q^n = -p (a_n p^{n-1} + a_{n-1} p^{n-2} q + \\dots + a_1 q^{n-1})$$",
                "Le membre de droite est un multiple de $p$. Donc $p$ divise $a_0 q^n$.",
                "Or $p$ et $q$ sont premiers entre eux, donc $p$ et $q^n$ sont premiers entre eux. D'après le lemme de Gauss, $p$ divise $a_0$.",
                "2. De manière symétrique, isolons $a_n p^n$ :",
                "$$a_n p^n = -q (a_{n-1} p^{n-1} + \\dots + a_0 q^{n-1})$$",
                "Comme $q$ est premier avec $p^n$, par le lemme de Gauss, $q$ divise $a_n$."
              ],
              reasoning: "Cette démonstration fournit un algorithme déterministe pour tester toutes les racines rationnelles potentielles en un nombre fini de tests.",
              result: "Si $\\frac{p}{q}$ est racine rationnelle, alors $p \\mid a_0$ et $q \\mid a_n$.",
              validation: "Pour un polynôme unitaire ($a_n = 1$), les seules racines rationnelles possibles sont obligatoirement des nombres entiers divisant $a_0$."
            }
          ],
          frequentErrors: [
            {
              error: "Confondre la racine $\\alpha$ et le facteur associé : écrire $(x + \\alpha)$ au lieu de $(x - \\alpha)$.",
              whyFalse: "Si $\\alpha = 2$ est racine, le facteur qui s'annule en 2 est $(x - 2)$, car $2 - 2 = 0$. Écrire $(x + 2)$ donne $2 + 2 = 4 \\ne 0$.",
              howToAvoid: "Vérifie toujours : si $x = \\alpha$, est-ce que $(x - \\alpha)$ vaut bien 0 ?"
            }
          ],
          exercises: [
            {
              id: "exo-2-c1-1",
              level: "Facile",
              question: "Vérifier si $-2$ est racine de $P(x) = x^3 + 3x^2 - 4$.",
              solution: "$P(-2) = (-2)^3 + 3(-2)^2 - 4 = -8 + 3(4) - 4 = -8 + 12 - 4 = 0$. Oui, $-2$ est bien racine."
            },
            {
              id: "exo-2-c1-2",
              level: "Facile",
              question: "Déterminer la multiplicité de la racine $1$ pour le polynôme $P(x) = (x - 1)^3 (x + 4)$.",
              solution: "La plus grande puissance de $(x - 1)$ en facteur est 3, et l'autre facteur $(x + 4)$ ne s'annule pas en 1. La racine 1 est donc de multiplicité 3 (racine triple)."
            },
            {
              id: "exo-2-c1-3",
              level: "Intermédiaire",
              question: "Factoriser $P(x) = 2x^3 - 3x^2 - 3x + 2$ sachant qu'il admet une racine entière évidente.",
              solution: "Testons $x = -1$ : $P(-1) = 2(-1) - 3(1) - 3(-1) + 2 = -2 - 3 + 3 + 2 = 0$. Donc $P$ se factorise par $(x + 1)$. Par division ou identification : $P(x) = (x + 1)(2x^2 - 5x + 2)$. Le trinôme a pour discriminant $\\Delta = 25 - 16 = 9 = 3^2$, ses racines sont $x = \\frac{5-3}{4} = \\frac{1}{2}$ et $x = \\frac{5+3}{4} = 2$. Donc $P(x) = (x + 1)(2x - 1)(x - 2)$."
            },
            {
              id: "exo-2-c1-4",
              level: "Intermédiaire",
              question: "Trouver la valeur du réel $k$ pour que $P(x) = x^3 - 2x^2 + kx - 6$ soit divisible par $(x - 3)$.",
              solution: "$P$ est divisible par $(x - 3)$ si et seulement si $P(3) = 0$. Calculons : $P(3) = 3^3 - 2(3^2) + 3k - 6 = 27 - 18 + 3k - 6 = 3 + 3k$. On résout $3 + 3k = 0 \\iff 3k = -3 \\iff k = -1$."
            },
            {
              id: "exo-2-c1-5",
              level: "Difficile",
              question: "Démontrer qu'un polynôme $P$ admet une racine $\\alpha$ de multiplicité au moins 2 si et seulement si $P(\\alpha) = 0$ et $P'(\\alpha) = 0$ (où $P'$ est le polynôme dérivé).",
              solution: "Si $\\alpha$ est de multiplicité au moins 2, $P(X) = (X - \\alpha)^2 Q(X)$. En dérivant par la formule du produit : $P'(X) = 2(X - \\alpha)Q(X) + (X - \\alpha)^2 Q'(X) = (X - \\alpha)[2Q(X) + (X - \\alpha)Q'(X)]$. On constate immédiatement que $P(\\alpha) = 0$ et $P'(\\alpha) = 0$. Réciproquement, si $P(\\alpha) = 0$, $P(X) = (X - \\alpha)R(X)$. En dérivant, $P'(X) = R(X) + (X - \\alpha)R'(X)$. En évaluant en $\\alpha$, $P'(\\alpha) = R(\\alpha) + 0 = R(\\alpha)$. Comme $P'(\\alpha) = 0$, alors $R(\\alpha) = 0$, ce qui implique que $R(X)$ se factorise par $(X - \\alpha)$ : $R(X) = (X - \\alpha)Q(X)$. En remplaçant, $P(X) = (X - \\alpha)^2 Q(X)$, donc $\\alpha$ est racine double au moins."
            },
            {
              id: "exo-2-c1-6",
              level: "Difficile",
              question: "Résoudre dans $\\mathbb{R}$ l'équation $x^4 - 5x^2 + 4 = 0$ (équation bicarrée).",
              solution: "Posons le changement de variable $X = x^2$ avec la condition $X \\ge 0$. L'équation devient $X^2 - 5X + 4 = 0$. $\\Delta = 25 - 16 = 9 = 3^2$. Les solutions pour $X$ sont $X_1 = \\frac{5 - 3}{2} = 1$ et $X_2 = \\frac{5 + 3}{2} = 4$. Les deux valeurs sont positives. On revient à $x$ : $x^2 = 1 \\implies x = 1$ ou $x = -1$. $x^2 = 4 \\implies x = 2$ ou $x = -2$. L'ensemble des solutions réelles est $S = \\{-2, -1, 1, 2\\}$."
            }
          ],
          summary: "• $\\alpha$ racine $\\iff P(\\alpha) = 0 \\iff P(x)$ est factorisable par $(x - \\alpha)$.<br>• Pour degré 3 : tester les diviseurs du terme constant (racines évidentes).<br>• Racine de multiplicité $k \\iff P(\\alpha) = P'(\\alpha) = \\dots = P^{(k-1)}(\\alpha) = 0$ et $P^{(k)}(\\alpha) \\ne 0$."
        },
        {
          id: "notion-2-c2",
          title: "Division euclidienne des polynômes",
          tag: "Division Euclidienne",
          definition: {
            formal: "Soient $A$ et $B$ deux polynômes dans $\\mathbb{K}[X]$, avec $B \\ne 0$. Il existe un **unique** couple de polynômes $(Q, R) \\in (\\mathbb{K}[X])^2$ tel que :<br>$$A(X) = B(X) Q(X) + R(X) \\quad \\text{avec} \\quad \\deg(R) < \\deg(B) \\quad (\\text{ou } R = 0)$$<br>$A$ est le **dividende**, $B$ le **diviseur**, $Q$ le **quotient** et $R$ le **reste**. Si $R = 0$, on dit que $B$ **divise** $A$.",
            simple: "La division euclidienne des polynômes fonctionne exactement comme la division posée à l'école primaire avec des nombres, mais au lieu de comparer des grandeurs numériques, on compare les puissances de $x$ (les degrés). L'algorithme s'arrête dès que le reste a un degré strictement plus petit que le diviseur."
          },
          intuition: {
            meaning: "C'est l'algorithme d'Euclide pour les polynômes, indispensable pour calculer le PGCD de deux polynômes, décomposer des fractions rationnelles en éléments simples (pour les intégrales), et calculer des fonctions de matrices (théorème de Cayley-Hamilton).",
            useCase: "Algorithmes de CRC (Cyclic Redundancy Check) pour vérifier l'intégrité des paquets réseau, décomposition en éléments simples, calcul symbolique.",
            howToRecognize: "Dès qu'on a une fraction rationnelle $\\frac{A(x)}{B(x)}$ avec $\\deg(A) \\ge \\deg(B)$, la première chose à faire est d'effectuer la division euclidienne pour extraire la partie entière polynomiale."
          },
          formulas: [
            {
              latex: "A = BQ + R \\quad \\text{avec} \\quad \\deg(R) < \\deg(B)",
              explanation: "Relation fondamentale de division euclidienne et condition d'arrêt sur le degré du reste.",
              conditions: "$B \\ne 0$.",
              examples: [
                "Si $A$ est de degré 3 et $B$ est de degré 1, le quotient $Q$ est de degré $3 - 1 = 2$ et le reste $R$ est de degré 0 (une constante réelle)."
              ]
            },
            {
              latex: "P(a) = R \\quad \\text{lorsque } B(X) = X - a",
              explanation: "Théorème du reste : le reste de la division d'un polynôme $P(X)$ par $(X - a)$ est la constante numérique égale à la valeur $P(a)$.",
              conditions: "Diviseur de degré 1 unitaire.",
              examples: [
                "Si $P(x) = x^4 + 3x - 1$ divisé par $x - 2$, le reste est directement $R = P(2) = 16 + 6 - 1 = 21$ sans poser la division !"
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Division euclidienne posée pas à pas",
              enonce: "Effectuer la division euclidienne de $A(x) = 2x^3 - 3x^2 + 4x - 5$ par $B(x) = x - 2$.",
              target: "Calculer le quotient $Q(x)$ et le reste $R(x)$.",
              method: "Méthode de la potence : éliminer successivement les monômes dominants.",
              calculations: [
                "1. Monôme dominant de $A$ : $2x^3$. On divise par $x$ : premier terme du quotient $= 2x^2$.",
                "On retranche $2x^2(x - 2) = 2x^3 - 4x^2$ :",
                "$(2x^3 - 3x^2 + 4x - 5) - (2x^3 - 4x^2) = x^2 + 4x - 5$.",
                "2. Nouveau dividende : $x^2 + 4x - 5$. On divise $x^2$ par $x$ : deuxième terme du quotient $= +x$.",
                "On retranche $x(x - 2) = x^2 - 2x$ :",
                "$(x^2 + 4x - 5) - (x^2 - 2x) = 6x - 5$.",
                "3. Nouveau dividende : $6x - 5$. On divise $6x$ par $x$ : troisième terme du quotient $= +6$.",
                "On retranche $6(x - 2) = 6x - 12$ :",
                "$(6x - 5) - (6x - 12) = 7$."
              ],
              reasoning: "Le reste obtenu est $7$, de degré 0. Comme $\\deg(7) = 0 < \\deg(x - 2) = 1$, la division s'arrête.",
              result: "Quotient : $Q(x) = 2x^2 + x + 6$ ; Reste : $R(x) = 7$.",
              validation: "Vérification avec le théorème du reste : $A(2) = 2(2^3) - 3(2^2) + 4(2) - 5 = 16 - 12 + 8 - 5 = 7$. Le résultat concorde parfaitement."
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Division avec diviseur de degré 2",
              enonce: "Effectuer la division euclidienne de $A(x) = x^4 + x^3 - 2x + 1$ par $B(x) = x^2 + 1$.",
              target: "Identifier le quotient et un reste de degré au plus 1.",
              method: "Faire attention aux puissances manquantes dans le dividende (terme $0x^2$).",
              calculations: [
                "Écrivons $A(x) = x^4 + x^3 + 0x^2 - 2x + 1$.",
                "1. On divise $x^4$ par $x^2$ : terme $= x^2$.",
                "On soustrait $x^2(x^2 + 1) = x^4 + x^2$ :",
                "$(x^4 + x^3 + 0x^2 - 2x + 1) - (x^4 + x^2) = x^3 - x^2 - 2x + 1$.",
                "2. On divise $x^3$ par $x^2$ : terme $= +x$.",
                "On soustrait $x(x^2 + 1) = x^3 + x$ :",
                "$(x^3 - x^2 - 2x + 1) - (x^3 + x) = -x^2 - 3x + 1$.",
                "3. On divise $-x^2$ par $x^2$ : terme $= -1$.",
                "On soustrait $-1(x^2 + 1) = -x^2 - 1$ :",
                "$(-x^2 - 3x + 1) - (-x^2 - 1) = -3x + 2$."
              ],
              reasoning: "Le degré de $-3x + 2$ est 1, qui est strictement inférieur au degré 2 de $B(x)$.",
              result: "Quotient : $Q(x) = x^2 + x - 1$ ; Reste : $R(x) = -3x + 2$.",
              validation: "Testons $x = 0$ : $A(0) = 1$. $B(0)Q(0) + R(0) = (1)(-1) + 2 = -1 + 2 = 1$."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Détermination théorique du reste sans poser la division",
              enonce: "Soit $P(X) = (X - 1)^{20} + (X - 2)^{10} + X$. Déterminer le reste de la division euclidienne de $P(X)$ par $(X - 1)(X - 2)$.",
              target: "Calculer $R(X)$ sans développer des puissances colossales.",
              method: "Poser la forme générale de la relation euclidienne et exploiter les degrés.",
              calculations: [
                "Le diviseur est $B(X) = (X - 1)(X - 2)$, de degré 2.",
                "Par la division euclidienne : $P(X) = (X - 1)(X - 2) Q(X) + R(X)$ avec $\\deg(R) < 2$.",
                "Un polynôme de degré strictement inférieur à 2 est de la forme : $R(X) = aX + b$.",
                "L'égalité fondamentale s'écrit donc :",
                "$$P(X) = (X - 1)(X - 2) Q(X) + (aX + b)$$",
                "Évaluons cette égalité en $X = 1$ :",
                "$P(1) = (0) \\cdot Q(1) + (a(1) + b) = a + b$.",
                "Calcul direct de $P(1)$ dans la définition : $P(1) = (1 - 1)^{20} + (1 - 2)^{10} + 1 = 0 + (-1)^{10} + 1 = 1 + 1 = 2$.",
                "On obtient la première équation : $a + b = 2$.",
                "Évaluons maintenant en $X = 2$ :",
                "$P(2) = (1)(0) \\cdot Q(2) + (a(2) + b) = 2a + b$.",
                "Calcul direct de $P(2)$ : $P(2) = (2 - 1)^{20} + (2 - 2)^{10} + 2 = 1^{20} + 0 + 2 = 1 + 2 = 3$.",
                "On obtient la seconde équation : $2a + b = 3$.",
                "Résolvons le système :",
                "En soustrayant : $(2a + b) - (a + b) = 3 - 2 \\implies a = 1$.",
                "Puis $b = 2 - a = 2 - 1 = 1$."
              ],
              reasoning: "En évaluant aux racines du diviseur, le terme $(X-1)(X-2)Q(X)$ s'annule complètement, laissant un système linéaire direct sur les coefficients de $R$.",
              result: "Le reste de la division est le polynôme $R(X) = X + 1$.",
              validation: "La méthode est exacte et évite le développement impossible de puissances de degré 20."
            }
          ],
          frequentErrors: [
            {
              error: "Continuer la division alors que le degré du reste est déjà strictement inférieur à celui du diviseur.",
              whyFalse: "La condition d'arrêt mathématique impérative est $\\deg(R) < \\deg(B)$. Dès que cette condition est satisfaite, le calcul est terminé.",
              howToAvoid: "Compare le degré du reste restant avec le diviseur à chaque soustraction."
            }
          ],
          exercises: [
            {
              id: "exo-2-c2-1",
              level: "Facile",
              question: "Quel est le degré maximal du reste lorsqu'on divise un polynôme par un diviseur de degré 3 ?",
              solution: "Puisque $\\deg(R) < \\deg(B) = 3$, le degré maximal de $R$ est $3 - 1 = 2$."
            },
            {
              id: "exo-2-c2-2",
              level: "Facile",
              question: "Sans poser la division, trouver le reste de la division de $P(x) = x^3 - 5x + 7$ par $(x - 1)$.",
              solution: "Par le théorème du reste, $R = P(1) = 1^3 - 5(1) + 7 = 1 - 5 + 7 = 3$."
            },
            {
              id: "exo-2-c2-3",
              level: "Intermédiaire",
              question: "Effectuer la division de $x^3 - 1$ par $x - 1$. Que vaut le quotient et le reste ?",
              solution: "On sait que $x^3 - 1 = (x - 1)(x^2 + x + 1)$. Le quotient est donc $Q(x) = x^2 + x + 1$ et le reste est $R = 0$."
            },
            {
              id: "exo-2-c2-4",
              level: "Intermédiaire",
              question: "Diviser $2x^4 - x^3 + 3x^2 - x + 1$ par $x^2 + 1$.",
              solution: "1. $2x^4 / x^2 = 2x^2$. Reste partiel : $(2x^4 - x^3 + 3x^2 - x + 1) - (2x^4 + 2x^2) = -x^3 + x^2 - x + 1$. 2. $-x^3 / x^2 = -x$. Reste partiel : $(-x^3 + x^2 - x + 1) - (-x^3 - x) = x^2 + 1$. 3. $x^2 / x^2 = +1$. Reste : $(x^2 + 1) - (x^2 + 1) = 0$. Donc $Q(x) = 2x^2 - x + 1$ et $R = 0$."
            },
            {
              id: "exo-2-c2-5",
              level: "Difficile",
              question: "Trouver les réels $a$ et $b$ pour que $P(x) = x^3 + ax + b$ soit divisible par $(x - 2)^2$.",
              solution: "Divisible par $(x - 2)^2$ signifie que 2 est racine de multiplicité au moins 2. On doit donc avoir $P(2) = 0$ et $P'(2) = 0$. $P(2) = 2^3 + 2a + b = 8 + 2a + b = 0$. $P'(x) = 3x^2 + a$, donc $P'(2) = 3(4) + a = 12 + a = 0 \\implies a = -12$. En injectant dans la première équation : $8 + 2(-12) + b = 0 \\implies 8 - 24 + b = 0 \\implies b = 16$. Donc $a = -12$ et $b = 16$."
            },
            {
              id: "exo-2-c2-6",
              level: "Difficile",
              question: "Démontrer l'unicité du couple $(Q, R)$ dans la division euclidienne.",
              solution: "Supposons qu'il existe deux couples $(Q_1, R_1)$ et $(Q_2, R_2)$ tels que $A = B Q_1 + R_1 = B Q_2 + R_2$ avec $\\deg(R_1) < \\deg(B)$ et $\\deg(R_2) < \\deg(B)$. Alors $B(Q_1 - Q_2) = R_2 - R_1$. Si $Q_1 \\ne Q_2$, le degré du membre de gauche est $\\deg(B) + \\deg(Q_1 - Q_2) \\ge \\deg(B)$. Or le degré du membre de droite vérifie $\\deg(R_2 - R_1) \\le \\max(\\deg(R_1), \\deg(R_2)) < \\deg(B)$. On aurait donc $\\deg(B) \\le \\deg(R_2 - R_1) < \\deg(B)$, ce qui est absurde. Donc nécessairement $Q_1 = Q_2$. Il s'ensuit immédiatement que $R_2 - R_1 = 0 \\implies R_1 = R_2$. Le couple $(Q, R)$ est donc unique."
            }
          ],
          summary: "• $A = BQ + R$ avec $\\deg(R) < \\deg(B)$ (condition d'arrêt).<br>• Si $R = 0$, $B$ divise $A$.<br>• Théorème du reste : division par $(x - a) \\implies R = P(a)$.<br>• Unicité du quotient $Q$ et du reste $R$."
        }
      ]
    }
  ]
};


// --- js/data/chapter3.js ---
// Chapitre 3 : Équations et Inéquations du Premier Degré
// Conforme au programme de Licence 1 Génie Informatique

const chapter3Data = {
  id: "chapitre-3",
  title: "Chapitre 3 : Équations et Inéquations du Premier Degré",
  subtitle: "Résolution exacte, gestion des parenthèses et fractions, manipulation des inégalités et systèmes",
  icon: "fas fa-balance-scale",
  description: "Maîtriser les techniques de résolution des équations et inéquations linéaires, la règle de changement de sens avec les nombres négatifs, la notation des intervalles et les systèmes.",
  parts: [
    {
      id: "part-3-a",
      title: "Partie A : Équations du Premier Degré",
      notions: [
        {
          id: "notion-3-a1",
          title: "Équations à une inconnue : parenthèses, fractions et inconnues des deux côtés",
          tag: "Équations linéaires",
          definition: {
            formal: "Une **équation du premier degré** à une inconnue $x$ est une égalité de la forme $ax + b = 0$, où $a$ et $b$ sont des réels fixés avec $a \\ne 0$. Résoudre cette équation dans $\\mathbb{R}$ consiste à déterminer l'ensemble de tous les réels $x$ (appelés **solutions**) qui vérifient cette égalité :<br>$$ax + b = 0 \\iff ax = -b \\iff x = -\\frac{b}{a}$$<br>L'ensemble des solutions est le singleton $S = \\left\\{ -\\frac{b}{a} \\right\\}$. Si $a = 0$ et $b = 0$, $S = \\mathbb{R}$ (infinité de solutions). Si $a = 0$ et $b \\ne 0$, $S = \\emptyset$ (équation impossible).",
            simple: "Une équation est comme une balance en équilibre parfait. Ce qu'on fait d'un côté (ajouter, soustraire, multiplier, diviser), on DOIT le faire exactement de l'autre côté. Le but est de regrouper tous les 'termes en $x$' d'un côté et tous les nombres 'sans $x$' de l'autre pour isoler $x$."
          },
          intuition: {
            meaning: "C'est la modélisation la plus simple et omniprésente des relations de proportionnalité, des équilibres budgétaires, et de la complexité linéaire $\\mathcal{O}(n)$.",
            useCase: "Calcul de seuil de rentabilité, équilibrage de charge réseau, interpolation linéaire, conversion d'unités.",
            howToRecognize: "Dès que l'inconnue $x$ apparaît seulement à la puissance 1 (pas de $x^2$, pas de $\\sqrt{x}$, pas de $\\frac{1}{x}$)."
          },
          formulas: [
            {
              latex: "ax + b = 0 \\iff x = -\\frac{b}{a} \\quad (a \\ne 0)",
              explanation: "Formule fondamentale de la solution unique d'une équation linéaire.",
              conditions: "Le coefficient $a$ devant l'inconnue doit être non nul.",
              examples: [
                "$3x - 12 = 0 \\iff 3x = 12 \\iff x = \\frac{12}{3} = 4$. $S = \\{4\\}$."
              ]
            },
            {
              latex: "\\frac{A}{B} = \\frac{C}{D} \\iff A \\times D = B \\times C",
              explanation: "Produit en croix pour résoudre les équations contenant des fractions rationnelles.",
              conditions: "$B \\ne 0$ et $D \\ne 0$ (valeurs interdites à écarter avant résolution).",
              examples: [
                "$\\frac{x+1}{2} = \\frac{3}{4} \\iff 4(x+1) = 2(3) \\iff 4x+4 = 6 \\iff 4x = 2 \\iff x = \\frac{1}{2}$."
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Équation avec parenthèses",
              enonce: "Résoudre dans $\\mathbb{R}$ l'équation : $3(2x - 5) = 4(x + 1) - 7$.",
              target: "Développer, regrouper les termes en $x$ et isoler l'inconnue.",
              method: "1. Développer les parenthèses. 2. Réduire chaque membre. 3. Transposer les termes. 4. Diviser.",
              calculations: [
                "Développement : $6x - 15 = 4x + 4 - 7$.",
                "Réduction à droite : $6x - 15 = 4x - 3$.",
                "On retranche $4x$ des deux côtés : $6x - 4x - 15 = -3 \\implies 2x - 15 = -3$.",
                "On ajoute 15 des deux côtés : $2x = -3 + 15 \\implies 2x = 12$.",
                "On divise par 2 : $x = \\frac{12}{2} = 6$."
              ],
              reasoning: "Toutes les opérations appliquées conservent strictement l'égalité mathématique.",
              result: "L'ensemble des solutions est $S = \\{6\\}$.",
              validation: "Vérification : Membre de gauche : $3(2(6) - 5) = 3(12 - 5) = 3(7) = 21$. Membre de droite : $4(6 + 1) - 7 = 4(7) - 7 = 28 - 7 = 21$. Les deux membres sont égaux."
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Équation avec fractions et dénominateur commun",
              enonce: "Résoudre dans $\\mathbb{R}$ : $\\frac{2x - 1}{3} - \\frac{x + 2}{4} = \\frac{x - 3}{6} + 1$.",
              target: "Éliminer les fractions en multipliant par le plus petit commun multiple (PPCM) des dénominateurs.",
              method: "Le PPCM de 3, 4 et 6 est 12. On multiplie chaque terme de l'équation par 12.",
              calculations: [
                "Multiplions toute l'équation par 12 :",
                "$$12 \\cdot \\left(\\frac{2x - 1}{3}\\right) - 12 \\cdot \\left(\\frac{x + 2}{4}\\right) = 12 \\cdot \\left(\\frac{x - 3}{6}\\right) + 12 \\cdot 1$$",
                "Simplifions les fractions avant de développer :",
                "$$4(2x - 1) - 3(x + 2) = 2(x - 3) + 12$$",
                "Développons avec précaution (attention au $-3$) :",
                "$$8x - 4 - 3x - 6 = 2x - 6 + 12$$",
                "Réduisons les deux côtés :",
                "$$5x - 10 = 2x + 6$$",
                "Regroupons les termes :",
                "$$5x - 2x = 6 + 10 \\iff 3x = 16 \\iff x = \\frac{16}{3}$$"
              ],
              reasoning: "Multiplier par le PPCM élimine immédiatement tous les dénominateurs sans altérer les racines.",
              result: "$S = \\left\\{ \\frac{16}{3} \\right\\}$.",
              validation: "Le remplacement de $x$ par $\\frac{16}{3}$ redonne bien l'égalité après mise au même dénominateur."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Équation paramétrique du premier degré",
              enonce: "Résoudre dans $\\mathbb{R}$ l'équation suivante selon les valeurs du paramètre réel $m$ :<br>$$(m^2 - 4)x = m + 2$$",
              target: "Effectuer une discussion rigoureuse des cas selon que le coefficient de $x$ s'annule ou non.",
              method: "Factoriser le coefficient $m^2 - 4 = (m - 2)(m + 2)$. Discuter les cas où ce coefficient est nul ($m = 2$ et $m = -2$) et le cas général où il est non nul.",
              calculations: [
                "L'équation s'écrit : $(m - 2)(m + 2)x = m + 2$.",
                "• Cas 1 : $m = -2$.",
                "L'équation devient : $(-2 - 2)(-2 + 2)x = -2 + 2 \\iff (-4)(0)x = 0 \\iff 0 \\cdot x = 0$.",
                "Cette égalité est toujours vérifiée quel que soit le réel $x$.",
                "Conclusion pour $m = -2$ : $S = \\mathbb{R}$ (infinité de solutions).",
                "• Cas 2 : $m = 2$.",
                "L'équation devient : $(2 - 2)(2 + 2)x = 2 + 2 \\iff (0)(4)x = 4 \\iff 0 \\cdot x = 4$.",
                "Or $0 \\cdot x = 0 \\ne 4$. Aucun réel $x$ ne peut satisfaire cette équation.",
                "Conclusion pour $m = 2$ : $S = \\emptyset$ (aucune solution).",
                "• Cas 3 : $m \\ne 2$ et $m \\ne -2$ (c'est-à-dire $m \\in \\mathbb{R} \\setminus \\{-2, 2\\}$).",
                "Le coefficient $(m - 2)(m + 2)$ est non nul, on peut donc diviser :",
                "$$x = \\frac{m + 2}{(m - 2)(m + 2)} = \\frac{1}{m - 2}$$"
              ],
              reasoning: "Une équation paramétrique peut changer complètement de nature (solution unique, aucune solution, ou infinité) selon les valeurs critiques du paramètre.",
              result: "• Si $m = -2$ : $S = \\mathbb{R}$ ; • Si $m = 2$ : $S = \\emptyset$ ; • Si $m \\notin \\{-2, 2\\}$ : $S = \\left\\{ \\frac{1}{m-2} \\right\\}$.",
              validation: "Chaque plage du paramètre $m$ a été minutieusement couverte sans oublier les valeurs singulières."
            }
          ],
          frequentErrors: [
            {
              error: "Diviser par une expression contenant l'inconnue ou un paramètre sans vérifier qu'elle ne vaut pas 0.",
              whyFalse: "La division par 0 est interdite en mathématiques. Si le coefficient s'annule, on perd des solutions ou on affirme des égalités absurdes.",
              howToAvoid: "Ne divise JAMAIS par un facteur dépendant d'un paramètre sans avoir préalablement traité à part le cas où ce facteur vaut zéro."
            },
            {
              error: "Oublier de multiplier TOUS les termes lors de la suppression des dénominateurs (notamment les entiers isolés comme le $+1$).",
              whyFalse: "Pour conserver l'égalité, chaque membre entier doit être multiplié par le scalaire.",
              howToAvoid: "Écris explicitement : $12 \\times (\\text{tout le membre gauche}) = 12 \\times (\\text{tout le membre droit})$."
            }
          ],
          exercises: [
            {
              id: "exo-3-a1-1",
              level: "Facile",
              question: "Résoudre $5x - 7 = 2x + 8$.",
              solution: "$5x - 2x = 8 + 7 \\iff 3x = 15 \\iff x = 5$. $S = \\{5\\}$."
            },
            {
              id: "exo-3-a1-2",
              level: "Facile",
              question: "Résoudre $2(x - 3) = 2x + 4$.",
              solution: "$2x - 6 = 2x + 4 \\iff 2x - 2x = 4 + 6 \\iff 0x = 10$. Aucun réel ne vérifie cela, $S = \\emptyset$."
            },
            {
              id: "exo-3-a1-3",
              level: "Intermédiaire",
              question: "Résoudre $\\frac{x - 1}{2} - \\frac{2x + 3}{5} = 1$.",
              solution: "Multiplions par 10 : $5(x - 1) - 2(2x + 3) = 10 \\iff 5x - 5 - 4x - 6 = 10 \\iff x - 11 = 10 \\iff x = 21$. $S = \\{21\\}$."
            },
            {
              id: "exo-3-a1-4",
              level: "Intermédiaire",
              question: "Résoudre dans $\\mathbb{R} \\setminus \\{1\\}$ : $\\frac{3x + 2}{x - 1} = 4$.",
              solution: "Pour $x \\ne 1$, $3x + 2 = 4(x - 1) \\iff 3x + 2 = 4x - 4 \\iff 2 + 4 = 4x - 3x \\iff x = 6$. Comme $6 \\ne 1$, la solution est valide : $S = \\{6\\}$."
            },
            {
              id: "exo-3-a1-5",
              level: "Difficile",
              question: "Résoudre l'équation paramétrique en $x$ : $ax + 1 = a^2 + x$.",
              solution: "Regroupons les termes en $x$ : $ax - x = a^2 - 1 \\iff (a - 1)x = (a - 1)(a + 1)$. Si $a = 1$, l'équation devient $0x = 0$, donc $S = \\mathbb{R}$. Si $a \\ne 1$, on peut diviser par $a - 1$ : $x = a + 1$, donc $S = \\{a + 1\\}$."
            },
            {
              id: "exo-3-a1-6",
              level: "Difficile",
              question: "Résoudre dans $\\mathbb{R}$ l'équation avec valeurs absolues : $|2x - 3| = |x + 1|$.",
              solution: "L'égalité $|A| = |B|$ équivaut à $A = B$ ou $A = -B$. 1er cas : $2x - 3 = x + 1 \\iff x = 4$. 2ème cas : $2x - 3 = -(x + 1) = -x - 1 \\iff 3x = 2 \\iff x = \\frac{2}{3}$. Les solutions sont donc $S = \\left\\{ \\frac{2}{3}, 4 \\right\\}$."
            }
          ],
          summary: "• Méthode d'isolation : regrouper les $x$ d'un côté, les constantes de l'autre.<br>• Fractions : multiplier chaque terme par le PPCM des dénominateurs.<br>• Discussion paramétrique : étudier quand le coefficient dominant s'annule.<br>• $0x = 0 \\implies S = \\mathbb{R}$ ; $0x = k (k \\ne 0) \\implies S = \\emptyset$."
        }
      ]
    },
    {
      id: "part-3-b",
      title: "Partie B : Inéquations, Règle du Changement de Sens et Intervalles",
      notions: [
        {
          id: "notion-3-b1",
          title: "Inéquations du 1er degré, inversion de sens et notation des intervalles",
          tag: "Inéquations & Intervalles",
          definition: {
            formal: "Une **inéquation du premier degré** à une inconnue est une inégalité faisant intervenir l'un des quatre symboles de comparaison : $<, \\le, >, \\ge$.<br>**Théorème fondamental de l'ordre :**<br>• On peut ajouter ou soustraire un même nombre aux deux membres sans changer le sens de l'inégalité : $A \\le B \\iff A + c \\le B + c$.<br>• On peut multiplier ou diviser par un nombre **strictement positif** ($c > 0$) **sans changer le sens**.<br>• **RÈGLE CAPITALE :** Lorsqu'on multiplie ou divise par un nombre **strictement négatif** ($c < 0$), **LE SENS DE L'INÉGALITÉ S'INVERSE IMPÉRATIVEMENT** :<br>$$A \\le B \\iff cA \\ge cB \\quad (\\text{pour } c < 0)$$<br>Les solutions s'expriment sous forme d'**intervalles** de $\\mathbb{R}$ (ex: $]-\\infty, a]$, $[a, b[$, $[b, +\\infty[$).",
            simple: "Résoudre une inéquation ressemble beaucoup à résoudre une équation, à UNE SEULE EXCEPTION CRUCIALE : dès que tu multiplies ou divises les deux côtés par un nombre négatif (par exemple diviser par $-2$ ou $-5$), la flèche de l'inégalité se retourne immédiatement ($<$ devient $>$, et $\\ge$ devient $\\le$)."
          },
          intuition: {
            meaning: "Cette inversion s'explique géométriquement : multiplier par un nombre négatif correspond à une symétrie par rapport à l'origine sur la droite graduée, ce qui inverse l'ordre des grandeurs (par exemple $2 < 5$, mais en multipliant par $-1$, on a $-2 > -5$).",
            useCase: "Conditions aux limites en programmation (`if (x >= threshold)`), complexités majorées, allocation de mémoire maximale admissible.",
            howToRecognize: "Dès qu'il y a un signe d'inégalité ($<, \\le, >, \\ge$). Repère toujours le signe du coefficient devant $x$ au moment de l'étape finale d'isolation !"
          },
          formulas: [
            {
              latex: "ax \\le b \\iff x \\le \\frac{b}{a} \\quad (\\text{si } a > 0) \\qquad ax \\le b \\iff x \\ge \\frac{b}{a} \\quad (\\text{si } a < 0)",
              explanation: "Règle de séparation de cas selon le signe du diviseur.",
              conditions: "$a \\ne 0$.",
              examples: [
                "$2x \\le 6 \\iff x \\le 3 \\implies S = ]-\\infty, 3]$",
                "$-2x \\le 6 \\iff x \\ge \\frac{6}{-2} = -3 \\implies S = [-3, +\\infty[$"
              ]
            },
            {
              latex: "x \\in [a, b[ \\iff a \\le x < b",
              explanation: "Notation d'intervalle : crochet fermé $[$ = valeur incluse, crochet ouvert $]$ = valeur exclue. Les infinis $-\\infty$ et $+\\infty$ sont TOUJOURS exclus (crochet ouvert).",
              conditions: "$a < b$.",
              examples: [
                "$x \\ge 4 \\implies x \\in [4, +\\infty[$",
                "$-1 < x \\le 5 \\implies x \\in ]-1, 5]$"
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Inéquation élémentaire avec changement de sens",
              enonce: "Résoudre dans $\\mathbb{R}$ l'inéquation : $3 - 5x \\le 18$. Écrire la solution sous forme d'intervalle.",
              target: "Isoler $x$ en appliquant correctement l'inversion de sens.",
              method: "1. Soustraire 3. 2. Diviser par $-5$ en retournant l'inégalité. 3. Écrire l'intervalle.",
              calculations: [
                "Soustraire 3 des deux côtés : $-5x \\le 18 - 3 \\iff -5x \\le 15$.",
                "Diviser par $-5$ (nombre strictement négatif !) :",
                "$$x \\ge \\frac{15}{-5}$$",
                "Le sens s'est inversé de $\\le$ vers $\\ge$.",
                "On simplifie la fraction : $x \\ge -3$."
              ],
              reasoning: "La division par un nombre négatif renverse obligatoirement le sens de comparaison.",
              result: "L'ensemble des solutions est l'intervalle fermé à gauche $S = [-3, +\\infty[$.",
              validation: "Testons $x = 0 \\in S$ : $3 - 5(0) = 3 \\le 18$ (vrai). Testons $x = -4 \\notin S$ : $3 - 5(-4) = 3 + 20 = 23 \\le 18$ (faux). La frontière $-3$ est bien vérifiée."
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Inéquation avec parenthèses et fractions",
              enonce: "Résoudre dans $\\mathbb{R}$ : $\\frac{x - 3}{2} - \\frac{2x - 1}{3} > 1$.",
              target: "Réduire les fractions, simplifier et exprimer l'intervalle de solution.",
              method: "Multiplier par 6 (positif, donc aucun changement de sens), développer, puis isoler $x$.",
              calculations: [
                "Multiplions par $6 > 0$ :",
                "$$6 \\cdot \\left(\\frac{x - 3}{2}\\right) - 6 \\cdot \\left(\\frac{2x - 1}{3}\\right) > 6 \\cdot 1$$",
                "$$3(x - 3) - 2(2x - 1) > 6$$",
                "Développons : $3x - 9 - 4x + 2 > 6$.",
                "Réduisons : $-x - 7 > 6$.",
                "Ajoutons 7 : $-x > 13$.",
                "Multiplions par $-1$ (changement de sens !) : $x < -13$."
              ],
              reasoning: "Multiplier par $-1$ renverse l'inégalité stricte de $>$ à $<$.",
              result: "$S = ]-\\infty, -13[$.",
              validation: "Pour $x = -14$ : $\\frac{-17}{2} - \\frac{-29}{3} = -8.5 + 9.67 = 1.17 > 1$, valide."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Système de deux inéquations du premier degré",
              enonce: "Résoudre dans $\\mathbb{R}$ le système d'inéquations suivant :<br>$$\\begin{cases} 2x - 5 < 3x + 1 \\\\ 4x + 3 \\le 2(x + 7) \\end{cases}$$",
              target: "Résoudre chaque inéquation séparément, puis déterminer l'intersection de leurs ensembles de solutions.",
              method: "Résoudre l'inéquation 1 $\\implies S_1$. Résoudre l'inéquation 2 $\\implies S_2$. L'ensemble solution globale est $S = S_1 \\cap S_2$.",
              calculations: [
                "Résolution de l'inéquation (1) :",
                "$2x - 5 < 3x + 1 \\iff 2x - 3x < 1 + 5 \\iff -x < 6$.",
                "En divisant par $-1$ (changement de sens) : $x > -6$.",
                "Donc $S_1 = ]-6, +\\infty[$.",
                "Résolution de l'inéquation (2) :",
                "$4x + 3 \\le 2x + 14 \\iff 4x - 2x \\le 14 - 3 \\iff 2x \\le 11 \\iff x \\le \\frac{11}{2} = 5.5$.",
                "Donc $S_2 = \\left]-\\infty, \\frac{11}{2}\\right]$.",
                "Intersection des deux intervalles :",
                "$$S = S_1 \\cap S_2 = ]-6, +\\infty[ \\; \\cap \\; \\left]-\\infty, \\frac{11}{2}\\right] = \\left]-6, \\frac{11}{2}\\right]$$"
              ],
              reasoning: "Un système exige la satisfaction simultanée de toutes ses inéquations, ce qui correspond à l'intersection des ensembles de solutions.",
              result: "$S = \\left]-6, \\frac{11}{2}\\right]$.",
              validation: "Sur la droite graduée, la zone commune commence strictement après $-6$ et s'arrête à $5.5$ inclus."
            }
          ],
          frequentErrors: [
            {
              error: "Oublier d'inverser le symbole d'inégalité lorsqu'on divise par un nombre négatif.",
              whyFalse: "C'est l'erreur la plus fréquente des étudiants. Diviser par $-3$ inverse l'ordre des réels.",
              howToAvoid: "Prends l'habitude visuelle d'entourer en rouge tout coefficient négatif devant $x$."
            },
            {
              error: "Mettre un crochet fermé sur un infini (ex: $[3, +\\infty]$).",
              whyFalse: "$+\\infty$ n'est pas un nombre réel, on ne peut jamais 'l'atteindre' ou l'inclure.",
              howToAvoid: "Les crochets aux infinis sont TOUJOURS ouverts : $]-\\infty, \\dots$ et $\\dots, +\\infty[$."
            }
          ],
          exercises: [
            {
              id: "exo-3-b1-1",
              level: "Facile",
              question: "Résoudre $-4x < 12$.",
              solution: "On divise par $-4 < 0$, donc le sens s'inverse : $x > \\frac{12}{-4} \\iff x > -3$. $S = ]-3, +\\infty[$."
            },
            {
              id: "exo-3-b1-2",
              level: "Facile",
              question: "Traduire en intervalle la double inégalité : $-2 \\le x < 7$.",
              solution: "Le réel $-2$ est inclus (crochet fermé) et $7$ est exclu (crochet ouvert) : $x \\in [-2, 7[$."
            },
            {
              id: "exo-3-b1-3",
              level: "Intermédiaire",
              question: "Résoudre dans $\\mathbb{R}$ : $2(3 - x) \\ge 5x + 20$.",
              solution: "$6 - 2x \\ge 5x + 20 \\iff -2x - 5x \\ge 20 - 6 \\iff -7x \\ge 14$. En divisant par $-7$ : $x \\le \\frac{14}{-7} \\iff x \\le -2$. $S = ]-\\infty, -2]$."
            },
            {
              id: "exo-3-b1-4",
              level: "Intermédiaire",
              question: "Résoudre le système : $\\begin{cases} 3x + 1 > 7 \\\\ 2x - 4 < 10 \\end{cases}$.",
              solution: "1ère : $3x > 6 \\iff x > 2 \\implies S_1 = ]2, +\\infty[$. 2ème : $2x < 14 \\iff x < 7 \\implies S_2 = ]-\\infty, 7[$. L'intersection donne $S = ]2, 7[$."
            },
            {
              id: "exo-3-b1-5",
              level: "Difficile",
              question: "Résoudre l'inéquation rationnelle $\\frac{2x - 4}{x + 1} \\ge 0$ à l'aide d'un tableau de signes.",
              solution: "Valeur d'annulation du numérateur : $2x - 4 = 0 \\iff x = 2$. Valeur interdite (dénominateur nul) : $x + 1 = 0 \\iff x = -1$. Signe du numérateur $2x-4$ : négatif avant 2, positif après. Signe du dénominateur $x+1$ : négatif avant $-1$, positif après. Par la règle des signes : positif sur $]-\\infty, -1[$ et sur $[2, +\\infty[$. En $x = -1$, la fraction n'est pas définie (double barre). En $x = 2$, elle vaut 0 (inclus). Donc $S = ]-\\infty, -1[ \\cup [2, +\\infty[$."
            },
            {
              id: "exo-3-b1-6",
              level: "Difficile",
              question: "Discuter selon le paramètre $m \\in \\mathbb{R}$ des solutions de l'inéquation $mx \\le 2$.",
              solution: "• Si $m > 0$ : on divise sans changer de sens $\\implies x \\le \\frac{2}{m}$, donc $S = \\left]-\\infty, \\frac{2}{m}\\right]$. • Si $m < 0$ : on divise en inversant le sens $\\implies x \\ge \\frac{2}{m}$, donc $S = \\left[\\frac{2}{m}, +\\infty\\right[$. • Si $m = 0$ : l'inéquation devient $0x \\le 2 \\iff 0 \\le 2$, ce qui est toujours vrai, donc $S = \\mathbb{R}$."
            }
          ],
          summary: "• Multiplication/division par un nombre négatif $\\implies$ inversion obligatoire du sens.<br>• Crochets : $[$ inclus, $]$ exclu. $-\\infty$ et $+\\infty$ toujours avec crochets ouverts.<br>• Système d'inéquations : résoudre séparément puis faire l'intersection $S = S_1 \\cap S_2$."
        }
      ]
    }
  ]
};


// --- js/data/chapter4.js ---
// Chapitre 4 : Équations et Inéquations du Second Degré
// Conforme au programme de Licence 1 Génie Informatique

const chapter4Data = {
  id: "chapitre-4",
  title: "Chapitre 4 : Équations et Inéquations du Second Degré",
  subtitle: "Forme canonique, discriminant Delta, factorisation, signe du trinôme et géométrie parabolique",
  icon: "fas fa-chart-line",
  description: "Maîtriser le calcul du discriminant, la décomposition en facteurs, le théorème de signe du trinôme, la résolution d'inéquations quadratiques et l'interprétation graphique de la parabole.",
  parts: [
    {
      id: "part-4-a",
      title: "Partie A : Forme Canonique, Discriminant et Résolution d'Équations",
      notions: [
        {
          id: "notion-4-a1",
          title: "Forme canonique, discriminant Delta et formules des racines",
          tag: "Équations quadratiques",
          definition: {
            formal: "Une **équation du second degré** à coefficients réels est une équation de la forme :<br>$$ax^2 + bx + c = 0 \\quad (a \\ne 0)$$<br>La **forme canonique** du trinôme $P(x) = ax^2 + bx + c$ est obtenue en complétant le carré :<br>$$P(x) = a\\left[ \\left(x + \\frac{b}{2a}\\right)^2 - \\frac{\\Delta}{4a^2} \\right]$$<br>où le nombre réel $\\Delta = b^2 - 4ac$ est appelé le **discriminant** du trinôme.<br>Le nombre de solutions réelles dépend strictement du signe de $\\Delta$ :<br>• Si $\\Delta > 0$ : l'équation admet **deux solutions réelles distinctes** :<br>$$x_1 = \\frac{-b - \\sqrt{\\Delta}}{2a} \\quad \\text{et} \\quad x_2 = \\frac{-b + \\sqrt{\\Delta}}{2a}$$<br>• Si $\\Delta = 0$ : l'équation admet **une solution réelle double** :<br>$$x_0 = -\\frac{b}{2a}$$<br>• Si $\\Delta < 0$ : l'équation n'admet **aucune solution réelle** ($S = \\emptyset$). (Elle admet deux solutions complexes conjuguées dans $\\mathbb{C}$).",
            simple: "L'équation du second degré est la reine des équations. Pour la résoudre, tu calcules d'abord la clé magique $\\Delta = b^2 - 4ac$. Si $\\Delta > 0$, il y a 2 réponses. Si $\\Delta = 0$, il y en a 1 seule. Si $\\Delta < 0$, il n'y a aucune solution dans les nombres réels (car on ne peut pas prendre la racine d'un nombre négatif)."
          },
          intuition: {
            meaning: "Géométriquement, les solutions réelles sont les points d'intersection entre la parabole d'équation $y = ax^2 + bx + c$ et l'axe des abscisses $(Ox)$. Si la parabole touche l'axe, il y a des solutions. Si elle flotte au-dessus ou en dessous sans le croiser, $\\Delta < 0$.",
            useCase: "Trajectoires de projectiles en physique et jeux vidéo, calculs d'optimisation (recherche de minimum/maximum), algorithmes de gradient descent.",
            howToRecognize: "Dès que l'expression contient un terme en $x^2$ avec coefficient non nul. Commence par tout passer à gauche pour obtenir la forme standard $ax^2 + bx + c = 0$."
          },
          formulas: [
            {
              latex: "\\Delta = b^2 - 4ac",
              explanation: "Formule du discriminant calculée à partir des 3 coefficients réels $a, b, c$.",
              conditions: "$a \\ne 0$.",
              examples: [
                "Pour $x^2 - 5x + 6 = 0$ : $a=1, b=-5, c=6 \\implies \\Delta = (-5)^2 - 4(1)(6) = 25 - 24 = 1 > 0$."
              ]
            },
            {
              latex: "x_{1, 2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}",
              explanation: "Formule des deux racines lorsque $\\Delta > 0$.",
              conditions: "$\\Delta > 0$ et $a \\ne 0$.",
              examples: [
                "Pour $\\Delta = 1$, $x_1 = \\frac{5 - 1}{2} = 2$ et $x_2 = \\frac{5 + 1}{2} = 3$."
              ]
            },
            {
              latex: "S = x_1 + x_2 = -\\frac{b}{a} \\quad \\text{et} \\quad P = x_1 x_2 = \\frac{c}{a}",
              explanation: "Relations de Viète : Somme $S$ et Produit $P$ des racines d'un trinôme.",
              conditions: "Le trinôme admet deux racines réelles ou complexes.",
              examples: [
                "Pour $x^2 - 5x + 6 = 0$ : $S = 2 + 3 = 5 = -(-5)/1$, et $P = 2 \\times 3 = 6 = 6/1$."
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Résolution complète d'une équation à deux racines distinctes",
              enonce: "Résoudre dans $\\mathbb{R}$ l'équation : $2x^2 - 7x + 3 = 0$.",
              target: "Identifier les coefficients, calculer $\\Delta$, et appliquer la formule des racines.",
              method: "Méthode du discriminant standard.",
              calculations: [
                "Identification des coefficients : $a = 2$, $b = -7$, $c = 3$.",
                "Calcul de $\\Delta$ :",
                "$$\\Delta = b^2 - 4ac = (-7)^2 - 4(2)(3) = 49 - 24 = 25$$",
                "Comme $\\Delta = 25 > 0$, l'équation admet deux solutions réelles distinctes.",
                "On a $\\sqrt{\\Delta} = \\sqrt{25} = 5$.",
                "Calcul de la première racine :",
                "$$x_1 = \\frac{-b - \\sqrt{\\Delta}}{2a} = \\frac{-(-7) - 5}{2(2)} = \\frac{7 - 5}{4} = \\frac{2}{4} = \\frac{1}{2}$$",
                "Calcul de la deuxième racine :",
                "$$x_2 = \\frac{-b + \\sqrt{\\Delta}}{2a} = \\frac{-(-7) + 5}{2(2)} = \\frac{7 + 5}{4} = \\frac{12}{4} = 3$$"
              ],
              reasoning: "Chaque racine découle de l'application rigoureuse de la formule quadratique.",
              result: "$S = \\left\\{ \\frac{1}{2}, 3 \\right\\}$.",
              validation: "Vérification avec la somme et le produit : $x_1 + x_2 = \\frac{1}{2} + 3 = \\frac{7}{2} = -\\frac{b}{a}$. Produit : $\\frac{1}{2} \\times 3 = \\frac{3}{2} = \\frac{c}{a}$. C'est parfaitement exact."
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Mise sous forme canonique sans formule parachutée",
              enonce: "Mettre le trinôme $P(x) = 3x^2 - 12x + 7$ sous forme canonique en détaillant chaque étape.",
              target: "Compléter le carré manuellement pour obtenir $a(x - \\alpha)^2 + \\beta$.",
              method: "1. Mettre le coefficient $a=3$ en facteur sur les termes en $x$. 2. Recomposer le début d'une identité remarquable $(x - d)^2$. 3. Rééquilibrer avec la constante.",
              calculations: [
                "Étape 1 : Factorisons 3 sur les termes en $x$ :",
                "$$P(x) = 3\\left( x^2 - 4x \\right) + 7$$",
                "Étape 2 : Reconnaissons le début de $(x - 2)^2$ :",
                "$(x - 2)^2 = x^2 - 4x + 4 \\implies x^2 - 4x = (x - 2)^2 - 4$.",
                "Étape 3 : Remplaçons dans l'expression :",
                "$$P(x) = 3\\left[ (x - 2)^2 - 4 \\right] + 7$$",
                "Étape 4 : Développons le facteur 3 :",
                "$$P(x) = 3(x - 2)^2 - 12 + 7 = 3(x - 2)^2 - 5$$"
              ],
              reasoning: "Cette forme permet de lire immédiatement le sommet de la parabole : $S(2, -5)$.",
              result: "La forme canonique est $P(x) = 3(x - 2)^2 - 5$.",
              validation: "Redéveloppons : $3(x^2 - 4x + 4) - 5 = 3x^2 - 12x + 12 - 5 = 3x^2 - 12x + 7$. L'expression initiale est retrouvée."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Équation du second degré avec paramètre et discussion du nombre de racines",
              enonce: "Soit l'équation en $x$ : $(m - 1)x^2 + 2mx + (m + 3) = 0$. Discuter du nombre de solutions réelles selon les valeurs du paramètre réel $m$.",
              target: "Gérer le cas de dégénérescence linéaire ($m=1$) et analyser le signe du discriminant dépendant de $m$.",
              method: "1. Traiter le cas où le terme de degré 2 disparaît ($m = 1$). 2. Pour $m \\ne 1$, calculer $\\Delta(m)$ et étudier son signe.",
              calculations: [
                "• Cas 1 : Si $m = 1$, l'équation n'est plus du second degré !",
                "Elle devient : $0x^2 + 2(1)x + (1 + 3) = 0 \\iff 2x + 4 = 0 \\iff x = -2$.",
                "Pour $m = 1$, il y a exactement une solution réelle unique : $x = -2$.",
                "• Cas 2 : Si $m \\ne 1$, l'équation est du second degré. Calculons le discriminant :",
                "$$\\Delta(m) = b^2 - 4ac = (2m)^2 - 4(m - 1)(m + 3)$$",
                "$$\\Delta(m) = 4m^2 - 4(m^2 + 3m - m - 3) = 4m^2 - 4(m^2 + 2m - 3)$$",
                "$$\\Delta(m) = 4m^2 - 4m^2 - 8m + 12 = -8m + 12$$",
                "Étudions le signe de $\\Delta(m) = -8m + 12$ :",
                "$-8m + 12 = 0 \\iff 8m = 12 \\iff m = \\frac{12}{8} = \\frac{3}{2}$.",
                "• Si $m < \\frac{3}{2}$ (et $m \\ne 1$) : $-8m + 12 > 0 \\implies \\Delta > 0 \\implies$ 2 solutions réelles distinctes.",
                "• Si $m = \\frac{3}{2}$ : $\\Delta = 0 \\implies$ 1 solution réelle double ($x_0 = -\\frac{2(3/2)}{2(3/2 - 1)} = -3$).",
                "• Si $m > \\frac{3}{2}$ : $\\Delta < 0 \\implies$ aucune solution réelle."
              ],
              reasoning: "Une discussion exhaustive examine scrupuleusement la non-nullité du coefficient dominant avant d'interpréter le discriminant.",
              result: "• $m = 1$ : 1 racine ($x = -2$).<br>• $m < 1.5$ et $m \\ne 1$ : 2 racines réelles distinctes.<br>• $m = 1.5$ : 1 racine double.<br>• $m > 1.5$ : 0 racine réelle.",
              validation: "Le discriminant s'annule bien en $1.5$, marquant la transition de signe."
            }
          ],
          frequentErrors: [
            {
              error: "Oublier les parenthèses lors du calcul de $b^2$ quand $b$ est négatif : écrire $-5^2 = -25$ au lieu de $(-5)^2 = 25$.",
              whyFalse: "Un carré est toujours positif ou nul. Écrire $-25$ fausse complètement le calcul de $\\Delta$.",
              howToAvoid: "Mets TOUJOURS $b$ entre parenthèses dans la formule : $(b)^2 - 4(a)(c)$."
            },
            {
              error: "Oublier le facteur $2a$ au dénominateur : diviser seulement par 2 au lieu de $2a$.",
              whyFalse: "La formule est $\\frac{-b \\pm \\sqrt{\\Delta}}{2a}$, si $a = 3$, le diviseur est 6 et non 2.",
              howToAvoid: "Écris explicitement $2 \\times (a)$ au dénominateur avant de simplifier."
            }
          ],
          exercises: [
            {
              id: "exo-4-a1-1",
              level: "Facile",
              question: "Résoudre $x^2 - 9 = 0$.",
              solution: "On peut utiliser $\\Delta$ ou directement la factorisation : $(x - 3)(x + 3) = 0 \\iff x = 3$ ou $x = -3$. $S = \\{-3, 3\\}$."
            },
            {
              id: "exo-4-a1-2",
              level: "Facile",
              question: "Calculer $\\Delta$ pour $x^2 + 2x + 5 = 0$ et donner le nombre de solutions réelles.",
              solution: "$\\Delta = 2^2 - 4(1)(5) = 4 - 20 = -16 < 0$. Comme $\\Delta < 0$, il n'y a aucune solution réelle : $S = \\emptyset$."
            },
            {
              id: "exo-4-a1-3",
              level: "Intermédiaire",
              question: "Résoudre dans $\\mathbb{R}$ : $3x^2 - 6x + 3 = 0$.",
              solution: "Simplifions par 3 : $x^2 - 2x + 1 = 0 \\iff (x - 1)^2 = 0$. C'est une racine double : $x_0 = 1$. (Par $\\Delta$ : $\\Delta = (-6)^2 - 4(3)(3) = 36 - 36 = 0 \\implies x_0 = \\frac{6}{6} = 1$). $S = \\{1\\}$."
            },
            {
              id: "exo-4-a1-4",
              level: "Intermédiaire",
              question: "Trouver deux nombres dont la somme vaut $S = 13$ et le produit vaut $P = 36$.",
              solution: "Deux nombres de somme $S$ et de produit $P$ sont les solutions de l'équation $X^2 - SX + P = 0$, soit $X^2 - 13X + 36 = 0$. $\\Delta = 169 - 144 = 25 = 5^2$. Racines : $X_1 = \\frac{13 - 5}{2} = 4$ et $X_2 = \\frac{13 + 5}{2} = 9$. Les deux nombres sont donc 4 et 9."
            },
            {
              id: "exo-4-a1-5",
              level: "Difficile",
              question: "Résoudre l'équation $\\sqrt{2x + 3} = x$.",
              solution: "Condition d'existence : $2x + 3 \\ge 0 \\iff x \\ge -1.5$. De plus, comme une racine carrée est positive, le membre de droite impose $x \\ge 0$. Domaine de validité : $D = [0, +\\infty[$. Élevons au carré : $2x + 3 = x^2 \\iff x^2 - 2x - 3 = 0$. $\\Delta = 4 - 4(1)(-3) = 16 = 4^2$. Les solutions sont $x_1 = \\frac{2 - 4}{2} = -1$ et $x_2 = \\frac{2 + 4}{2} = 3$. Or $-1 \\notin [0, +\\infty[$ (en effet $\\sqrt{2(-1)+3} = \\sqrt{1} = 1 \\ne -1$). Seule la valeur 3 est valide. Donc $S = \\{3\\}$."
            },
            {
              id: "exo-4-a1-6",
              level: "Difficile",
              question: "Démontrer la formule canonique en partant de $ax^2 + bx + c$.",
              solution: "Comme $a \\ne 0$, factorisons par $a$ : $P(x) = a\\left(x^2 + \\frac{b}{a}x + \\frac{c}{a}\\right)$. Remarquons que $x^2 + \\frac{b}{a}x = \\left(x + \\frac{b}{2a}\\right)^2 - \\left(\\frac{b}{2a}\\right)^2 = \\left(x + \\frac{b}{2a}\\right)^2 - \\frac{b^2}{4a^2}$. Remplaçons dans l'expression : $P(x) = a\\left[ \\left(x + \\frac{b}{2a}\\right)^2 - \\frac{b^2}{4a^2} + \\frac{c}{a} \\right]$. Mettons au même dénominateur $4a^2$ : $-\\frac{b^2}{4a^2} + \\frac{4ac}{4a^2} = -\\frac{b^2 - 4ac}{4a^2} = -\\frac{\\Delta}{4a^2}$. On obtient donc : $P(x) = a\\left[ \\left(x + \\frac{b}{2a}\\right)^2 - \\frac{\\Delta}{4a^2} \\right]$. La formule est démontrée."
            }
          ],
          summary: "• $ax^2 + bx + c = 0$ avec $\\Delta = b^2 - 4ac$.<br>• $\\Delta > 0 \\implies$ 2 racines $x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$.<br>• $\\Delta = 0 \\implies$ 1 racine double $x_0 = -\\frac{b}{2a}$.<br>• $\\Delta < 0 \\implies$ pas de racine réelle.<br>• Somme $S = -b/a$, Produit $P = c/a$."
        }
      ]
    },
    {
      id: "part-4-b",
      title: "Partie B : Signe du Trinôme, Inéquations et Parabole",
      notions: [
        {
          id: "notion-4-b1",
          title: "Théorème du signe du trinôme, tableau de signes et inéquations du second degré",
          tag: "Signe & Inéquations",
          definition: {
            formal: "Soit $P(x) = ax^2 + bx + c$ ($a \\ne 0$) et $\\Delta = b^2 - 4ac$.<br>**Théorème du signe du trinôme :**<br>• **Si $\\Delta < 0$ :** Le trinôme ne s'annule jamais et garde un signe constant pour tout $x \\in \\mathbb{R}$. Il est **toujours du signe de $a$**.<br>• **Si $\\Delta = 0$ :** Le trinôme s'annule en sa racine double $x_0 = -\\frac{b}{2a}$, et est **du signe de $a$ partout ailleurs**.<br>• **Si $\\Delta > 0$ :** En notant $x_1 < x_2$ les deux racines : le trinôme est **du signe de $a$ à l'extérieur des racines** ($]-\\infty, x_1[$ et $]x_2, +\\infty[$), et **du signe opposé de $a$ (signe de $-a$) à l'intérieur des racines** ($]x_1, x_2[$).",
            simple: "Règle d'or mnémotechnique : **'Le trinôme est du signe de $a$ à l'extérieur des racines !'**. Entre les deux racines, il prend le signe opposé de $a$. S'il n'y a pas de racine ($\\Delta < 0$), il est du signe de $a$ partout sans interruption."
          },
          intuition: {
            meaning: "Cette règle découle de la géométrie de la parabole. Si $a > 0$, la parabole est orientée vers le haut (comme un sourire) : ses branches montent vers $+\\infty$ sur les côtés (signe positif de $a$), et son creux plonge sous l'axe entre les racines (signe négatif).",
            useCase: "Optimisation sous contraintes, étude de convexité des fonctions de coût en Machine Learning, sécurité des structures mécaniques.",
            howToRecognize: "Dès qu'on demande de résoudre une inéquation du second degré ($ax^2 + bx + c \\ge 0$). Calcule $\\Delta$, trouve les racines, et dresse le **tableau de signes**."
          },
          formulas: [
            {
              latex: "P(x) = a(x - x_1)(x - x_2) \\quad (\\Delta > 0)",
              explanation: "Forme factorisée du trinôme permettant de justifier la règle des signes par produit de deux facteurs.",
              conditions: "$\\Delta > 0$.",
              examples: [
                "Si $a = 1$, racines 2 et 5 : $P(x) = (x - 2)(x - 5)$. Pour $x > 5$, les deux parenthèses sont positives $\\implies P(x) > 0$."
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Résolution d'une inéquation avec tableau de signes",
              enonce: "Résoudre dans $\\mathbb{R}$ l'inéquation : $x^2 - 3x - 4 \\le 0$.",
              target: "Calculer les racines, appliquer la règle du signe de $a$, et donner l'intervalle.",
              method: "1. Calculer $\\Delta$ et les racines. 2. Repérer le signe de $a$. 3. Déterminer la zone $\\le 0$.",
              calculations: [
                "Identification : $a = 1 > 0$, $b = -3$, $c = -4$.",
                "$\\Delta = (-3)^2 - 4(1)(-4) = 9 + 16 = 25 = 5^2 > 0$.",
                "Racines : $x_1 = \\frac{3 - 5}{2} = -1$ et $x_2 = \\frac{3 + 5}{2} = 4$.",
                "Signe de $a$ : ici $a = +1 > 0$.",
                "D'après la règle, le trinôme est du signe de $a$ (positif) à l'extérieur des racines, et du signe de $-a$ (négatif) à l'intérieur des racines.",
                "On cherche les $x$ tels que le trinôme soit $\\le 0$ (négatif ou nul), donc à l'intérieur des racines (avec les bornes incluses)."
              ],
              reasoning: "Entre $-1$ et $4$, la parabole est sous l'axe des abscisses.",
              result: "L'ensemble des solutions est l'intervalle fermé $S = [-1, 4]$.",
              validation: "Testons $x = 0 \\in [-1, 4]$ : $0^2 - 0 - 4 = -4 \\le 0$ (vrai). Testons $x = 5 \\notin S$ : $25 - 15 - 4 = 6 \\le 0$ (faux)."
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Inéquation avec coefficient $a$ négatif",
              enonce: "Résoudre dans $\\mathbb{R}$ : $-2x^2 + 5x - 2 > 0$.",
              target: "Bien gérer le signe négatif de $a = -2$.",
              method: "Méthode 1 : Appliquer directement le théorème avec $a = -2$. Méthode 2 : Multiplier par $-1$ pour rendre $a > 0$ en inversant l'inégalité.",
              calculations: [
                "Méthode standard : $a = -2 < 0$, $b = 5$, $c = -2$.",
                "$\\Delta = 5^2 - 4(-2)(-2) = 25 - 16 = 9 = 3^2 > 0$.",
                "Racines :",
                "$$x_1 = \\frac{-5 - 3}{2(-2)} = \\frac{-8}{-4} = 2$$",
                "$$x_2 = \\frac{-5 + 3}{2(-2)} = \\frac{-2}{-4} = \\frac{1}{2}$$",
                "Les racines ordonnées sont : $\\frac{1}{2} < 2$.",
                "Règle des signes : le trinôme est du signe de $a$ (négatif) à l'extérieur des racines, et du signe de $-a$ (positif) à l'intérieur.",
                "L'inéquation demande que l'expression soit strictement positive ($> 0$), c'est-à-dire du signe opposé de $a$, donc à l'intérieur des racines."
              ],
              reasoning: "La parabole étant orientée vers le bas ($a < 0$), son sommet est au-dessus de l'axe entre les deux racines.",
              result: "$S = \\left] \\frac{1}{2}, 2 \\right[$.",
              validation: "Testons $x = 1 \\in ]0.5, 2[$ : $-2(1)^2 + 5(1) - 2 = -2 + 5 - 2 = +1 > 0$ (validé)."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Inéquation rationnelle avec second degré et tableau de signes croisé",
              enonce: "Résoudre dans $\\mathbb{R}$ l'inéquation rationnelle :<br>$$\\frac{x^2 - x - 6}{2 - x} \\ge 0$$",
              target: "Étudier séparément le signe du numérateur quadratique et du dénominateur linéaire, puis fusionner dans un tableau de signes complet.",
              method: "1. Factoriser le numérateur. 2. Repérer la valeur interdite. 3. Dresser le tableau de signes avec toutes les lignes. 4. Conclure.",
              calculations: [
                "1. Numérateur : $N(x) = x^2 - x - 6$.",
                "$\\Delta = (-1)^2 - 4(1)(-6) = 1 + 24 = 25 = 5^2$.",
                "Racines : $x_1 = \\frac{1 - 5}{2} = -2$ et $x_2 = \\frac{1 + 5}{2} = 3$.",
                "$N(x)$ est positif à l'extérieur des racines ($]-\\infty, -2]$ et $[3, +\\infty[$) et négatif entre $[-2, 3]$.",
                "2. Dénominateur : $D(x) = 2 - x$. Valeur interdite : $2 - x = 0 \\iff x = 2$.",
                "$D(x) > 0$ pour $x < 2$, et $D(x) < 0$ pour $x > 2$.",
                "3. Analyse par intervalles :",
                "• Sur $]-\\infty, -2[$ : $N > 0$ et $D > 0 \\implies$ Quotient $> 0$.",
                "• En $x = -2$ : $N = 0$ et $D = 4 \\implies$ Quotient $= 0$ (inclus car $\\ge 0$).",
                "• Sur $]-2, 2[$ : $N < 0$ et $D > 0 \\implies$ Quotient $< 0$.",
                "• En $x = 2$ : Valeur interdite (double barre).",
                "• Sur $]2, 3[$ : $N < 0$ et $D < 0 \\implies$ Quotient $> 0$.",
                "• En $x = 3$ : $N = 0$ et $D = -1 \\implies$ Quotient $= 0$ (inclus).",
                "• Sur $]3, +\\infty[$ : $N > 0$ et $D < 0 \\implies$ Quotient $< 0$."
              ],
              reasoning: "L'assemblage des signes respecte la règle des signes pour les produits et quotients de facteurs élémentaires.",
              result: "$S = ]-\\infty, -2] \\cup ]2, 3]$.",
              validation: "La valeur interdite 2 est strictement exclue avec un crochet ouvert, tandis que $-2$ et $3$ sont inclus."
            }
          ],
          frequentErrors: [
            {
              error: "Croire que le signe d'un trinôme dépend du signe de $\\Delta$.",
              whyFalse: "$\\Delta$ indique le NOMBRE de racines. C'est le coefficient $a$ qui fixe le SIGNE du trinôme.",
              howToAvoid: "Rappelle-toi : si $\\Delta < 0$, le trinôme est du signe de $a$, pas du signe de $\\Delta$ !"
            },
            {
              error: "Multiplier les deux membres d'une inéquation par une expression contenant $x$ (ex: multiplier par $2 - x$) sans connaître son signe.",
              whyFalse: "Comme le signe de $2 - x$ varie selon $x$, on ne sait pas s'il faut inverser ou non le symbole !",
              howToAvoid: "Ne multiplie JAMAIS une inéquation par le dénominateur inconnu. Fais toujours passer tous les termes d'un côté et utilise un tableau de signes."
            }
          ],
          exercises: [
            {
              id: "exo-4-b1-1",
              level: "Facile",
              question: "Quel est le signe de $P(x) = 2x^2 + 3x + 5$ pour $x \\in \\mathbb{R}$ ?",
              solution: "$\\Delta = 3^2 - 4(2)(5) = 9 - 40 = -31 < 0$. Comme $\\Delta < 0$, $P(x)$ ne s'annule jamais et est du signe de $a = 2 > 0$ partout. Donc $P(x) > 0$ pour tout $x \\in \\mathbb{R}$."
            },
            {
              id: "exo-4-b1-2",
              level: "Facile",
              question: "Résoudre dans $\\mathbb{R}$ l'inéquation : $x^2 - 9 < 0$.",
              solution: "Les racines sont $-3$ et $3$. $a = 1 > 0$. Le trinôme est strictement négatif entre les racines. Donc $S = ]-3, 3[$."
            },
            {
              id: "exo-4-b1-3",
              level: "Intermédiaire",
              question: "Résoudre $2x^2 - 4x + 2 \\le 0$.",
              solution: "$2(x^2 - 2x + 1) \\le 0 \\iff 2(x - 1)^2 \\le 0$. Un carré réel étant toujours positif ou nul, $(x - 1)^2 \\le 0$ n'est possible que si $(x - 1)^2 = 0$, soit $x = 1$. L'ensemble des solutions est le singleton $S = \\{1\\}$."
            },
            {
              id: "exo-4-b1-4",
              level: "Intermédiaire",
              question: "Déterminer le domaine de définition de la fonction $f(x) = \\sqrt{6 - x - x^2}$.",
              solution: "La quantité sous la racine doit être positive ou nulle : $-x^2 - x + 6 \\ge 0$. $\\Delta = (-1)^2 - 4(-1)(6) = 1 + 24 = 25$. Racines : $x_1 = \\frac{1 - 5}{-2} = 2$ et $x_2 = \\frac{1 + 5}{-2} = -3$. Comme $a = -1 < 0$, le trinôme est positif entre les racines. Donc $D_f = [-3, 2]$."
            },
            {
              id: "exo-4-b1-5",
              level: "Difficile",
              question: "Trouver les valeurs de $m \\in \\mathbb{R}$ pour lesquelles l'inégalité $x^2 + 2mx + (m + 2) > 0$ est vérifiée pour tout réel $x$.",
              solution: "Le trinôme est de coefficient $a = 1 > 0$. Pour qu'il soit strictement positif sur $\\mathbb{R}$ tout entier, il ne doit jamais s'annuler ni toucher l'axe, ce qui impose que son discriminant soit strictement négatif : $\\Delta < 0$. $\\Delta = (2m)^2 - 4(1)(m + 2) = 4m^2 - 4m - 8 = 4(m^2 - m - 2)$. Étudions le signe de $m^2 - m - 2$ : racines évidentes $m_1 = -1$ et $m_2 = 2$. Ce second trinôme est strictement négatif entre ses racines. Donc $\\Delta < 0 \\iff m \\in ]-1, 2[$."
            },
            {
              id: "exo-4-b1-6",
              level: "Difficile",
              question: "Donner les coordonnées du sommet $S$ et l'équation de l'axe de symétrie de la parabole $y = -2x^2 + 8x - 3$.",
              solution: "Pour $y = ax^2 + bx + c$, l'abscisse du sommet est $x_S = -\\frac{b}{2a} = -\\frac{8}{2(-2)} = \\frac{-8}{-4} = 2$. L'axe de symétrie est la droite verticale d'équation $x = 2$. L'ordonnée du sommet est $y_S = f(2) = -2(2^2) + 8(2) - 3 = -8 + 16 - 3 = 5$. Le sommet est donc $S(2, 5)$."
            }
          ],
          summary: "• Signe du trinôme : du signe de $a$ à l'extérieur des racines, du signe opposé à l'intérieur.<br>• Si $\\Delta < 0$ : du signe de $a$ partout.<br>• Ne jamais multiplier une inéquation par une expression inconnue sans tableau de signes.<br>• Sommet de la parabole : $x_S = -\\frac{b}{2a}$."
        }
      ]
    }
  ]
};


// --- js/data/chapter5.js ---
// Chapitre 5 : Matrices, Définition et Opérations
// Conforme au programme de Licence 1 Génie Informatique

const chapter5Data = {
  id: "chapitre-5",
  title: "Chapitre 5 : Matrices, Définition et Opérations",
  subtitle: "Algèbre matricielle, produit de matrices, transposition, déterminants et inversion 2x2",
  icon: "fas fa-th",
  description: "Comprendre les tableaux de nombres à deux dimensions, maîtriser le produit matriciel 'ligne par colonne', le calcul de déterminant et l'inversion des matrices 2x2.",
  parts: [
    {
      id: "part-5-a",
      title: "Partie A : Définition, Types de Matrices et Opérations Linéaires",
      notions: [
        {
          id: "notion-5-a1",
          title: "Définition, dimensions, types usuels et opérations linéaires (+, -, scalaire)",
          tag: "Bases des matrices",
          definition: {
            formal: "Une **matrice** $A$ de dimension (ou taille, ou ordre) $n \\times p$ à coefficients dans $\\mathbb{K}$ (où $\\mathbb{K} = \\mathbb{R}$ ou $\\mathbb{C}$) est un tableau rectangulaire de nombres disposés en $n$ lignes et $p$ colonnes :<br>$$A = (a_{i, j})_{\\substack{1 \\le i \\le n \\\\ 1 \\le j \\le p}} = \\begin{pmatrix} a_{1,1} & a_{1,2} & \\cdots & a_{1,p} \\\\ a_{2,1} & a_{2,2} & \\cdots & a_{2,p} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ a_{n,1} & a_{n,2} & \\cdots & a_{n,p} \\end{pmatrix}$$<br>où $a_{i, j}$ désigne le coefficient situé à la $i$-ième ligne et $j$-ième colonne. L'ensemble de ces matrices est noté $\\mathcal{M}_{n, p}(\\mathbb{K})$.<br>• Deux matrices $A$ et $B$ sont **égales** si et seulement si elles ont la même dimension et tous leurs coefficients respectifs sont égaux : $a_{i, j} = b_{i, j}$.<br>• **Addition** : Pour $A, B \\in \\mathcal{M}_{n, p}$, $A + B = (a_{i, j} + b_{i, j})$.<br>• **Multiplication par un scalaire** : Pour $\\lambda \\in \\mathbb{K}$, $\\lambda A = (\\lambda a_{i, j})$.",
            simple: "Une matrice est exactement l'équivalent d'un tableau à deux dimensions en programmation (un `array[n][p]` ou `matrix[row][col]`). Pour additionner deux matrices ou les soustraire, elles doivent impérativement avoir la même taille, et on effectue l'opération case par case. Pour multiplier par un nombre, on multiplie chaque case par ce nombre."
          },
          intuition: {
            meaning: "En informatique, les matrices sont absolument omniprésentes : pixels d'une image bitmap, matrices de transformation 3D (rotation, translation, zoom dans les jeux vidéo), matrices d'adjacence pour représenter des graphes et des réseaux, et réseaux de neurones profonds.",
            useCase: "Graphismes 3D (OpenGL, Vulkan), traitement d'images (filtres convolutionnels), bases de données vectorielles, algorithmes de PageRank de Google.",
            howToRecognize: "Règle mnémotechnique pour la dimension : **Ligne par Colonne (RC = 'Row, Column')**. Une matrice $2 \\times 3$ possède 2 étages (lignes) et 3 piliers (colonnes)."
          },
          formulas: [
            {
              latex: "A + B = (a_{i, j} + b_{i, j}) \\quad \\text{et} \\quad \\lambda A = (\\lambda a_{i, j})",
              explanation: "Opérations composante par composante (linéaires).",
              conditions: "L'addition n'est possible QUE si les deux matrices ont strictement la même dimension $n \\times p$.",
              examples: [
                "$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} + \\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix} = \\begin{pmatrix} 6 & 8 \\\\ 10 & 12 \\end{pmatrix}$",
                "$3 \\cdot \\begin{pmatrix} 2 & -1 \\\\ 0 & 4 \\end{pmatrix} = \\begin{pmatrix} 6 & -3 \\\\ 0 & 12 \\end{pmatrix}$"
              ]
            },
            {
              latex: "I_n = \\begin{pmatrix} 1 & 0 & \\cdots & 0 \\\\ 0 & 1 & \\cdots & 0 \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ 0 & 0 & \\cdots & 1 \\end{pmatrix}",
              explanation: "Matrice identité d'ordre $n$ : des 1 sur la diagonale principale et des 0 partout ailleurs. Elle joue le rôle du nombre 1 pour la multiplication matricielle.",
              conditions: "Matrice carrée ($n = p$).",
              examples: [
                "$I_2 = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$"
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Combinaison linéaire simple de matrices",
              enonce: "Soient $A = \\begin{pmatrix} 2 & -1 \\\\ 4 & 3 \\end{pmatrix}$ et $B = \\begin{pmatrix} 1 & 5 \\\\ -2 & 0 \\end{pmatrix}$. Calculer la matrice $C = 2A - 3B$.",
              target: "Multiplier par les scalaires puis soustraire les coefficients correspondants.",
              method: "Calculer $2A$, calculer $3B$, puis soustraire terme à terme.",
              calculations: [
                "Calcul de $2A$ :",
                "$$2A = \\begin{pmatrix} 2(2) & 2(-1) \\\\ 2(4) & 2(3) \\end{pmatrix} = \\begin{pmatrix} 4 & -2 \\\\ 8 & 6 \\end{pmatrix}$$",
                "Calcul de $3B$ :",
                "$$3B = \\begin{pmatrix} 3(1) & 3(5) \\\\ 3(-2) & 3(0) \\end{pmatrix} = \\begin{pmatrix} 3 & 15 \\\\ -6 & 0 \\end{pmatrix}$$",
                "Soustraction terme à terme :",
                "$$C = \\begin{pmatrix} 4 - 3 & -2 - 15 \\\\ 8 - (-6) & 6 - 0 \\end{pmatrix} = \\begin{pmatrix} 1 & -17 \\\\ 14 & 6 \\end{pmatrix}$$"
              ],
              reasoning: "Chaque cellule est calculée indépendamment selon la formule $c_{i,j} = 2a_{i,j} - 3b_{i,j}$.",
              result: "$C = \\begin{pmatrix} 1 & -17 \\\\ 14 & 6 \\end{pmatrix}$.",
              validation: "Vérifions la position $(2, 1)$ : $2(4) - 3(-2) = 8 + 6 = 14$."
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Équation matricielle à inconnue $X$",
              enonce: "Déterminer la matrice $X \\in \\mathcal{M}_{2, 2}(\\mathbb{R})$ vérifiant : $3X + \\begin{pmatrix} 1 & 4 \\\\ -2 & 7 \\end{pmatrix} = \\begin{pmatrix} 7 & -5 \\\\ 4 & 1 \\end{pmatrix}$.",
              target: "Isoler la matrice $X$ comme dans une équation algébrique linéaire.",
              method: "Soustraire la matrice constante puis multiplier par $\\frac{1}{3}$.",
              calculations: [
                "Soustrayons la matrice constante des deux côtés :",
                "$$3X = \\begin{pmatrix} 7 & -5 \\\\ 4 & 1 \\end{pmatrix} - \\begin{pmatrix} 1 & 4 \\\\ -2 & 7 \\end{pmatrix}$$",
                "$$3X = \\begin{pmatrix} 7 - 1 & -5 - 4 \\\\ 4 - (-2) & 1 - 7 \\end{pmatrix} = \\begin{pmatrix} 6 & -9 \\\\ 6 & -6 \\end{pmatrix}$$",
                "Multiplions par le scalaire $\\frac{1}{3}$ :",
                "$$X = \\frac{1}{3} \\begin{pmatrix} 6 & -9 \\\\ 6 & -6 \\end{pmatrix} = \\begin{pmatrix} 2 & -3 \\\\ 2 & -2 \\end{pmatrix}$$"
              ],
              reasoning: "L'espace vectoriel $\\mathcal{M}_{n, p}(\\mathbb{R})$ obéit aux mêmes règles de calcul vectoriel que $\\mathbb{R}^k$.",
              result: "$X = \\begin{pmatrix} 2 & -3 \\\\ 2 & -2 \\end{pmatrix}$.",
              validation: "Testons $3X + M$ : $3\\begin{pmatrix} 2 & -3 \\\\ 2 & -2 \\end{pmatrix} + \\begin{pmatrix} 1 & 4 \\\\ -2 & 7 \\end{pmatrix} = \\begin{pmatrix} 6+1 & -9+4 \\\\ 6-2 & -6+7 \\end{pmatrix} = \\begin{pmatrix} 7 & -5 \\\\ 4 & 1 \\end{pmatrix}$."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Dimension de l'espace vectoriel des matrices symétriques",
              enonce: "Une matrice carrée $A \\in \\mathcal{M}_n(\\mathbb{R})$ est dite **symétrique** si $A^T = A$ (c'est-à-dire $\\forall i, j, a_{i,j} = a_{j,i}$). Déterminer le nombre minimal de coefficients indépendants nécessaires pour définir une matrice symétrique d'ordre $n$.",
              target: "Calculer la dimension du sous-espace vectoriel $\\mathcal{S}_n(\\mathbb{R})$.",
              method: "Compter les coefficients sur la diagonale principale puis dans le triangle supérieur.",
              calculations: [
                "Une matrice d'ordre $n$ possède au total $n^2$ coefficients.",
                "La diagonale principale contient exactement $n$ coefficients ($a_{1,1}, a_{2,2}, \\dots, a_{n,n}$). Ces coefficients peuvent être choisis librement.",
                "En dehors de la diagonale, il reste $n^2 - n$ coefficients, séparés en deux moitiés symétriques : le triangle supérieur ($j > i$) et le triangle inférieur ($i > j$).",
                "Chaque moitié contient $\\frac{n^2 - n}{2}$ coefficients.",
                "Puisque la condition de symétrie impose $a_{j,i} = a_{i,j}$, les coefficients du triangle inférieur sont totalement déterminés dès que ceux du triangle supérieur sont fixés.",
                "Le nombre total de paramètres libres est donc :",
                "$$n + \\frac{n^2 - n}{2} = \\frac{2n + n^2 - n}{2} = \\frac{n^2 + n}{2} = \\frac{n(n + 1)}{2}$$"
              ],
              reasoning: "Ce résultat correspond exactement au nombre de termes de la somme arithmétique $1 + 2 + \\dots + n$.",
              result: "Une matrice symétrique d'ordre $n$ est déterminée par $\\frac{n(n+1)}{2}$ coefficients indépendants (sa dimension est $\\dim \\mathcal{S}_n = \\frac{n(n+1)}{2}$).",
              validation: "Pour $n = 2$ : $\\frac{2(3)}{2} = 3$ coefficients ($a, b, c$ pour $\\begin{pmatrix} a & b \\\\ b & c \\end{pmatrix}$). La formule est vérifiée."
            }
          ],
          frequentErrors: [
            {
              error: "Vouloir additionner deux matrices de dimensions incompatibles (ex: additionner une matrice $2 \\times 3$ et une matrice $3 \\times 2$).",
              whyFalse: "L'addition matricielle n'est définie QUE pour des matrices ayant rigoureusement le même nombre de lignes ET le même nombre de colonnes.",
              howToAvoid: "Vérifie toujours les dimensions avant d'effectuer une addition ou une soustraction."
            }
          ],
          exercises: [
            {
              id: "exo-5-a1-1",
              level: "Facile",
              question: "Quelle est la dimension de la matrice $M = \\begin{pmatrix} 1 & 4 & -2 \\\\ 3 & 0 & 5 \\end{pmatrix}$ ?",
              solution: "Elle possède 2 lignes et 3 colonnes. Sa dimension est donc $2 \\times 3$."
            },
            {
              id: "exo-5-a1-2",
              level: "Facile",
              question: "Calculer $A + B$ avec $A = \\begin{pmatrix} 3 & -1 \\\\ 2 & 4 \\end{pmatrix}$ et $B = \\begin{pmatrix} -3 & 1 \\\\ -2 & -4 \\end{pmatrix}$. Que remarque-t-on ?",
              solution: "$A + B = \\begin{pmatrix} 3-3 & -1+1 \\\\ 2-2 & 4-4 \\end{pmatrix} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix} = O_2$. La matrice $B$ est l'opposée de $A$ ($B = -A$)."
            },
            {
              id: "exo-5-a1-3",
              level: "Intermédiaire",
              question: "Déterminer $x$ et $y$ pour que $\\begin{pmatrix} 2x + 1 & 4 \\\\ -3 & y - 2 \\end{pmatrix} = \\begin{pmatrix} 7 & 4 \\\\ -3 & 5 \\end{pmatrix}$.",
              solution: "Par égalité des coefficients : $2x + 1 = 7 \\iff 2x = 6 \\iff x = 3$. Et $y - 2 = 5 \\iff y = 7$. Donc $x = 3$ et $y = 7$."
            },
            {
              id: "exo-5-a1-4",
              level: "Intermédiaire",
              question: "Donner la matrice transposée $A^T$ de la matrice $A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{pmatrix}$.",
              solution: "La transposée échange les lignes et les colonnes. Comme $A$ est de taille $2 \\times 3$, $A^T$ sera de taille $3 \\times 2$ : $A^T = \\begin{pmatrix} 1 & 4 \\\\ 2 & 5 \\\\ 3 & 6 \\end{pmatrix}$."
            },
            {
              id: "exo-5-a1-5",
              level: "Difficile",
              question: "Une matrice antisymétrique vérifie $A^T = -A$. Que valent obligatoirement les éléments diagonaux $a_{i,i}$ d'une matrice antisymétrique ?",
              solution: "Par définition, pour tout coefficient, $a_{j,i} = -a_{i,j}$. Pour un élément diagonal où $i = j$, cela donne $a_{i,i} = -a_{i,i} \\iff 2a_{i,i} = 0 \\iff a_{i,i} = 0$. Tous les éléments de la diagonale principale d'une matrice antisymétrique sont obligatoirement nuls."
            },
            {
              id: "exo-5-a1-6",
              level: "Difficile",
              question: "Démontrer que toute matrice carrée $M \\in \\mathcal{M}_n(\\mathbb{R})$ se décompose de manière unique sous la forme $M = S + A$, où $S$ est symétrique et $A$ est antisymétrique.",
              solution: "Posons $S = \\frac{M + M^T}{2}$ et $A = \\frac{M - M^T}{2}$. Vérifions : $S + A = \\frac{M + M^T + M - M^T}{2} = \\frac{2M}{2} = M$. De plus, $S^T = \\frac{(M + M^T)^T}{2} = \\frac{M^T + M}{2} = S$ (donc $S$ est symétrique). Et $A^T = \\frac{(M - M^T)^T}{2} = \\frac{M^T - M}{2} = -\\frac{M - M^T}{2} = -A$ (donc $A$ est antisymétrique). L'unicité découle du fait que le seul élément à la fois symétrique et antisymétrique est la matrice nulle ($X^T = X = -X \\implies X = O_n$)."
            }
          ],
          summary: "• Matrice $n \\times p$ = $n$ lignes et $p$ colonnes.<br>• Addition et soustraction terme à terme (uniquement si dimensions identiques).<br>• Multiplication par un scalaire : $\\lambda A$.<br>• Transposée $A^T$ : échange des lignes et colonnes ($a_{i,j} \\leftrightarrow a_{j,i}$)."
        }
      ]
    },
    {
      id: "part-5-b",
      title: "Partie B : Produit Matriciel, Déterminant et Inverse 2x2",
      notions: [
        {
          id: "notion-5-b1",
          title: "Produit de matrices, déterminant 2x2 et calcul de la matrice inverse",
          tag: "Produit & Inversion",
          definition: {
            formal: "Soient deux matrices $A \\in \\mathcal{M}_{n, p}(\\mathbb{K})$ et $B \\in \\mathcal{M}_{p, m}(\\mathbb{K})$. Le **produit matriciel** $C = AB$ est la matrice de dimension $n \\times m$ dont le coefficient d'indice $(i, j)$ est donné par la formule :<br>$$c_{i, j} = \\sum_{k=1}^p a_{i, k} b_{k, j} = a_{i, 1}b_{1, j} + a_{i, 2}b_{2, j} + \\dots + a_{i, p}b_{p, j}$$<br>**Condition de compatibilité :** Le produit $AB$ n'est possible que si le **nombre de colonnes de $A$** est égal au **nombre de lignes de $B$** ($p$).<br>**Attention :** Le produit matriciel n'est **PAS commutatif** en général ($AB \\ne BA$).<br>Pour une matrice carrée $2 \\times 2$, $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, son **déterminant** est le réel :<br>$$\\det(A) = ad - bc$$<br>La matrice $A$ est **inversible** si et seulement si $\\det(A) \\ne 0$. Son inverse est alors donnée par :<br>$$A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$",
            simple: "Multiplier deux matrices n'est PAS multiplier les cases entre elles ! On applique la méthode **'Ligne par Colonne'** : on prend la ligne de la première matrice, on la fait pivoter et on la superpose sur la colonne de la deuxième en multipliant terme à terme et en sommant. Pour inverser une matrice 2x2 : on calcule $ad - bc$. Si ce n'est pas zéro, on permute les éléments de la diagonale ($a$ et $d$), on change les signes des deux autres ($-b$ et $-c$), et on divise tout par le déterminant."
          },
          intuition: {
            meaning: "Multiplier des matrices correspond à composer des transformations linéaires géométriques (par exemple, faire une rotation puis un agrandissement). C'est pourquoi l'ordre est capital : tourner puis déplacer ne donne pas le même résultat que déplacer puis tourner !",
            useCase: "Moteurs de rendu 3D (multiplication de matrices MVP : Model-View-Projection), résolution de systèmes linéaires $AX = B \\implies X = A^{-1}B$, réseaux de neurones (couches denses $Y = WX + b$).",
            howToRecognize: "Dès que tu as un produit $AB$, trace mentalement un doigt qui glisse horizontalement sur la ligne de $A$, pendant qu'un autre doigt glisse verticalement sur la colonne de $B$."
          },
          formulas: [
            {
              latex: "C_{n, m} = A_{n, p} \\times B_{p, m}",
              explanation: "Règle des dimensions : les dimensions intérieures ($p$) doivent concorder, et les dimensions extérieures ($n, m$) donnent la taille du résultat.",
              conditions: "Colonnes de $A$ = Lignes de $B$.",
              examples: [
                "$(2 \\times 3) \\times (3 \\times 4) = (2 \\times 4)$"
              ]
            },
            {
              latex: "A^{-1} = \\frac{1}{\\det(A)} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix} \\quad \\text{avec } \\det(A) = ad - bc \\ne 0",
              explanation: "Formule explicite de l'inverse d'une matrice $2 \\times 2$.",
              conditions: "$ad - bc \\ne 0$.",
              examples: [
                "Pour $A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}$ : $\\det(A) = 2(3) - 1(5) = 6 - 5 = 1$. L'inverse est $A^{-1} = \\frac{1}{1} \\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix} = \\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$."
              ]
            },
            {
              latex: "(AB)^T = B^T A^T \\quad \\text{et} \\quad (AB)^{-1} = B^{-1} A^{-1}",
              explanation: "Inversion de l'ordre lors de la transposition et de l'inversion d'un produit.",
              conditions: "$A$ et $B$ inversibles pour la seconde.",
              examples: [
                "Comme pour la composition des fonctions, l'ordre s'inverse !"
              ]
            }
          ],
          examples: [
            {
              level: "Niveau 1 : Découverte",
              title: "Calcul complet d'un produit matriciel $2 \\times 2$",
              enonce: "Calculer le produit $C = AB$ où $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ et $B = \\begin{pmatrix} 2 & 0 \\\\ 1 & 3 \\end{pmatrix}$.",
              target: "Appliquer rigoureusement la règle ligne par colonne sur les 4 coefficients.",
              method: "Calculer chaque coefficient $c_{i,j} = \\text{ligne } i \\times \\text{colonne } j$.",
              calculations: [
                "• Ligne 1 de $A$ $\\times$ Colonne 1 de $B$ :",
                "$$c_{1,1} = (1)(2) + (2)(1) = 2 + 2 = 4$$",
                "• Ligne 1 de $A$ $\\times$ Colonne 2 de $B$ :",
                "$$c_{1,2} = (1)(0) + (2)(3) = 0 + 6 = 6$$",
                "• Ligne 2 de $A$ $\\times$ Colonne 1 de $B$ :",
                "$$c_{2,1} = (3)(2) + (4)(1) = 6 + 4 = 10$$",
                "• Ligne 2 de $A$ $\\times$ Colonne 2 de $B$ :",
                "$$c_{2,2} = (3)(0) + (4)(3) = 0 + 12 = 12$$"
              ],
              reasoning: "Chaque cellule est le produit scalaire d'un vecteur ligne par un vecteur colonne.",
              result: "$AB = \\begin{pmatrix} 4 & 6 \\\\ 10 & 12 \\end{pmatrix}$.",
              validation: "Calculons $BA$ pour vérifier la non-commutativité : $BA = \\begin{pmatrix} 2 & 0 \\\\ 1 & 3 \\end{pmatrix} \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} = \\begin{pmatrix} 2 & 4 \\\\ 10 & 14 \\end{pmatrix}$. On constate que $AB \\ne BA$ !"
            },
            {
              level: "Niveau 2 : Intermédiaire",
              title: "Calcul du déterminant et de l'inverse d'une matrice $2 \\times 2$",
              enonce: "Soit $A = \\begin{pmatrix} 3 & 2 \\\\ 4 & 3 \\end{pmatrix}$. 1) Justifier que $A$ est inversible. 2) Calculer sa matrice inverse $A^{-1}$. 3) Vérifier que $A A^{-1} = I_2$.",
              target: "Appliquer la formule de l'inverse 2x2 et vérifier par le produit.",
              method: "Calculer $\\det(A) = ad - bc$, appliquer la permutation et les signes opposés, puis multiplier par $A$.",
              calculations: [
                "1. Calcul du déterminant :",
                "$$\\det(A) = (3)(3) - (2)(4) = 9 - 8 = 1$$",
                "Comme $\\det(A) = 1 \\ne 0$, la matrice $A$ est inversible.",
                "2. Calcul de l'inverse :",
                "On applique la formule $A^{-1} = \\frac{1}{\\det(A)} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$ :",
                "$$A^{-1} = \\frac{1}{1} \\begin{pmatrix} 3 & -2 \\\\ -4 & 3 \\end{pmatrix} = \\begin{pmatrix} 3 & -2 \\\\ -4 & 3 \\end{pmatrix}$$",
                "3. Vérification du produit $A A^{-1}$ :",
                "$$A A^{-1} = \\begin{pmatrix} 3 & 2 \\\\ 4 & 3 \\end{pmatrix} \\begin{pmatrix} 3 & -2 \\\\ -4 & 3 \\end{pmatrix}$$",
                "• L1C1 : $(3)(3) + (2)(-4) = 9 - 8 = 1$",
                "• L1C2 : $(3)(-2) + (2)(3) = -6 + 6 = 0$",
                "• L2C1 : $(4)(3) + (3)(-4) = 12 - 12 = 0$",
                "• L2C2 : $(4)(-2) + (3)(3) = -8 + 9 = 1$"
              ],
              reasoning: "Le produit donne exactement la matrice identité $I_2$, confirmant la validité de l'inversion.",
              result: "$A^{-1} = \\begin{pmatrix} 3 & -2 \\\\ -4 & 3 \\end{pmatrix}$ et $A A^{-1} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = I_2$.",
              validation: "Le test $A^{-1}A$ redonne également $I_2$ car une matrice inverse est inverse à gauche et à droite."
            },
            {
              level: "Niveau 3 : Universitaire",
              title: "Résolution matricielle d'un système linéaire $2 \\times 2$",
              enonce: "Résoudre le système linéaire suivant par inversion de matrice :<br>$$\\begin{cases} 3x + 2y = 8 \\\\ 4x + 3y = 11 \\end{cases}$$",
              target: "Traduire le système sous forme matricielle $AX = B$ et résoudre via $X = A^{-1}B$.",
              method: "1. Écrire la matrice des coefficients $A$, le vecteur inconnu $X$ et le vecteur second membre $B$. 2. Multiplier par $A^{-1}$ à gauche.",
              calculations: [
                "Écriture matricielle :",
                "$$\\begin{pmatrix} 3 & 2 \\\\ 4 & 3 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 8 \\\\ 11 \\end{pmatrix}$$",
                "Posons $A = \\begin{pmatrix} 3 & 2 \\\\ 4 & 3 \\end{pmatrix}$, $X = \\begin{pmatrix} x \\\\ y \\end{pmatrix}$, $B = \\begin{pmatrix} 8 \\\\ 11 \\end{pmatrix}$.",
                "D'après l'exemple précédent, $A$ est inversible et $A^{-1} = \\begin{pmatrix} 3 & -2 \\\\ -4 & 3 \\end{pmatrix}$.",
                "Multiplions à gauche par $A^{-1}$ :",
                "$$A^{-1}(AX) = A^{-1}B \\implies I_2 X = A^{-1}B \\implies X = A^{-1}B$$",
                "Calculons le produit $A^{-1}B$ :",
                "$$X = \\begin{pmatrix} 3 & -2 \\\\ -4 & 3 \\end{pmatrix} \\begin{pmatrix} 8 \\\\ 11 \\end{pmatrix} = \\begin{pmatrix} 3(8) + (-2)(11) \\\\ (-4)(8) + (3)(11) \\end{pmatrix}$$",
                "$$X = \\begin{pmatrix} 24 - 22 \\\\ -32 + 33 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$$"
              ],
              reasoning: "L'inversion matricielle résout en une seule multiplication vectorielle l'ensemble complet des inconnues du système.",
              result: "La solution unique du système est le couple $(x, y) = (2, 1)$.",
              validation: "Vérifions dans les équations : $3(2) + 2(1) = 6 + 2 = 8$ (exact) et $4(2) + 3(1) = 8 + 3 = 11$ (exact)."
            }
          ],
          frequentErrors: [
            {
              error: "Penser que la multiplication matricielle est commutative : écrire $AB = BA$.",
              whyFalse: "C'est faux dans 99% des cas. De plus, si $A$ est $2 \\times 3$ et $B$ est $3 \\times 4$, $AB$ existe mais $BA$ n'a même pas de sens !",
              howToAvoid: "Fais très attention à l'ordre d'écriture : multiplier 'à gauche' n'est pas la même chose que multiplier 'à droite'."
            },
            {
              error: "Oublier d'inverser les signes des coefficients non-diagonaux lors de l'inversion 2x2.",
              whyFalse: "La formule exige que $b$ devienne $-b$ et $c$ devienne $-c$.",
              howToAvoid: "Retiens le schéma mental : la diagonale principale permute $(a \\leftrightarrow d)$, la diagonale secondaire change de signes ($-b, -c$)."
            }
          ],
          exercises: [
            {
              id: "exo-5-b1-1",
              level: "Facile",
              question: "Calculer le déterminant de $M = \\begin{pmatrix} 4 & 1 \\\\ 3 & 2 \\end{pmatrix}$. La matrice est-elle inversible ?",
              solution: "$\\det(M) = (4)(2) - (1)(3) = 8 - 3 = 5$. Comme $\\det(M) = 5 \\ne 0$, $M$ est bien inversible."
            },
            {
              id: "exo-5-b1-2",
              level: "Facile",
              question: "Soit $A$ de dimension $3 \\times 2$ et $B$ de dimension $2 \\times 5$. Le produit $AB$ est-il possible ? Si oui, quelle est sa dimension ?",
              solution: "Le nombre de colonnes de $A$ (2) est égal au nombre de lignes de $B$ (2), donc le produit $AB$ est possible. Sa dimension est $3 \\times 5$."
            },
            {
              id: "exo-5-b1-3",
              level: "Intermédiaire",
              question: "Inverser la matrice $A = \\begin{pmatrix} 5 & 3 \\\\ 3 & 2 \\end{pmatrix}$.",
              solution: "$\\det(A) = 5(2) - 3(3) = 10 - 9 = 1$. L'inverse est donc $A^{-1} = \\frac{1}{1} \\begin{pmatrix} 2 & -3 \\\\ -3 & 5 \\end{pmatrix} = \\begin{pmatrix} 2 & -3 \\\\ -3 & 5 \\end{pmatrix}$."
            },
            {
              id: "exo-5-b1-4",
              level: "Intermédiaire",
              question: "Soit $A = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$. Calculer $A^2$ et $A^3$. Conjecturer l'expression de $A^n$.",
              solution: "$A^2 = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$. $A^3 = A^2 A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 1 & 3 \\\\ 0 & 1 \\end{pmatrix}$. On conjecture que pour tout $n \\in \\mathbb{N}^*$, $A^n = \\begin{pmatrix} 1 & n \\\\ 0 & 1 \\end{pmatrix}$, ce qui se prouve immédiatement par récurrence."
            },
            {
              id: "exo-5-b1-5",
              level: "Difficile",
              question: "Donner un exemple de deux matrices non nulles $A, B \\in \\mathcal{M}_2(\\mathbb{R})$ telles que $AB = O_2$ (diviseurs de zéro).",
              solution: "Choisissons $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix} \\ne O_2$ et $B = \\begin{pmatrix} 0 & 0 \\\\ 0 & 1 \\end{pmatrix} \\ne O_2$. Calculons leur produit : $AB = \\begin{pmatrix} (1)(0)+(0)(0) & (1)(0)+(0)(1) \\\\ (0)(0)+(0)(0) & (0)(0)+(0)(1) \\end{pmatrix} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix} = O_2$. Remarque capitale : en calcul matriciel, un produit peut être nul sans qu'aucune des matrices ne soit nulle !"
            },
            {
              id: "exo-5-b1-6",
              level: "Difficile",
              question: "Démontrer que si $A$ et $B$ sont deux matrices carrées inversibles de même ordre, alors $AB$ est inversible et $(AB)^{-1} = B^{-1} A^{-1}$.",
              solution: "Multiplions $AB$ par la matrice candidate $B^{-1} A^{-1}$ à droite : $(AB)(B^{-1} A^{-1}) = A(B B^{-1})A^{-1} = A(I_n)A^{-1} = A A^{-1} = I_n$. Multiplions maintenant à gauche : $(B^{-1} A^{-1})(AB) = B^{-1}(A^{-1} A)B = B^{-1}(I_n)B = B^{-1} B = I_n$. Puisque la matrice $B^{-1} A^{-1}$ vérifie les deux relations d'inversion par rapport à $AB$, par unicité de l'inverse matricielle, $AB$ est inversible et son inverse est exactement $(AB)^{-1} = B^{-1} A^{-1}$."
            }
          ],
          summary: "• Produit $AB$ : 'Ligne par Colonne'. Possible si colonnes de $A$ = lignes de $B$.<br>• En général $AB \\ne BA$ (non commutatif).<br>• Déterminant $2 \\times 2$ : $\\det(A) = ad - bc$.<br>• Inversible $\\iff \\det(A) \\ne 0$.<br>• Inverse $2 \\times 2$ : $A^{-1} = \\frac{1}{ad-bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$."
        }
      ]
    }
  ]
};


// --- js/data/glossary.js ---
// Glossaire et Formulaire interactif
// Recherche rapide de définitions, formules et théorèmes

const glossaryData = [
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


// --- js/data/quizzes.js ---
// Quiz et Évaluations pour chaque partie et évaluations finales de chapitre

const quizzesData = {
  // Mini-contrôle Chapitre 1 Partie C (Applications - Surjection & Bijection)
  "quiz-ch1-part-c": {
    id: "quiz-ch1-part-c",
    title: "Mini-Contrôle : Applications, Surjections et Bijections",
    chapterId: "chapitre-1",
    questions: [
      {
        id: "q1-1",
        question: "La fonction $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = x^2$ est-elle surjective ?",
        options: [
          "Oui, car tout nombre réel a un carré.",
          "Non, car les nombres réels strictement négatifs n'ont aucun antécédent réel.",
          "Oui, car elle est continue.",
          "Non, car 0 a deux antécédents."
        ],
        correctIndex: 1,
        explanation: "Pour être surjective sur $\\mathbb{R}$, CHAQUE élément de l'ensemble d'arrivée $\\mathbb{R}$ doit avoir au moins un antécédent. Or pour $y = -4 \\in \\mathbb{R}$, l'équation $x^2 = -4$ n'a aucune solution réelle. $-4$ n'a pas d'antécédent, donc $f$ n'est pas surjective."
      },
      {
        id: "q1-2",
        question: "Soit $f : E \\to F$ et $g : F \\to G$. Si la composée $g \\circ f$ est injective, que peut-on affirmer avec certitude ?",
        options: [
          "$g$ est nécessairement injective.",
          "$f$ est nécessairement injective.",
          "$f$ et $g$ sont toutes les deux injectives.",
          "$g \\circ f$ est nécessairement bijective."
        ],
        correctIndex: 1,
        explanation: "Théorème : $g \\circ f$ injective implique que la première application $f$ est injective. En effet, si $f(x_1) = f(x_2)$, alors $g(f(x_1)) = g(f(x_2))$, soit $(g \\circ f)(x_1) = (g \\circ f)(x_2)$, d'où $x_1 = x_2$ par injectivité de $g \\circ f$."
      },
      {
        id: "q1-3",
        question: "Quelle est la réciproque de la bijection $f : \\mathbb{R} \\setminus \\{1\\} \\to \\mathbb{R} \\setminus \\{0\\}$ définie par $f(x) = \\frac{1}{x - 1}$ ?",
        options: [
          "$f^{-1}(y) = x - 1$",
          "$f^{-1}(y) = \\frac{1}{y} + 1$",
          "$f^{-1}(y) = \\frac{1}{y + 1}$",
          "$f^{-1}(y) = y + 1$"
        ],
        correctIndex: 1,
        explanation: "On pose $y = \\frac{1}{x - 1}$. Comme $y \\ne 0$, on inverse : $x - 1 = \\frac{1}{y} \\implies x = \\frac{1}{y} + 1$. Donc $f^{-1}(y) = \\frac{1}{y} + 1$."
      },
      {
        id: "q1-4",
        question: "Si $E$ et $F$ sont deux ensembles finis et $\\text{Card}(E) = 4$ et $\\text{Card}(F) = 5$, peut-il exister une surjection de $E$ sur $F$ ?",
        options: [
          "Oui, toujours.",
          "Oui, si la fonction est constante.",
          "Non, car le cardinal du départ doit être supérieur ou égal au cardinal de l'arrivée.",
          "Cela dépend des éléments de $E$ et $F$."
        ],
        correctIndex: 2,
        explanation: "Pour qu'une application soit surjective, l'ensemble image $f(E)$ doit recouvrir tout $F$. Comme $\\text{Card}(f(E)) \\le \\text{Card}(E) = 4$, l'image ne peut contenir au plus que 4 éléments, elle ne pourra jamais recouvrir les 5 éléments de $F$."
      },
        {
          "id": "q1-5",
          "question": "Soit $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2$. Quelle est l'image réciproque $f^{-1}([1, 4])$ ?",
          "options": [
            "$[1, 2]$",
            "$[-2, -1] \\cup [1, 2]$",
            "$[-2, 2]$",
            "$[1, 16]$"
          ],
          "correctIndex": 1,
          "explanation": "On cherche les $x$ tels que $1 \\leq x^2 \\leq 4$, c'est-à-dire $1 \\leq |x| \\leq 2$. Donc $x \\in [1, 2]$ ou $x \\in [-2, -1]$."
        },
        {
          "id": "q1-6",
          "question": "Soit $f(x) = 2x + 1$ de $\\mathbb{R}$ dans $\\mathbb{R}$ et $A = [0, 3]$. Quelle est l'image directe $f(A)$ ?",
          "options": [
            "$[1, 7]$",
            "$[0, 3]$",
            "$[1, 6]$",
            "$[2, 7]$"
          ],
          "correctIndex": 0,
          "explanation": "$f$ est croissante : $f(0) = 1$ et $f(3) = 7$. Donc $f(A) = [1, 7]$."
        }
    ]
  },
  // Mini-contrôle Chapitre 2 (Polynômes)
  "quiz-ch2": {
    id: "quiz-ch2",
    title: "Évaluation Chapitre 2 : Polynômes et Factorisation",
    chapterId: "chapitre-2",
    questions: [
      {
        id: "q2-1",
        question: "Si $\\deg(P) = 3$ et $\\deg(Q) = 4$, quel est le degré du produit $P(X) \\times Q(X)$ ?",
        options: [
          "12",
          "7",
          "4",
          "1"
        ],
        correctIndex: 1,
        explanation: "La formule fondamentale pour deux polynômes non nuls est $\\deg(P \\times Q) = \\deg(P) + \\deg(Q) = 3 + 4 = 7$."
      },
      {
        id: "q2-2",
        question: "Quel est le reste de la division euclidienne de $P(X) = X^3 - 4X + 5$ par $(X - 2)$ ?",
        options: [
          "0",
          "5",
          "13",
          "-3"
        ],
        correctIndex: 1,
        explanation: "D'après le théorème du reste, la division par $(X - a)$ donne pour reste la constante $R = P(a)$. Ici $a = 2$, donc $R = P(2) = 2^3 - 4(2) + 5 = 8 - 8 + 5 = 5$."
      },
      {
        id: "q2-3",
        question: "La factorisation de $9x^2 - 25$ est :",
        options: [
          "$(3x - 5)^2$",
          "$(3x - 5)(3x + 5)$",
          "$(9x - 5)(x + 5)$",
          "$(3x + 25)(3x - 1)$"
        ],
        correctIndex: 1,
        explanation: "C'est une différence de deux carrés : $a^2 - b^2 = (a - b)(a + b)$ avec $a = 3x$ et $b = 5$."
      }
    ]
  },
  // Mini-contrôle Chapitre 3 (Équations et Inéquations 1er degré)
  "quiz-ch3": {
    id: "quiz-ch3",
    title: "Évaluation Chapitre 3 : Équations et Inéquations du 1er Degré",
    chapterId: "chapitre-3",
    questions: [
      {
        id: "q3-1",
        question: "Quelle est la solution de l'inéquation $-3x \\ge 12$ ?",
        options: [
          "$x \\ge -4$",
          "$x \\le -4$",
          "$x \\ge 4$",
          "$x \\le 4$"
        ],
        correctIndex: 1,
        explanation: "En divisant par un nombre négatif (ici $-3$), le sens de l'inégalité s'inverse obligatoirement : $-3x \\ge 12 \\iff x \\le \\frac{12}{-3} \\iff x \\le -4$."
      },
      {
        id: "q3-2",
        question: "L'équation $0x = 5$ admet pour ensemble de solutions dans $\\mathbb{R}$ :",
        options: [
          "$S = \\{0\\}$",
          "$S = \\{5\\}$",
          "$S = \\mathbb{R}$",
          "$S = \\emptyset$"
        ],
        correctIndex: 3,
        explanation: "Quel que soit le réel $x$, $0 \\times x = 0$. L'égalité $0 = 5$ est impossible, donc il n'y a aucune solution ($S = \\emptyset$)."
      }
    ]
  },
  // Mini-contrôle Chapitre 4 (Second Degré)
  "quiz-ch4": {
    id: "quiz-ch4",
    title: "Évaluation Chapitre 4 : Équations et Inéquations du 2nd Degré",
    chapterId: "chapitre-4",
    questions: [
      {
        id: "q4-1",
        question: "Si le discriminant $\\Delta$ d'un trinôme $ax^2 + bx + c$ vaut $-16$, que peut-on dire de son signe sur $\\mathbb{R}$ ?",
        options: [
          "Il est toujours négatif.",
          "Il est toujours du signe de son coefficient $a$.",
          "Il change de signe au sommet.",
          "Il s'annule en deux points."
        ],
        correctIndex: 1,
        explanation: "Quand $\\Delta < 0$, la parabole ne coupe jamais l'axe des abscisses. Le trinôme garde donc un signe constant sur $\\mathbb{R}$ tout entier, qui est obligatoirement le signe de $a$."
      },
      {
        id: "q4-2",
        question: "Quelle est la somme $S$ et le produit $P$ des racines de $2x^2 - 8x + 6 = 0$ ?",
        options: [
          "$S = 4$ et $P = 3$",
          "$S = -4$ et $P = 3$",
          "$S = 8$ et $P = 6$",
          "$S = -8$ et $P = 6$"
        ],
        correctIndex: 0,
        explanation: "D'après les relations de Viète : $S = -\\frac{b}{a} = -\\frac{-8}{2} = 4$, et $P = \\frac{c}{a} = \\frac{6}{2} = 3$."
      }
    ]
  },
  // Mini-contrôle Chapitre 5 (Matrices)
  "quiz-ch5": {
    id: "quiz-ch5",
    title: "Évaluation Chapitre 5 : Matrices et Opérations",
    chapterId: "chapitre-5",
    questions: [
      {
        id: "q5-1",
        question: "Quel est le déterminant de la matrice $A = \\begin{pmatrix} 3 & 5 \\\\ 2 & 4 \\end{pmatrix}$ ?",
        options: [
          "2",
          "22",
          "-2",
          "12"
        ],
        correctIndex: 0,
        explanation: "$\\det(A) = ad - bc = (3)(4) - (5)(2) = 12 - 10 = 2$."
      },
      {
        id: "q5-2",
        question: "Le produit matriciel $AB$ est-il commutatif en général ($AB = BA$) ?",
        options: [
          "Oui, toujours comme pour les nombres réels.",
          "Non, en général $AB \\ne BA$.",
          "Oui, uniquement pour les matrices $2 \\times 2$.",
          "Non, seulement si les matrices sont carrées."
        ],
        correctIndex: 1,
        explanation: "La multiplication de matrices n'est pas commutative : l'ordre des facteurs change le résultat et parfois même la possibilité de multiplier."
      }
    ]
  }
};


// --- js/data/beginner.js ---
// Guides « Pour bien démarrer » : explications sans jargon + exemple corrigé très détaillé
// Clé = identifiant de la notion. Écrits pour des étudiants qui n'ont pas un profil scientifique.

const beginnerGuides = {
  "notion-1-a1": {
    analogy: "Un **ensemble**, c'est un panier : on y met des objets, et on peut toujours dire si un objet est dedans ou non. Par exemple, l'ensemble des élèves de ta classe : toi, tu es dedans, le professeur n'y est pas.",
    vocabulary: [
      { term: "Élément", meaning: "Un objet qui est dans le panier. Si $a$ est dans $E$, on écrit $a \\in E$ (lire : « $a$ appartient à $E$ »)." },
      { term: "Sous-ensemble (inclusion $\\subset$)", meaning: "Un petit panier entièrement contenu dans un grand. Les filles de la classe forment un sous-ensemble de la classe." },
      { term: "Ensemble vide $\\emptyset$", meaning: "Un panier sans rien dedans. Il existe quand même : c'est comme une classe sans élève." },
      { term: "Ensemble des parties $\\mathcal{P}(E)$", meaning: "La liste de TOUS les petits paniers que l'on peut former avec les objets de $E$ (y compris le panier vide et le panier complet)." }
    ],
    steps: [
      "Écris les éléments entre accolades : $E = \\{a, b\\}$.",
      "Pour trouver toutes les parties, demande-toi pour chaque élément : « je le prends, ou je ne le prends pas ? ».",
      "Compte : avec $n$ éléments, il y a $2 \\times 2 \\times \\dots \\times 2 = 2^n$ choix possibles."
    ],
    example: {
      enonce: "Soit $E = \\{a, b\\}$. Écrire toutes les parties de $E$.",
      solution: [
        "Je prends aucun élément : j'obtiens $\\emptyset$.",
        "Je prends seulement $a$ : j'obtiens $\\{a\\}$.",
        "Je prends seulement $b$ : j'obtiens $\\{b\\}$.",
        "Je prends les deux : j'obtiens $\\{a, b\\}$ (c'est $E$ lui-même)."
      ],
      result: "\\mathcal{P}(E) = \\{\\emptyset, \\{a\\}, \\{b\\}, \\{a, b\\}\\}",
      check: "$E$ a $2$ éléments donc il doit y avoir $2^2 = 4$ parties. On en a bien trouvé 4."
    },
    tip: "Attention à ne pas confondre $a \\in E$ (un élément est dans l'ensemble) et $\\{a\\} \\subset E$ (un petit ensemble est dans un grand)."
  },

  "notion-3-a1": {
    analogy: "Une **équation**, c'est une balance en équilibre. Si tu ajoutes 2 kg sur un plateau, tu dois en ajouter 2 sur l'autre, sinon elle penche. Résoudre, c'est trouver le poids caché $x$ qui garde l'équilibre.",
    vocabulary: [
      { term: "Inconnue", meaning: "La valeur qu'on cherche, souvent notée $x$. C'est le « poids caché »." },
      { term: "Membre de gauche / de droite", meaning: "Ce qui est à gauche du signe $=$ et ce qui est à droite : ce sont les deux plateaux de la balance." },
      { term: "Solution", meaning: "Une valeur de $x$ qui rend l'égalité vraie." },
      { term: "$S = \\{\\dots\\}$", meaning: "Façon d'écrire la liste des solutions. $S = \\{3\\}$ signifie « la seule solution est 3 »." }
    ],
    steps: [
      "Regroupe tous les termes avec $x$ d'un côté, et les nombres seuls de l'autre.",
      "Quand un terme change de côté, il change de signe ($+5$ devient $-5$).",
      "Divise par le nombre qui est devant $x$.",
      "Vérifie en remplaçant $x$ par ta réponse dans l'équation de départ."
    ],
    example: {
      enonce: "Résoudre $5x - 3 = 2x + 9$.",
      solution: [
        "Je veux les $x$ à gauche : je retire $2x$ des deux côtés. J'obtiens $5x - 2x - 3 = 9$, soit $3x - 3 = 9$.",
        "Je veux les nombres à droite : j'ajoute $3$ des deux côtés. J'obtiens $3x = 12$.",
        "Je divise les deux côtés par $3$ : $x = 12 \\div 3 = 4$."
      ],
      result: "S = \\{4\\}",
      check: "À gauche : $5 \\times 4 - 3 = 17$. À droite : $2 \\times 4 + 9 = 17$. Les deux côtés sont égaux, la réponse est bonne."
    },
    tip: "Ne saute jamais la vérification : elle prend 20 secondes et t'évite de perdre des points."
  },

  "notion-3-b1": {
    analogy: "Une **inéquation** ressemble à une équation, mais la balance penche volontairement : on cherche toutes les valeurs de $x$ pour lesquelles un côté reste plus lourd que l'autre. La réponse n'est donc pas un nombre, mais toute une zone de nombres.",
    vocabulary: [
      { term: "$<$ et $>$", meaning: "« strictement plus petit que » et « strictement plus grand que »." },
      { term: "$\\leq$ et $\\geq$", meaning: "« plus petit ou égal à » et « plus grand ou égal à »." },
      { term: "Intervalle", meaning: "Une zone continue de nombres. $]-\\infty, 3[$ veut dire « tous les nombres plus petits que 3 »." },
      { term: "Crochet ouvert / fermé", meaning: "Crochet tourné vers l'extérieur (ouvert) : le nombre n'est PAS compris. Tourné vers l'intérieur (fermé) : il est compris." }
    ],
    steps: [
      "Résous comme une équation : regroupe les $x$, isole $x$.",
      "RÈGLE D'OR : si tu multiplies ou divises par un nombre NÉGATIF, tu dois retourner le signe ($<$ devient $>$).",
      "Écris la réponse sous forme d'intervalle."
    ],
    example: {
      enonce: "Résoudre $-2x + 6 > 0$.",
      solution: [
        "J'enlève $6$ des deux côtés : $-2x > -6$.",
        "Je divise par $-2$. Le nombre est négatif, donc je RETOURNE le signe : $x < \\frac{-6}{-2}$, soit $x < 3$."
      ],
      result: "S = ]-\\infty, 3[",
      check: "Test avec $x = 0$ (qui est bien plus petit que 3) : $-2 \\times 0 + 6 = 6$, et $6 > 0$ est vrai. Test avec $x = 5$ (hors de l'intervalle) : $-10 + 6 = -4$, et $-4 > 0$ est faux. Tout est cohérent."
    },
    tip: "Pourquoi retourner le signe ? Parce que $2 < 5$ est vrai, mais $-2 < -5$ est faux : en passant aux négatifs, l'ordre s'inverse."
  },

  "notion-4-a1": {
    analogy: "Une équation du second degré, c'est une équation où apparaît $x^2$. Pour la résoudre, on utilise une « machine » : on calcule d'abord un nombre appelé **discriminant** ($\\Delta$), qui nous dit combien de solutions existent, puis on applique une formule.",
    vocabulary: [
      { term: "$a$, $b$, $c$", meaning: "Les trois nombres de l'équation $ax^2 + bx + c = 0$. $a$ est devant $x^2$, $b$ devant $x$, $c$ est le nombre seul." },
      { term: "Discriminant $\\Delta$", meaning: "Le nombre $b^2 - 4ac$. C'est le « juge » qui décide du nombre de solutions." },
      { term: "Racine", meaning: "Autre mot pour « solution » de l'équation." }
    ],
    steps: [
      "Repère $a$, $b$, $c$ (attention aux signes !).",
      "Calcule $\\Delta = b^2 - 4ac$.",
      "Si $\\Delta > 0$ : deux solutions. Si $\\Delta = 0$ : une solution. Si $\\Delta < 0$ : aucune solution réelle.",
      "Si $\\Delta \\geq 0$, utilise $x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$ (le $\\pm$ donne les deux solutions : une avec $+$, une avec $-$)."
    ],
    example: {
      enonce: "Résoudre $x^2 - 5x + 6 = 0$.",
      solution: [
        "Je repère : $a = 1$, $b = -5$, $c = 6$.",
        "Je calcule : $\\Delta = (-5)^2 - 4 \\times 1 \\times 6 = 25 - 24 = 1$.",
        "$\\Delta = 1 > 0$ : il y a deux solutions. $\\sqrt{\\Delta} = 1$.",
        "Avec le $+$ : $x_1 = \\frac{5 + 1}{2} = 3$.",
        "Avec le $-$ : $x_2 = \\frac{5 - 1}{2} = 2$."
      ],
      result: "S = \\{2, 3\\}",
      check: "Pour $x = 3$ : $9 - 15 + 6 = 0$. Pour $x = 2$ : $4 - 10 + 6 = 0$. Les deux valeurs conviennent."
    },
    tip: "Erreur très fréquente : oublier que $-b$ vaut $+5$ ici, puisque $b = -5$. Écris toujours la valeur de $b$ entre parenthèses."
  },

  "notion-1-a2": {
    analogy: "Imagine deux clubs dans ta classe : le club de football et le club de théâtre. Certains élèves sont dans un seul club, d'autres dans les deux. Les opérations sur les ensembles servent à répondre à des questions comme « qui est dans l'un OU l'autre ? » ou « qui est dans les DEUX ? ».",
    vocabulary: [
      { term: "Union $A \\cup B$", meaning: "Tout le monde, dès qu'on est dans $A$ OU dans $B$ (ou dans les deux). On met les deux paniers ensemble." },
      { term: "Intersection $A \\cap B$", meaning: "Seulement ceux qui sont dans $A$ ET dans $B$ en même temps." },
      { term: "Différence $A \\setminus B$", meaning: "Ceux qui sont dans $A$ mais PAS dans $B$." },
      { term: "Complémentaire", meaning: "Tout ce qui est dans l'ensemble de référence mais PAS dans $A$." },
      { term: "Produit cartésien $A \\times B$", meaning: "L'ensemble de tous les couples $(a, b)$ avec $a$ pris dans $A$ et $b$ pris dans $B$. L'ordre compte : $(1,3)$ n'est pas $(3,1)$." }
    ],
    steps: [
      "Écris chaque ensemble avec ses éléments entre accolades.",
      "Pour l'union : liste tous les éléments, sans répéter ceux qui sont communs.",
      "Pour l'intersection : ne garde que les éléments présents dans les deux listes.",
      "Pour le produit : associe chaque élément de $A$ avec chaque élément de $B$."
    ],
    example: {
      enonce: "Soit $A = \\{1, 2, 3\\}$ et $B = \\{3, 4\\}$. Calculer $A \\cup B$, $A \\cap B$, $A \\setminus B$ et $A \\times B$.",
      solution: [
        "Union : je rassemble tout sans répéter le 3 : $\\{1, 2, 3, 4\\}$.",
        "Intersection : le seul élément présent dans les deux est $3$ : $\\{3\\}$.",
        "Différence : dans $A$ mais pas dans $B$, je retire le $3$ : $\\{1, 2\\}$.",
        "Produit : je prends chaque élément de $A$ avec chaque élément de $B$ : $(1,3), (1,4), (2,3), (2,4), (3,3), (3,4)$."
      ],
      result: "A \\times B = \\{(1,3),(1,4),(2,3),(2,4),(3,3),(3,4)\\}",
      check: "$A$ a 3 éléments et $B$ en a 2, donc $A \\times B$ doit en avoir $3 \\times 2 = 6$. On a bien trouvé 6 couples."
    },
    tip: "Ne confonds pas « ou » et « et » : l'union est large (« ou »), l'intersection est étroite (« et »)."
  },

  "notion-1-b1": {
    analogy: "Une **relation**, c'est une façon de dire que deux éléments sont « liés » : « est le frère de », « a le même âge que », « est plus petit que ». En mathématiques, on étudie quelles qualités a cette liaison.",
    vocabulary: [
      { term: "Réflexive", meaning: "Chaque élément est lié à lui-même. « A le même âge que » : tu as le même âge que toi-même, oui." },
      { term: "Symétrique", meaning: "Si $a$ est lié à $b$, alors $b$ est lié à $a$. Si tu as le même âge que Awa, Awa a le même âge que toi." },
      { term: "Transitive", meaning: "Si $a$ est lié à $b$ et $b$ à $c$, alors $a$ est lié à $c$ (effet « chaîne »)." },
      { term: "Relation d'équivalence", meaning: "Une relation qui a les trois qualités à la fois. Elle range les éléments en groupes (appelés classes) de « pareils »." }
    ],
    steps: [
      "Teste la réflexivité : est-ce que $x$ est lié à $x$ ?",
      "Teste la symétrie : à partir de « $x$ lié à $y$ », peux-tu prouver « $y$ lié à $x$ » ?",
      "Teste la transitivité : à partir de « $x$ lié à $y$ » et « $y$ lié à $z$ », peux-tu prouver « $x$ lié à $z$ » ?"
    ],
    example: {
      enonce: "Sur les entiers, on dit que $x \\, R \\, y$ lorsque $x - y$ est un nombre pair. Montrer que $R$ est une relation d'équivalence.",
      solution: [
        "Réflexive : $x - x = 0$ et $0$ est pair. Donc $x \\, R \\, x$.",
        "Symétrique : si $x - y$ est pair, alors $y - x = -(x - y)$ est aussi pair. Donc $y \\, R \\, x$.",
        "Transitive : si $x - y$ et $y - z$ sont pairs, alors leur somme $(x - y) + (y - z) = x - z$ est paire (pair + pair = pair). Donc $x \\, R \\, z$."
      ],
      result: "R \\text{ est une relation d'équivalence}",
      check: "Elle sépare les entiers en deux groupes : les pairs entre eux et les impairs entre eux. Deux nombres de même parité sont bien « pareils »."
    },
    tip: "Pour prouver, il faut un raisonnement valable pour tous les éléments. Pour réfuter, un seul contre-exemple suffit."
  },

  "notion-1-c1": {
    analogy: "Une **application**, c'est une règle qui, à chaque élève d'une classe, associe exactement un numéro de table. Personne ne doit rester sans table, et personne ne peut avoir deux tables.",
    vocabulary: [
      { term: "Ensemble de départ $E$", meaning: "D'où partent les flèches (les élèves)." },
      { term: "Ensemble d'arrivée $F$", meaning: "Où arrivent les flèches (les tables disponibles)." },
      { term: "Image de $x$", meaning: "La valeur $f(x)$ où arrive la flèche partie de $x$." },
      { term: "Antécédent de $y$", meaning: "Un élément de départ dont la flèche arrive sur $y$. Un point d'arrivée peut en avoir plusieurs, un seul, ou aucun." }
    ],
    steps: [
      "Vérifie que CHAQUE élément de départ a une flèche.",
      "Vérifie que chaque élément de départ n'a qu'UNE seule flèche.",
      "Pour trouver les antécédents de $y$, cherche qui pointe vers $y$."
    ],
    example: {
      enonce: "Soit $f : \\{1, 2, 3\\} \\to \\{a, b\\}$ avec $f(1) = a$, $f(2) = a$, $f(3) = b$. Est-ce une application ? Donner l'image de $1$ et les antécédents de $a$ et $b$.",
      solution: [
        "Chaque élément de $\\{1, 2, 3\\}$ a exactement une flèche : c'est bien une application.",
        "L'image de $1$ est $f(1) = a$.",
        "Antécédents de $a$ : qui pointe vers $a$ ? Les éléments $1$ et $2$.",
        "Antécédents de $b$ : seulement $3$."
      ],
      result: "\\text{Oui. Antécédents de } a : \\{1, 2\\} \\text{ ; de } b : \\{3\\}",
      check: "Deux éléments (1 et 2) peuvent partager la même image : c'est permis. Ce qui est interdit, c'est qu'un seul élément de départ ait deux images."
    },
    tip: "Un élément d'arrivée peut très bien avoir plusieurs antécédents. C'est un élément de départ qui ne peut pas avoir plusieurs images."
  },

  "notion-1-c2": {
    analogy: "Une **restriction**, c'est utiliser la même règle mais seulement sur une partie de l'ensemble de départ, comme n'ouvrir un magasin qu'à une partie de ses clients. Un **prolongement**, c'est l'inverse : on garde la règle et on l'étend à plus d'éléments.",
    vocabulary: [
      { term: "Restriction $f_{|A}$", meaning: "La même fonction $f$, mais on ne regarde que les éléments de $A$ (un sous-ensemble du départ)." },
      { term: "Prolongement", meaning: "Une fonction définie sur un ensemble plus grand, qui donne les mêmes résultats que l'originale là où celle-ci existe." }
    ],
    steps: [
      "Garde la même formule.",
      "Remplace l'ensemble de départ par le sous-ensemble choisi.",
      "Observe ce que ce changement permet : une restriction peut avoir des propriétés que $f$ n'avait pas."
    ],
    example: {
      enonce: "Soit $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2$. On la restreint à $[0, +\\infty[$ pour obtenir $g$. Pourquoi est-ce utile ?",
      solution: [
        "$g$ a la même formule $g(x) = x^2$, mais ne prend en entrée que des nombres positifs ou nuls.",
        "Pour $f$ : $f(-2) = 4$ et $f(2) = 4$. Deux entrées différentes donnent la même sortie : $f$ n'est pas injective.",
        "Pour $g$ : on ne peut plus choisir $-2$. Deux nombres positifs différents ont toujours des carrés différents."
      ],
      result: "g \\text{ est injective alors que } f \\text{ ne l'est pas}",
      check: "En réduisant l'ensemble de départ, on a supprimé le problème des « doublons »."
    },
    tip: "$f$ et sa restriction ne sont pas la même application : elles n'ont pas le même ensemble de départ."
  },

  "notion-1-c3": {
    analogy: "Une application est **injective** quand chaque élève a sa propre table : jamais deux élèves ne partagent la même. On dit aussi qu'elle ne « fait pas de doublon ».",
    vocabulary: [
      { term: "Injective", meaning: "Deux éléments différents au départ ont toujours deux images différentes." },
      { term: "Contre-exemple", meaning: "Un seul cas qui prouve qu'une affirmation est fausse." }
    ],
    steps: [
      "Pour prouver qu'elle EST injective : suppose $f(a) = f(b)$ et montre que cela force $a = b$.",
      "Pour prouver qu'elle N'EST PAS injective : trouve deux nombres différents qui ont la même image."
    ],
    example: {
      enonce: "Montrer que $f(x) = 2x + 1$ (de $\\mathbb{R}$ dans $\\mathbb{R}$) est injective, puis que $g(x) = x^2$ ne l'est pas.",
      solution: [
        "Pour $f$ : je suppose $f(a) = f(b)$, c'est-à-dire $2a + 1 = 2b + 1$.",
        "J'enlève $1$ des deux côtés : $2a = 2b$. Je divise par $2$ : $a = b$. Donc $f$ est injective.",
        "Pour $g$ : je cherche deux nombres différents avec le même carré. $g(-2) = 4$ et $g(2) = 4$, alors que $-2 \\neq 2$."
      ],
      result: "f \\text{ est injective ; } g \\text{ ne l'est pas}",
      check: "Un seul contre-exemple suffit pour montrer que $g$ n'est pas injective."
    },
    tip: "Ne teste pas quelques valeurs pour prouver l'injectivité : ça ne prouve rien. Utilise la méthode « je suppose $f(a) = f(b)$ »."
  },

  "notion-1-c4": {
    analogy: "Une application est **surjective** quand toutes les tables d'arrivée sont occupées : aucune table ne reste vide. Chaque élément d'arrivée reçoit au moins une flèche.",
    vocabulary: [
      { term: "Surjective", meaning: "Tout élément de l'ensemble d'arrivée a au moins un antécédent." },
      { term: "Quelconque", meaning: "« N'importe lequel ». On prend un $y$ au hasard, sans le choisir à l'avance." }
    ],
    steps: [
      "Prends un $y$ quelconque dans l'ensemble d'arrivée.",
      "Essaie de résoudre l'équation $f(x) = y$ en cherchant $x$.",
      "Si tu trouves toujours un $x$ qui convient dans l'ensemble de départ : surjective. S'il existe un $y$ sans solution : pas surjective."
    ],
    example: {
      enonce: "Montrer que $f(x) = 2x + 1$ (de $\\mathbb{R}$ dans $\\mathbb{R}$) est surjective, puis que $g(x) = x^2$ (de $\\mathbb{R}$ dans $\\mathbb{R}$) ne l'est pas.",
      solution: [
        "Pour $f$ : je prends $y$ quelconque et je résous $2x + 1 = y$.",
        "$2x = y - 1$, donc $x = \\frac{y - 1}{2}$. Ce nombre existe toujours dans $\\mathbb{R}$ : tout $y$ a donc un antécédent.",
        "Pour $g$ : je prends $y = -1$. Il faudrait $x^2 = -1$, ce qui est impossible car un carré est toujours positif ou nul."
      ],
      result: "f \\text{ est surjective ; } g \\text{ ne l'est pas}",
      check: "Pour $f$ : avec $y = 7$, $x = 3$ et on a bien $f(3) = 7$. Pour $g$ : $-1$ n'a aucun antécédent, il reste une « table vide »."
    },
    tip: "Injective regarde le DÉPART (pas de doublon). Surjective regarde l'ARRIVÉE (pas de case vide)."
  },

  "notion-1-c5": {
    analogy: "Une application est **bijective** quand chaque élève a sa propre table ET que toutes les tables sont occupées. C'est un appariement parfait, un pour un.",
    vocabulary: [
      { term: "Bijective", meaning: "À la fois injective (pas de doublon) et surjective (pas de case vide). Chaque élément d'arrivée reçoit exactement une flèche." }
    ],
    steps: [
      "Prends $y$ quelconque dans l'ensemble d'arrivée.",
      "Résous $f(x) = y$.",
      "Si tu trouves exactement UNE solution $x$ pour chaque $y$ : bijective."
    ],
    example: {
      enonce: "Montrer que $f(x) = 2x + 1$ (de $\\mathbb{R}$ dans $\\mathbb{R}$) est bijective.",
      solution: [
        "Je prends $y$ quelconque et je résous $2x + 1 = y$.",
        "$x = \\frac{y - 1}{2}$. Il existe toujours : $f$ est surjective.",
        "Cette solution est unique (une seule valeur possible) : $f$ est injective.",
        "Les deux propriétés sont vraies : $f$ est bijective."
      ],
      result: "f \\text{ est bijective}",
      check: "Astuce pour les ensembles finis : une bijection existe seulement si les deux ensembles ont le même nombre d'éléments. Avec 3 éléments au départ et 2 à l'arrivée, c'est impossible."
    },
    tip: "Une bijection est exactement ce qui permet de « revenir en arrière » : c'est le sujet de la notion suivante (l'application réciproque)."
  },

  "notion-1-c6": {
    analogy: "**Composer** deux applications, c'est enchaîner deux machines : la sortie de la première devient l'entrée de la seconde. Comme mettre ses chaussettes puis ses chaussures : l'ordre compte !",
    vocabulary: [
      { term: "$g \\circ f$", meaning: "Lire « $g$ rond $f$ ». On applique d'abord $f$, puis $g$ au résultat : $(g \\circ f)(x) = g(f(x))$." },
      { term: "Ordre", meaning: "Dans $g \\circ f$, on commence par celle de DROITE ($f$), pas par celle de gauche." }
    ],
    steps: [
      "Repère quelle fonction agit en premier (celle de droite).",
      "Remplace $x$ par $f(x)$ dans la formule de $g$.",
      "Simplifie."
    ],
    example: {
      enonce: "Soit $f(x) = x + 1$ et $g(x) = 2x$. Calculer $g \\circ f$ et $f \\circ g$, puis les comparer pour $x = 3$.",
      solution: [
        "$(g \\circ f)(x) = g(f(x)) = g(x + 1) = 2(x + 1) = 2x + 2$.",
        "$(f \\circ g)(x) = f(g(x)) = f(2x) = 2x + 1$.",
        "Pour $x = 3$ : $(g \\circ f)(3) = 8$ et $(f \\circ g)(3) = 7$."
      ],
      result: "g \\circ f \\neq f \\circ g",
      check: "Vérifions avec $x = 3$ à la main : $f(3) = 4$, puis $g(4) = 8$. Et dans l'autre sens : $g(3) = 6$, puis $f(6) = 7$. L'ordre change bien le résultat."
    },
    tip: "En général $g \\circ f \\neq f \\circ g$. La composition n'est pas commutative, comme pour les chaussettes et les chaussures."
  },

  "notion-1-c7": {
    analogy: "L'**application réciproque** « remonte » les flèches : si $f$ envoie $x$ vers $y$, alors la réciproque renvoie $y$ vers $x$. C'est le bouton « annuler » d'une opération. Elle n'existe que si $f$ est bijective : il faut qu'on sache sans ambiguïté d'où l'on vient.",
    vocabulary: [
      { term: "Réciproque $f^{-1}$", meaning: "L'application qui défait $f$ : $f^{-1}(f(x)) = x$. Attention, $f^{-1}$ ne veut PAS dire $\\frac{1}{f}$." }
    ],
    steps: [
      "Vérifie que $f$ est bijective.",
      "Écris $y = f(x)$.",
      "Isole $x$ en fonction de $y$.",
      "Le résultat, c'est $f^{-1}(y)$."
    ],
    example: {
      enonce: "Déterminer la réciproque de $f(x) = 2x + 1$ et la vérifier avec $x = 3$.",
      solution: [
        "$f$ est bijective (vu à la notion précédente), donc la réciproque existe.",
        "J'écris $y = 2x + 1$.",
        "J'isole $x$ : $2x = y - 1$, donc $x = \\frac{y - 1}{2}$.",
        "Donc $f^{-1}(y) = \\frac{y - 1}{2}$."
      ],
      result: "f^{-1}(y) = \\frac{y - 1}{2}",
      check: "$f(3) = 2 \\times 3 + 1 = 7$. Puis $f^{-1}(7) = \\frac{7 - 1}{2} = 3$. On retrouve bien le point de départ."
    },
    tip: "Le test final est toujours le même : applique $f$ puis $f^{-1}$, tu dois retomber sur le nombre de départ."
  }
,

  "notion-2-a1": {
    analogy: "Un **polynôme**, c'est une expression construite uniquement avec des puissances de $x$ ($x$, $x^2$, $x^3$...) multipliées par des nombres, puis additionnées. Pense à une recette : « 3 portions de $x^3$, moins 2 portions de $x$, plus 5 ».",
    vocabulary: [
      { term: "Coefficient", meaning: "Le nombre qui multiplie chaque puissance de $x$. Dans $3x^3 - 2x + 5$, les coefficients sont $3$, $-2$ et $5$ (et $0$ pour $x^2$, qui est absent)." },
      { term: "Degré", meaning: "La plus grande puissance de $x$ qui apparaît vraiment. Ici, le degré est $3$." },
      { term: "Polynôme nul", meaning: "Le polynôme dont tous les coefficients valent $0$." },
      { term: "Identification", meaning: "Deux polynômes sont égaux si et seulement si les coefficients de chaque puissance de $x$ sont égaux, un à un." }
    ],
    steps: [
      "Classe les termes du plus grand exposant au plus petit.",
      "Le degré est l'exposant du premier terme dont le coefficient n'est pas nul.",
      "Pour égaler deux polynômes : compare les coefficients de $x^2$ entre eux, puis ceux de $x$, puis les nombres seuls."
    ],
    example: {
      enonce: "Trouver $a$ et $b$ pour que $(a + 1)x^2 + (b - 2)x + 3 = 4x^2 + 5x + 3$ pour tout $x$.",
      solution: [
        "Je compare les coefficients de $x^2$ : $a + 1 = 4$, donc $a = 3$.",
        "Je compare les coefficients de $x$ : $b - 2 = 5$, donc $b = 7$.",
        "Je compare les nombres seuls : $3 = 3$, c'est déjà vrai."
      ],
      result: "a = 3 \\text{ et } b = 7",
      check: "Avec $a = 3$ et $b = 7$ : $(3 + 1)x^2 + (7 - 2)x + 3 = 4x^2 + 5x + 3$. C'est exactement le polynôme de droite."
    },
    tip: "Le degré d'un polynôme se lit sur le terme le plus « haut » qui existe vraiment. Un coefficient $0$ ne compte pas."
  },

  "notion-2-b1": {
    analogy: "**Développer**, c'est ouvrir un paquet : $3(x + 2)$ devient $3x + 6$. **Factoriser**, c'est refermer le paquet : retrouver ce qui est commun à tous les termes. Les deux opérations sont inverses l'une de l'autre.",
    vocabulary: [
      { term: "Développer", meaning: "Transformer un produit en somme : $(x + 1)(x + 2) = x^2 + 3x + 2$." },
      { term: "Factoriser", meaning: "Transformer une somme en produit : $x^2 + 3x + 2 = (x + 1)(x + 2)$." },
      { term: "Facteur commun", meaning: "Ce qui apparaît dans tous les termes. Dans $6x^2 + 9x$, c'est $3x$." },
      { term: "Identités remarquables", meaning: "Trois raccourcis à connaître par cœur : $(a + b)^2 = a^2 + 2ab + b^2$, $(a - b)^2 = a^2 - 2ab + b^2$ et $(a - b)(a + b) = a^2 - b^2$." }
    ],
    steps: [
      "Pour développer : multiplie chaque terme de la première parenthèse par chaque terme de la seconde.",
      "Pour factoriser : cherche d'abord un facteur commun, puis regarde si une identité remarquable apparaît.",
      "Vérifie en redéveloppant ta réponse : tu dois retrouver l'expression de départ."
    ],
    example: {
      enonce: "Développer $(2x + 1)^2$, puis factoriser $6x^2 + 9x$.",
      solution: [
        "Identité remarquable avec $a = 2x$ et $b = 1$ : $(2x + 1)^2 = (2x)^2 + 2 \\times 2x \\times 1 + 1^2$.",
        "Je calcule : $4x^2 + 4x + 1$.",
        "Pour $6x^2 + 9x$ : le plus grand nombre qui divise $6$ et $9$ est $3$, et $x$ est présent dans les deux termes. Le facteur commun est $3x$.",
        "$6x^2 + 9x = 3x \\times 2x + 3x \\times 3 = 3x(2x + 3)$."
      ],
      result: "(2x+1)^2 = 4x^2+4x+1 \\quad ; \\quad 6x^2+9x = 3x(2x+3)",
      check: "En redéveloppant $3x(2x + 3)$ : $3x \\times 2x + 3x \\times 3 = 6x^2 + 9x$. On retrouve l'expression de départ."
    },
    tip: "Erreur très fréquente : $(a + b)^2$ n'est PAS $a^2 + b^2$. Il manque le terme du milieu $2ab$."
  },

  "notion-2-c1": {
    analogy: "Une **racine**, c'est une valeur de $x$ qui fait tomber le polynôme à zéro. Et voici le grand secret : si $a$ est une racine, alors $(x - a)$ est un « morceau » du polynôme. On peut le sortir comme un facteur.",
    vocabulary: [
      { term: "Racine de $P$", meaning: "Un nombre $a$ tel que $P(a) = 0$." },
      { term: "Factoriser par $(x - a)$", meaning: "Écrire $P(x) = (x - a) \\times Q(x)$, où $Q$ est un polynôme de degré plus petit." },
      { term: "Schéma de Horner", meaning: "Une méthode en tableau pour diviser vite : on recopie le premier coefficient, puis on multiplie par $a$ et on additionne à chaque étape." }
    ],
    steps: [
      "Teste de petites valeurs ($1$, $-1$, $2$, $-2$...) jusqu'à trouver $P(a) = 0$.",
      "Divise $P$ par $(x - a)$ pour obtenir $Q$.",
      "Continue de factoriser $Q$ jusqu'à ne plus pouvoir."
    ],
    example: {
      enonce: "Factoriser $P(x) = x^3 - 2x^2 - x + 2$.",
      solution: [
        "Je teste $x = 1$ : $1 - 2 - 1 + 2 = 0$. Donc $1$ est une racine et $(x - 1)$ est un facteur.",
        "Horner avec les coefficients $1, -2, -1, 2$ et $a = 1$ : je recopie $1$. Puis $-2 + 1 = -1$. Puis $-1 + (-1) = -2$. Puis $2 + (-2) = 0$ (le reste, bien nul).",
        "Le quotient a pour coefficients $1, -1, -2$ : $Q(x) = x^2 - x - 2$.",
        "Je factorise $Q$ : je cherche deux nombres de produit $-2$ et de somme $-1$ : ce sont $-2$ et $1$. Donc $Q(x) = (x - 2)(x + 1)$."
      ],
      result: "P(x) = (x-1)(x-2)(x+1)",
      check: "Les racines sont $1$, $2$ et $-1$. Test : $P(2) = 8 - 8 - 2 + 2 = 0$ et $P(-1) = -1 - 2 + 1 + 2 = 0$. Tout est cohérent."
    },
    tip: "Si le reste n'est pas nul, c'est que $a$ n'est pas une racine : reprends ton test."
  },

  "notion-2-c2": {
    analogy: "La division euclidienne de polynômes fonctionne comme celle des nombres : $17 = 5 \\times 3 + 2$ (le diviseur est $5$, le quotient $3$, le reste $2$). Ici, on divise un polynôme par un autre, et le reste doit être « plus petit » que le diviseur.",
    vocabulary: [
      { term: "Dividende $A$", meaning: "Le polynôme qu'on divise." },
      { term: "Diviseur $B$", meaning: "Le polynôme par lequel on divise." },
      { term: "Quotient $Q$ et reste $R$", meaning: "Ils vérifient $A = B \\times Q + R$, avec un reste $R$ de degré strictement inférieur à celui de $B$." }
    ],
    steps: [
      "Divise le terme de plus haut degré de $A$ par celui de $B$ : cela donne le premier terme du quotient.",
      "Multiplie ce terme par $B$, puis soustrais le résultat à $A$.",
      "Recommence avec ce qui reste, jusqu'à ce que le degré du reste soit plus petit que celui de $B$."
    ],
    example: {
      enonce: "Diviser $A(x) = x^2 + 5x + 7$ par $B(x) = x + 2$.",
      solution: [
        "$x^2$ divisé par $x$ donne $x$. Premier terme du quotient : $x$.",
        "$x \\times (x + 2) = x^2 + 2x$. Je soustrais : $(x^2 + 5x + 7) - (x^2 + 2x) = 3x + 7$.",
        "$3x$ divisé par $x$ donne $3$. Deuxième terme du quotient : $3$.",
        "$3 \\times (x + 2) = 3x + 6$. Je soustrais : $(3x + 7) - (3x + 6) = 1$.",
        "Le reste est $1$ (degré $0$, plus petit que celui de $x + 2$) : on s'arrête."
      ],
      result: "x^2+5x+7 = (x+2)(x+3) + 1",
      check: "$(x + 2)(x + 3) + 1 = x^2 + 5x + 6 + 1 = x^2 + 5x + 7$. Et, comme le dit le théorème du reste, $A(-2) = 4 - 10 + 7 = 1$, qui est bien notre reste."
    },
    tip: "Pour trouver seulement le reste d'une division par $(x - a)$, calcule simplement $A(a)$ : c'est un raccourci énorme."
  },

  "notion-4-b1": {
    analogy: "Le signe d'un trinôme $ax^2 + bx + c$, c'est la forme d'une parabole : une « cuvette » ouverte vers le haut si $a > 0$, vers le bas si $a < 0$. Les racines sont les endroits où la parabole coupe l'axe horizontal. Entre les racines elle est d'un côté de l'axe, à l'extérieur elle est de l'autre.",
    vocabulary: [
      { term: "Trinôme", meaning: "Un polynôme du second degré : $ax^2 + bx + c$ avec $a \\neq 0$." },
      { term: "Tableau de signes", meaning: "Une ligne qui montre, pour chaque zone de valeurs de $x$, si l'expression est positive ($+$) ou négative ($-$)." },
      { term: "Réunion $\\cup$", meaning: "Le symbole « ou » pour les intervalles. $]-\\infty, -1[ \\cup ]5, +\\infty[$ veut dire « les nombres plus petits que $-1$, ou plus grands que $5$ »." }
    ],
    steps: [
      "Calcule $\\Delta$ et les racines.",
      "Regarde le signe de $a$ : le trinôme a le signe de $a$ à l'EXTÉRIEUR des racines, et le signe contraire ENTRE les racines.",
      "Lis la zone qui répond à la question ($> 0$ ou $< 0$) et écris-la en intervalles."
    ],
    example: {
      enonce: "Résoudre $x^2 - 4x - 5 > 0$.",
      solution: [
        "$a = 1$, $b = -4$, $c = -5$. $\\Delta = 16 + 20 = 36$, donc $\\sqrt{\\Delta} = 6$.",
        "Racines : $x_1 = \\frac{4 - 6}{2} = -1$ et $x_2 = \\frac{4 + 6}{2} = 5$.",
        "Comme $a = 1 > 0$, le trinôme est positif à l'extérieur des racines et négatif entre $-1$ et $5$.",
        "On veut $> 0$ : on prend l'extérieur."
      ],
      result: "S = ]-\\infty, -1[ \\cup ]5, +\\infty[",
      check: "Test avec $x = 0$ (entre les racines) : $-5 > 0$ est faux. Test avec $x = 6$ (à l'extérieur) : $36 - 24 - 5 = 7 > 0$ est vrai. Les crochets sont ouverts car l'inégalité est stricte."
    },
    tip: "Ne regarde jamais le signe de $a$ à la fin : c'est lui qui donne la forme de la parabole, donc le sens du tableau."
  },

  "notion-5-a1": {
    analogy: "Une **matrice**, c'est un tableau de nombres rangés en lignes et en colonnes, comme une feuille Excel ou un tableau de notes d'élèves par matière. On apprend à additionner ces tableaux et à les multiplier par un nombre.",
    vocabulary: [
      { term: "Ligne / colonne", meaning: "Les lignes sont horizontales, les colonnes verticales." },
      { term: "Dimension $n \\times p$", meaning: "$n$ lignes et $p$ colonnes. On compte toujours les lignes en premier." },
      { term: "Matrice carrée", meaning: "Autant de lignes que de colonnes ($n \\times n$)." },
      { term: "Matrice identité $I_n$", meaning: "Une matrice carrée avec des $1$ sur la diagonale et des $0$ ailleurs. Elle joue le rôle du nombre $1$." },
      { term: "Transposée $A^T$", meaning: "La matrice dont on a échangé lignes et colonnes." },
      { term: "Scalaire", meaning: "Un simple nombre (par opposition à un tableau)." }
    ],
    steps: [
      "Pour additionner deux matrices : elles doivent avoir la MÊME dimension. On additionne case par case.",
      "Pour multiplier par un scalaire : on multiplie chaque case par ce nombre.",
      "Pour la dimension : compte les lignes, puis les colonnes."
    ],
    example: {
      enonce: "Soit $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ et $B = \\begin{pmatrix} 0 & 1 \\\\ 5 & 2 \\end{pmatrix}$. Calculer $A + B$ et $2A$.",
      solution: [
        "Les deux matrices sont de dimension $2 \\times 2$ : la somme est possible.",
        "$A + B$ : on additionne case par case. $1 + 0 = 1$, $2 + 1 = 3$, $3 + 5 = 8$, $4 + 2 = 6$.",
        "$2A$ : on double chaque case. $2 \\times 1 = 2$, $2 \\times 2 = 4$, $2 \\times 3 = 6$, $2 \\times 4 = 8$."
      ],
      result: "A + B = \\begin{pmatrix} 1 & 3 \\\\ 8 & 6 \\end{pmatrix} \\quad ; \\quad 2A = \\begin{pmatrix} 2 & 4 \\\\ 6 & 8 \\end{pmatrix}",
      check: "Chaque case de $A + B$ vient bien de la case au même endroit dans $A$ et dans $B$. Si les dimensions étaient différentes, la somme n'aurait aucun sens."
    },
    tip: "On ne peut pas additionner une matrice $2 \\times 3$ avec une matrice $3 \\times 2$ : les dimensions doivent être identiques."
  },

  "notion-5-b1": {
    analogy: "Multiplier deux matrices, c'est combiner des lignes avec des colonnes, comme calculer le prix total d'un panier : chaque ligne du premier tableau est comparée terme à terme avec chaque colonne du second. Le **déterminant** est un nombre qui décide si on peut « revenir en arrière » : l'inverse existe seulement s'il est différent de $0$.",
    vocabulary: [
      { term: "Produit « ligne par colonne »", meaning: "Pour la case (ligne $i$, colonne $j$) du résultat : on multiplie terme à terme la ligne $i$ de $A$ par la colonne $j$ de $B$, puis on additionne." },
      { term: "Déterminant $\\det(A)$", meaning: "Pour $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, c'est $ad - bc$." },
      { term: "Inverse $A^{-1}$", meaning: "La matrice telle que $A \\times A^{-1} = I$. Elle existe seulement si $\\det(A) \\neq 0$." }
    ],
    steps: [
      "Calcule $\\det(A) = ad - bc$. S'il vaut $0$, il n'y a pas d'inverse : stop.",
      "Échange $a$ et $d$, et change le signe de $b$ et de $c$.",
      "Divise toute la matrice obtenue par le déterminant."
    ],
    example: {
      enonce: "Soit $A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}$. Calculer son déterminant, puis son inverse, et vérifier.",
      solution: [
        "$\\det(A) = 2 \\times 3 - 1 \\times 5 = 6 - 5 = 1$. Il est non nul : l'inverse existe.",
        "J'échange $2$ et $3$, et je change le signe de $1$ et de $5$ : j'obtiens $\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$.",
        "Je divise par le déterminant $1$ : la matrice ne change pas."
      ],
      result: "A^{-1} = \\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}",
      check: "Ligne par colonne : $2 \\times 3 + 1 \\times (-5) = 1$ ; $2 \\times (-1) + 1 \\times 2 = 0$ ; $5 \\times 3 + 3 \\times (-5) = 0$ ; $5 \\times (-1) + 3 \\times 2 = 1$. On retrouve $\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$, la matrice identité."
    },
    tip: "Attention : $AB$ et $BA$ sont en général différents. L'ordre dans lequel on multiplie les matrices compte."
  },

  "notion-1-c2b": {
    "analogy": "**Image directe** : tu éclaires un groupe d'élèves avec une lampe de poche et tu notes toutes les tables qui s'allument. **Image réciproque** : tu choisis un groupe de tables, et tu cherches tous les élèves assis à ces tables.",
    "vocabulary": [
      {
        "term": "$f(A)$ (image directe)",
        "meaning": "Tout ce qu'on obtient en appliquant $f$ aux éléments de $A$. C'est un paquet du côté ARRIVÉE."
      },
      {
        "term": "$f^{-1}(B)$ (image réciproque)",
        "meaning": "Tous les éléments de départ dont l'image est dans $B$. C'est un paquet du côté DÉPART."
      },
      {
        "term": "Partie",
        "meaning": "Un sous-ensemble : un petit paquet pris dans un ensemble plus grand."
      }
    ],
    "steps": [
      "Repère si on te donne un groupe de départ $A$ (alors on cherche $f(A)$) ou un groupe d'arrivée $B$ (alors on cherche $f^{-1}(B)$).",
      "Pour $f(A)$ : calcule les images des éléments de $A$ (aux bords si la fonction est croissante).",
      "Pour $f^{-1}(B)$ : écris la condition « $f(x) \\in B$ » et résous l'inégalité ou l'équation obtenue."
    ],
    "example": {
      "enonce": "Soit $f(x) = x^2$ de $\\mathbb{R}$ dans $\\mathbb{R}$. Calculer $f([1, 3])$ et $f^{-1}([4, 9])$.",
      "solution": [
        "Image directe : sur $[1, 3]$, la fonction carré est croissante. $f(1) = 1$ et $f(3) = 9$, donc $f([1, 3]) = [1, 9]$.",
        "Image réciproque : on cherche les $x$ tels que $4 \\leq x^2 \\leq 9$, c'est-à-dire $2 \\leq |x| \\leq 3$.",
        "Soit $2 \\leq x \\leq 3$, soit $-3 \\leq x \\leq -2$."
      ],
      "result": "f([1,3]) = [1, 9] \\quad \\text{et} \\quad f^{-1}([4,9]) = [-3, -2] \\cup [2, 3]",
      "check": "Test : $x = -2{,}5$ donne $x^2 = 6{,}25 \\in [4, 9]$, donc $-2{,}5$ doit bien être dans $f^{-1}([4, 9])$. C'est le cas."
    },
    "tip": "N'oublie pas les valeurs négatives avec le carré : si $3$ convient, $-3$ convient aussi."
  }
};


// --- js/data/simple.js ---
// Explications en langage simple pour le glossaire et pour les corrections des quiz

const glossarySimple = {
  "g-ens": { simple: "Un panier d'objets : on peut toujours dire si un objet est dedans ou non.", example: "Les élèves de ta classe forment un ensemble. Toi, tu es dedans : on écrit $\\text{toi} \\in \\text{classe}$." },
  "g-inc": { simple: "Un petit panier qui est entièrement dans un grand est « inclus » dedans. Pour prouver que deux paniers sont identiques, montre que chacun est dans l'autre.", example: "$A = \\{1, 2\\}$ et $B = \\{2, 1\\}$. Tout élément de $A$ est dans $B$, et tout élément de $B$ est dans $A$ : les deux ensembles sont égaux." },
  "g-parties": { simple: "La liste de tous les petits paniers possibles avec les objets d'un ensemble, y compris le panier vide et le panier complet.", example: "Avec $E = \\{a, b\\}$ : $\\emptyset$, $\\{a\\}$, $\\{b\\}$, $\\{a, b\\}$. Cela fait $4 = 2^2$ parties." },
  "g-poincare": { simple: "Quand tu comptes les membres de deux groupes, ceux qui sont dans les deux seraient comptés deux fois. On les retire une fois pour corriger.", example: "10 élèves au football, 8 au théâtre, dont 3 font les deux : $10 + 8 - 3 = 15$ élèves en tout." },
  "g-demorgan": { simple: "Le contraire de « A ou B » est « pas A ET pas B ». Le contraire de « A et B » est « pas A OU pas B ».", example: "Le contraire de « il aime le riz ou le mil » est « il n'aime pas le riz et il n'aime pas le mil »." },
  "g-relequiv": { simple: "Une relation de type « est pareil que ». Elle est réflexive (je suis pareil que moi), symétrique (si je suis pareil que toi, tu es pareil que moi) et transitive (effet de chaîne).", example: "« A le même âge que » est une relation d'équivalence : elle range les gens en groupes du même âge." },
  "g-injection": { simple: "Jamais deux éléments de départ n'arrivent au même endroit : pas de doublon.", example: "$f(x) = 2x + 1$ est injective. $g(x) = x^2$ ne l'est pas car $g(-2) = g(2) = 4$." },
  "g-surjection": { simple: "Tous les éléments d'arrivée reçoivent au moins une flèche : aucune case d'arrivée ne reste vide.", example: "$x \\mapsto x^2$ de $\\mathbb{R}$ dans $\\mathbb{R}$ n'est pas surjective : $-1$ ne reçoit aucune flèche." },
  "g-bijection": { simple: "Injective ET surjective : chaque élément d'arrivée reçoit exactement une flèche. C'est un appariement parfait.", example: "$f(x) = 2x + 1$ de $\\mathbb{R}$ dans $\\mathbb{R}$ est bijective." },
  "g-reciproque": { simple: "La machine qui défait ce que fait $f$ : le bouton « annuler ». Elle n'existe que pour une bijection.", example: "Si $f(x) = 2x + 1$ alors $f^{-1}(y) = \\frac{y - 1}{2}$. Vérification : $f(3) = 7$ et $f^{-1}(7) = 3$." },
  "g-degre": { simple: "La plus grande puissance de $x$ qui apparaît vraiment dans le polynôme.", example: "$4x^3 - x + 7$ est de degré $3$." },
  "g-idrem": { simple: "Des raccourcis de calcul à connaître par cœur pour développer ou factoriser rapidement.", example: "$(x + 3)^2 = x^2 + 6x + 9$ (et non $x^2 + 9$ : il ne faut pas oublier le terme du milieu)." },
  "g-diveuc-poly": { simple: "La même idée que la division des nombres ($17 = 5 \\times 3 + 2$), mais avec des polynômes : dividende = diviseur × quotient + reste.", example: "$x^2 + 5x + 7 = (x + 2)(x + 3) + 1$ : le quotient est $x + 3$ et le reste est $1$." },
  "g-theoreme-reste": { simple: "Pour connaître le reste de la division par $(x - a)$, il suffit de calculer $P(a)$. Si $P(a) = 0$, alors $(x - a)$ divise $P$ sans reste.", example: "$P(x) = x^2 - 4$ et $P(2) = 0$, donc $(x - 2)$ est un facteur : $x^2 - 4 = (x - 2)(x + 2)$." },
  "g-ineq-sens": { simple: "Quand tu multiplies ou divises une inégalité par un nombre négatif, il faut retourner le signe.", example: "$-2x < 6$ donne $x > -3$ (le $<$ devient $>$)." },
  "g-canonique": { simple: "Une façon de réécrire le trinôme pour faire apparaître directement le sommet de la parabole.", example: "$x^2 + 4x + 3 = (x + 2)^2 - 1$. On vérifie : $(x + 2)^2 - 1 = x^2 + 4x + 4 - 1 = x^2 + 4x + 3$." },
  "g-delta": { simple: "Un nombre qui joue le rôle de juge : s'il est positif, deux solutions ; nul, une solution ; négatif, aucune solution réelle.", example: "Pour $x^2 + 2x + 1 = 0$ : $\\Delta = 4 - 4 = 0$, donc une seule solution, $x = -1$." },
  "g-viete": { simple: "Sans calculer les racines, on connaît tout de suite leur somme et leur produit grâce aux coefficients.", example: "Pour $x^2 - 5x + 6 = 0$ : $S = 5$ et $P = 6$. Les racines sont $2$ et $3$ (car $2 + 3 = 5$ et $2 \\times 3 = 6$)." },
  "g-signe-trinome": { simple: "Le trinôme a le signe de $a$ à l'extérieur des racines et le signe contraire entre les racines. Sans racine, il a toujours le signe de $a$.", example: "$x^2 - 5x + 6$ (racines $2$ et $3$, $a = 1 > 0$) est négatif entre $2$ et $3$. Test : en $x = 2{,}5$ on trouve $-0{,}25$, c'est bien négatif." },
  "g-matrice-prod": { simple: "On combine chaque ligne de la première matrice avec chaque colonne de la seconde : on multiplie terme à terme puis on additionne.", example: "$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} \\times \\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$ : première case $1 \\times 5 + 2 \\times 7 = 19$. On trouve $\\begin{pmatrix} 19 & 22 \\\\ 43 & 50 \\end{pmatrix}$." },
  "g-matrice-det-inv": { simple: "Le déterminant $ad - bc$ dit si l'inverse existe (il doit être différent de $0$). L'inverse est la matrice qui « annule » $A$.", example: "$A = \\begin{pmatrix} 3 & 5 \\\\ 2 & 4 \\end{pmatrix}$ : $\\det(A) = 12 - 10 = 2$, donc $A$ est inversible." },
  "g-imagedirecte": {
    "simple": "Tu prends un groupe de départ, tu suis toutes ses flèches et tu notes où elles arrivent. Cette liste d'arrivées s'appelle l'image directe du groupe.",
    "example": "$f(x) = 2x + 1$ et $A = [0, 3]$ : $f(A) = [1, 7]$."
  },
  "g-imagereciproque": {
    "simple": "Tu prends un groupe d'arrivée et tu cherches tous ceux du départ dont la flèche tombe dedans. Cela marche même si la fonction n'est pas bijective, et le résultat peut être vide.",
    "example": "$f(x) = x^2$ et $B = [1, 4]$ : $f^{-1}(B) = [-2, -1] \\cup [1, 2]$."
  }
};

const quizSimple = {
  "q1-1": "Imagine la machine « élever au carré ». Un carré n'est jamais négatif. Donc personne n'arrive jamais sur $-4$ : cette case d'arrivée reste vide, et la fonction n'est pas surjective. Les réponses A et C se trompent en pensant que « avoir un carré » suffit. La D est fausse : $0$ n'a qu'un seul antécédent, $0$ lui-même.",
  "q1-2": "Si $f$ envoyait deux éléments différents au même endroit, $g$ ne pourrait plus les séparer ensuite, et $g \\circ f$ ne serait pas injective. Donc $f$ doit être injective. Mais $g$, elle, peut très bien avoir des doublons dans une partie qui n'est pas atteinte par $f$ : la A et la C sont donc fausses.",
  "q1-3": "On cherche à « remonter » : on part de $y = \\frac{1}{x - 1}$ et on isole $x$. On inverse : $x - 1 = \\frac{1}{y}$, puis on ajoute $1$ : $x = \\frac{1}{y} + 1$. Test : $f(2) = 1$, et la réciproque renvoie $\\frac{1}{1} + 1 = 2$. On retombe sur le point de départ.",
  "q1-4": "Il y a $5$ cases à remplir à l'arrivée, mais seulement $4$ flèches qui partent. Avec $4$ flèches, on atteint au maximum $4$ cases : il en reste au moins une vide. Une surjection est donc impossible.",
  "q2-1": "Quand on multiplie deux polynômes, les degrés s'additionnent : $3 + 4 = 7$. Exemple : $x^3 \\times x^4 = x^7$. Le piège est de multiplier $3 \\times 4 = 12$.",
  "q2-2": "Raccourci : le reste de la division par $(X - 2)$ vaut simplement $P(2)$. On remplace : $8 - 8 + 5 = 5$. Pas besoin de poser toute la division.",
  "q2-3": "On reconnaît $9x^2 = (3x)^2$ et $25 = 5^2$. C'est une différence de deux carrés, donc $a^2 - b^2 = (a - b)(a + b)$ avec $a = 3x$ et $b = 5$. Vérification en redéveloppant : $(3x - 5)(3x + 5) = 9x^2 - 25$.",
  "q3-1": "On divise par $-3$ des deux côtés. Comme $-3$ est négatif, on retourne le signe : $\\ge$ devient $\\le$. Donc $x \\le \\frac{12}{-3} = -4$. Test avec $x = -5$ : $-3 \\times (-5) = 15 \\ge 12$, c'est vrai.",
  "q3-2": "L'équation dit « $0 \\times x = 5$ ». Mais $0$ fois n'importe quel nombre vaut $0$, jamais $5$. Il n'y a aucune solution : l'ensemble des solutions est vide, $S = \\emptyset$.",
  "q4-1": "$\\Delta < 0$ signifie que la parabole ne coupe jamais l'axe horizontal. Elle reste donc entièrement d'un seul côté, et ce côté est donné par $a$ : positif si $a > 0$, négatif si $a < 0$.",
  "q4-2": "Pas besoin de trouver les racines : $S = -\\frac{b}{a} = -\\frac{-8}{2} = 4$ et $P = \\frac{c}{a} = \\frac{6}{2} = 3$. Vérification : les racines sont $1$ et $3$, leur somme fait $4$ et leur produit fait $3$. Attention au signe : $b = -8$ donc $-b = +8$.",
  "q5-1": "Déterminant = (haut-gauche × bas-droite) − (haut-droite × bas-gauche) $= 3 \\times 4 - 5 \\times 2 = 12 - 10 = 2$. Le piège classique est de faire une addition au lieu de la soustraction, ou de se tromper dans l'ordre.",
  "q5-2": "Contre-exemple : $A = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ et $B = \\begin{pmatrix} 1 & 0 \\\\ 1 & 1 \\end{pmatrix}$. On trouve $AB = \\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix}$ mais $BA = \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\end{pmatrix}$. Ce n'est pas pareil. Contrairement aux nombres, l'ordre compte, même pour des matrices carrées.",
  "q1-5": "On cherche tous les nombres dont le carré tombe entre $1$ et $4$. Le carré de $1{,}5$ est $2{,}25$ : ça marche. Mais le carré de $-1{,}5$ aussi ! Il ne faut donc pas oublier les négatifs. La réponse $[1, 2]$ oublie les négatifs ; $[-2, 2]$ inclut $0$, dont le carré ($0$) n'est pas dans $[1, 4]$ ; $[1, 16]$ est l'image DIRECTE de $[1, 4]$, pas l'image réciproque.",
  "q1-6": "On applique la machine aux deux bouts : $0 \\to 1$ et $3 \\to 7$. Comme la machine ne fait que monter, tout ce qui est entre les deux bouts donne des résultats entre $1$ et $7$. $[0, 3]$ est le groupe de DÉPART, pas son image. Les réponses $[1, 6]$ et $[2, 7]$ viennent d'une erreur de calcul à un bout."
};


// --- js/data/examples.js ---
// Exercices types corrigés : les modèles d'exercices que l'on retrouve en devoir.
// t = titre, q = énoncé, s = étapes de la correction, r = réponse finale (LaTeX)

const exampleBank = {
  "notion-1-a1": [
    { t: "Vrai ou faux sur les appartenances", q: "Soit $E = \\{1, 2, 3\\}$ et $A = \\{1, 2\\}$. Dire si c'est vrai ou faux : (a) $3 \\in A$ ; (b) $A \\subset E$ ; (c) $\\{3\\} \\subset E$ ; (d) $\\emptyset \\subset A$.", s: ["(a) $3$ n'est pas dans la liste de $A$ : faux.", "(b) Tous les éléments de $A$ ($1$ et $2$) sont dans $E$ : vrai.", "(c) $\\{3\\}$ est un petit ensemble dont l'unique élément est dans $E$ : vrai.", "(d) L'ensemble vide est inclus dans tout ensemble : vrai."], r: "\\text{(a) faux ; (b) vrai ; (c) vrai ; (d) vrai}" },
    { t: "Écrire l'ensemble des parties", q: "Écrire $\\mathcal{P}(E)$ pour $E = \\{1, 2, 3\\}$.", s: ["Parties à $0$ élément : $\\emptyset$.", "Parties à $1$ élément : $\\{1\\}, \\{2\\}, \\{3\\}$.", "Parties à $2$ éléments : $\\{1,2\\}, \\{1,3\\}, \\{2,3\\}$.", "Partie à $3$ éléments : $\\{1,2,3\\}$.", "Vérification : $2^3 = 8$ et on a bien $1 + 3 + 3 + 1 = 8$ parties."], r: "\\mathcal{P}(E) \\text{ a } 8 \\text{ éléments}" },
    { t: "Prouver que deux ensembles sont égaux (double inclusion)", q: "Soit $A = \\{x \\in \\mathbb{R} \\mid x^2 = 4\\}$ et $B = \\{-2, 2\\}$. Montrer que $A = B$.", s: ["$A \\subset B$ : si $x \\in A$, alors $x^2 = 4$, donc $x = 2$ ou $x = -2$, donc $x \\in B$.", "$B \\subset A$ : $2^2 = 4$ et $(-2)^2 = 4$, donc $2$ et $-2$ sont dans $A$.", "Chaque ensemble est dans l'autre : ils sont égaux."], r: "A = B" }
  ],
  "notion-1-a2": [
    { t: "Problème de classe (à faire avec un schéma de Venn)", q: "Dans une classe de $40$ élèves, $25$ font du football, $18$ du théâtre et $8$ font les deux. Combien font au moins une activité ? Aucune ? Du football seulement ?", s: ["Au moins une activité : on retire les « doubles » comptés : $25 + 18 - 8 = 35$.", "Aucune activité : $40 - 35 = 5$.", "Football seulement : $25 - 8 = 17$."], r: "35 \\text{ ; } 5 \\text{ ; } 17" },
    { t: "Opérations sur des listes", q: "Soit $E = \\{1,2,3,4,5,6\\}$, $A = \\{1,2,3,4\\}$ et $B = \\{3,4,5\\}$. Calculer $A \\cap B$, $A \\cup B$, $\\overline{A}$ (complémentaire dans $E$) et $B \\setminus A$.", s: ["$A \\cap B$ : éléments communs, donc $\\{3, 4\\}$.", "$A \\cup B$ : tout rassembler, donc $\\{1,2,3,4,5\\}$.", "$\\overline{A}$ : ce qui est dans $E$ mais pas dans $A$, donc $\\{5, 6\\}$.", "$B \\setminus A$ : dans $B$ mais pas dans $A$, donc $\\{5\\}$."], r: "A\\cap B=\\{3,4\\},\\ A\\cup B=\\{1,2,3,4,5\\},\\ \\overline{A}=\\{5,6\\},\\ B\\setminus A=\\{5\\}" },
    { t: "Produit cartésien", q: "Soit $A = \\{a, b\\}$ et $B = \\{1, 2, 3\\}$. Écrire $A \\times B$ et dire si $A \\times B = B \\times A$.", s: ["On associe chaque élément de $A$ à chaque élément de $B$ : $(a,1), (a,2), (a,3), (b,1), (b,2), (b,3)$.", "Cela fait $2 \\times 3 = 6$ couples.", "$B \\times A$ contient par exemple $(1, a)$, qui n'est pas un élément de $A \\times B$ : l'ordre compte."], r: "A \\times B \\neq B \\times A" }
  ],
  "notion-1-b1": [
    { t: "Une relation d'ordre", q: "Sur $\\mathbb{R}$, on pose $x \\, R \\, y \\iff x \\leq y$. Étudier réflexivité, symétrie, antisymétrie et transitivité.", s: ["Réflexive : $x \\leq x$ est vrai.", "Symétrique ? $1 \\leq 2$ est vrai mais $2 \\leq 1$ est faux : non symétrique.", "Antisymétrique : si $x \\leq y$ et $y \\leq x$, alors $x = y$ : oui.", "Transitive : si $x \\leq y$ et $y \\leq z$, alors $x \\leq z$ : oui."], r: "R \\text{ est une relation d'ordre}" },
    { t: "Une relation d'équivalence et ses classes", q: "Sur $\\mathbb{Z}$, on pose $x \\, R \\, y \\iff x - y$ est un multiple de $3$. Montrer que $R$ est une relation d'équivalence et donner ses classes.", s: ["Réflexive : $x - x = 0 = 3 \\times 0$.", "Symétrique : si $x - y = 3k$, alors $y - x = 3(-k)$.", "Transitive : si $x - y = 3k$ et $y - z = 3k'$, alors $x - z = 3(k + k')$.", "Classes : on regroupe selon le reste de la division par $3$."], r: "\\text{3 classes : reste } 0,\\ 1 \\text{ ou } 2" },
    { t: "Relation de divisibilité", q: "Sur $\\mathbb{N}^*$, on pose $x \\, R \\, y \\iff x$ divise $y$. Est-ce une relation d'ordre ? Total ?", s: ["Réflexive : $x$ divise $x$.", "Antisymétrique : si $x$ divise $y$ et $y$ divise $x$, alors $x = y$.", "Transitive : si $x$ divise $y$ et $y$ divise $z$, alors $x$ divise $z$.", "Total ? $2$ ne divise pas $3$ et $3$ ne divise pas $2$ : ils ne sont pas comparables."], r: "\\text{ordre partiel, pas total}" }
  ],
  "notion-1-c1": [
    { t: "Calculer une image et un antécédent", q: "Soit $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = 3x - 2$. Calculer $f(0)$, $f(2)$ et trouver l'antécédent de $7$.", s: ["$f(0) = 3 \\times 0 - 2 = -2$.", "$f(2) = 3 \\times 2 - 2 = 4$.", "Antécédent de $7$ : on résout $3x - 2 = 7$, donc $3x = 9$ et $x = 3$."], r: "f(0)=-2,\\ f(2)=4,\\ \\text{antécédent de } 7 : 3" },
    { t: "Est-ce une application ?", q: "On définit des flèches de $\\{1, 2, 3\\}$ vers $\\{a, b\\}$ : $1 \\to a$, $1 \\to b$, $2 \\to a$. Est-ce une application ?", s: ["Une application exige exactement une flèche par élément de départ.", "$1$ a deux flèches ($a$ et $b$) : c'est interdit.", "$3$ n'a aucune flèche : c'est interdit aussi."], r: "\\text{Ce n'est pas une application}" },
    { t: "Antécédents avec le carré", q: "Soit $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2$. Déterminer l'image de $-3$, les antécédents de $9$ et ceux de $-1$.", s: ["Image de $-3$ : $(-3)^2 = 9$.", "Antécédents de $9$ : $x^2 = 9$ donne $x = 3$ ou $x = -3$.", "Antécédents de $-1$ : $x^2 = -1$ est impossible dans $\\mathbb{R}$, il n'y en a aucun."], r: "9 ;\\ \\{-3, 3\\} ;\\ \\emptyset" }
  ],
  "notion-1-c2": [
    { t: "Restreindre pour obtenir une injection", q: "Soit $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2 - 1$. Montrer que $f$ n'est pas injective, puis que sa restriction à $[0, +\\infty[$ l'est.", s: ["$f(-1) = 0$ et $f(1) = 0$ avec $-1 \\neq 1$ : $f$ n'est pas injective.", "Restriction : on suppose $a, b \\geq 0$ et $a^2 - 1 = b^2 - 1$, donc $a^2 = b^2$.", "Donc $(a - b)(a + b) = 0$ : $a = b$ ou $a + b = 0$. Comme $a, b \\geq 0$, $a + b = 0$ force $a = b = 0$. Dans tous les cas $a = b$ : la restriction est injective."], r: "f \\text{ non injective, mais } f_{|[0,+\\infty[} \\text{ injective}" },
    { t: "Identifier une restriction", q: "Soit $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = |x|$. Que devient $f$ restreinte à $[0, +\\infty[$ ?", s: ["Pour $x \\geq 0$, $|x| = x$.", "La restriction a donc pour formule $x \\mapsto x$ sur $[0, +\\infty[$."], r: "f_{|[0,+\\infty[}(x) = x" },
    { t: "Un prolongement", q: "Soit $g : \\mathbb{R}^* \\to \\mathbb{R}$, $g(x) = \\frac{x^2}{x}$. Trouver un prolongement à $\\mathbb{R}$.", s: ["Pour $x \\neq 0$, $\\frac{x^2}{x} = x$, donc $g(x) = x$.", "Posons $h : \\mathbb{R} \\to \\mathbb{R}$, $h(x) = x$. Elle coïncide avec $g$ sur $\\mathbb{R}^*$ et est définie aussi en $0$."], r: "h(x) = x \\text{ prolonge } g" }
  ],
  "notion-1-c3": [
    { t: "Prouver l'injectivité d'une fonction affine", q: "Montrer que $f(x) = 5x - 3$ est injective sur $\\mathbb{R}$.", s: ["On suppose $f(a) = f(b)$, c'est-à-dire $5a - 3 = 5b - 3$.", "On ajoute $3$ : $5a = 5b$.", "On divise par $5$ : $a = b$."], r: "f \\text{ est injective}" },
    { t: "Prouver qu'une fonction n'est pas injective", q: "La fonction $g : \\mathbb{R} \\to \\mathbb{R}$, $g(x) = x^2$ est-elle injective ?", s: ["On cherche deux nombres différents avec la même image.", "$g(-1) = 1$ et $g(1) = 1$ avec $-1 \\neq 1$."], r: "g \\text{ n'est pas injective}" },
    { t: "Injectivité avec une fraction", q: "Montrer que $f(x) = \\frac{x}{x + 1}$ est injective sur $\\mathbb{R} \\setminus \\{-1\\}$.", s: ["On suppose $\\frac{a}{a + 1} = \\frac{b}{b + 1}$.", "Produit en croix : $a(b + 1) = b(a + 1)$, soit $ab + a = ab + b$.", "On simplifie : $a = b$."], r: "f \\text{ est injective}" }
  ],
  "notion-1-c4": [
    { t: "Surjectivité d'une fonction affine", q: "Montrer que $f(x) = 4x + 1$ est surjective de $\\mathbb{R}$ dans $\\mathbb{R}$.", s: ["On prend $y \\in \\mathbb{R}$ quelconque et on résout $4x + 1 = y$.", "$x = \\frac{y - 1}{4}$, qui est bien un réel.", "Tout $y$ a donc un antécédent."], r: "f \\text{ est surjective}" },
    { t: "Changer l'ensemble d'arrivée", q: "Soit $f : \\mathbb{R} \\to [0, +\\infty[$, $f(x) = x^2$. Est-elle surjective ?", s: ["On prend $y \\geq 0$ quelconque.", "On résout $x^2 = y$ : $x = \\sqrt{y}$ convient, car $y \\geq 0$.", "Tout élément de $[0, +\\infty[$ est atteint."], r: "f \\text{ est surjective}" },
    { t: "Une fonction non surjective", q: "Soit $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2 + 1$. Est-elle surjective ?", s: ["Prenons $y = 0$ : il faudrait $x^2 + 1 = 0$, soit $x^2 = -1$.", "C'est impossible dans $\\mathbb{R}$ : $0$ n'a pas d'antécédent."], r: "f \\text{ n'est pas surjective}" }
  ],
  "notion-1-c5": [
    { t: "Prouver qu'une fonction est bijective", q: "Montrer que $f(x) = 3x + 2$ est bijective de $\\mathbb{R}$ dans $\\mathbb{R}$.", s: ["On prend $y$ quelconque et on résout $3x + 2 = y$.", "$x = \\frac{y - 2}{3}$ : une solution existe (surjectivité) et elle est unique (injectivité)."], r: "f \\text{ est bijective}" },
    { t: "Rendre bijective une fonction qui ne l'est pas", q: "La fonction $x \\mapsto x^2$ de $\\mathbb{R}$ dans $\\mathbb{R}$ est-elle bijective ? Comment la rendre bijective ?", s: ["Elle n'est ni injective ($f(-1) = f(1)$) ni surjective ($-1$ sans antécédent).", "On restreint le départ à $[0, +\\infty[$ et l'arrivée à $[0, +\\infty[$.", "Pour $y \\geq 0$, l'équation $x^2 = y$ a une seule solution positive, $\\sqrt{y}$."], r: "[0,+\\infty[ \\to [0,+\\infty[,\\ x \\mapsto x^2 \\text{ est bijective}" },
    { t: "La fonction inverse", q: "Montrer que $f : \\mathbb{R}^* \\to \\mathbb{R}^*$, $f(x) = \\frac{1}{x}$ est bijective.", s: ["Pour $y \\in \\mathbb{R}^*$, on résout $\\frac{1}{x} = y$ : $x = \\frac{1}{y}$, qui existe et est unique.", "Remarque : $f$ est sa propre réciproque."], r: "f \\text{ est bijective}" }
  ],
  "notion-1-c6": [
    { t: "Composer deux fonctions", q: "Soit $f(x) = x + 3$ et $g(x) = x^2$. Calculer $g \\circ f$ et $f \\circ g$, puis les valeurs en $x = 1$.", s: ["$(g \\circ f)(x) = g(x + 3) = (x + 3)^2$.", "$(f \\circ g)(x) = f(x^2) = x^2 + 3$.", "En $x = 1$ : $(1 + 3)^2 = 16$ et $1 + 3 = 4$."], r: "g\\circ f \\neq f \\circ g" },
    { t: "Composition de deux fonctions affines", q: "Soit $f(x) = 2x - 1$ et $g(x) = 3x + 4$. Calculer $g \\circ f$ et $f \\circ g$.", s: ["$(g \\circ f)(x) = 3(2x - 1) + 4 = 6x - 3 + 4 = 6x + 1$.", "$(f \\circ g)(x) = 2(3x + 4) - 1 = 6x + 8 - 1 = 6x + 7$."], r: "g\\circ f(x) = 6x+1 \\text{ ; } f\\circ g(x) = 6x+7" },
    { t: "Ensemble de définition d'une composée", q: "Soit $f(x) = x - 1$ et $g(x) = \\sqrt{x}$. Donner $g \\circ f$ et son ensemble de définition.", s: ["$(g \\circ f)(x) = g(x - 1) = \\sqrt{x - 1}$.", "Il faut que $x - 1 \\geq 0$ pour que la racine existe, donc $x \\geq 1$."], r: "g\\circ f(x) = \\sqrt{x-1},\\ x \\in [1,+\\infty[" }
  ],
  "notion-1-c7": [
    { t: "Réciproque d'une fonction affine", q: "Déterminer la réciproque de $f(x) = 3x - 6$.", s: ["On pose $y = 3x - 6$.", "On isole $x$ : $3x = y + 6$, donc $x = \\frac{y + 6}{3}$.", "Vérification : $f(4) = 6$ et $f^{-1}(6) = \\frac{12}{3} = 4$."], r: "f^{-1}(y) = \\frac{y+6}{3}" },
    { t: "Réciproque d'une fonction homographique", q: "Soit $f : \\mathbb{R} \\setminus \\{2\\} \\to \\mathbb{R} \\setminus \\{1\\}$, $f(x) = \\frac{x + 1}{x - 2}$. Déterminer $f^{-1}$.", s: ["On pose $y = \\frac{x + 1}{x - 2}$, donc $y(x - 2) = x + 1$.", "On développe : $yx - 2y = x + 1$, donc $x(y - 1) = 2y + 1$.", "Comme $y \\neq 1$, $x = \\frac{2y + 1}{y - 1}$.", "Vérification : $f(3) = 4$ et $f^{-1}(4) = \\frac{9}{3} = 3$."], r: "f^{-1}(y) = \\frac{2y+1}{y-1}" },
    { t: "La racine carrée comme réciproque", q: "Soit $f : [0, +\\infty[ \\to [0, +\\infty[$, $f(x) = x^2$. Déterminer $f^{-1}$.", s: ["$f$ est bijective sur ces ensembles (notion précédente).", "On résout $y = x^2$ avec $x \\geq 0$ : $x = \\sqrt{y}$.", "Vérification : $f(5) = 25$ et $\\sqrt{25} = 5$."], r: "f^{-1}(y) = \\sqrt{y}" }
  ],
  "notion-2-a1": [
    { t: "Degré après développement", q: "Développer $P(x) = (x + 1)(x^2 - 3x) + 2x$ et donner son degré.", s: ["$(x + 1)(x^2 - 3x) = x^3 - 3x^2 + x^2 - 3x = x^3 - 2x^2 - 3x$.", "On ajoute $2x$ : $P(x) = x^3 - 2x^2 - x$.", "Le plus grand exposant est $3$."], r: "P(x) = x^3 - 2x^2 - x,\\ \\deg P = 3" },
    { t: "Identification des coefficients", q: "Trouver $a$, $b$, $c$ tels que $ax^2 + bx + c = 2(x - 1)^2 + 3$ pour tout $x$.", s: ["On développe : $2(x - 1)^2 + 3 = 2x^2 - 4x + 2 + 3 = 2x^2 - 4x + 5$.", "On compare terme à terme : $a = 2$, $b = -4$, $c = 5$."], r: "a = 2,\\ b = -4,\\ c = 5" },
    { t: "Degré d'une somme et d'un produit", q: "Soit $P(x) = x^3 + x$ et $Q(x) = -x^3 + 2$. Donner le degré de $P + Q$ et de $P \\times Q$.", s: ["$P + Q = x + 2$ : les termes en $x^3$ s'annulent, le degré est $1$.", "$P \\times Q$ : les degrés s'additionnent, $3 + 3 = 6$."], r: "\\deg(P+Q) = 1 \\text{ ; } \\deg(PQ) = 6" }
  ],
  "notion-2-b1": [
    { t: "Développer avec un produit", q: "Développer $(x - 2)(x^2 + 2x + 4)$.", s: ["On multiplie chaque terme : $x^3 + 2x^2 + 4x - 2x^2 - 4x - 8$.", "On simplifie : les termes en $x^2$ et en $x$ s'annulent."], r: "x^3 - 8" },
    { t: "Reconnaître une identité remarquable", q: "Factoriser $4x^2 - 12x + 9$.", s: ["$4x^2 = (2x)^2$ et $9 = 3^2$, et $12x = 2 \\times 2x \\times 3$.", "C'est donc de la forme $a^2 - 2ab + b^2 = (a - b)^2$ avec $a = 2x$ et $b = 3$."], r: "(2x - 3)^2" },
    { t: "Factorisation par regroupement", q: "Factoriser $x^3 + x^2 - x - 1$.", s: ["On regroupe : $x^2(x + 1) - (x + 1)$.", "Facteur commun $(x + 1)$ : $(x + 1)(x^2 - 1)$.", "Comme $x^2 - 1 = (x - 1)(x + 1)$, on obtient $(x + 1)^2(x - 1)$.", "Vérification : $(x^2 + 2x + 1)(x - 1) = x^3 + x^2 - x - 1$."], r: "(x+1)^2(x-1)" }
  ],
  "notion-2-c1": [
    { t: "Montrer qu'un nombre est racine et factoriser", q: "Montrer que $2$ est racine de $P(x) = x^3 - 3x^2 + 4$, puis factoriser $P$.", s: ["$P(2) = 8 - 12 + 4 = 0$ : $2$ est racine.", "Horner avec $1, -3, 0, 4$ et $a = 2$ : $1$ ; $-3 + 2 = -1$ ; $0 - 2 = -2$ ; $4 - 4 = 0$.", "Quotient : $x^2 - x - 2 = (x - 2)(x + 1)$.", "Donc $P(x) = (x - 2)^2(x + 1)$."], r: "P(x) = (x-2)^2(x+1)" },
    { t: "Racines d'un trinôme et factorisation", q: "Factoriser $P(x) = x^2 + x - 6$.", s: ["$\\Delta = 1 + 24 = 25$, donc les racines sont $\\frac{-1 \\pm 5}{2}$, soit $2$ et $-3$.", "$P(x) = (x - 2)(x + 3)$."], r: "P(x) = (x-2)(x+3)" },
    { t: "Trouver un paramètre", q: "Pour quelle valeur de $m$ le nombre $1$ est-il racine de $x^3 + mx - 5$ ?", s: ["On remplace $x$ par $1$ : $1 + m - 5 = 0$.", "Donc $m = 4$.", "Vérification : $1 + 4 - 5 = 0$."], r: "m = 4" }
  ],
  "notion-2-c2": [
    { t: "Division avec le schéma de Horner", q: "Diviser $P(x) = 2x^3 - 3x^2 + x - 5$ par $(x - 2)$.", s: ["Coefficients $2, -3, 1, -5$ et $a = 2$ : $2$ ; $-3 + 4 = 1$ ; $1 + 2 = 3$ ; $-5 + 6 = 1$.", "Quotient : $2x^2 + x + 3$, reste : $1$.", "Vérification : $P(2) = 16 - 12 + 2 - 5 = 1$."], r: "P(x) = (x-2)(2x^2+x+3) + 1" },
    { t: "Division sans reste", q: "Diviser $x^3 + 1$ par $x + 1$.", s: ["Horner avec $1, 0, 0, 1$ et $a = -1$ : $1$ ; $0 - 1 = -1$ ; $0 + 1 = 1$ ; $1 - 1 = 0$.", "Le reste est $0$ : la division tombe juste."], r: "x^3 + 1 = (x+1)(x^2 - x + 1)" },
    { t: "Division posée par un trinôme", q: "Diviser $x^4 - 1$ par $x^2 + 1$.", s: ["$x^4 \\div x^2 = x^2$ ; $x^2(x^2 + 1) = x^4 + x^2$ ; reste partiel $-x^2 - 1$.", "$-x^2 \\div x^2 = -1$ ; $-1 \\times (x^2 + 1) = -x^2 - 1$ ; reste $0$."], r: "x^4 - 1 = (x^2+1)(x^2-1)" }
  ],
  "notion-3-a1": [
    { t: "Un problème de la vie courante", q: "Un taxi facture $500$ FCFA de prise en charge plus $300$ FCFA par kilomètre. Un trajet coûte $4100$ FCFA. Combien de kilomètres ?", s: ["On note $x$ le nombre de kilomètres : $500 + 300x = 4100$.", "On retire $500$ : $300x = 3600$.", "On divise par $300$ : $x = 12$.", "Vérification : $500 + 300 \\times 12 = 4100$."], r: "x = 12 \\text{ km}" },
    { t: "Équation avec fractions", q: "Résoudre $\\frac{x + 1}{2} + \\frac{x - 1}{3} = 4$.", s: ["Le plus petit multiple commun de $2$ et $3$ est $6$ : on multiplie tout par $6$.", "$3(x + 1) + 2(x - 1) = 24$, soit $5x + 1 = 24$.", "$5x = 23$, donc $x = \\frac{23}{5}$.", "Vérification : $\\frac{28/5}{2} + \\frac{18/5}{3} = \\frac{14}{5} + \\frac{6}{5} = 4$."], r: "S = \\left\\{\\frac{23}{5}\\right\\}" },
    { t: "Équation avec un paramètre", q: "Résoudre selon $m$ : $mx + 2 = x + m$.", s: ["On regroupe : $mx - x = m - 2$, donc $(m - 1)x = m - 2$.", "Si $m \\neq 1$ : $x = \\frac{m - 2}{m - 1}$.", "Si $m = 1$ : l'équation devient $0 \\times x = -1$, ce qui est impossible."], r: "m \\neq 1 : S = \\left\\{\\frac{m-2}{m-1}\\right\\} \\text{ ; } m = 1 : S = \\emptyset" }
  ],
  "notion-3-b1": [
    { t: "Inéquation simple", q: "Résoudre $3x - 5 \\leq 7$.", s: ["On ajoute $5$ : $3x \\leq 12$.", "On divise par $3$ (positif, le sens ne change pas) : $x \\leq 4$."], r: "S = ]-\\infty, 4]" },
    { t: "Avec un coefficient négatif", q: "Résoudre $-4x + 8 < 0$.", s: ["On retire $8$ : $-4x < -8$.", "On divise par $-4$ : le nombre est négatif, on retourne le signe : $x > 2$.", "Test : en $x = 3$, $-12 + 8 = -4 < 0$ est vrai."], r: "S = ]2, +\\infty[" },
    { t: "Système de deux inéquations", q: "Résoudre le système $2x - 1 > 3$ et $x + 4 \\leq 10$.", s: ["Première : $2x > 4$, donc $x > 2$.", "Seconde : $x \\leq 6$.", "Les deux doivent être vraies : on prend l'intersection."], r: "S = ]2, 6]" }
  ],
  "notion-4-a1": [
    { t: "Deux solutions (cas $\\Delta > 0$)", q: "Résoudre $2x^2 - 3x - 2 = 0$.", s: ["$a = 2$, $b = -3$, $c = -2$.", "$\\Delta = 9 + 16 = 25$, donc $\\sqrt{\\Delta} = 5$.", "$x_1 = \\frac{3 + 5}{4} = 2$ et $x_2 = \\frac{3 - 5}{4} = -\\frac{1}{2}$.", "Vérification : $2 \\times 4 - 6 - 2 = 0$."], r: "S = \\left\\{-\\frac{1}{2}, 2\\right\\}" },
    { t: "Une solution double (cas $\\Delta = 0$)", q: "Résoudre $x^2 - 6x + 9 = 0$.", s: ["$\\Delta = 36 - 36 = 0$.", "$x = \\frac{6}{2} = 3$.", "On le voit aussi directement : $x^2 - 6x + 9 = (x - 3)^2$."], r: "S = \\{3\\}" },
    { t: "Aucune solution (cas $\\Delta < 0$)", q: "Résoudre $x^2 + x + 1 = 0$.", s: ["$\\Delta = 1 - 4 = -3 < 0$.", "Une racine carrée d'un nombre négatif n'existe pas dans $\\mathbb{R}$."], r: "S = \\emptyset" },
    { t: "Forme canonique", q: "Mettre $x^2 - 4x + 1$ sous forme canonique et résoudre $x^2 - 4x + 1 = 0$.", s: ["$x^2 - 4x = (x - 2)^2 - 4$, donc $x^2 - 4x + 1 = (x - 2)^2 - 3$.", "L'équation donne $(x - 2)^2 = 3$, donc $x - 2 = \\pm\\sqrt{3}$."], r: "S = \\{2 - \\sqrt{3}, 2 + \\sqrt{3}\\}" }
  ],
  "notion-4-b1": [
    { t: "Inéquation « inférieure ou égale à zéro »", q: "Résoudre $x^2 - 3x + 2 \\leq 0$.", s: ["$\\Delta = 9 - 8 = 1$, racines $\\frac{3 \\pm 1}{2}$, soit $1$ et $2$.", "$a = 1 > 0$ : le trinôme est négatif entre les racines.", "Les crochets sont fermés car l'inégalité est large."], r: "S = [1, 2]" },
    { t: "Trinôme avec $a < 0$", q: "Résoudre $-x^2 + 4 > 0$.", s: ["$-x^2 + 4 = 0$ donne $x = 2$ ou $x = -2$.", "$a = -1 < 0$ : le trinôme est positif entre les racines.", "Test : en $x = 0$, $4 > 0$ est vrai."], r: "S = ]-2, 2[" },
    { t: "Toujours positif", q: "Montrer que $x^2 + 2x + 5 > 0$ pour tout réel $x$.", s: ["$\\Delta = 4 - 20 = -16 < 0$ : pas de racine.", "Le trinôme a donc toujours le signe de $a = 1$, c'est-à-dire positif.", "On peut aussi écrire $x^2 + 2x + 5 = (x + 1)^2 + 4 > 0$."], r: "S = \\mathbb{R}" }
  ],
  "notion-5-a1": [
    { t: "Dimension et transposée", q: "Donner la dimension de $A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{pmatrix}$ et sa transposée.", s: ["$A$ a $2$ lignes et $3$ colonnes : dimension $2 \\times 3$.", "On échange lignes et colonnes pour obtenir $A^T$ : elle a $3$ lignes et $2$ colonnes."], r: "A^T = \\begin{pmatrix} 1 & 4 \\\\ 2 & 5 \\\\ 3 & 6 \\end{pmatrix}" },
    { t: "Soustraction et multiple", q: "Soit $A = \\begin{pmatrix} 2 & 0 \\\\ 1 & 3 \\end{pmatrix}$ et $B = \\begin{pmatrix} 1 & 4 \\\\ -2 & 5 \\end{pmatrix}$. Calculer $A - B$ et $3B$.", s: ["$A - B$ case par case : $2 - 1 = 1$, $0 - 4 = -4$, $1 - (-2) = 3$, $3 - 5 = -2$.", "$3B$ : on triple chaque case : $3, 12, -6, 15$."], r: "A - B = \\begin{pmatrix} 1 & -4 \\\\ 3 & -2 \\end{pmatrix} \\text{ ; } 3B = \\begin{pmatrix} 3 & 12 \\\\ -6 & 15 \\end{pmatrix}" },
    { t: "Trouver des coefficients inconnus", q: "Trouver $x$ et $y$ tels que $\\begin{pmatrix} x & 2 \\\\ 3 & y \\end{pmatrix} + \\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix} = \\begin{pmatrix} 4 & 3 \\\\ 4 & 6 \\end{pmatrix}$.", s: ["Case en haut à gauche : $x + 1 = 4$, donc $x = 3$.", "Case en bas à droite : $y + 1 = 6$, donc $y = 5$.", "Les autres cases sont cohérentes : $2 + 1 = 3$ et $3 + 1 = 4$."], r: "x = 3,\\ y = 5" }
  ],
  "notion-5-b1": [
    { t: "Produit de matrices : l'ordre compte", q: "Soit $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$ et $B = \\begin{pmatrix} 3 & 0 \\\\ 1 & 4 \\end{pmatrix}$. Calculer $AB$ et $BA$.", s: ["$AB$ : première ligne $1 \\times 3 + 2 \\times 1 = 5$ et $1 \\times 0 + 2 \\times 4 = 8$ ; seconde ligne $0 \\times 3 + 1 \\times 1 = 1$ et $0 \\times 0 + 1 \\times 4 = 4$.", "$BA$ : première ligne $3 \\times 1 + 0 \\times 0 = 3$ et $3 \\times 2 + 0 \\times 1 = 6$ ; seconde ligne $1 \\times 1 + 4 \\times 0 = 1$ et $1 \\times 2 + 4 \\times 1 = 6$."], r: "AB = \\begin{pmatrix} 5 & 8 \\\\ 1 & 4 \\end{pmatrix} \\neq BA = \\begin{pmatrix} 3 & 6 \\\\ 1 & 6 \\end{pmatrix}" },
    { t: "Déterminant et inverse", q: "Calculer le déterminant et l'inverse de $A = \\begin{pmatrix} 4 & 3 \\\\ 1 & 1 \\end{pmatrix}$.", s: ["$\\det(A) = 4 \\times 1 - 3 \\times 1 = 1$, non nul : l'inverse existe.", "On échange $4$ et $1$, on change le signe de $3$ et de $1$, et on divise par $1$.", "Vérification : $4 \\times 1 + 3 \\times (-1) = 1$ et $4 \\times (-3) + 3 \\times 4 = 0$ : on retrouve la matrice identité."], r: "A^{-1} = \\begin{pmatrix} 1 & -3 \\\\ -1 & 4 \\end{pmatrix}" },
    { t: "Résoudre un système avec l'inverse", q: "Résoudre $2x + y = 5$ et $x + y = 3$ avec une matrice.", s: ["On écrit $AX = B$ avec $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix}$, $X = \\begin{pmatrix} x \\\\ y \\end{pmatrix}$ et $B = \\begin{pmatrix} 5 \\\\ 3 \\end{pmatrix}$.", "$\\det(A) = 2 - 1 = 1$, donc $A^{-1} = \\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix}$.", "$X = A^{-1}B$ : $x = 1 \\times 5 - 1 \\times 3 = 2$ et $y = -5 + 2 \\times 3 = 1$.", "Vérification : $2 \\times 2 + 1 = 5$ et $2 + 1 = 3$."], r: "x = 2,\\ y = 1" }
  ],

  "notion-1-c2b": [
    {
      "t": "Image directe d'une fonction affine",
      "q": "Soit $f(x) = 3x - 1$ de $\\mathbb{R}$ dans $\\mathbb{R}$. Calculer $f([0, 2])$.",
      "s": [
        "$f$ est croissante (coefficient $3 > 0$).",
        "$f(0) = -1$ et $f(2) = 5$."
      ],
      "r": "f([0,2]) = [-1, 5]"
    },
    {
      "t": "Image réciproque : avec ou sans solution",
      "q": "Soit $f(x) = x^2$ de $\\mathbb{R}$ dans $\\mathbb{R}$. Calculer $f^{-1}([0, 4])$ et $f^{-1}([-5, -1])$.",
      "s": [
        "Pour $[0, 4]$ : $0 \\leq x^2 \\leq 4$ donne $|x| \\leq 2$, donc $x \\in [-2, 2]$.",
        "Pour $[-5, -1]$ : il faudrait $x^2 \\leq -1$, ce qui est impossible car un carré n'est jamais négatif."
      ],
      "r": "f^{-1}([0,4]) = [-2, 2] \\text{ ; } f^{-1}([-5,-1]) = \\emptyset"
    },
    {
      "t": "Avec un schéma de flèches",
      "q": "Soit $f : \\{1,2,3,4\\} \\to \\{a,b,c\\}$ avec $f(1) = a$, $f(2) = a$, $f(3) = b$, $f(4) = b$. Calculer $f(\\{1,2\\})$, $f^{-1}(\\{a\\})$ et $f^{-1}(\\{c\\})$.",
      "s": [
        "$f(\\{1,2\\}) = \\{f(1), f(2)\\} = \\{a\\}$ (le $a$ n'est écrit qu'une fois).",
        "Qui arrive sur $a$ ? $1$ et $2$ : $f^{-1}(\\{a\\}) = \\{1, 2\\}$.",
        "Personne n'arrive sur $c$ : $f^{-1}(\\{c\\}) = \\emptyset$."
      ],
      "r": "\\{a\\} \\text{ ; } \\{1,2\\} \\text{ ; } \\emptyset"
    },
    {
      "t": "Vrai ou faux : f⁻¹(B) existe seulement si f est bijective",
      "q": "Vrai ou faux ? « On ne peut parler de $f^{-1}(B)$ que si $f$ est bijective. » Justifier avec un exemple.",
      "s": [
        "C'est faux : l'image réciproque d'une partie existe pour toute application.",
        "Exemple : $f(x) = x^2$ n'est pas bijective de $\\mathbb{R}$ dans $\\mathbb{R}$, pourtant $f^{-1}([1, 4]) = [-2, -1] \\cup [1, 2]$ est bien défini."
      ],
      "r": "\\text{Faux}"
    }
  ]
};


// --- js/data/scratch.js ---
// Explications « depuis zéro » : pour quelqu'un qui n'a jamais fait de maths

const scratchBank = {
 "notion-1-a1": [
  "En maths, on a souvent besoin de parler d'un groupe de choses : les élèves de ta classe, les téléphones de ta famille, les nombres pairs. Ce groupe s'appelle un **ensemble**.",
  "Chaque chose du groupe s'appelle un **élément**. On écrit le groupe entre accolades : $\\{a, b, c\\}$. L'ordre n'a pas d'importance, et on ne répète jamais un élément.",
  "Le symbole $\\in$ se lit « appartient à » ou « est dans ». Si Awa est dans la classe, on écrit : Awa $\\in$ classe.",
  "Si tous les éléments d'un petit groupe sont aussi dans un grand groupe, on dit que le petit est **inclus** dans le grand, avec le symbole $\\subset$. Les filles de la classe sont incluses dans la classe.",
  "Il existe un groupe où il n'y a personne : l'**ensemble vide**, noté $\\emptyset$. Et on peut lister tous les petits groupes possibles qu'on peut former avec les éléments d'un ensemble : c'est l'**ensemble des parties**.",
  "Pour prouver que deux ensembles $A$ et $B$ sont égaux, il y a deux méthodes : la **double inclusion** (on montre $A \\subset B$ puis $B \\subset A$) ou une **chaîne d'équivalences** (on prend un $x$ quelconque et on montre $x \\in A \\iff x \\in B$)."
 ],
 "notion-1-a2": [
  "Imagine deux groupes WhatsApp : « Foot » et « Théâtre ». Certaines personnes sont dans un seul groupe, d'autres dans les deux.",
  "**Union** ($\\cup$) : tous ceux qui sont dans au moins un des deux groupes. Pense au mot « ou ».",
  "**Intersection** ($\\cap$) : seulement ceux qui sont dans les deux groupes en même temps. Pense au mot « et ».",
  "**Différence** : ceux du premier groupe qui ne sont pas dans le second. **Complémentaire** : tous ceux qui ne sont pas dans le groupe, par rapport à l'ensemble de référence (tout le monde).",
  "**Produit cartésien** : on fabrique tous les couples possibles en prenant un élément dans chaque groupe, comme associer chaque plat d'un menu avec chaque boisson. L'ordre compte : (riz, jus) n'est pas (jus, riz).",
  "Les **lois de De Morgan** disent que le contraire de « $A$ ou $B$ » est « pas $A$ ET pas $B$ ». C'est exactement la règle de logique « non (P ou Q) = (non P) et (non Q) » appliquée aux éléments.",
  "Pour compter : $|A \\cup B| = |A| + |B| - |A \\cap B|$ et $|A \\times B| = |A| \\times |B|$. Attention : $A \\times B$ n'est pas égal à $B \\times A$, car $(1, 0) \\neq (0, 1)$."
 ],
 "notion-1-b1": [
  "Une **relation**, c'est une manière de dire que deux choses sont liées : « Moussa est plus grand que Awa », « 6 est un multiple de 3 », « Awa a le même âge que Fatou ».",
  "Pour étudier une relation, on se pose trois questions simples.",
  "1) **Réflexive** : est-ce que chaque élément est lié à lui-même ? (« avoir le même âge que » : oui, j'ai le même âge que moi.)",
  "2) **Symétrique** : si A est lié à B, est-ce que B est lié à A ? (« avoir le même âge » : oui. « être plus grand que » : non.)",
  "3) **Transitive** : si A est lié à B et B est lié à C, est-ce que A est lié à C ? (« être plus grand que » : oui, c'est un effet de chaîne.)",
  "Quand les trois réponses sont oui, c'est une **relation d'équivalence** : elle range tout le monde dans des paquets de « pareils », qu'on appelle des **classes**.",
  "Il y a une quatrième propriété : **antisymétrique**. Si A est lié à B et B est lié à A, alors A et B sont le même élément. Une relation réflexive, antisymétrique et transitive s'appelle une **relation d'ordre** (comme « plus petit ou égal »).",
  "L'exemple star des relations d'équivalence : la **congruence modulo $n$**, c'est-à-dire « avoir le même reste dans la division par $n$ »."
 ],
 "notion-1-c1": [
  "Une **application**, c'est une règle qui, à chaque élément d'un premier groupe (le **départ**), associe **un seul** élément d'un second groupe (l'**arrivée**). Exemple : à chaque élève, on associe son numéro de table.",
  "Deux règles à retenir : personne ne reste sans flèche, et personne n'a deux flèches.",
  "Si un élève est assis à la table 4, on dit que 4 est l'**image** de l'élève, et que l'élève est un **antécédent** de 4. Plusieurs élèves peuvent partager la même table : ce n'est pas un problème.",
  "On écrit $f(x)$ pour « l'image de $x$ ». Si $f(x) = 2x + 1$, alors $f(3) = 2 \\times 3 + 1 = 7$."
 ],
 "notion-1-c2": [
  "Imagine une machine à calculer qui accepte tous les nombres. Une **restriction**, c'est décider de ne lui donner que certains nombres (par exemple seulement les positifs). La machine ne change pas : on réduit simplement ce qu'on lui donne.",
  "Pourquoi faire ça ? Parfois, avec moins de nombres, la machine devient plus « propre » : elle ne donne plus deux fois la même réponse.",
  "Un **prolongement**, c'est l'inverse : on étend la machine pour qu'elle accepte plus de nombres, en gardant les mêmes résultats sur les anciens."
 ],
 "notion-1-c2b": [
  "Reprenons l'idée des flèches entre deux groupes : le départ (on l'appelle $E$) et l'arrivée (on l'appelle $F$).",
  "**Image directe** : tu choisis un groupe $A$ au départ. Tu suis toutes les flèches qui partent de $A$, et tu notes tous les points d'arrivée touchés. Ce paquet de points s'appelle $f(A)$. Question à se poser : « où vont atterrir les éléments de $A$ ? »",
  "**Image réciproque** : tu choisis un groupe $B$ à l'arrivée. Tu cherches tous les points de départ dont la flèche tombe dans $B$. Ce paquet s'appelle $f^{-1}(B)$. Question à se poser : « qui arrive dans $B$ ? »",
  "Exemple concret : à chaque élève on associe sa note. L'image directe d'un groupe d'élèves, c'est l'ensemble de leurs notes. L'image réciproque de « notes supérieures ou égales à 10 », c'est l'ensemble des élèves qui ont la moyenne.",
  "Attention : $f^{-1}(B)$ ne demande pas que $f$ soit bijective. C'est simplement un paquet d'éléments de départ, qui peut même être vide."
 ],
 "notion-1-c3": [
  "Reprenons les élèves et les tables. **Injective** veut dire : chaque élève a sa propre table, jamais deux élèves à la même table.",
  "Autrement dit : si deux éléments de départ sont différents, leurs images sont forcément différentes.",
  "Pour prouver qu'une application est injective : on suppose que deux éléments ont la même image, et on montre qu'ils sont en fait identiques.",
  "Pour prouver qu'elle ne l'est pas : on trouve un seul exemple de deux éléments différents qui ont la même image.",
  "Deuxième méthode : si une fonction est strictement croissante (ou strictement décroissante), elle est injective, car deux nombres différents ne peuvent jamais avoir la même image.",
  "Astuce générale : on étudie toujours la même équation $f(x) = y$. Injective : a-t-elle au plus une solution ? Surjective : au moins une ? Bijective : exactement une ?",
  "Ton professeur note les deux nombres $x$ et $x'$ (« $x$ prime »). C'est exactement la même chose que $x$ et $y$ : une deuxième lettre pour un deuxième nombre.",
  "Attention : la factorisation ne conclut pas toujours. Après avoir obtenu un produit égal à zéro, regarde chaque facteur. Si l'un d'eux peut s'annuler sans que $x = x'$, la fonction n'est PAS injective, et il faut donner un contre-exemple.",
  "Cette façon de raisonner (partir de $f(x) = f(x')$, factoriser, puis regarder chaque facteur) est celle des cours de licence. Elle marche pour la plupart des exercices d'injectivité : apprends la recette en 6 étapes juste en dessous."
 ],
 "notion-1-c4": [
  "**Surjective** veut dire : toutes les tables sont occupées. Aucune table d'arrivée ne reste vide.",
  "Autrement dit : chaque élément de l'arrivée reçoit au moins une flèche.",
  "Pour prouver : on prend un élément $y$ de l'arrivée au hasard, et on cherche s'il existe un $x$ tel que $f(x) = y$. Si on en trouve toujours un, c'est surjectif.",
  "Pour retenir : injective = pas de doublon au départ. Surjective = pas de case vide à l'arrivée."
 ],
 "notion-1-c5": [
  "**Bijective** = injective ET surjective. Chaque élève a sa propre table, et chaque table est occupée par exactement un élève.",
  "C'est un mariage parfait entre les deux groupes : personne n'est seul, personne n'est en double.",
  "Cela permet de « revenir en arrière » : à partir d'une table, on retrouve sans hésiter l'élève qui y est assis.",
  "Si les deux groupes sont finis, ils ont forcément le même nombre d'éléments."
 ],
 "notion-1-c6": [
  "**Composer**, c'est enchaîner deux machines : le résultat de la première devient l'entrée de la seconde. Comme pour un jus : tu presses d'abord les fruits (machine 1), puis tu ajoutes le sucre (machine 2).",
  "On note $g \\circ f$ : on commence par $f$ (celle de droite), puis on applique $g$.",
  "L'ordre est important : mettre ses chaussettes puis ses chaussures n'est pas la même chose que l'inverse.",
  "Pour calculer : dans la formule de $g$, remplace $x$ par le résultat de $f(x)$."
 ],
 "notion-1-c7": [
  "L'**application réciproque**, c'est le bouton « annuler » : si $f$ envoie $x$ vers $y$, la réciproque renvoie $y$ vers $x$.",
  "Elle n'existe que si $f$ est bijective. Sinon, on ne saurait pas d'où l'on vient (deux départs pour une même arrivée), ou il y aurait des arrivées sans retour possible.",
  "Pour la trouver : écris $y = f(x)$, puis isole $x$ en fonction de $y$.",
  "Attention : $f^{-1}$ ne veut pas dire « un divisé par $f$ »."
 ],
 "notion-2-a1": [
  "Un **polynôme**, c'est une expression avec des $x$ élevés à des puissances ($x$, $x^2$, $x^3$...), chacun multiplié par un nombre, le tout additionné. Exemple : $3x^2 + 5x - 7$.",
  "Le nombre qui est devant chaque puissance de $x$ s'appelle un **coefficient**.",
  "Le **degré**, c'est la plus grande puissance de $x$ : ici, $2$.",
  "Deux polynômes sont égaux si, puissance par puissance, ils ont les mêmes coefficients : on compare les $x^2$ avec les $x^2$, les $x$ avec les $x$, et les nombres seuls entre eux."
 ],
 "notion-2-b1": [
  "**Développer** : supprimer les parenthèses en multipliant. $3(x + 2)$ devient $3x + 6$.",
  "**Factoriser** : faire le chemin inverse, remettre des parenthèses en sortant ce qui est commun. $3x + 6$ devient $3(x + 2)$.",
  "Trois formules à connaître par cœur, qui font gagner un temps énorme : $(a + b)^2 = a^2 + 2ab + b^2$ ; $(a - b)^2 = a^2 - 2ab + b^2$ ; $(a - b)(a + b) = a^2 - b^2$.",
  "Méthode pour factoriser : cherche d'abord ce qui est commun à tous les termes ; sinon, regarde si une des trois formules est cachée ; sinon, essaie de regrouper les termes deux par deux."
 ],
 "notion-2-c1": [
  "Une **racine** d'un polynôme est un nombre qui, mis à la place de $x$, donne $0$. Exemple : $2$ est racine de $x^2 - 4$, car $2^2 - 4 = 0$.",
  "Pourquoi c'est utile ? Si $a$ est une racine, on peut sortir le facteur $(x - a)$ du polynôme.",
  "Pour trouver une racine : teste des petits nombres ($1$, $-1$, $2$, $-2$...) jusqu'à tomber sur $0$.",
  "Ensuite, on divise (avec le tableau de Horner par exemple) pour trouver ce qui reste du polynôme, et on continue.",
  "Deux méthodes pour factoriser une fois la racine trouvée : la **division** (avec le tableau de Horner) ou l'**identification des coefficients** (on écrit $P = (x - a)(\\alpha x^2 + \\beta x + \\gamma)$, on développe et on compare)."
 ],
 "notion-2-c2": [
  "Tu sais que $17 = 5 \\times 3 + 2$ : on divise $17$ par $5$, le quotient est $3$ et le reste est $2$.",
  "Avec les polynômes, c'est pareil : $A = B \\times Q + R$, où $R$ est « plus petit » que $B$ (son degré est strictement plus petit).",
  "Pour diviser : regarde seulement les termes de plus haut degré, trouve par quoi multiplier $B$ pour les faire disparaître, soustrais, puis recommence.",
  "Raccourci : le reste de la division par $(x - a)$ est tout simplement $A(a)$."
 ],
 "notion-3-a1": [
  "Une **équation**, c'est une égalité avec un nombre caché $x$ qu'on doit retrouver. « Je pense à un nombre, je le multiplie par $3$ et j'ajoute $2$, j'obtiens $11$ » devient $3x + 2 = 11$.",
  "Règle d'or : ce qu'on fait d'un côté du signe $=$, on le fait de l'autre. C'est comme une balance qui doit rester en équilibre.",
  "Étapes : 1) enlever les parenthèses ; 2) mettre les $x$ d'un côté et les nombres de l'autre ; 3) diviser par le nombre qui est devant $x$.",
  "Vérifie toujours en remplaçant $x$ par ta réponse.",
  "On range les équations en grandes familles : $ax + b = 0$ ; $x^2 = a$ ; produit nul $(ax + b)(cx + d) = 0$ ; quotient $\\frac{ax + b}{cx + d} = 0$ (où il faut exclure la valeur qui annule le dénominateur).",
  "Pour les problèmes : choisis l'inconnue, mets en équation, résous, vérifie, puis réponds par une phrase."
 ],
 "notion-3-b1": [
  "Une **inéquation** compare au lieu d'égaler : « le prix doit être inférieur à $5000$ FCFA ».",
  "Symboles : $<$ plus petit que, $>$ plus grand que, $\\leq$ plus petit ou égal à, $\\geq$ plus grand ou égal à.",
  "On résout comme une équation, avec une seule exception : si tu multiplies ou divises par un nombre **négatif**, tu retournes le signe.",
  "La réponse s'écrit sous forme d'**intervalle** : $]-\\infty, 3[$ veut dire « tous les nombres plus petits que $3$ ». Un crochet tourné vers le nombre (fermé) l'inclut, un crochet tourné vers l'extérieur (ouvert) l'exclut.",
  "Le signe de $ax + b$ change à la valeur $-\\frac{b}{a}$. Pour une fraction, la valeur qui annule le dénominateur est interdite : on met toujours un crochet ouvert dessus."
 ],
 "notion-4-a1": [
  "Une équation du second degré contient un $x^2$ : $ax^2 + bx + c = 0$. On ne peut plus simplement isoler $x$.",
  "On utilise une méthode en deux temps. D'abord on calcule le **discriminant** : $\\Delta = b^2 - 4ac$.",
  "Puis on regarde son signe : $\\Delta > 0$ : deux solutions ; $\\Delta = 0$ : une solution ; $\\Delta < 0$ : aucune solution dans les réels.",
  "S'il y a des solutions : $x = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a}$. Le signe $\\pm$ veut dire : une solution avec $+$, une autre avec $-$.",
  "Il existe une écriture qui montre directement le sommet de la parabole : la **forme canonique** $a(x - \\alpha)^2 + \\beta$, avec $\\alpha = -\\frac{b}{2a}$ et $\\beta$ la valeur du trinôme en $\\alpha$.",
  "Parfois on n'a pas besoin de $\\Delta$ : si on voit une racine évidente ($1$, $-1$, $2$...), la somme $-\\frac{b}{a}$ et le produit $\\frac{c}{a}$ des racines donnent l'autre."
 ],
 "notion-4-b1": [
  "La courbe de $ax^2 + bx + c$ est une **parabole** : une cuvette tournée vers le haut si $a > 0$, vers le bas si $a < 0$.",
  "Pour savoir quand l'expression est positive ou négative, on trouve où la parabole coupe l'axe horizontal : ce sont les racines.",
  "Règle : à l'extérieur des racines, le signe est celui de $a$ ; entre les racines, c'est le signe contraire.",
  "S'il n'y a pas de racine ($\\Delta < 0$), le signe est toujours celui de $a$."
 ],
 "notion-5-a1": [
  "Une **matrice** est un tableau de nombres rangés en lignes (horizontales) et en colonnes (verticales), comme un tableau de notes.",
  "On dit qu'elle est de dimension $n \\times p$ : $n$ lignes et $p$ colonnes. Les lignes d'abord !",
  "Additionner deux matrices : case par case, mais seulement si elles ont la même dimension. Multiplier par un nombre : on multiplie chaque case.",
  "La **transposée** échange lignes et colonnes. La matrice **identité** a des $1$ sur la diagonale et des $0$ ailleurs : elle joue le rôle du nombre $1$."
 ],
 "notion-5-b1": [
  "Multiplier deux matrices ne se fait pas case par case. On combine chaque **ligne** de la première avec chaque **colonne** de la seconde : on multiplie terme à terme, puis on additionne.",
  "Cela ne marche que si le nombre de colonnes de la première est égal au nombre de lignes de la seconde.",
  "Contrairement aux nombres, $AB$ et $BA$ sont en général différents.",
  "Le **déterminant** de $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ est $ad - bc$. S'il est différent de $0$, la matrice a un inverse (celle qui « annule » la matrice).",
  "Avant de multiplier, vérifie les dimensions : une matrice $m \\times n$ fois une matrice $n \\times p$ donne une matrice $m \\times p$. Si le nombre de colonnes de la première n'est pas égal au nombre de lignes de la seconde, le produit n'existe pas.",
  "Un système d'équations s'écrit $AX = B$. Si $A$ est inversible, la solution est $X = A^{-1}B$."
 ]
};


// --- js/data/rigor.js ---
// Rédaction rigoureuse (comme en cours), expliquée ligne par ligne + rappels de 3ème

const rigorTools = {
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

const rigorBank = {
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


// --- js/components/progressTracker.js ---
// Gestionnaire de Progression et Sauvegarde Locale (localStorage)

const STORAGE_KEY = "maths_l1_learning_progress_v1";

class ProgressTracker {
  constructor() {
    this.data = this.load();
  }

  load() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn("Erreur chargement localStorage:", e);
    }

    // État initial pour un nouvel utilisateur : progression 100% vierge et personnelle
    return {
      theme: "light",
      currentResumePoint: "notion-1-a1", // Premier cours par défaut
      completedNotions: [], // Progression vierge pour chaque nouvel étudiant
      completedExercises: {},
      quizScores: {}
    };
  }

  // Permet à un étudiant de se caler sur le rythme de la classe (reprise à la Surjection)
  loadClassCheckpoint() {
    this.data.currentResumePoint = "notion-1-c4";
    this.data.completedNotions = [
      "notion-1-a1",
      "notion-1-a2",
      "notion-1-b1",
      "notion-1-c1",
      "notion-1-c2",
      "notion-1-c3"
    ];
    this.save();
  }

  // Remise à zéro de la progression locale
  resetProgress() {
    this.data.completedNotions = [];
    this.data.completedExercises = {};
    this.data.quizScores = {};
    this.data.currentResumePoint = "notion-1-a1";
    this.save();
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.warn("Erreur sauvegarde localStorage:", e);
    }
  }

  isNotionCompleted(notionId) {
    return this.data.completedNotions.includes(notionId);
  }

  toggleNotionCompleted(notionId) {
    const idx = this.data.completedNotions.indexOf(notionId);
    if (idx >= 0) {
      this.data.completedNotions.splice(idx, 1);
    } else {
      this.data.completedNotions.push(notionId);
    }
    this.save();
    return this.isNotionCompleted(notionId);
  }

  setResumePoint(notionId) {
    this.data.currentResumePoint = notionId;
    this.save();
  }

  getResumePoint() {
    return this.data.currentResumePoint || "notion-1-a1";
  }

  setTheme(theme) {
    this.data.theme = theme;
    this.save();
  }

  getTheme() {
    return this.data.theme || "light";
  }

  saveQuizScore(quizId, score, total) {
    this.data.quizScores[quizId] = { score, total, date: new Date().toISOString() };
    this.save();
  }

  getQuizScore(quizId) {
    return this.data.quizScores[quizId] || null;
  }

  // Calcul du taux de complétion d'un chapitre
  getChapterStats(chapter) {
    let total = 0;
    let completed = 0;

    chapter.parts.forEach(part => {
      part.notions.forEach(notion => {
        total++;
        if (this.isNotionCompleted(notion.id)) {
          completed++;
        }
      });
    });

    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, percent };
  }

  // Calcul du taux de progression global de la Licence 1
  getGlobalStats(allChapters) {
    let total = 0;
    let completed = 0;

    allChapters.forEach(ch => {
      const stats = this.getChapterStats(ch);
      total += stats.total;
      completed += stats.completed;
    });

    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, percent };
  }
}


// --- js/components/sagittalDiagram.js ---
// Composant Interactif : Diagramme Sagittal pour Injection, Surjection, Bijection

class SagittalDiagram {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.state = {
      domain: ["x1", "x2", "x3"],
      codomain: ["y1", "y2", "y3", "y4"],
      // mapping: { xIndex: yIndex }
      mapping: { 0: 0, 1: 1, 2: 2 } // Initialement injectif
    };
    this.render();
  }

  setPreset(type) {
    if (type === "injective") {
      this.state.domain = ["x1", "x2", "x3"];
      this.state.codomain = ["y1", "y2", "y3", "y4"];
      this.state.mapping = { 0: 0, 1: 1, 2: 2 };
    } else if (type === "surjective") {
      this.state.domain = ["x1", "x2", "x3", "x4"];
      this.state.codomain = ["y1", "y2", "y3"];
      this.state.mapping = { 0: 0, 1: 1, 2: 2, 3: 1 };
    } else if (type === "bijective") {
      this.state.domain = ["x1", "x2", "x3"];
      this.state.codomain = ["y1", "y2", "y3"];
      this.state.mapping = { 0: 0, 1: 1, 2: 2 };
    } else if (type === "neither") {
      this.state.domain = ["x1", "x2", "x3"];
      this.state.codomain = ["y1", "y2", "y3", "y4"];
      this.state.mapping = { 0: 0, 1: 0, 2: 1 };
    }
    this.render();
  }

  setMapping(xIdx, yIdx) {
    this.state.mapping[xIdx] = parseInt(yIdx, 10);
    this.render();
  }

  analyze() {
    const { domain, codomain, mapping } = this.state;
    // Vérifier si c'est une application (chaque x a exactement 1 flèche)
    const isFunction = domain.every((_, i) => mapping[i] !== undefined);
    
    // Antécédents par y
    const antecedentsCount = {};
    codomain.forEach((_, j) => antecedentsCount[j] = 0);
    Object.values(mapping).forEach(yIdx => {
      if (antecedentsCount[yIdx] !== undefined) {
        antecedentsCount[yIdx]++;
      }
    });

    const isInjective = isFunction && Object.values(antecedentsCount).every(count => count <= 1);
    const isSurjective = isFunction && Object.values(antecedentsCount).every(count => count >= 1);
    const isBijective = isInjective && isSurjective;

    return {
      isFunction,
      isInjective,
      isSurjective,
      isBijective,
      antecedentsCount
    };
  }

  render() {
    if (!this.container) return;
    const { domain, codomain, mapping } = this.state;
    const analysis = this.analyze();

    let html = `
      <div class="sagittal-widget-card">
        <div class="widget-header">
          <div class="widget-title">
            <i class="fas fa-project-diagram"></i> Simulateur Interactif de Diagrammes Sagittaux
          </div>
          <p class="widget-desc">
            Explore visuellement les propriétés d'une application entre l'ensemble de départ $E$ et l'ensemble d'arrivée $F$. Teste les préréglages ou modifie les flèches manuellement.
          </p>
        </div>

        <div class="preset-buttons">
          <button class="btn btn-outline btn-sm ${analysis.isInjective && !analysis.isSurjective ? 'active' : ''}" id="btn-preset-inj">
            <i class="fas fa-arrow-right"></i> Exemple Injective (non surjective)
          </button>
          <button class="btn btn-outline btn-sm ${analysis.isSurjective && !analysis.isInjective ? 'active' : ''}" id="btn-preset-surj">
            <i class="fas fa-arrows-alt"></i> Exemple Surjective (non injective)
          </button>
          <button class="btn btn-outline btn-sm ${analysis.isBijective ? 'active' : ''}" id="btn-preset-bij">
            <i class="fas fa-check-double"></i> Exemple Bijective (1-à-1 parfait)
          </button>
          <button class="btn btn-outline btn-sm ${!analysis.isInjective && !analysis.isSurjective ? 'active' : ''}" id="btn-preset-neither">
            <i class="fas fa-times-circle"></i> Ni l'un ni l'autre
          </button>
        </div>

        <div class="diagram-canvas-area">
          <svg viewBox="0 0 540 280" class="sagittal-svg">
            <defs>
              <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#3b82f6" />
              </marker>
              <marker id="arrowhead-active" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#10b981" />
              </marker>
            </defs>

            <!-- Ovale Ensemble E (Départ) -->
            <ellipse cx="120" cy="140" rx="70" ry="110" class="set-ellipse set-ellipse-e" />
            <text x="120" y="24" class="set-label">Ensemble E (Départ)</text>

            <!-- Ovale Ensemble F (Arrivée) -->
            <ellipse cx="420" cy="140" rx="70" ry="110" class="set-ellipse set-ellipse-f" />
            <text x="420" y="24" class="set-label">Ensemble F (Arrivée)</text>

            <!-- Flèches -->
            ${domain.map((x, i) => {
              const yIdx = mapping[i];
              if (yIdx === undefined) return '';
              const xPos = 145;
              const yDomainPos = 60 + i * (160 / Math.max(1, domain.length - 1));
              const xTargetPos = 395;
              const yTargetPos = 60 + yIdx * (160 / Math.max(1, codomain.length - 1));
              return `
                <path d="M ${xPos} ${yDomainPos} C 260 ${yDomainPos}, 280 ${yTargetPos}, ${xTargetPos} ${yTargetPos}" 
                      class="diagram-arrow" marker-end="url(#arrowhead)" />
              `;
            }).join('')}

            <!-- Éléments E -->
            ${domain.map((x, i) => {
              const yPos = 60 + i * (160 / Math.max(1, domain.length - 1));
              return `
                <g class="diagram-node">
                  <circle cx="120" cy="${yPos}" r="14" class="node-circle node-circle-e" />
                  <text x="120" y="${yPos + 4}" class="node-text">${x}</text>
                </g>
              `;
            }).join('')}

            <!-- Éléments F -->
            ${codomain.map((y, j) => {
              const yPos = 60 + j * (160 / Math.max(1, codomain.length - 1));
              const antCount = analysis.antecedentsCount[j];
              return `
                <g class="diagram-node">
                  <circle cx="420" cy="${yPos}" r="14" class="node-circle node-circle-f ${antCount === 0 ? 'node-zero' : (antCount > 1 ? 'node-multi' : 'node-exact')}" />
                  <text x="420" y="${yPos + 4}" class="node-text">${y}</text>
                  <text x="460" y="${yPos + 4}" class="node-badge-text">(${antCount} antécédent${antCount > 1 ? 's' : ''})</text>
                </g>
              `;
            }).join('')}
          </svg>
        </div>

        <!-- Panneau de contrôle des flèches -->
        <div class="arrow-controller">
          <div class="controller-title"><i class="fas fa-sliders-h"></i> Configuration manuelle des images :</div>
          <div class="selectors-grid">
            ${domain.map((x, i) => `
              <div class="selector-item">
                <label>Image de <strong>${x}</strong> :</label>
                <select class="form-select arrow-select" data-x="${i}">
                  ${codomain.map((y, j) => `
                    <option value="${j}" ${mapping[i] === j ? 'selected' : ''}>$f(${x}) = ${y}$</option>
                  `).join('')}
                </select>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Diagnostic didactique temps réel -->
        <div class="analysis-results-box">
          <div class="status-badges">
            <span class="badge ${analysis.isInjective ? 'badge-success' : 'badge-danger'}">
              <i class="fas ${analysis.isInjective ? 'fa-check' : 'fa-times'}"></i> 
              Injectif : ${analysis.isInjective ? 'OUI' : 'NON'}
            </span>
            <span class="badge ${analysis.isSurjective ? 'badge-success' : 'badge-danger'}">
              <i class="fas ${analysis.isSurjective ? 'fa-check' : 'fa-times'}"></i> 
              Surjectif : ${analysis.isSurjective ? 'OUI' : 'NON'}
            </span>
            <span class="badge ${analysis.isBijective ? 'badge-success' : 'badge-warning'}">
              <i class="fas ${analysis.isBijective ? 'fa-check-double' : 'fa-info-circle'}"></i> 
              Bijectif : ${analysis.isBijective ? 'OUI (Bijection)' : 'NON'}
            </span>
          </div>

          <div class="analysis-commentary">
            ${this.getDiagnosticText(analysis)}
          </div>
        </div>
      </div>
    `;

    this.container.innerHTML = html;
    this.attachEvents();
    if (window.renderMathInElement) {
      window.renderMathInElement(this.container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  getDiagnosticText(analysis) {
    const { antecedentsCount } = analysis;
    let comments = [];

    // Diagnostic Injectif
    const multiAnts = Object.entries(antecedentsCount).filter(([_, count]) => count > 1);
    if (analysis.isInjective) {
      comments.push("✅ <strong>Injectivité vérifiée :</strong> Aucun élément d'arrivée ne reçoit plus d'une flèche (chaque $y$ a au plus 1 antécédent). Pas de collisions !");
    } else {
      const culprits = multiAnts.map(([idx]) => this.state.codomain[idx]).join(", ");
      comments.push(`❌ <strong>Non injective :</strong> L'élément <em>${culprits}</em> reçoit plusieurs flèches (plusieurs entrées atterrissent sur la même image).`);
    }

    // Diagnostic Surjectif
    const zeroAnts = Object.entries(antecedentsCount).filter(([_, count]) => count === 0);
    if (analysis.isSurjective) {
      comments.push("✅ <strong>Surjectivité vérifiée :</strong> Tout l'ensemble d'arrivée est couvert (aucun élément n'est orphelin, chaque $y$ a au moins 1 antécédent). $f(E) = F$.");
    } else {
      const orphelins = zeroAnts.map(([idx]) => this.state.codomain[idx]).join(", ");
      comments.push(`❌ <strong>Non surjective :</strong> L'élément <em>${orphelins}</em> n'a aucun antécédent (aucune flèche n'atterrit dessus). L'ensemble d'arrivée n'est pas entièrement couvert.`);
    }

    // Diagnostic Bijectif
    if (analysis.isBijective) {
      comments.push("🌟 <strong>BIJECTION PARFAITE :</strong> L'application est à la fois injective et surjective. Chaque élément de départ correspond exactement et uniquement à un élément d'arrivée. L'application admet une réciproque $f^{-1}$ !");
    }

    return comments.map(c => `<p class="comment-line">${c}</p>`).join("");
  }

  attachEvents() {
    const btnInj = this.container.querySelector("#btn-preset-inj");
    const btnSurj = this.container.querySelector("#btn-preset-surj");
    const btnBij = this.container.querySelector("#btn-preset-bij");
    const btnNeither = this.container.querySelector("#btn-preset-neither");

    if (btnInj) btnInj.onclick = () => this.setPreset("injective");
    if (btnSurj) btnSurj.onclick = () => this.setPreset("surjective");
    if (btnBij) btnBij.onclick = () => this.setPreset("bijective");
    if (btnNeither) btnNeither.onclick = () => this.setPreset("neither");

    this.container.querySelectorAll(".arrow-select").forEach(sel => {
      sel.onchange = (e) => {
        const xIdx = parseInt(e.target.dataset.x, 10);
        const yIdx = parseInt(e.target.value, 10);
        this.setMapping(xIdx, yIdx);
      };
    });
  }
}


// --- js/components/quadraticExplorer.js ---
// Composant Interactif : Explorateur du Second Degré et Générateur de Tableau de Signes

class QuadraticExplorer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.state = {
      a: 1,
      b: -3,
      c: -4
    };
    this.render();
  }

  setCoefficients(a, b, c) {
    this.state.a = parseFloat(a) || 0;
    this.state.b = parseFloat(b) || 0;
    this.state.c = parseFloat(c) || 0;
    this.render();
  }

  calculate() {
    const { a, b, c } = this.state;
    if (a === 0) {
      return { isQuadratic: false };
    }

    const delta = b * b - 4 * a * c;
    const vertexX = -b / (2 * a);
    const vertexY = -delta / (4 * a);

    let roots = [];
    if (delta > 0) {
      const r1 = (-b - Math.sqrt(delta)) / (2 * a);
      const r2 = (-b + Math.sqrt(delta)) / (2 * a);
      roots = [Math.min(r1, r2), Math.max(r1, r2)];
    } else if (delta === 0) {
      roots = [vertexX];
    }

    return {
      isQuadratic: true,
      delta,
      roots,
      vertexX,
      vertexY
    };
  }

  render() {
    if (!this.container) return;
    const { a, b, c } = this.state;
    const calc = this.calculate();

    let html = `
      <div class="quadratic-widget-card">
        <div class="widget-header">
          <div class="widget-title">
            <i class="fas fa-chart-line"></i> Laboratoire Interactif du Second Degré & Tableau de Signes
          </div>
          <p class="widget-desc">
            Modifie les coefficients $a$, $b$, $c$ pour observer en direct le calcul pas à pas de $\\Delta$, la forme canonique, la factorisation et le <strong>tableau de signes</strong>.
          </p>
        </div>

        <!-- Contrôleurs des coefficients -->
        <div class="coeff-inputs-row">
          <div class="coeff-input-group">
            <label for="input-a">Coefficient $a$ ($\\ne 0$) :</label>
            <input type="number" id="input-a" class="form-control" value="${a}" step="0.5" />
          </div>
          <div class="coeff-input-group">
            <label for="input-b">Coefficient $b$ :</label>
            <input type="number" id="input-b" class="form-control" value="${b}" step="0.5" />
          </div>
          <div class="coeff-input-group">
            <label for="input-c">Coefficient $c$ :</label>
            <input type="number" id="input-c" class="form-control" value="${c}" step="0.5" />
          </div>
          <div class="coeff-actions">
            <button class="btn btn-sm btn-outline" id="btn-quad-preset-2roots">2 Racines</button>
            <button class="btn btn-sm btn-outline" id="btn-quad-preset-1root">Racine Double</button>
            <button class="btn btn-sm btn-outline" id="btn-quad-preset-0root">Sans Racine (Δ < 0)</button>
          </div>
        </div>

        ${!calc.isQuadratic ? `
          <div class="alert alert-warning">
            <i class="fas fa-exclamation-triangle"></i> Le coefficient $a$ vaut 0 ! Il s'agit d'une équation linéaire du premier degré : $${b}x + ${c} = 0$.
          </div>
        ` : `
          <!-- Résumé mathématique pas à pas -->
          <div class="quadratic-results-grid">
            <div class="result-tile">
              <span class="tile-label">Polynôme étudié :</span>
              <span class="tile-math">$P(x) = ${a === 1 ? '' : (a === -1 ? '-' : a)}x^2 ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}x ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)}$</span>
            </div>
            <div class="result-tile">
              <span class="tile-label">Discriminant $\\Delta$ :</span>
              <span class="tile-math">$\\Delta = (${b})^2 - 4(${a})(${c}) = ${calc.delta.toFixed(2)}$</span>
              <span class="badge ${calc.delta > 0 ? 'badge-success' : (calc.delta === 0 ? 'badge-warning' : 'badge-danger')}">
                ${calc.delta > 0 ? 'Δ > 0 (2 racines réelles)' : (calc.delta === 0 ? 'Δ = 0 (1 racine double)' : 'Δ < 0 (0 racine réelle)')}
              </span>
            </div>
            <div class="result-tile">
              <span class="tile-label">Forme canonique :</span>
              <span class="tile-math">
                $P(x) = ${a}\\left(x ${calc.vertexX >= 0 ? '- ' + calc.vertexX.toFixed(2) : '+ ' + Math.abs(calc.vertexX).toFixed(2)}\\right)^2 ${calc.vertexY >= 0 ? '+ ' + calc.vertexY.toFixed(2) : '- ' + Math.abs(calc.vertexY).toFixed(2)}$
              </span>
            </div>
            <div class="result-tile">
              <span class="tile-label">Sommet de la parabole :</span>
              <span class="tile-math">$S\\left(${calc.vertexX.toFixed(2)}, \\; ${calc.vertexY.toFixed(2)}\\right)$</span>
              <span class="badge badge-info">${a > 0 ? 'Parabole tournée vers le haut (Minimum)' : 'Parabole tournée vers le bas (Maximum)'}</span>
            </div>
          </div>

          <!-- Tableau de signes généré automatiquement -->
          <div class="sign-table-wrapper">
            <h4 class="table-title"><i class="fas fa-table"></i> Tableau de Signes de $P(x)$</h4>
            <div class="sign-table">
              <div class="sign-row sign-header-row">
                <div class="sign-cell sign-head-label">$x$</div>
                <div class="sign-cell sign-inf">$-\\infty$</div>
                ${calc.delta > 0 ? `
                  <div class="sign-cell sign-zone"></div>
                  <div class="sign-cell sign-root-val">$x_1 = ${calc.roots[0].toFixed(2)}$</div>
                  <div class="sign-cell sign-zone"></div>
                  <div class="sign-cell sign-root-val">$x_2 = ${calc.roots[1].toFixed(2)}$</div>
                  <div class="sign-cell sign-zone"></div>
                ` : (calc.delta === 0 ? `
                  <div class="sign-cell sign-zone"></div>
                  <div class="sign-cell sign-root-val">$x_0 = ${calc.roots[0].toFixed(2)}$</div>
                  <div class="sign-cell sign-zone"></div>
                ` : `
                  <div class="sign-cell sign-zone-full"></div>
                `)}
                <div class="sign-cell sign-inf">$+\\infty$</div>
              </div>

              <div class="sign-row sign-content-row">
                <div class="sign-cell sign-head-label">$P(x)$</div>
                <div class="sign-cell"></div>
                ${calc.delta > 0 ? `
                  <div class="sign-cell sign-symbol">${a > 0 ? '+' : '-'}</div>
                  <div class="sign-cell sign-zero">0</div>
                  <div class="sign-cell sign-symbol">${a > 0 ? '-' : '+'}</div>
                  <div class="sign-cell sign-zero">0</div>
                  <div class="sign-cell sign-symbol">${a > 0 ? '+' : '-'}</div>
                ` : (calc.delta === 0 ? `
                  <div class="sign-cell sign-symbol">${a > 0 ? '+' : '-'}</div>
                  <div class="sign-cell sign-zero">0</div>
                  <div class="sign-cell sign-symbol">${a > 0 ? '+' : '-'}</div>
                ` : `
                  <div class="sign-cell sign-symbol-full">${a > 0 ? '+' : '-'} (Signe constant de $a$)</div>
                `)}
                <div class="sign-cell"></div>
              </div>
            </div>
            <p class="sign-rule-memo">
              <i class="fas fa-lightbulb"></i> <strong>Règle d'or :</strong> Le trinôme est toujours du signe de $a = ${a}$ à l'extérieur des racines, et du signe opposé ($-a = ${-a}$) entre les racines.
            </p>
          </div>
        `}
      </div>
    `;

    this.container.innerHTML = html;
    this.attachEvents();
    if (window.renderMathInElement) {
      window.renderMathInElement(this.container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  attachEvents() {
    const inA = this.container.querySelector("#input-a");
    const inB = this.container.querySelector("#input-b");
    const inC = this.container.querySelector("#input-c");

    const update = () => {
      this.setCoefficients(inA.value, inB.value, inC.value);
    };

    if (inA) inA.oninput = update;
    if (inB) inB.oninput = update;
    if (inC) inC.oninput = update;

    const b2r = this.container.querySelector("#btn-quad-preset-2roots");
    const b1r = this.container.querySelector("#btn-quad-preset-1root");
    const b0r = this.container.querySelector("#btn-quad-preset-0root");

    if (b2r) b2r.onclick = () => this.setCoefficients(1, -3, -4);
    if (b1r) b1r.onclick = () => this.setCoefficients(2, -4, 2);
    if (b0r) b0r.onclick = () => this.setCoefficients(1, 2, 5);
  }
}


// --- js/components/matrixCalculator.js ---
// Composant Interactif : Calculateur Matriciel 2x2 avec Déroulement Pas à Pas

class MatrixCalculator {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.state = {
      a11: 3, a12: 2,
      a21: 1, a22: 4,
      b11: 2, b12: 0,
      b21: 1, b22: 3,
      selectedOp: "mul" // "add", "sub", "mul", "invA"
    };
    this.render();
  }

  setMatrixValues(matrixKey, r, c, val) {
    const key = `${matrixKey}${r}${c}`;
    this.state[key] = parseFloat(val) || 0;
    this.render();
  }

  setOperation(op) {
    this.state.selectedOp = op;
    this.render();
  }

  calculate() {
    const { a11, a12, a21, a22, b11, b12, b21, b22, selectedOp } = this.state;
    const detA = a11 * a22 - a12 * a21;
    const detB = b11 * b22 - b12 * b21;

    let result = null;
    let steps = [];

    if (selectedOp === "add") {
      result = [
        [a11 + b11, a12 + b12],
        [a21 + b21, a22 + b22]
      ];
      steps = [
        `$c_{1,1} = a_{1,1} + b_{1,1} = ${a11} + ${b11} = ${result[0][0]}$`,
        `$c_{1,2} = a_{1,2} + b_{1,2} = ${a12} + ${b12} = ${result[0][1]}$`,
        `$c_{2,1} = a_{2,1} + b_{2,1} = ${a21} + ${b21} = ${result[1][0]}$`,
        `$c_{2,2} = a_{2,2} + b_{2,2} = ${a22} + ${b22} = ${result[1][1]}$`
      ];
    } else if (selectedOp === "sub") {
      result = [
        [a11 - b11, a12 - b12],
        [a21 - b21, a22 - b22]
      ];
      steps = [
        `$c_{1,1} = a_{1,1} - b_{1,1} = ${a11} - (${b11}) = ${result[0][0]}$`,
        `$c_{1,2} = a_{1,2} - b_{1,2} = ${a12} - (${b12}) = ${result[0][1]}$`,
        `$c_{2,1} = a_{2,1} - b_{2,1} = ${a21} - (${b21}) = ${result[1][0]}$`,
        `$c_{2,2} = a_{2,2} - b_{2,2} = ${a22} - (${b22}) = ${result[1][1]}$`
      ];
    } else if (selectedOp === "mul") {
      const c11 = a11 * b11 + a12 * b21;
      const c12 = a11 * b12 + a12 * b22;
      const c21 = a21 * b11 + a22 * b21;
      const c22 = a21 * b12 + a22 * b22;
      result = [[c11, c12], [c21, c22]];
      steps = [
        `• Ligne 1 $\\times$ Colonne 1 : $c_{1,1} = (${a11})(${b11}) + (${a12})(${b21}) = ${a11*b11} + ${a12*b21} = ${c11}$`,
        `• Ligne 1 $\\times$ Colonne 2 : $c_{1,2} = (${a11})(${b12}) + (${a12})(${b22}) = ${a11*b12} + ${a12*b22} = ${c12}$`,
        `• Ligne 2 $\\times$ Colonne 1 : $c_{2,1} = (${a21})(${b11}) + (${a22})(${b21}) = ${a21*b11} + ${a22*b21} = ${c21}$`,
        `• Ligne 2 $\\times$ Colonne 2 : $c_{2,2} = (${a21})(${b12}) + (${a22})(${b22}) = ${a21*b12} + ${a22*b22} = ${c22}$`
      ];
    } else if (selectedOp === "invA") {
      if (detA !== 0) {
        result = [
          [(a22 / detA).toFixed(3), (-a12 / detA).toFixed(3)],
          [(-a21 / detA).toFixed(3), (a11 / detA).toFixed(3)]
        ];
        steps = [
          `1. Calcul du déterminant : $\\det(A) = (${a11})(${a22}) - (${a12})(${a21}) = ${a11*a22} - ${a12*a21} = ${detA}$`,
          `2. Comme $\\det(A) \\ne 0$, $A$ est inversible.`,
          `3. Permutation diagonale : $a_{1,1} \\leftrightarrow a_{2,2}$ ($${a11} \\leftrightarrow ${a22}$)`,
          `4. Inversion de signe non-diagonale : $a_{1,2} \\to -(${a12})$ et $a_{2,1} \\to -(${a21})$`,
          `5. Multiplication par $\\frac{1}{${detA}}$`
        ];
      } else {
        steps = [
          `Calcul du déterminant : $\\det(A) = (${a11})(${a22}) - (${a12})(${a21}) = 0$.`,
          `Puisque le déterminant est rigoureusement NUL, la matrice $A$ n'est PAS inversible (matrice singulière).`
        ];
      }
    }

    return {
      detA,
      detB,
      result,
      steps
    };
  }

  render() {
    if (!this.container) return;
    const { a11, a12, a21, a22, b11, b12, b21, b22, selectedOp } = this.state;
    const calc = this.calculate();

    let html = `
      <div class="matrix-widget-card">
        <div class="widget-header">
          <div class="widget-title">
            <i class="fas fa-th"></i> Calculateur Matriciel $2 \\times 2$ Pas à Pas
          </div>
          <p class="widget-desc">
            Saisis les coefficients des matrices $A$ et $B$ et choisis l'opération pour afficher le résultat ainsi que chaque étape de calcul détaillée.
          </p>
        </div>

        <div class="matrix-inputs-container">
          <!-- Matrice A -->
          <div class="matrix-box">
            <div class="matrix-name">Matrice $A$ :</div>
            <div class="matrix-grid-2x2">
              <input type="number" class="mat-cell" id="ma-11" value="${a11}" />
              <input type="number" class="mat-cell" id="ma-12" value="${a12}" />
              <input type="number" class="mat-cell" id="ma-21" value="${a21}" />
              <input type="number" class="mat-cell" id="ma-22" value="${a22}" />
            </div>
            <div class="matrix-meta">$\\det(A) = ${calc.detA}$</div>
          </div>

          <!-- Sélecteur d'opération -->
          <div class="matrix-op-selector">
            <button class="btn btn-sm ${selectedOp === 'mul' ? 'btn-primary' : 'btn-outline'}" id="btn-op-mul">
              $A \\times B$ (Produit)
            </button>
            <button class="btn btn-sm ${selectedOp === 'add' ? 'btn-primary' : 'btn-outline'}" id="btn-op-add">
              $A + B$ (Somme)
            </button>
            <button class="btn btn-sm ${selectedOp === 'sub' ? 'btn-primary' : 'btn-outline'}" id="btn-op-sub">
              $A - B$ (Différence)
            </button>
            <button class="btn btn-sm ${selectedOp === 'invA' ? 'btn-primary' : 'btn-outline'}" id="btn-op-inva">
              $A^{-1}$ (Inverse de $A$)
            </button>
          </div>

          <!-- Matrice B -->
          <div class="matrix-box ${selectedOp === 'invA' ? 'disabled-matrix' : ''}">
            <div class="matrix-name">Matrice $B$ :</div>
            <div class="matrix-grid-2x2">
              <input type="number" class="mat-cell" id="mb-11" value="${b11}" ${selectedOp === 'invA' ? 'disabled' : ''} />
              <input type="number" class="mat-cell" id="mb-12" value="${b12}" ${selectedOp === 'invA' ? 'disabled' : ''} />
              <input type="number" class="mat-cell" id="mb-21" value="${b21}" ${selectedOp === 'invA' ? 'disabled' : ''} />
              <input type="number" class="mat-cell" id="mb-22" value="${b22}" ${selectedOp === 'invA' ? 'disabled' : ''} />
            </div>
            <div class="matrix-meta">$\\det(B) = ${calc.detB}$</div>
          </div>
        </div>

        <!-- Zone de résultat -->
        <div class="matrix-result-section">
          <div class="result-box-header">
            <h4><i class="fas fa-equals"></i> Résultat et Calculs Détaillés :</h4>
          </div>

          ${calc.result ? `
            <div class="result-matrix-display">
              <div class="matrix-bracket-wrap">
                <span class="matrix-bracket-left">[</span>
                <div class="matrix-grid-2x2 matrix-result-grid">
                  <div class="res-cell">${calc.result[0][0]}</div>
                  <div class="res-cell">${calc.result[0][1]}</div>
                  <div class="res-cell">${calc.result[1][0]}</div>
                  <div class="res-cell">${calc.result[1][1]}</div>
                </div>
                <span class="matrix-bracket-right">]</span>
              </div>
            </div>
          ` : `
            <div class="alert alert-danger">
              <i class="fas fa-times-circle"></i> Non inversible : $\\det(A) = 0$.
            </div>
          `}

          <div class="matrix-steps-list">
            ${calc.steps.map(s => `<div class="step-item">${s}</div>`).join('')}
          </div>
        </div>
      </div>
    `;

    this.container.innerHTML = html;
    this.attachEvents();
    if (window.renderMathInElement) {
      window.renderMathInElement(this.container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  attachEvents() {
    const bindCell = (id, matKey, r, c) => {
      const el = this.container.querySelector(id);
      if (el) {
        el.oninput = () => this.setMatrixValues(matKey, r, c, el.value);
      }
    };

    bindCell("#ma-11", "a", 1, 1);
    bindCell("#ma-12", "a", 1, 2);
    bindCell("#ma-21", "a", 2, 1);
    bindCell("#ma-22", "a", 2, 2);

    bindCell("#mb-11", "b", 1, 1);
    bindCell("#mb-12", "b", 1, 2);
    bindCell("#mb-21", "b", 2, 1);
    bindCell("#mb-22", "b", 2, 2);

    const btnMul = this.container.querySelector("#btn-op-mul");
    const btnAdd = this.container.querySelector("#btn-op-add");
    const btnSub = this.container.querySelector("#btn-op-sub");
    const btnInvA = this.container.querySelector("#btn-op-inva");

    if (btnMul) btnMul.onclick = () => this.setOperation("mul");
    if (btnAdd) btnAdd.onclick = () => this.setOperation("add");
    if (btnSub) btnSub.onclick = () => this.setOperation("sub");
    if (btnInvA) btnInvA.onclick = () => this.setOperation("invA");
  }
}


// --- js/components/courseViewer.js ---
// Rendu Pédagogique Strict en 7 Étapes









class CourseViewer {
  constructor(containerId, progressTracker, onNavigate) {
    this.container = document.getElementById(containerId);
    this.progressTracker = progressTracker;
    this.onNavigate = onNavigate;
    this.currentNotion = null;
    this.currentChapter = null;
    this.allNotions = [];
  }

  setContext(chapter, notion, allNotions) {
    this.currentChapter = chapter;
    this.currentNotion = notion;
    this.allNotions = allNotions;
    this.progressTracker.setResumePoint(notion.id);
    this.render();
  }

  render() {
    if (!this.container || !this.currentNotion) return;
    const n = this.currentNotion;
    const isCompleted = this.progressTracker.isNotionCompleted(n.id);

    // Trouver notion précédente et suivante
    const curIdx = this.allNotions.findIndex(item => item.id === n.id);
    const prevNotion = curIdx > 0 ? this.allNotions[curIdx - 1] : null;
    const nextNotion = curIdx < this.allNotions.length - 1 ? this.allNotions[curIdx + 1] : null;

    let html = `
      <div class="course-page-wrapper">
        <!-- Barre de fil d'Ariane et actions -->
        <div class="course-top-bar">
          <div class="breadcrumb">
            <span class="crumb-chap"><i class="${this.currentChapter.icon}"></i> ${this.currentChapter.title}</span>
            <span class="crumb-sep">/</span>
            <span class="crumb-notion">${n.title}</span>
          </div>

          <div class="course-actions">
            <button class="btn btn-sm ${isCompleted ? 'btn-success' : 'btn-outline'}" id="btn-toggle-mastery">
              <i class="fas ${isCompleted ? 'fa-check-circle' : 'fa-circle'}"></i> 
              ${isCompleted ? 'Notion Maîtrisée' : 'Marquer comme maîtrisée'}
            </button>
          </div>
        </div>

        ${n.isCurrentFocus ? `
          <div class="resume-hero-banner">
            <div class="banner-icon"><i class="fas fa-flag-checkered"></i></div>
            <div class="banner-body">
              <h3>Reprise de ton cours : La Surjection</h3>
              <p>Tu as déjà validé les Ensembles, les Relations, les Généralités et l'Injection. Voici exactement la notion où tu t'étais arrêté !</p>
            </div>
          </div>
        ` : ''}

        <!-- 1. DÉFINITION -->
        <section class="pedagogical-step step-definition" id="step-1">
          <div class="step-badge"><span class="step-num">1</span> Définition Mathématique & Reformulation</div>
          <div class="step-card">
            <div class="formal-definition-box">
              <div class="box-tag"><i class="fas fa-scroll"></i> Définition Universitaire Formelle</div>
              <div class="box-content">${n.definition.formal}</div>
            </div>
            <div class="simple-definition-box">
              <div class="box-tag"><i class="fas fa-comment-dots"></i> En Mots Simples (Pour débutant)</div>
              <div class="box-content">${n.definition.simple}</div>
            </div>
          </div>
        </section>

        ${(typeof scratchBank !== 'undefined' && scratchBank[n.id]) ? `
        <!-- COMPRENDRE DEPUIS ZÉRO -->
        <section class="pedagogical-step step-scratch" id="step-scratch">
          <div class="step-badge"><span class="step-num"><i class="fas fa-lightbulb"></i></span> Comprendre depuis zéro</div>
          <div class="step-card">
            <p class="scratch-intro">Ici, on explique l'idée avec des mots simples. Juste après, la rédaction rigoureuse (celle du professeur) est expliquée ligne par ligne : c'est elle que tu dois utiliser en devoir.</p>
            ${scratchBank[n.id].map(t => `<p class="scratch-p">${t}</p>`).join('')}
          </div>
        </section>` : ''}

        ${(typeof rigorBank !== 'undefined' && rigorBank[n.id]) ? (() => { const rb = rigorBank[n.id]; return `
        <!-- RÉDACTION RIGOUREUSE (comme en cours) -->
        <section class="pedagogical-step step-rigor" id="step-rigor">
          <div class="step-badge"><span class="step-num"><i class="fas fa-pen-nib"></i></span> Rédaction rigoureuse, comme en cours</div>
          <div class="step-card">
            <p class="rigor-intro">C'est ainsi qu'on rédige en devoir et à l'examen, exactement comme le professeur. À gauche : ce qu'on écrit. À droite : ce que cela veut dire.</p>
            ${(rb.tools && rb.tools.length) ? `
            <div class="rigor-tools">
              <h4><i class="fas fa-toolbox"></i> Rappels de 3ème dont tu as besoin</h4>
              ${rb.tools.map(id => rigorTools[id]).filter(Boolean).map(t => `
                <div class="rigor-tool"><strong>${t.t}</strong><p>${t.b}</p>${t.e ? `<p class="rigor-tool-ex"><em>Exemple :</em> ${t.e}</p>` : ''}</div>`).join('')}
            </div>` : ''}
            ${rb.proofs.map((p, i) => `
              <div class="rigor-proof">
                <h4 class="rigor-title"><span class="typed-num">${i + 1}</span> ${p.t}</h4>
                <p class="rigor-q"><strong>Énoncé :</strong> ${p.q}</p>
                <div class="rigor-table">
                  <div class="rigor-head"><div>Ce qu'on écrit (rédaction de devoir)</div><div>Ce que ça veut dire</div></div>
                  ${p.lines.map(l => `<div class="rigor-row"><div class="rigor-f">${l[0]}</div><div class="rigor-w">${l[1]}</div></div>`).join('')}
                </div>
                <p class="rigor-c"><strong>Conclusion :</strong> ${p.c}</p>
              </div>`).join('')}
          </div>
        </section>`; })() : ''}

        ${(typeof beginnerGuides !== 'undefined' && beginnerGuides[n.id]) ? (() => { const g = beginnerGuides[n.id]; return `
        <!-- POUR BIEN DÉMARRER (sans jargon) -->
        <section class="pedagogical-step step-beginner" id="step-beginner">
          <div class="step-badge"><span class="step-num"><i class="fas fa-seedling"></i></span> Pour bien démarrer (sans jargon)</div>
          <div class="step-card">
            <div class="beginner-analogy"><strong>L'idée en une image :</strong> ${g.analogy}</div>
            <h4 class="beginner-h"><i class="fas fa-spell-check"></i> Le vocabulaire expliqué</h4>
            <ul class="beginner-vocab">${g.vocabulary.map(v => `<li><strong>${v.term}</strong> : ${v.meaning}</li>`).join('')}</ul>
            <h4 class="beginner-h"><i class="fas fa-list-ol"></i> La méthode en peu de mots</h4>
            <ol class="beginner-steps">${g.steps.map(t => `<li>${t}</li>`).join('')}</ol>
            <h4 class="beginner-h"><i class="fas fa-pen"></i> Un exemple corrigé, ligne par ligne</h4>
            <div class="beginner-example">
              <p><strong>Énoncé :</strong> ${g.example.enonce}</p>
              <ol>${g.example.solution.map(t => `<li>${t}</li>`).join('')}</ol>
              <p><strong>Réponse :</strong> $$${g.example.result}$$</p>
              <p><strong>Vérification :</strong> ${g.example.check}</p>
            </div>
            <p class="beginner-tip"><i class="fas fa-exclamation-circle"></i> ${g.tip}</p>
          </div>
        </section>`; })() : ''}

        ${(typeof exampleBank !== 'undefined' && exampleBank[n.id]) ? `
        <!-- EXERCICES TYPES CORRIGÉS -->
        <section class="pedagogical-step step-typed" id="step-typed">
          <div class="step-badge"><span class="step-num"><i class="fas fa-clipboard-list"></i></span> Exercices types corrigés (comme en devoir)</div>
          <div class="step-card">
            <p class="typed-intro">Voici les modèles d'exercices que tu peux rencontrer en devoir. Essaie d'abord seul(e), puis ouvre la correction.</p>
            ${exampleBank[n.id].map((ex, i) => `
              <div class="typed-ex">
                <h4 class="typed-title"><span class="typed-num">${i + 1}</span> ${ex.t}</h4>
                <p class="typed-q"><strong>Énoncé :</strong> ${ex.q}</p>
                <details class="typed-sol">
                  <summary>Voir la correction pas à pas</summary>
                  <ol>${ex.s.map(t => `<li>${t}</li>`).join('')}</ol>
                  <div class="typed-res"><strong>Réponse :</strong> $$${ex.r}$$</div>
                </details>
              </div>`).join('')}
          </div>
        </section>` : ''}

        <!-- 2. EXPLICATION INTUITIVE -->
        <section class="pedagogical-step step-intuition" id="step-2">
          <div class="step-badge"><span class="step-num">2</span> Explication Intuitive & Contexte Informatique</div>
          <div class="step-card">
            <div class="intuition-grid">
              <div class="intuition-item">
                <h4><i class="fas fa-lightbulb"></i> Ce que ça signifie réellement</h4>
                <p>${n.intuition.meaning}</p>
              </div>
              <div class="intuition-item">
                <h4><i class="fas fa-laptop-code"></i> À quoi ça sert en informatique</h4>
                <p>${n.intuition.useCase}</p>
              </div>
              <div class="intuition-item">
                <h4><i class="fas fa-search"></i> Comment la reconnaître dans un exercice</h4>
                <p>${n.intuition.howToRecognize}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- OUTIL INTERACTIF DÉDIÉ (SI APPLICABLE) -->
        ${(n.id === 'notion-1-c4' || n.id === 'notion-1-c3' || n.id === 'notion-1-c5') ? `
          <section class="pedagogical-step step-widget" id="step-widget-sagittal">
            <div class="step-badge"><span class="step-num"><i class="fas fa-magic"></i></span> Laboratoire Visuel Interactif</div>
            <div id="sagittal-diagram-container"></div>
          </section>
        ` : ''}

        ${(n.id === 'notion-4-a1' || n.id === 'notion-4-b1') ? `
          <section class="pedagogical-step step-widget" id="step-widget-quadratic">
            <div class="step-badge"><span class="step-num"><i class="fas fa-magic"></i></span> Laboratoire Visuel Interactif</div>
            <div id="quadratic-explorer-container"></div>
          </section>
        ` : ''}

        ${(n.id === 'notion-5-b1') ? `
          <section class="pedagogical-step step-widget" id="step-widget-matrix">
            <div class="step-badge"><span class="step-num"><i class="fas fa-magic"></i></span> Laboratoire Visuel Interactif</div>
            <div id="matrix-calculator-container"></div>
          </section>
        ` : ''}

        <!-- 3. FORMULES ET PROPRIÉTÉS -->
        <section class="pedagogical-step step-formulas" id="step-3">
          <div class="step-badge"><span class="step-num">3</span> Formules & Propriétés Clés</div>
          <div class="step-card">
            <div class="formulas-list">
              ${n.formulas.map(f => `
                <div class="formula-card-item">
                  <div class="formula-latex-display">$$${f.latex}$$</div>
                  <div class="formula-details">
                    <p class="formula-expl"><strong>Signification :</strong> ${f.explanation}</p>
                    <p class="formula-cond"><strong>Conditions d'application :</strong> <span class="tag-cond">${f.conditions}</span></p>
                    <div class="formula-examples">
                      <strong>Exemples d'application :</strong>
                      <ul>
                        ${f.examples.map(ex => `<li>${ex}</li>`).join('')}
                      </ul>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- 4. EXEMPLES CORRIGÉS PROGRESSIFS -->
        <section class="pedagogical-step step-examples" id="step-4">
          <div class="step-badge"><span class="step-num">4</span> Exemples Corrigés Pas à Pas (3 Niveaux)</div>
          <div class="step-card">
            <div class="examples-container">
              ${n.examples.map((ex, exIdx) => `
                <div class="example-detailed-card level-${exIdx + 1}">
                  <div class="example-header">
                    <span class="badge ${exIdx === 0 ? 'badge-easy' : (exIdx === 1 ? 'badge-medium' : 'badge-hard')}">${ex.level}</span>
                    <h3 class="example-title">${ex.title}</h3>
                  </div>

                  <div class="example-enonce-box">
                    <strong>Énoncé :</strong> ${ex.enonce}
                  </div>

                  <div class="example-breakdown">
                    <div class="breakdown-item">
                      <span class="breakdown-label"><i class="fas fa-bullseye"></i> Ce que l'on cherche :</span>
                      <p>${ex.target}</p>
                    </div>

                    <div class="breakdown-item">
                      <span class="breakdown-label"><i class="fas fa-route"></i> Méthode à utiliser :</span>
                      <p>${ex.method}</p>
                    </div>

                    <div class="breakdown-item">
                      <span class="breakdown-label"><i class="fas fa-calculator"></i> Calculs étape par étape :</span>
                      <ol class="step-by-step-calc">
                        ${ex.calculations.map(calc => `<li>${calc}</li>`).join('')}
                      </ol>
                    </div>

                    <div class="breakdown-item">
                      <span class="breakdown-label"><i class="fas fa-brain"></i> Raisonnement derrière chaque étape :</span>
                      <p>${ex.reasoning}</p>
                    </div>

                    <div class="breakdown-item final-result-box">
                      <span class="breakdown-label"><i class="fas fa-check-circle"></i> Réponse finale :</span>
                      <div class="result-formula">$$${ex.result}$$</div>
                    </div>

                    <div class="breakdown-item validation-box">
                      <span class="breakdown-label"><i class="fas fa-check-double"></i> Pourquoi cette réponse est correcte :</span>
                      <p>${ex.validation}</p>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- 5. ERREURS FRÉQUENTES -->
        <section class="pedagogical-step step-errors" id="step-5">
          <div class="step-badge"><span class="step-num">5</span> Erreurs Fréquentes des Étudiants & Pièges à Éviter</div>
          <div class="step-card">
            <div class="errors-list">
              ${n.frequentErrors.map(err => `
                <div class="error-card-item">
                  <div class="error-row-header">
                    <i class="fas fa-times-circle error-icon"></i>
                    <div class="error-desc"><strong>L'erreur classique :</strong> ${err.error}</div>
                  </div>
                  <div class="error-row-body">
                    <div class="why-false">
                      <strong>Pourquoi c'est faux :</strong> ${err.whyFalse}
                    </div>
                    <div class="how-avoid">
                      <strong>Comment l'éviter absolument :</strong> ${err.howToAvoid}
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- 6. EXERCICES D'APPLICATION -->
        <section class="pedagogical-step step-exercises" id="step-6">
          <div class="step-badge"><span class="step-num">6</span> Exercices d'Application (2 Faciles, 2 Intermédiaires, 2 Difficiles)</div>
          <div class="step-card">
            <p class="exercises-intro">
              <i class="fas fa-pencil-alt"></i> Prends une feuille et résous ces exercices <strong>sans regarder la correction</strong>. Clique ensuite sur le bouton pour vérifier ta démarche.
            </p>

            <div class="exercises-grid">
              ${n.exercises.map((exo, i) => `
                <div class="exercise-interactive-card">
                  <div class="exo-card-header">
                    <span class="exo-number">Exercice ${i + 1}</span>
                    <span class="badge ${exo.level === 'Facile' ? 'badge-easy' : (exo.level === 'Intermédiaire' ? 'badge-medium' : 'badge-hard')}">${exo.level}</span>
                  </div>

                  <div class="exo-question">${exo.question}</div>

                  <div class="exo-reveal-zone">
                    <button class="btn btn-sm btn-outline btn-reveal-sol" data-target="sol-${exo.id}">
                      <i class="fas fa-eye"></i> Afficher la correction détaillée
                    </button>
                    <div class="exo-solution-content hidden" id="sol-${exo.id}">
                      <div class="sol-tag"><i class="fas fa-check"></i> Correction pas à pas :</div>
                      <div class="sol-text">${exo.solution}</div>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- 7. RÉSUMÉ DE LA NOTION -->
        <section class="pedagogical-step step-summary" id="step-7">
          <div class="step-badge"><span class="step-num">7</span> Fiche Mémo & Résumé Essentiel</div>
          <div class="step-card summary-card">
            <div class="summary-body">
              ${n.summary}
            </div>
          </div>
        </section>

        <!-- Navigation bas de page -->
        <div class="course-nav-footer">
          ${prevNotion ? `
            <button class="btn btn-outline" id="btn-prev-notion">
              <i class="fas fa-arrow-left"></i> Notion Précédente : ${prevNotion.title.split(' - ')[0]}
            </button>
          ` : `<div></div>`}

          ${nextNotion ? `
            <button class="btn btn-primary" id="btn-next-notion">
              Notion Suivante : ${nextNotion.title.split(' - ')[0]} <i class="fas fa-arrow-right"></i>
            </button>
          ` : `
            <button class="btn btn-success" id="btn-finish-chapter">
              <i class="fas fa-trophy"></i> Chapitre terminé ! Passer à l'évaluation
            </button>
          `}
        </div>
      </div>
    `;

    this.container.innerHTML = html;
    this.attachEvents(prevNotion, nextNotion);

    // Initialisation des widgets interactifs embarqués
    if (n.id === 'notion-1-c4' || n.id === 'notion-1-c3' || n.id === 'notion-1-c5') {
      const diag = new SagittalDiagram("sagittal-diagram-container");
      if (n.id === 'notion-1-c4') diag.setPreset("surjective");
      else if (n.id === 'notion-1-c3') diag.setPreset("injective");
      else if (n.id === 'notion-1-c5') diag.setPreset("bijective");
    } else if (n.id === 'notion-4-a1' || n.id === 'notion-4-b1') {
      new QuadraticExplorer("quadratic-explorer-container");
    } else if (n.id === 'notion-5-b1') {
      new MatrixCalculator("matrix-calculator-container");
    }

    if (window.renderMathInElement) {
      window.renderMathInElement(this.container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  attachEvents(prevNotion, nextNotion) {
    const btnMastery = this.container.querySelector("#btn-toggle-mastery");
    if (btnMastery) {
      btnMastery.onclick = () => {
        const completed = this.progressTracker.toggleNotionCompleted(this.currentNotion.id);
        btnMastery.className = `btn btn-sm ${completed ? 'btn-success' : 'btn-outline'}`;
        btnMastery.innerHTML = `<i class="fas ${completed ? 'fa-check-circle' : 'fa-circle'}"></i> ${completed ? 'Notion Maîtrisée' : 'Marquer comme maîtrisée'}`;
      };
    }

    this.container.querySelectorAll(".btn-reveal-sol").forEach(btn => {
      btn.onclick = () => {
        const targetId = btn.dataset.target;
        const solDiv = this.container.querySelector(`#${targetId}`);
        if (solDiv) {
          const isHidden = solDiv.classList.contains("hidden");
          if (isHidden) {
            solDiv.classList.remove("hidden");
            btn.innerHTML = `<i class="fas fa-eye-slash"></i> Masquer la correction`;
          } else {
            solDiv.classList.add("hidden");
            btn.innerHTML = `<i class="fas fa-eye"></i> Afficher la correction détaillée`;
          }
        }
      };
    });

    const btnPrev = this.container.querySelector("#btn-prev-notion");
    const btnNext = this.container.querySelector("#btn-next-notion");

    if (btnPrev && prevNotion) {
      btnPrev.onclick = () => this.onNavigate(prevNotion.id);
    }
    if (btnNext && nextNotion) {
      btnNext.onclick = () => this.onNavigate(nextNotion.id);
    }
  }
}


// --- js/components/quizEngine.js ---
// Moteur Interactif de Quiz et Contrôles

class QuizEngine {
  constructor(containerId, progressTracker) {
    this.container = document.getElementById(containerId);
    this.progressTracker = progressTracker;
    this.currentQuiz = null;
    this.userAnswers = {};
    this.isSubmitted = false;
  }

  loadQuiz(quiz) {
    this.currentQuiz = quiz;
    this.userAnswers = {};
    this.isSubmitted = false;
    this.render();
  }

  selectOption(qIdx, optIdx) {
    if (this.isSubmitted) return;
    this.userAnswers[qIdx] = optIdx;
    this.render();
  }

  submit() {
    this.isSubmitted = true;
    let score = 0;
    this.currentQuiz.questions.forEach((q, i) => {
      if (this.userAnswers[i] === q.correctIndex) {
        score++;
      }
    });
    this.progressTracker.saveQuizScore(this.currentQuiz.id, score, this.currentQuiz.questions.length);
    this.render();
  }

  render() {
    if (!this.container || !this.currentQuiz) return;
    const qz = this.currentQuiz;
    const totalQ = qz.questions.length;
    let answeredCount = Object.keys(this.userAnswers).length;

    let score = 0;
    if (this.isSubmitted) {
      qz.questions.forEach((q, i) => {
        if (this.userAnswers[i] === q.correctIndex) score++;
      });
    }

    let html = `
      <div class="quiz-engine-wrapper">
        <div class="quiz-header">
          <div class="quiz-title-box">
            <h2><i class="fas fa-tasks"></i> ${qz.title}</h2>
            <p class="quiz-sub">Auto-évaluation universitaire pour vérifier ta maîtrise des notions.</p>
          </div>
          ${this.isSubmitted ? `
            <div class="score-pill ${score >= totalQ * 0.75 ? 'score-good' : (score >= totalQ * 0.5 ? 'score-avg' : 'score-low')}">
              Score : <strong>${score} / ${totalQ}</strong> (${Math.round((score/totalQ)*100)}%)
            </div>
          ` : `
            <div class="progress-pill">
              Questions répondues : <strong>${answeredCount} / ${totalQ}</strong>
            </div>
          `}
        </div>

        <div class="questions-list">
          ${qz.questions.map((q, qIdx) => {
            const selectedOpt = this.userAnswers[qIdx];
            const isCorrect = this.isSubmitted && selectedOpt === q.correctIndex;
            const isWrong = this.isSubmitted && selectedOpt !== undefined && selectedOpt !== q.correctIndex;

            return `
              <div class="quiz-question-card ${this.isSubmitted ? (isCorrect ? 'q-card-correct' : 'q-card-wrong') : ''}">
                <div class="q-header">
                  <span class="q-badge">Question ${qIdx + 1}</span>
                  <div class="q-text">${q.question}</div>
                </div>

                <div class="q-options-group">
                  ${q.options.map((opt, optIdx) => {
                    const isSelected = selectedOpt === optIdx;
                    let optClass = "";
                    if (this.isSubmitted) {
                      if (optIdx === q.correctIndex) optClass = "opt-is-correct";
                      else if (isSelected) optClass = "opt-is-wrong";
                    } else if (isSelected) {
                      optClass = "opt-selected";
                    }

                    return `
                      <button class="quiz-opt-btn ${optClass}" data-q="${qIdx}" data-opt="${optIdx}">
                        <span class="opt-bullet">${String.fromCharCode(65 + optIdx)}</span>
                        <span class="opt-label">${opt}</span>
                        ${this.isSubmitted && optIdx === q.correctIndex ? '<i class="fas fa-check opt-icon"></i>' : ''}
                        ${this.isSubmitted && isSelected && optIdx !== q.correctIndex ? '<i class="fas fa-times opt-icon"></i>' : ''}
                      </button>
                    `;
                  }).join('')}
                </div>

                ${this.isSubmitted ? `
                  <div class="quiz-explanation-box">
                    <strong><i class="fas fa-info-circle"></i> Explication détaillée :</strong>
                    <p>${q.explanation}</p>
                  </div>
                  ${(typeof quizSimple !== 'undefined' && quizSimple[q.id]) ? `
                  <div class="quiz-simple-box">
                    <strong><i class="fas fa-seedling"></i> En termes simples :</strong>
                    <p>${quizSimple[q.id]}</p>
                  </div>` : ''}
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <div class="quiz-actions-footer">
          ${!this.isSubmitted ? `
            <button class="btn btn-primary btn-lg" id="btn-submit-quiz" ${answeredCount < totalQ ? 'disabled' : ''}>
              <i class="fas fa-paper-plane"></i> Valider mes réponses
            </button>
          ` : `
            <button class="btn btn-outline btn-lg" id="btn-retry-quiz">
              <i class="fas fa-redo"></i> Recommencer le test
            </button>
          `}
        </div>
      </div>
    `;

    this.container.innerHTML = html;
    this.attachEvents();

    if (window.renderMathInElement) {
      window.renderMathInElement(this.container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  attachEvents() {
    this.container.querySelectorAll(".quiz-opt-btn").forEach(btn => {
      btn.onclick = () => {
        const qIdx = parseInt(btn.dataset.q, 10);
        const optIdx = parseInt(btn.dataset.opt, 10);
        this.selectOption(qIdx, optIdx);
      };
    });

    const btnSubmit = this.container.querySelector("#btn-submit-quiz");
    if (btnSubmit) {
      btnSubmit.onclick = () => this.submit();
    }

    const btnRetry = this.container.querySelector("#btn-retry-quiz");
    if (btnRetry) {
      btnRetry.onclick = () => {
        this.userAnswers = {};
        this.isSubmitted = false;
        this.render();
      };
    }
  }
}


// --- js/app.js ---
// Application Principale - Plateforme Mathématiques Licence 1 Génie Informatique

















class MathPlatformApp {
  constructor() {
    this.chapters = [
      chapter1Data,
      chapter2Data,
      chapter3Data,
      chapter4Data,
      chapter5Data
    ];

    // Extraction plate de toutes les notions
    this.allNotions = [];
    this.chapters.forEach(ch => {
      ch.parts.forEach(part => {
        part.notions.forEach(notion => {
          this.allNotions.push({
            ...notion,
            chapterId: ch.id,
            chapterTitle: ch.title,
            partId: part.id,
            partTitle: part.title
          });
        });
      });
    });

    this.progressTracker = new ProgressTracker();
    this.currentView = "dashboard"; // "dashboard", "course", "glossary", "tools", "quiz"
    this.currentChapterId = "chapitre-1";
    this.currentNotionId = this.progressTracker.getResumePoint(); // Point de reprise PERSONNEL de chaque élève

    this.courseViewer = new CourseViewer("course-content-area", this.progressTracker, (id) => this.navigateToNotion(id));
    this.quizEngine = new QuizEngine("quiz-content-area", this.progressTracker);

    this.init();
  }

  init() {
    this.applyTheme(this.progressTracker.getTheme());
    this.attachGlobalEvents();
    this.render();
  }

  applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const themeIcon = document.getElementById("theme-toggle-icon");
    if (themeIcon) {
      themeIcon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon";
    }
  }

  toggleTheme() {
    const current = this.progressTracker.getTheme();
    const next = current === "dark" ? "light" : "dark";
    this.progressTracker.setTheme(next);
    this.applyTheme(next);
  }

  navigateTo(view, payload = {}) {
    this.currentView = view;
    if (payload.chapterId) this.currentChapterId = payload.chapterId;
    if (payload.notionId) this.currentNotionId = payload.notionId;
    if (payload.quizId) this.currentQuizId = payload.quizId;

    this.render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navigateToNotion(notionId) {
    const notion = this.allNotions.find(n => n.id === notionId);
    if (!notion) return;
    this.currentChapterId = notion.chapterId;
    this.currentNotionId = notion.id;
    this.navigateTo("course");
  }

  render() {
    // Masquer toutes les vues
    document.querySelectorAll(".app-view").forEach(el => el.classList.remove("active"));

    // Mettre à jour la navigation active
    document.querySelectorAll(".nav-link").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === this.currentView);
    });

    // Mettre à jour l'indicateur global dans la barre supérieure
    const globalStats = this.progressTracker.getGlobalStats(this.chapters);
    const globalBar = document.getElementById("global-progress-bar-fill");
    const globalPercentText = document.getElementById("global-progress-text");
    if (globalBar) globalBar.style.width = `${globalStats.percent}%`;
    if (globalPercentText) globalPercentText.textContent = `${globalStats.percent}%`;

    if (this.currentView === "dashboard") {
      this.renderDashboard();
      document.getElementById("view-dashboard").classList.add("active");
    } else if (this.currentView === "course") {
      this.renderCourse();
      document.getElementById("view-course").classList.add("active");
    } else if (this.currentView === "glossary") {
      this.renderGlossary();
      document.getElementById("view-glossary").classList.add("active");
    } else if (this.currentView === "tools") {
      this.renderTools();
      document.getElementById("view-tools").classList.add("active");
    } else if (this.currentView === "quiz") {
      this.renderQuizHub();
      document.getElementById("view-quiz").classList.add("active");
    }

    if (window.renderMathInElement) {
      window.renderMathInElement(document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  renderDashboard() {
    const container = document.getElementById("dashboard-content-area");
    if (!container) return;

    const resumeNotionId = this.progressTracker.getResumePoint();
    const resumeNotion = this.allNotions.find(n => n.id === resumeNotionId) || this.allNotions[0];
    const globalStats = this.progressTracker.getGlobalStats(this.chapters);

    let html = `
      <!-- Bannière d'accueil -->
      <div class="hero-welcome-card">
        <div class="hero-content">
          <span class="hero-badge"><i class="fas fa-graduation-cap"></i> UNIPRO — Licence 1 Génie Informatique</span>
          <h1 class="hero-title">Mon espace Mathématiques — Licence 1 Génie Informatique | UNIPRO</h1>
          <p class="hero-desc">
            Plateforme interactive conçue pour une compréhension intuitive, progressive et rigoureuse des 5 chapitres fondamentaux de Licence 1.
          </p>

          <div class="hero-actions">
            <button class="btn btn-primary btn-lg pulse-btn" id="hero-resume-btn">
              <i class="fas fa-play"></i> Reprendre mon cours : <strong>${resumeNotion.title.split(' - ')[0]}</strong>
            </button>
            <button class="btn btn-outline btn-lg" id="hero-glossary-btn">
              <i class="fas fa-search"></i> Glossaire & Formules
            </button>
          </div>
        </div>

        <div class="hero-stats-panel">
          <div class="stat-bubble">
            <span class="stat-number">${globalStats.completed} / ${globalStats.total}</span>
            <span class="stat-label">Notions Maîtrisées</span>
          </div>
          <div class="stat-bubble">
            <span class="stat-number">${globalStats.percent}%</span>
            <span class="stat-label">Progression Personnelle</span>
          </div>
        </div>
      </div>

      <!-- Point d'avancement & Gestion de la progression individuelle -->
      <div class="student-status-alert">
        <div class="alert-icon"><i class="fas fa-user-graduate"></i></div>
        <div class="alert-content">
          <h4>Progression Individuelle & Point de Cours :</h4>
          <p>
            Chaque étudiant dispose de sa propre progression sauvegardée sur son appareil.
            ${globalStats.completed === 0 ? `
              Tu démarres avec une progression 100% neuve. Tu peux commencer dès le premier chapitre ou te synchroniser directement avec l'avancement actuel de la classe.
            ` : `
              Tu as validé <strong>${globalStats.completed} notion(s)</strong> sur ${globalStats.total}.
            `}
          </p>
          <div class="student-sync-actions" style="margin-top: 0.6rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
            <button class="btn btn-sm btn-primary" id="btn-jump-surjection">
              <i class="fas fa-flag-checkered"></i> Point de la classe : Surjection
            </button>
            <button class="btn btn-sm btn-outline" id="btn-load-class-checkpoint" title="Marquer les notions précédentes comme validées et reprendre à la surjection">
              <i class="fas fa-sync-alt"></i> Synchroniser avancement classe
            </button>
            <button class="btn btn-sm btn-outline text-muted" id="btn-reset-prog" title="Remettre à zéro la progression sur ce navigateur">
              <i class="fas fa-undo"></i> Réinitialiser
            </button>
          </div>
        </div>
      </div>

      <!-- Les 5 Chapitres en cartes -->
      <h2 class="section-title"><i class="fas fa-book-open"></i> Les Cinq Chapitres du Programme</h2>
      <div class="chapters-grid">
        ${this.chapters.map(ch => {
          const stats = this.progressTracker.getChapterStats(ch);
          return `
            <div class="chapter-card" data-ch="${ch.id}">
              <div class="ch-card-header">
                <div class="ch-icon-wrap"><i class="${ch.icon}"></i></div>
                <div class="ch-meta">
                  <span class="ch-badge">${stats.completed} / ${stats.total} notions</span>
                  <h3 class="ch-title">${ch.title}</h3>
                </div>
              </div>

              <p class="ch-desc">${ch.description}</p>

              <div class="ch-progress-box">
                <div class="ch-progress-bar">
                  <div class="ch-progress-fill" style="width: ${stats.percent}%"></div>
                </div>
                <div class="ch-progress-text">
                  <span>Avancement</span>
                  <strong>${stats.percent}%</strong>
                </div>
              </div>

              <div class="ch-card-footer">
                <button class="btn btn-outline btn-block ch-open-btn" data-ch="${ch.id}">
                  Accéder au Chapitre <i class="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <!-- Outils interactifs rapides -->
      <h2 class="section-title"><i class="fas fa-tools"></i> Laboratoires & Outils Interactifs</h2>
      <div class="tools-quick-grid">
        <div class="tool-quick-card" id="tool-card-sagittal">
          <i class="fas fa-project-diagram tool-quick-icon"></i>
          <h4>Diagrammes Sagittaux</h4>
          <p>Visualise et teste interactivement Injection, Surjection et Bijection avec les flèches.</p>
        </div>
        <div class="tool-quick-card" id="tool-card-quadratic">
          <i class="fas fa-chart-line tool-quick-icon"></i>
          <h4>Second Degré & Tableau de Signes</h4>
          <p>Calcule $\\Delta$, les racines, la forme canonique et affiche le tableau de signes en temps réel.</p>
        </div>
        <div class="tool-quick-card" id="tool-card-matrix">
          <i class="fas fa-th tool-quick-icon"></i>
          <h4>Calculateur Matriciel 2x2</h4>
          <p>Multiplication ligne par colonne, déterminant et inverse avec étapes intermédiaires.</p>
        </div>
      </div>
    `;

    container.innerHTML = html;

    // Événements du Dashboard
    document.getElementById("hero-resume-btn").onclick = () => this.navigateToNotion(resumeNotion.id);
    document.getElementById("hero-glossary-btn").onclick = () => this.navigateTo("glossary");
    document.getElementById("btn-jump-surjection").onclick = () => this.navigateToNotion("notion-1-c4");

    const btnLoadClass = document.getElementById("btn-load-class-checkpoint");
    if (btnLoadClass) {
      btnLoadClass.onclick = () => {
        if (confirm("Voulez-vous synchroniser votre progression avec le point de cours actuel de la classe (reprise à la Surjection) ?")) {
          this.progressTracker.loadClassCheckpoint();
          this.render();
        }
      };
    }

    const btnReset = document.getElementById("btn-reset-prog");
    if (btnReset) {
      btnReset.onclick = () => {
        if (confirm("Voulez-vous réinitialiser votre progression sur ce navigateur ?")) {
          this.progressTracker.resetProgress();
          this.render();
        }
      };
    }

    container.querySelectorAll(".ch-open-btn").forEach(btn => {
      btn.onclick = () => {
        const chId = btn.dataset.ch;
        const targetCh = this.chapters.find(c => c.id === chId);
        const firstNotion = targetCh.parts[0].notions[0];
        // Chaque élève reprend là où IL s'est arrêté : son point de reprise s'il est dans ce chapitre,
        // sinon la première notion non terminée, sinon la première notion
        const notionsOfCh = targetCh.parts.flatMap(p => p.notions);
        const resumeId = this.progressTracker.getResumePoint();
        const target = notionsOfCh.find(n => n.id === resumeId)
          || notionsOfCh.find(n => !this.progressTracker.isNotionCompleted(n.id))
          || firstNotion;
        this.navigateToNotion(target.id);
      };
    });

    document.getElementById("tool-card-sagittal").onclick = () => this.navigateTo("tools", { tool: "sagittal" });
    document.getElementById("tool-card-quadratic").onclick = () => this.navigateTo("tools", { tool: "quadratic" });
    document.getElementById("tool-card-matrix").onclick = () => this.navigateTo("tools", { tool: "matrix" });
  }

  renderCourse() {
    const chapter = this.chapters.find(c => c.id === this.currentChapterId) || this.chapters[0];
    const notion = this.allNotions.find(n => n.id === this.currentNotionId) || chapter.parts[0].notions[0];

    // Rendu de la Sidebar du cours
    const sidebar = document.getElementById("course-sidebar");
    if (sidebar) {
      let sideHtml = `
        <div class="sidebar-header">
          <button class="btn btn-sm btn-ghost" id="sidebar-back-dash">
            <i class="fas fa-chevron-left"></i> Tableau de bord
          </button>
          <div class="sidebar-ch-select-wrap">
            <select class="form-select" id="sidebar-chapter-select">
              ${this.chapters.map(c => `
                <option value="${c.id}" ${c.id === chapter.id ? 'selected' : ''}>${c.title}</option>
              `).join('')}
            </select>
          </div>
        </div>

        <div class="sidebar-tree">
          ${chapter.parts.map(part => `
            <div class="part-tree-group">
              <div class="part-tree-header">
                <span class="part-tree-title">${part.title}</span>
                ${part.badge ? `<span class="part-badge">${part.badge}</span>` : ''}
              </div>

              <div class="part-tree-items">
                ${part.notions.map(not => {
                  const isCur = not.id === notion.id;
                  const isDone = this.progressTracker.isNotionCompleted(not.id);
                  return `
                    <button class="notion-tree-item ${isCur ? 'active' : ''} ${not.isCurrentFocus ? 'is-focus' : ''}" data-id="${not.id}">
                      <i class="fas ${isDone ? 'fa-check-circle text-success' : (isCur ? 'fa-arrow-circle-right text-primary' : 'fa-circle text-muted')}"></i>
                      <span class="tree-notion-title">${not.title.split(' - ')[1] || not.title}</span>
                      ${not.isCurrentFocus ? '<span class="focus-pill">Reprise</span>' : ''}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      `;
      sidebar.innerHTML = sideHtml;

      document.getElementById("sidebar-back-dash").onclick = () => this.navigateTo("dashboard");
      document.getElementById("sidebar-chapter-select").onchange = (e) => {
        const newCh = this.chapters.find(c => c.id === e.target.value);
        this.navigateToNotion(newCh.parts[0].notions[0].id);
      };

      sidebar.querySelectorAll(".notion-tree-item").forEach(item => {
        item.onclick = () => this.navigateToNotion(item.dataset.id);
      });
    }

    // Affichage de la notion dans le visualiseur
    this.courseViewer.setContext(chapter, notion, this.allNotions);
  }

  renderGlossary() {
    const container = document.getElementById("glossary-content-area");
    if (!container) return;

    let html = `
      <div class="glossary-header">
        <h2><i class="fas fa-book"></i> Formulaire & Glossaire de Recherche Rapide</h2>
        <p>Retrouve instantanément n'importe quelle définition, formule ou théorème parmi les 5 chapitres.</p>

        <div class="glossary-search-box">
          <i class="fas fa-search search-icon"></i>
          <input type="text" id="glossary-search-input" class="form-control" placeholder="Rechercher une notion (ex: surjection, discriminant, déterminant, de morgan...)" />
        </div>
      </div>

      <div class="glossary-cards-grid" id="glossary-results-grid">
        <!-- Rendu dynamique -->
      </div>
    `;

    container.innerHTML = html;

    const renderItems = (query = "") => {
      const q = query.toLowerCase().trim();
      const filtered = glossaryData.filter(item => 
        item.term.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        ((glossarySimple[item.id] || {}).simple || '').toLowerCase().includes(q)
      );

      const grid = document.getElementById("glossary-results-grid");
      if (!grid) return;

      if (filtered.length === 0) {
        grid.innerHTML = `<div class="no-results"><i class="fas fa-search"></i> Aucun résultat trouvé pour "${query}".</div>`;
        return;
      }

      grid.innerHTML = filtered.map(item => `
        <div class="glossary-card">
          <div class="gl-cat"><i class="fas fa-tag"></i> ${item.category}</div>
          <h3 class="gl-term">${item.term}</h3>
          <p class="gl-def">${item.definition}</p>
          <div class="gl-formula">$$${item.formula}$$</div>
          ${(typeof glossarySimple !== 'undefined' && glossarySimple[item.id]) ? `
          <div class="gl-simple"><strong><i class="fas fa-seedling"></i> En mots simples :</strong> ${glossarySimple[item.id].simple}</div>
          <div class="gl-example"><strong><i class="fas fa-pen"></i> Exemple :</strong> ${glossarySimple[item.id].example}</div>` : ''}
        </div>
      `).join('');

      if (window.renderMathInElement) {
        window.renderMathInElement(grid, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false
        });
      }
    };

    renderItems();

    const searchInput = document.getElementById("glossary-search-input");
    if (searchInput) {
      searchInput.oninput = (e) => renderItems(e.target.value);
    }
  }

  renderTools() {
    const container = document.getElementById("tools-content-area");
    if (!container) return;

    let html = `
      <div class="tools-page-header">
        <h2><i class="fas fa-flask"></i> Laboratoires & Visualisations Interactives</h2>
        <p>Explore et manipule concrètement les objets mathématiques pour développer ton intuition.</p>

        <div class="tools-tabs">
          <button class="btn btn-sm btn-outline active" data-tab="tab-sagittal">
            <i class="fas fa-project-diagram"></i> Diagrammes Sagittaux (Injections / Surjections)
          </button>
          <button class="btn btn-sm btn-outline" data-tab="tab-quadratic">
            <i class="fas fa-chart-line"></i> Second Degré & Tableaux de Signes
          </button>
          <button class="btn btn-sm btn-outline" data-tab="tab-matrix">
            <i class="fas fa-th"></i> Calculateur Matriciel 2x2
          </button>
        </div>
      </div>

      <div class="tool-tab-content active" id="tab-sagittal">
        <div id="full-sagittal-container"></div>
      </div>

      <div class="tool-tab-content" id="tab-quadratic">
        <div id="full-quadratic-container"></div>
      </div>

      <div class="tool-tab-content" id="tab-matrix">
        <div id="full-matrix-container"></div>
      </div>
    `;

    container.innerHTML = html;

    new SagittalDiagram("full-sagittal-container");
    new QuadraticExplorer("full-quadratic-container");
    new MatrixCalculator("full-matrix-container");

    container.querySelectorAll(".tools-tabs button").forEach(btn => {
      btn.onclick = () => {
        container.querySelectorAll(".tools-tabs button").forEach(b => b.classList.remove("active"));
        container.querySelectorAll(".tool-tab-content").forEach(c => c.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(btn.dataset.tab).classList.add("active");
      };
    });
  }

  renderQuizHub() {
    const container = document.getElementById("quiz-hub-area");
    if (!container) return;

    const quizList = Object.values(quizzesData);

    let html = `
      <div class="quiz-hub-header">
        <h2><i class="fas fa-graduation-cap"></i> Espace Contrôles & Auto-Évaluations</h2>
        <p>Valide tes acquis avec des mini-tests après chaque notion et des contrôles complets par chapitre.</p>
      </div>

      <div class="quiz-selector-row">
        ${quizList.map(qz => {
          const pastScore = this.progressTracker.getQuizScore(qz.id);
          return `
            <div class="quiz-selection-card" data-qid="${qz.id}">
              <div class="q-card-top">
                <span class="q-chap-badge">${qz.chapterId}</span>
                ${pastScore ? `
                  <span class="score-badge">Dernier score : ${pastScore.score}/${pastScore.total}</span>
                ` : `<span class="score-badge not-done">Non tenté</span>`}
              </div>
              <h3 class="q-title">${qz.title}</h3>
              <p class="q-count">${qz.questions.length} questions interactives avec corrections détaillées</p>
              <button class="btn btn-sm btn-primary btn-start-quiz" data-qid="${qz.id}">
                ${pastScore ? 'Recommencer' : 'Commencer le test'} <i class="fas fa-play"></i>
              </button>
            </div>
          `;
        }).join('')}
      </div>

      <div id="quiz-active-zone" class="quiz-active-zone">
        <!-- QuizEngine inséré ici -->
      </div>
    `;

    container.innerHTML = html;

    // Charger par défaut le premier quiz (Applications - Surjection)
    this.quizEngine.loadQuiz(quizList[0]);

    container.querySelectorAll(".btn-start-quiz").forEach(btn => {
      btn.onclick = () => {
        const qid = btn.dataset.qid;
        const targetQz = quizList.find(q => q.id === qid);
        if (targetQz) {
          this.quizEngine.loadQuiz(targetQz);
          document.getElementById("quiz-active-zone").scrollIntoView({ behavior: "smooth" });
        }
      };
    });
  }

  attachGlobalEvents() {
    // Navigation principale
    document.querySelectorAll(".nav-link").forEach(btn => {
      btn.onclick = () => {
        const view = btn.dataset.view;
        this.navigateTo(view);
      };
    });

    // Bascule thème sombre / clair
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.onclick = () => this.toggleTheme();
    }
  }
}

// Initialisation au chargement du DOM
document.addEventListener("DOMContentLoaded", () => {
  window.app = new MathPlatformApp();
});


})();
