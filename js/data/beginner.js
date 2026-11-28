// Guides « Pour bien démarrer » : explications sans jargon + exemple corrigé très détaillé
// Clé = identifiant de la notion. Écrits pour des étudiants qui n'ont pas un profil scientifique.

export const beginnerGuides = {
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
