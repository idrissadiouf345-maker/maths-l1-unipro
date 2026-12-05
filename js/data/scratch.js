// Explications « depuis zéro » : pour quelqu'un qui n'a jamais fait de maths

export const scratchBank = {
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
