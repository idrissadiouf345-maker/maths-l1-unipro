// Chapitre 5 : Matrices, Définition et Opérations
// Conforme au programme de Licence 1 Génie Informatique

export const chapter5Data = {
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
