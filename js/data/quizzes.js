// Quiz et Évaluations pour chaque partie et évaluations finales de chapitre

export const quizzesData = {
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
