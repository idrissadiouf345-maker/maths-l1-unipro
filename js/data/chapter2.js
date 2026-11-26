// Chapitre 2 : Polynômes et Factorisation
// Conforme au programme de Licence 1 Génie Informatique

export const chapter2Data = {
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
