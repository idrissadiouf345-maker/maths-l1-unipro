// Chapitre 4 : Équations et Inéquations du Second Degré
// Conforme au programme de Licence 1 Génie Informatique

export const chapter4Data = {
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
