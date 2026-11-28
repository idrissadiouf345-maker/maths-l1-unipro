// Explications en langage simple pour le glossaire et pour les corrections des quiz

export const glossarySimple = {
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

export const quizSimple = {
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
