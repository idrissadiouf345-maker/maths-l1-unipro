// Exercices types corrigés : les modèles d'exercices que l'on retrouve en devoir.
// t = titre, q = énoncé, s = étapes de la correction, r = réponse finale (LaTeX)

export const exampleBank = {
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
