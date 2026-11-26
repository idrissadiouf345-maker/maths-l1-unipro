// Chapitre 3 : Équations et Inéquations du Premier Degré
// Conforme au programme de Licence 1 Génie Informatique

export const chapter3Data = {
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
