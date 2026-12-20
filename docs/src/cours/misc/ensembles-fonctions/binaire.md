---
layout: layout/post.njk
title: "L'ensemble {0, 1} en informatique"
authors:
  - François Brucker
resume: "Tout ce que manipule un ordinateur se construit à partir de {0, 1} : entiers comme suites finies de bits, réels comme suites infinies de bits, lien avec les rationnels."

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Dans la partie [ensembles](../ensembles/), on a supposé connus les ensembles de nombres usuels. Un ordinateur ne manipule cependant que des $0$ et des $1$ : on montre ici que l'on peut **construire** ces ensembles à partir de bits, sans les supposer connus. Les [entiers](#entiers) sont des suites finies de bits et les [réels](#réels) des suites infinies de bits.

## <span id="mots-récursifs"></span>Mots, sans les entiers

Pour construire les entiers à partir des mots, on ne peut pas utiliser la [définition des mots](../ensembles/#mots) comme éléments de $\mathcal{A}^n$, qui utilise les entiers. On les définit donc récursivement, sans parler de longueur ni de nombres :

{% definition "Mots, forme récursive" %}
Les **_mots_** d'un alphabet $\mathcal{A}$ sont définis par :

- le **_mot vide_**, noté $\varepsilon$, est un mot,
- si $u$ est un mot et $a \in \mathcal{A}$ une lettre, alors $ua$ (le mot $u$ suivi de la lettre $a$) est un mot.

{% enddefinition %}

C'est une définition récursive de type de données, comme celle d'une liste. Elle permet de démontrer des propriétés des mots par [récurrence structurelle](/cours/misc/récurrence/#récurrence-structurelle) : on montre la propriété pour $\varepsilon$ puis, si elle est vraie pour $u$, on la montre pour $ua$. Un mot est fini puisqu'il est obtenu à partir de $\varepsilon$ en ajoutant des lettres un nombre fini de fois.

## <span id="entiers"></span>Entiers

Un entier naturel s'écrit en base 2 comme un mot de $\\{0, 1\\}^\star$. On peut renverser le point de vue et **définir** les entiers comme ces mots, à condition d'interdire les $0$ inutiles en tête :

{% definition "Entiers naturels" %}
Un **_entier naturel_** est un mot de $\\{0, 1\\}^\star$ qui ne commence pas par $0$. Le mot vide $\varepsilon$ représente l'entier zéro, que l'on note $0$. On note $\mathbb{N}$ l'ensemble des entiers naturels.

Le **_successeur_** d'un entier est défini récursivement par :

- $s(\varepsilon) \coloneqq 1$,
- $s(u0) \coloneqq u1$,
- $s(u1) \coloneqq s(u)0$.

{% enddefinition %}

C'est l'algorithme d'ajout de $1$ appris à l'école : on remplace les $1$ de fin par des $0$ et le dernier $0$ par un $1$ (une retenue se propage vers la gauche). Par exemple :

<div>
$$
s(1011) = s(101)0 = s(10)00 = 1100 \qquad s(11) = s(1)0 = s(\varepsilon)00 = 100
$$
</div>

En appliquant le successeur à partir de $\varepsilon$, on obtient $\varepsilon$, $1$, $10$, $11$, $100$, $101$, _etc_ : tous les mots ne commençant pas par $0$, chacun une seule fois. C'est exactement ce que demandent les [axiomes de Peano](/cours/misc/récurrence/#axiomes-peano) :

{% proposition %}
L'ensemble $\mathbb{N}$ des mots binaires ne commençant pas par $0$, muni de $0 = \varepsilon$ et du successeur $s$, vérifie les axiomes de Peano :

1. $s(n) \neq \varepsilon$ pour tout $n \in \mathbb{N}$,
2. si $s(n) = s(m)$ alors $n = m$,
3. si $A \subseteq \mathbb{N}$ contient $\varepsilon$ et contient $s(n)$ pour tout $n \in A$, alors $A = \mathbb{N}$.

{% endproposition %}
{% details "preuve" %}
On montre d'abord par récurrence structurelle que $s(n)$ est un mot non vide qui commence par $1$, donc un entier : c'est vrai pour $s(\varepsilon) = 1$, pour $s(u0) = u1$ puisque $u0$ ne commence pas par $0$ (donc $u \neq \varepsilon$ commence par $1$) et pour $s(u1) = s(u)0$ puisque $s(u)$ commence par $1$ par hypothèse de récurrence. Ceci montre aussi le premier axiome.

Pour le deuxième, on remarque que $s(n)$ finit par $1$ si et seulement si $n = \varepsilon$ ou $n$ finit par $0$. Si $s(n) = s(m)$ finit par $1$, alors soit $n = m = \varepsilon$, soit $n = u0$ et $m = u'0$ avec $u1 = u'1$ (on ne peut pas avoir $s(u0) = u1 = 1 = s(\varepsilon)$ puisque $u \neq \varepsilon$), donc $n = m$. Si $s(n) = s(m)$ finit par $0$, alors $n = u1$ et $m = u'1$ avec $s(u)0 = s(u')0$, donc $s(u) = s(u')$ et $u = u'$ par récurrence.

Pour le troisième, on montre par récurrence sur les mots $1 \dots 1$ que $A$ contient tous les entiers qui ne sont pas plus longs. C'est vrai pour $\varepsilon$. Supposons que $A$ contienne tous les entiers pas plus longs que $1 \dots 1$ ($k$ fois). Le successeur de ce dernier est $10 \dots 0$, qui est donc dans $A$. Les définitions de $s(u0)$ et de $s(u1)$ montrent que, pour un mot de $k + 1$ bits autre que $1\dots 1$, le successeur est le mot suivant de même longueur dans l'ordre du dictionnaire. En partant de $10\dots 0$, on obtient ainsi tous les entiers de $k + 1$ bits jusqu'à $1 \dots 1$ ($k + 1$ fois), qui sont tous dans $A$.
{% enddetails %}

Les axiomes de Peano suffisent à [définir l'addition, la multiplication et l'ordre](/cours/misc/récurrence/#tout-se-construit-par-recursion) : nos mots binaires **sont** les entiers. On démontre alors par récurrence que le mot $b\_{k-1} \dots b\_1 b\_0$ correspond à l'entier :

<div>
$$
(b_{k-1} \dots b_1 b_0)_2 = \sum_{i=0}^{k-1} b_i 2^i
$$
</div>

C'est ce que l'on appelle l'écriture en base 2. Le bit $b\_0$, à droite, est le **_bit de poids faible_**.

{% info %}
L'addition définie par Peano ($a + s(b) \coloneqq s(a + b)$) applique $b$ fois le successeur : son nombre d'opérations est de l'ordre de $2^k$ pour des entiers de $k$ bits. L'addition posée de l'école, bit à bit avec retenue, en fait de l'ordre de $k$. Ce sont deux algorithmes différents qui calculent [la même fonction](../fonctions-algorithmes/#fonctions-et-algorithmes). De même, l'ordre $a \leq b$ se teste directement sur les mots : le plus court est le plus petit et, à longueur égale, on compare dans l'ordre du dictionnaire.
{% endinfo %}

Les autres ensembles de nombres se construisent à partir de $\mathbb{N}$ et se codent eux aussi par des mots : un **_entier relatif_** de $\mathbb{Z}$ est un signe et un entier naturel, et un **_rationnel_** de $\mathbb{Q}$ est une fraction irréductible $\frac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N} \backslash \\{0\\}$, c'est-à-dire un couple d'entiers.

{% exercice %}
Montrez que $(1\dots 1)\_2 = 2^k - 1$ lorsque le mot contient $k$ fois le bit $1$, et que $s(1\dots1) = 10\dots0$ est bien cohérent avec cette égalité.
{% endexercice %}
{% details "corrigé" %}
On a $(1\dots 1)\_2 = \sum\_{i=0}^{k-1} 2^i = 2^k - 1$ (somme géométrique). Son successeur doit valoir $2^k$, et $(10\dots 0)\_2$ avec $k$ fois le bit $0$ vaut bien $2^k$.
{% enddetails %}

## <span id="réels"></span>Nombres réels

Un réel possède en général une infinité de chiffres après la virgule : on ne peut plus se contenter de mots, il faut des suites **infinies** de bits. Une telle suite $(b\_i)\_{i \geq 1}$ associe un bit $b\_i \in \\{0, 1\\}$ à chaque entier $i \geq 1$ : c'est une [fonction](../fonctions/) de $\mathbb{N} \backslash \\{0\\}$ dans $\\{0, 1\\}$.

On va construire les réels à partir de ces suites, **sans les supposer connus**. On ne peut donc pas définir un réel comme la limite de la somme $\sum\_i b\_i 2^{-i}$ : une limite est un réel, ce serait circulaire. On commence par les réels de l'intervalle $[0, 1[$.

{% definition "Réels de $[0, 1[$" %}
Un **_réel de $[0, 1[$_** est une suite infinie de bits $(b\_i)\_{i \geq 1}$ qui **ne finit pas par une infinité de $1$**. On le note $(0.b\_1 b\_2 b\_3 \dots)\_2$ et on note $\mathbb{I}$ l'ensemble de ces réels.

Deux réels $x = (0.b\_1 b\_2 \dots)\_2$ et $y = (0.b'\_1 b'\_2 \dots)\_2$ différents sont **_ordonnés_** selon le premier indice $k$ où leurs bits diffèrent : $x < y$ si $b\_k = 0$ et $b'\_k = 1$.
{% enddefinition %}

La notation $(0.b\_1 b\_2 \dots)\_2$ n'est pour l'instant qu'une notation : il n'y a ni somme ni limite. L'ordre est l'[ordre lexicographique](/cours/misc/récurrence/#ordre-lexicographique) (l'ordre du dictionnaire) : deux réels différents sont toujours comparables, l'ordre est **_total_**. La raison pour laquelle on interdit les suites finissant par une infinité de $1$ apparaîtra plus bas.

### Préfixes et nombres dyadiques

Les rationnels de la forme $\frac{k}{2^n}$ sont appelés **_nombres dyadiques_**. Le préfixe $b\_1 \dots b\_n$ d'un réel $x$ est l'écriture en base 2 (éventuellement précédée de $0$) d'un entier $k\_n < 2^n$, auquel on associe le dyadique :

<div>
$$
d_n(x) \coloneqq \frac{(b_1 \dots b_n)_2}{2^n} = \frac{k_n}{2^n}
$$
</div>

Inversement, on identifie le dyadique $\frac{k}{2^n} \in [0, 1[$ au réel $(0.b\_1 \dots b\_n 000 \dots)\_2$ où $b\_1 \dots b\_n$ est l'écriture de $k$ sur $n$ bits : les dyadiques de $[0, 1[$ sont exactement les réels dont les bits finissent par une infinité de $0$. Par exemple $\frac{3}{8} = (0.011000\dots)\_2$.

Les dyadiques permettent d'approcher n'importe quel réel :

{% proposition %}

- pour tout $x \in \mathbb{I}$ et tout $n \geq 1$ : $d\_n(x) \leq x < d\_n(x) + \frac{1}{2^n}$,
- entre deux réels $x < y$ de $\mathbb{I}$, il existe toujours un dyadique $d$ tel que $x < d \leq y$.

{% endproposition %}
{% details "preuve" %}
Le réel $d\_n(x)$ a les mêmes $n$ premiers bits que $x$, suivis de $0$ : il est inférieur ou égal à $x$. Le dyadique $d\_n(x) + \frac{1}{2^n} = \frac{k\_n + 1}{2^n}$ s'obtient en appliquant le successeur au préfixe $b\_1 \dots b\_n$. S'il vaut $1$, il est plus grand que tout élément de $\mathbb{I}$. Sinon, soit $j \leq n$ l'indice du dernier $0$ du préfixe : $d\_n(x) + \frac{1}{2^n}$ a les mêmes bits que $x$ avant $j$ et un $1$ en position $j$, où $x$ a un $0$ : il est strictement plus grand que $x$.

Si $x < y$ diffèrent pour la première fois à l'indice $k$, le dyadique $d \coloneqq d\_k(y)$ vérifie $d \leq y$, a les mêmes bits que $x$ avant $k$ et un $1$ en position $k$ où $x$ a un $0$ : $x < d$.
{% enddetails %}

### Borne supérieure

La propriété fondamentale des réels, celle qui manque aux rationnels, est l'existence de bornes supérieures. On ajoute à $\mathbb{I}$ un élément noté $1$, plus grand que tous les autres.

{% proposition "", "Théorème" %}
Toute partie non vide $A$ de $\mathbb{I}$ admet une **_borne supérieure_** dans $\mathbb{I} \cup \\{1\\}$ : un plus petit élément parmi ceux qui sont plus grands ou égaux à tous les éléments de $A$.
{% endproposition %}
{% details "preuve" %}
On construit la borne supérieure bit par bit. On pose $A\_0 \coloneqq A$ puis, pour $i \geq 1$ :

- $s\_i$ est le plus grand des $i$èmes bits des éléments de $A\_{i-1}$,
- $A\_i$ est l'ensemble des éléments de $A\_{i-1}$ dont le $i$ème bit vaut $s\_i$.

Les ensembles $A\_i$ ne sont jamais vides et la suite $s = (s\_i)\_{i \geq 1}$ est plus grande ou égale (dans l'ordre lexicographique) à tout $a \in A$ : si $a \neq s$ et que $k$ est le premier indice où ils diffèrent, alors $a \in A\_{k-1}$, donc $a\_k \leq s\_k$ et donc $a\_k = 0 < 1 = s\_k$.

Si $s$ ne finit pas par une infinité de $1$, c'est un élément de $\mathbb{I}$ et c'est le plus petit majorant : si $m < s$ diffère de $s$ pour la première fois à l'indice $k$, tout élément de $A\_k$ a les mêmes $k$ premiers bits que $s$ et est donc strictement plus grand que $m$, qui n'est pas un majorant.

Si $s$ finit par une infinité de $1$, soit $s = (0.s\_1 \dots s\_{j-1} 0 111\dots)\_2$ et la borne supérieure est le dyadique $(0.s\_1 \dots s\_{j-1} 1000 \dots)\_2$, soit $s = (0.111\dots)\_2$ et la borne supérieure est $1$ : aucun élément de $\mathbb{I}$ ne se trouve lexicographiquement entre $s$ et ce majorant, et le raisonnement précédent s'applique.
{% enddetails %}

Par exemple la borne supérieure de l'ensemble des dyadiques $(0.01)\_2$, $(0.011)\_2$, $(0.0111)\_2$, _etc_ est $(0.1)\_2$ : c'est la raison pour laquelle la suite $(0.0111\dots)\_2$ ne définit pas un nouveau réel, elle « vaut » $(0.1000\dots)\_2$, comme $0.999\dots = 1$ en base 10. Interdire les suites qui finissent par une infinité de $1$ revient à choisir un unique représentant pour chaque réel.

### Tous les réels

Un réel quelconque est un entier relatif (sa **_partie entière_**) et un réel de $[0, 1[$ (sa **_partie fractionnaire_**) :

{% definition "Réels" %}
L'ensemble des **_réels_** est $\mathbb{R} \coloneqq \mathbb{Z} \times \mathbb{I}$, le couple $(n, x)$ représentant le réel $n + x$. Les réels sont ordonnés selon leur partie entière puis, à partie entière égale, selon leur partie fractionnaire.
{% enddefinition %}

Les opérations se définissent à partir des dyadiques, sur lesquels on sait calculer puisque ce sont des rationnels. Par exemple, pour deux réels $x$ et $y$ positifs, $x + y$ est la borne supérieure des sommes $d\_n(x) + d\_n(y)$ pour $n \geq 1$, et $x \cdot y$ celle des produits $d\_n(x) \cdot d\_n(y)$. On démontre alors, ce qui est long mais sans difficulté, que :

{% proposition "", "Théorème" %}
L'ensemble $\mathbb{R}$ ainsi construit est un corps totalement ordonné qui contient $\mathbb{Q}$ et dans lequel toute partie non vide et majorée admet une borne supérieure.
{% endproposition %}

Ce sont exactement les propriétés qui caractérisent les réels : tous les cours de mathématiques en découlent. On peut alors **démontrer** ce qui n'était qu'une notation : comme $0 \leq x - d\_n(x) < 2^{-n}$, les dyadiques $d\_n(x)$ tendent vers $x$ et :

<div>
$$
(0.b_1 b_2 b_3 \dots)_2 = \lim_{n \rightarrow +\infty} \sum_{i = 1}^{n} \frac{b_i}{2^i} = \sum_{i = 1}^{+\infty} \frac{b_i}{2^i}
$$
</div>

On dit que la suite $(b\_i)\_{i \geq 1}$ est le **_développement binaire_** du réel.

{% retenir %}

- un **entier** est une suite **finie** de bits (un mot ne commençant pas par $0$),
- un **réel** de $[0, 1[$ est une suite **infinie** de bits ne finissant pas par une infinité de $1$, et un réel quelconque est une partie entière et un réel de $[0, 1[$,
- connaître les $n$ premiers bits d'un réel, c'est le connaître à $2^{-n}$ près.

{% endretenir %}

{% attention %}
Même si un réel est une suite de bits, ses opérations ne se calculent pas bit à bit. Pour connaître le premier bit de $(0.0101\dots)\_2 + (0.1010\dots)\_2$, il faut savoir si une retenue finira par arriver de la droite : tant que les bits lus donnent une somme $(0.11\dots1)\_2$, on ne peut pas conclure. C'est une première indication que [calculer avec les réels](/cours/algorithmie/1-algorithme/bases-théoriques/calculabilité/) est délicat.
{% endattention %}

C'est cette construction qui permet de montrer qu'[il y a strictement plus de réels que d'entiers](../cardinaux/#non-dénombrable) et c'est elle qu'utilise la définition des [réels calculables](/cours/algorithmie/1-algorithme/bases-théoriques/calculabilité/) : un réel est calculable s'il existe un algorithme qui, pour tout $i$, rend son $i$ème bit.

### <span id="réels-rationnels"></span>Réels et rationnels

Les rationnels sont des réels, puisque $\mathbb{R}$ contient $\mathbb{Q}$ : quelle est leur suite de bits ? Pour les dyadiques, on l'a vu, elle finit par une infinité de $0$. Pour un rationnel $x \in [0, 1[$ quelconque, c'est l'unique suite dont les préfixes encadrent $x$ :

<div>
$$
\frac{(b_1 \dots b_n)_2}{2^n} \leq x < \frac{(b_1 \dots b_n)_2 + 1}{2^n} \quad \text{pour tout } n \geq 1
$$
</div>

Ces inégalités ne font intervenir que des rationnels : on n'a pas besoin des réels pour calculer les bits d'un rationnel.

Lorsque le rationnel n'est pas dyadique, le développement est infini mais se répète. On dit qu'une suite $(b\_i)\_{i \geq 1}$ est **_ultimement périodique_** s'il existe deux entiers $n\_0 \geq 0$ et $T \geq 1$ tels que $b\_{i + T} = b\_i$ pour tout $i > n\_0$ : après les $n\_0$ premiers bits, le même motif de $T$ bits se répète indéfiniment. Par exemple :

<div>
$$
\frac{1}{3} = (0.010101\dots)_2 \qquad \frac{1}{6} = (0.0010101\dots)_2
$$
</div>

{% proposition %}
Un réel $x \in [0, 1[$ est rationnel si et seulement si son développement binaire est ultimement périodique.
{% endproposition %}
{% details "preuve", "open" %}
Soit $x = \frac{p}{q}$ avec $0 \leq p < q$. L'encadrement s'écrit $k\_n q \leq 2^n p < (k\_n + 1) q$ avec $k\_n \coloneqq (b\_1 \dots b\_n)\_2$ : $k\_n$ est le quotient de la division euclidienne de $2^n p$ par $q$. Notons $r\_n \coloneqq 2^n p - k\_n q$ son reste. Comme $k\_n = 2k\_{n-1} + b\_n$, on a $r\_0 = p$ et, pour $i \geq 1$ :

- $b\_i = \left\lfloor \frac{2 r\_{i-1}}{q} \right\rfloor$,
- $r\_i = 2 r\_{i-1} - b\_i q$, c'est-à-dire que $r\_i$ est le reste de la division de $2 r\_{i-1}$ par $q$.

C'est la division posée, en base 2. Chaque bit $b\_i$ et le reste $r\_i$ ne dépendent que du reste précédent $r\_{i-1}$, qui ne peut prendre que $q$ valeurs : il existe donc deux indices $n\_0 < n\_0 + T$ tels que $r\_{n\_0} = r\_{n\_0 + T}$ et, à partir de là, les bits et les restes se répètent avec une période $T$.

Réciproquement, si $(b\_i)$ est ultimement périodique, on note $a \coloneqq (b\_1 \dots b\_{n\_0})\_2$ et $m \coloneqq (b\_{n\_0 + 1} \dots b\_{n\_0 + T})\_2$ les entiers écrits en base 2 par le début et par le motif. Alors $2^{n\_0} x = a + y$ avec $y = (0.b\_{n\_0+1} b\_{n\_0+2} \dots)\_2$, qui vérifie $2^T y = m + y$. On en déduit $y = \frac{m}{2^T - 1}$ puis $x = \frac{1}{2^{n\_0}}\left(a + \frac{m}{2^T - 1}\right)$, qui est rationnel.
{% enddetails %}

La preuve donne un algorithme pour calculer les $n$ premiers bits d'une fraction $\frac{p}{q}$ de $[0, 1[$, la case `B[i]`{.language-} contenant le bit $b\_{i+1}$ :

```pseudocode
algorithme bits(p: int, q: int, n: int) → []int:
    ref B ← [n]int
    ref r ← p
    pour chaque i de [0 .. n[:
        B[i] ← (2 * r) // q
        r ← (2 * r) % q
    rendre B
```

{% code "python" %}

```python
def bits(p, q, n):
    B = [0] * n
    r = p
    for i in range(n):
        B[i] = (2 * r) // q
        r = (2 * r) % q
    return B


print(bits(1, 3, 8))  # [0, 1, 0, 1, 0, 1, 0, 1]
```

{% endcode %}

On peut en tirer deux conséquences :

- **les rationnels approchent tous les réels** : les dyadiques $d\_n(x)$ sont des rationnels à distance au plus $2^{-n}$ de $x$, et entre deux réels distincts il y a toujours un dyadique, donc un rationnel ($\mathbb{Q}$ est **_dense_** dans $\mathbb{R}$),
- **les rationnels sont rares** : les suites ultimement périodiques se décrivent par un nombre fini de bits (le début et le motif), elles forment donc un ensemble [dénombrable](../cardinaux/#dénombrable), alors que les suites infinies de bits n'en forment [pas un](../cardinaux/#non-dénombrable). Presque tous les réels sont irrationnels, et leurs bits ne se répètent jamais.

{% exercice %}
Donnez le développement binaire de $\frac{1}{5}$ et de $\frac{2}{7}$.
{% endexercice %}
{% details "corrigé" %}
Pour $\frac{1}{5}$, les restes successifs sont $1, 2, 4, 3, 1, \dots$ et les bits $0, 0, 1, 1$, d'où $\frac{1}{5} = (0.00110011\dots)\_2$, de période $T = 4$.

Pour $\frac{2}{7}$, les restes successifs sont $2, 4, 1, 2, \dots$ et les bits $0, 1, 0$, d'où $\frac{2}{7} = (0.010010\dots)\_2$, de période $T = 3$.
{% enddetails %}

{% exercice %}
Quel est le rationnel dont le développement binaire est $(0.1\\,011\\,011\\,011\dots)\_2$ ?
{% endexercice %}
{% details "corrigé" %}
Avec les notations de la preuve, $n\_0 = 1$, $a = (1)\_2 = 1$, $T = 3$ et $m = (011)\_2 = 3$. On a donc $y = \frac{3}{7}$ et $x = \frac{1}{2}\left(1 + \frac{3}{7}\right) = \frac{5}{7}$.
{% enddetails %}

{% info %}
Le type `float`{.language-} des langages de programmation n'est ni l'un ni l'autre : il ne contient qu'un nombre fini de nombres dyadiques (un nombre fini de bits après la virgule, multiplié par une puissance de 2). Par exemple $0.1 = \frac{1}{10}$, dont le développement binaire $(0.000110011\dots)\_2$ est infini, n'est pas un `float`{.language-} : il est arrondi au `float`{.language-} le plus proche, ce qui explique que `0.1 + 0.2 == 0.3`{.language-python} vaut `False`{.language-python} en python.
{% endinfo %}


## misc a mettre a la place

Les suites infinies de bits permettent de coder les parties de $\mathbb{N}$, comme les [mots caractéristiques](../cardinaux/#mot-caractéristique) codent les parties d'un ensemble fini : on associe à $A \subseteq \mathbb{N}$ la suite $(b\_i)\_{i \in \mathbb{N}}$ telle que :

<div>
$$
b_i \coloneqq \begin{cases}
1 & \text{si } i \in A\\
0 & \text{sinon}
\end{cases}
$$
</div>

Par exemple :

- l'ensemble des entiers pairs correspond à la suite $1, 0, 1, 0, \dots$,
- la partie $\\{1, 2\\}$ correspond à la suite $0, 1, 1, 0, 0, 0, \dots$

Chaque partie de $\mathbb{N}$ correspond à une unique suite de bits et chaque suite de bits à une unique partie de $\mathbb{N}$. Les parties **finies** de $\mathbb{N}$ correspondent exactement aux suites ultimement constantes égales à $0$.

On verra dans la [partie suivante](../fonctions/#ensemble-fonctions) qu'une suite d'éléments de $E$ n'est rien d'autre qu'une fonction de $\mathbb{N}$ dans $E$ : on note $E^\mathbb{N}$ l'ensemble des suites d'éléments de $E$. Par exemple $\\{0, 1\\}^\mathbb{N}$ est l'ensemble des suites infinies de bits.





## TBD






Un exemple classique et important est la bijection entre l'ensemble $\mathcal{P}(E)$ des parties d'un ensemble $E$ et l'ensemble de ses fonctions $f: E \rightarrow\\{0, 1\\}$ (c'est l'[exercice](../fonctions/#exercice-caractéristique-bijection)) : 
{% proposition %}
Pour tout ensemble $E$, l'ensemble $\mathcal{P}(E)$ de ses parties est équipotent à l'[ensemble](../fonctions/#ensemble-fonctions) $\\{0, 1\\}^E$ des fonctions de $E$ dans $\\{0, 1\\}$.
{% endproposition %}



{% proposition "diagonale de Cantor", "Théorème" %}
L'ensemble $\\{0, 1\\}^\mathbb{N}$ des suites infinies de bits n'est pas dénombrable.
{% endproposition %}
{% details "preuve", "open" %}
Supposons qu'il existe une bijection entre $\mathbb{N}$ et $\\{0, 1\\}^\mathbb{N}$ : on peut alors numéroter toutes les suites de bits $u^0, u^1, u^2, \dots$, où $u^k = (u^k\_i)\_{i \in \mathbb{N}}$. On range ces suites dans un tableau infini, la ligne $k$ contenant les bits de $u^k$ :

<div>
$$
\begin{array}{c|ccccc}
       & i = 0 & i = 1 & i = 2 & i = 3 & \dots \\
\hline
u^0    & \mathbf{u^0_0} & u^0_1 & u^0_2 & u^0_3 & \dots \\
u^1    & u^1_0 & \mathbf{u^1_1} & u^1_2 & u^1_3 & \dots \\
u^2    & u^2_0 & u^2_1 & \mathbf{u^2_2} & u^2_3 & \dots \\
u^3    & u^3_0 & u^3_1 & u^3_2 & \mathbf{u^3_3} & \dots \\
\vdots & \vdots & \vdots & \vdots & \vdots & \ddots
\end{array}
$$
</div>

On construit la suite $v$ en changeant chaque bit de la diagonale : $v\_i \coloneqq 1 - u^i\_i$ pour tout $i \in \mathbb{N}$. Cette suite est une suite de bits, mais elle n'est égale à aucune suite $u^k$ puisqu'elle en diffère au moins à l'indice $k$ : $v\_k \neq u^k\_k$. C'est une contradiction : $v$ devrait apparaître dans la numérotation.
{% enddetails %}

Une suite finie $(u\_1, \dots, u\_n)$ est un $n$-uplet, c'est-à-dire un élément de $E^n$. Les mots sont donc les suites finies de lettres, et $\\{0, 1\\}^\star$ (suites finies de bits) est très différent de $\\{0, 1\\}^\mathbb{N}$ (suites infinies de bits) : lk'un dénombrable, l'autre non.



{% exercice %}
Montrez que l'ensemble $\\{0, 1\\}^\star$ des mots binaires est dénombrable.
{% endexercice %}
{% details "corrigé" %}
On range les mots par longueur croissante puis, à longueur égale, dans l'ordre du dictionnaire : $\varepsilon$, $0$, $1$, $00$, $01$, $10$, $11$, $000$, _etc_. Comme il n'y a que $2^n$ mots de longueur $n$, chaque mot apparaît à une position finie et cette numérotation est une bijection entre $\mathbb{N}$ et $\\{0, 1\\}^\star$.

On peut aussi remarquer que le mot $w$ est à la position $n$ si et seulement si l'écriture binaire de $n + 1$ est $1w$.
{% enddetails %}
