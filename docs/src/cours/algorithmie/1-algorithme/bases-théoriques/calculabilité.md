---
layout: layout/post.njk
title: Calculabilité

eleventyNavigation:
    prerequis:
        - "/cours/misc/ensembles-fonctions/"
        - "/cours/misc/récurrence/"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

On va s'intéresser ici à deux types de choses que peut (ou ne peut pas) calculer un algorithme : des fonctions et des nombres. Cette introduction à ce que l'on appelle [calculabilité](https://fr.wikipedia.org/wiki/Th%C3%A9orie_de_la_calculabilit%C3%A9) en informatique théorique doit vous permettre de comprendre qu'un algorithme ne peut pas tout faire.

{% lien %}

Vous pouvez [consulter ce lien](https://perso.ens-lyon.fr/pierre.lescanne/PUBLICATIONS/calculabilite.pdf) sur l'émergence en mathématiques de la notion de calculabilité.
{% endlien %}

## Algorithmes et nombres

### <span id="réels-binaires"></span>Écriture binaire des réels

Pour savoir ce qu'un algorithme peut calculer d'un réel, il faut savoir l'écrire avec des bits. Si les entiers s'écrivent en base 2 avec des suites **finies** de bits, les réels nécessitent des suites **infinies** de bits : tout réel $x \in [0, 1[$ s'écrit en base 2 :

<div>
$$
x = (0.b_1 b_2 b_3 \dots)_2 \coloneqq \sum_{i = 1}^{+\infty} \frac{b_i}{2^i}
$$
</div>

où $(b\_i)\_{i \geq 1}$ est une [suite](/cours/misc/ensembles-fonctions/ensembles/#suites) de bits, appelée **_développement binaire_** de $x$. Comme en base 10 où $0.999\dots = 1$, certains réels ont deux développements : $(0.0111\dots)\_2 = (0.1000\dots)\_2 = \frac{1}{2}$. On choisit alors toujours celui qui ne finit pas par une infinité de $1$ : chaque réel de $[0, 1[$ correspond ainsi à une unique suite de bits ne finissant pas par une infinité de $1$, et réciproquement. Un réel quelconque est un entier relatif (sa **_partie entière_**) plus un réel de $[0, 1[$ (sa **_partie fractionnaire_**).

Un programme ne pouvant manipuler qu'un nombre fini de bits, il doit **tronquer** ce développement. Si l'on ne garde que les $n$ premiers bits de $x$, on obtient le rationnel :

<div>
$$
d_n(x) \coloneqq (0.b_1 \dots b_n)_2 = \frac{(b_1 \dots b_n)_2}{2^n}
$$
</div>

Les rationnels de la forme $\frac{k}{2^n}$ sont appelés **_nombres dyadiques_** : ce sont exactement les réels dont le développement binaire finit par une infinité de $0$, par exemple $\frac{3}{8} = (0.011000\dots)\_2$. La troncature $d\_n(x)$ vérifie :

<div>
$$
d_n(x) \leq x < d_n(x) + \frac{1}{2^n}
$$
</div>

puisque les bits restants valent au plus $\sum\_{i > n} 2^{-i} = 2^{-n}$, l'égalité étant exclue car le développement ne finit pas par une infinité de $1$ : connaître les $n$ premiers bits d'un réel, c'est le connaître à $2^{-n}$ près.

C'est ce que font les ordinateurs avec la norme [IEEE 754](https://fr.wikipedia.org/wiki/IEEE_754) des nombres flottants. Plutôt que de tronquer à un nombre fixe de bits après la virgule, elle conserve un nombre fixe de bits **significatifs** : un réel $x$ non nul s'écrit $x = \pm (1.b\_1 b\_2 \dots)\_2 \cdot 2^e$ avec $e \in \mathbb{Z}$, et un flottant sur 64 bits stocke le signe ($1$ bit), l'exposant $e$ ($11$ bits) et les $52$ premiers bits $b\_1 \dots b\_{52}$ (la **_mantisse_**). Le résultat est un nombre dyadique proche de $x$, à $2^{e - 52}$ près.

{% info %}
Le type `float`{.language-} des langages de programmation ne contient donc qu'un nombre fini de nombres dyadiques. Par exemple $0.1 = \frac{1}{10}$, dont le développement binaire $(0.000110011\dots)\_2$ est infini, n'est pas un `float`{.language-} : il est arrondi au `float`{.language-} le plus proche, ce qui explique que `0.1 + 0.2 == 0.3`{.language-python} vaut `False`{.language-python} en python.
{% endinfo %}

{% retenir %}

- un **réel** de $[0, 1[$ s'écrit avec une suite **infinie** de bits ne finissant pas par une infinité de $1$,
- un programme ne manipule que des **troncatures** de réels (les flottants de la norme IEEE 754) : connaître les $n$ premiers bits d'un réel, c'est le connaître à $2^{-n}$ près.

{% endretenir %}

Un programme ne connaîtra donc jamais qu'un nombre fini de bits d'un réel. On peut cependant se demander s'il est capable de calculer **n'importe lequel** de ses bits :

{% definition "Réel calculable" %}
Un réel $x$ est **_calculable_** s'il existe un algorithme $A$ tel que :

- $A(0)$ rend la partie entière de $x$
- $A(i)$ rend le $i$-ème bit du [développement binaire](#réels-binaires) de la partie fractionnaire de $x$, pour tout $i > 0$

{% enddefinition %}
{% info %}
On aurait pu utiliser les décimales de $x$ plutôt que ses bits : un réel est calculable en base 2 si et seulement s'il l'est en base 10 (ou dans n'importe quelle base). On utilise la base 2 car c'est celle des ordinateurs.
{% endinfo %}

### Nombres entiers et rationnels

On a donc immédiatement :

{% proposition %}
Tous les entiers sont calculables.
{% endproposition %}
{% details "preuve", "open" %}
```text
Nom : Entier-e
Entrée :
    n : un entier
Programme :
    si n vaut 0:
        rendre e
    sinon:
        rendre 0
```

C'est bien un algorithme puisque :

- sa description est finie pour tout e
- son temps d'exécution est fini pour tout n

{% enddetails %}

Ce résultat s'étend aux rationnels :

<span id="rationnels-calculables"></span>

{% proposition %}
Tous les rationnels sont calculables.
{% endproposition %}
{% details "preuve", "open" %}

Soit $x = \frac{p}{q}$ avec $p \in \mathbb{Z}$ et $q > 0$. La division euclidienne de $p$ par $q$ s'écrit $p = k \cdot q + r_0$ avec $0 \leq r_0 < q$ : la partie entière de $x$ est $k$ et sa partie fractionnaire est $\frac{r_0}{q} \in [0, 1[$.

Notons $(b\_i)\_{i \geq 1}$ le développement binaire de $\frac{r_0}{q}$ et $k\_n \coloneqq (b\_1 \dots b\_n)\_2$. L'[encadrement par les dyadiques](#réels-binaires) $\frac{k_n}{2^n} \leq \frac{r_0}{q} < \frac{k_n + 1}{2^n}$ s'écrit $k\_n q \leq 2^n r\_0 < (k\_n + 1) q$ : $k\_n$ est le quotient de la division euclidienne de $2^n r\_0$ par $q$. Notons $r\_n \coloneqq 2^n r\_0 - k\_n q$ son reste. Comme $k\_n = 2k\_{n-1} + b\_n$, on a pour $i \geq 1$ :

- $b\_i$ est le quotient de la division euclidienne de $2 r\_{i-1}$ par $q$,
- $r\_i$ est le reste de la division euclidienne de $2 r\_{i-1}$ par $q$.

C'est la division posée apprise en primaire, mais en base 2. On en déduit l'algorithme :

```text
Nom : bits-rationnel
Entrées :
    p : un entier
    q : un entier strictement positif
    i : un entier
Programme :
    si i vaut 0:
        rendre le quotient de la division euclidienne de p par q
    r = le reste de la division euclidienne de p par q
    répéter i fois :
        b = le quotient de la division euclidienne de 2 * r par q
        r = le reste de la division euclidienne de 2 * r par q
    rendre b
```

Il s'arrête pour toute entrée puisque la boucle est exécutée $i$ fois.

{% enddetails %}

Par exemple, pour $\frac{1}{3}$ les restes successifs valent $1, 2, 1, 2, \dots$ et les bits $0, 1, 0, 1, \dots$ : on a $\frac{1}{3} = (0.010101\dots)\_2$. Le développement se répète. On dit qu'une suite $(b\_i)\_{i \geq 1}$ est **_ultimement périodique_** s'il existe deux entiers $n\_0 \geq 0$ et $T \geq 1$ tels que $b\_{i + T} = b\_i$ pour tout $i > n\_0$ : après les $n\_0$ premiers bits, le même motif de $T$ bits se répète indéfiniment.

{% proposition %}
Un réel $x \in [0, 1[$ est rationnel si et seulement si son développement binaire est ultimement périodique.
{% endproposition %}
{% details "preuve", "open" %}
Si $x = \frac{r_0}{q}$ avec $0 \leq r_0 < q$, la preuve précédente montre que chaque bit $b\_i$ et chaque reste $r\_i$ ne dépendent que du reste précédent $r\_{i-1}$, qui ne peut prendre que $q$ valeurs : il existe donc deux indices $n\_0 < n\_0 + T$ tels que $r\_{n\_0} = r\_{n\_0 + T}$ et, à partir de là, les bits et les restes se répètent avec une période $T$.

Réciproquement, si $(b\_i)$ est ultimement périodique, on note $a \coloneqq (b\_1 \dots b\_{n\_0})\_2$ et $m \coloneqq (b\_{n\_0 + 1} \dots b\_{n\_0 + T})\_2$ les entiers écrits en base 2 par le début et par le motif. Alors $2^{n\_0} x = a + y$ avec $y = (0.b\_{n\_0+1} b\_{n\_0+2} \dots)\_2$, qui vérifie $2^T y = m + y$. On en déduit $y = \frac{m}{2^T - 1}$ puis $x = \frac{1}{2^{n\_0}}\left(a + \frac{m}{2^T - 1}\right)$, qui est rationnel.
{% enddetails %}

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

Une suite ultimement périodique se décrit par un nombre fini de bits (le début et le motif) : les rationnels forment un ensemble [dénombrable](/cours/misc/ensembles-fonctions/cardinaux/#exercice-rationnels). En revanche, ça s'arrête là.

### Nombres réels

Tous les réels ne sont pas calculables. Ceci est dû au résultat suivant :

<span id="diagonale-cantor"></span>
{% proposition "", "Théorème" %}
Il existe strictement plus de nombres réels dans l'intervalle $]0, 1[$ que de nombres entiers.
{% endproposition %}
{% details "preuve", "open" %}
C'est le [théorème de Cantor sur les réels](/cours/misc/ensembles-fonctions/cardinaux/#diagonale-réels), démontré avec l'argument de la diagonale.
{% enddetails %}

Qui permet de déduire immédiatement que :

{% proposition %}

Il existe des réels non calculables.

{% endproposition %}
{% details "preuve", "open" %}
On a vu [qu'il existait au plus un nombre dénombrable de programmes](../définition/#proposition-nb-dénombrable-algorithmes), donc au plus autant de programmes que de nombres entiers. Il ne peut y avoir d'[injection](/cours/misc/ensembles-fonctions/fonctions/#injection) associant à chaque réel son algorithme.
{% enddetails %}



Le fait qu'il y ait des infinis plus ou moins gros est un résultat que l'on doit à Cantor et qui est très profond. On note communément $\aleph_0$ le nombre d'entiers qui est strictement plus petit que le nombre de réels, noté $2^{\aleph_0}$. Cantor s'est alors posé la question : y a-t-il un infini strictement entre $\aleph_0$ et $2^{\aleph_0}$ ? C'est l'[hypothèse du continu](/cours/misc/ensembles-fonctions/cardinaux/#hypothèse-continu) et la réponse est surprenante : Gödel (1938) puis Cohen (1963) ont montré qu'on ne peut ni la démontrer ni la réfuter avec les axiomes usuels des mathématiques.

{% info %}
Pour une introduction en douceur sur ces sujets, consulter [cette émission d'Arte](https://www.arte.tv/fr/videos/097454-005-A/voyages-au-pays-des-maths/), très bien faite.
{% endinfo %}

Trouver de tels nombres est compliqué, car pour y penser il faut le décrire et donc en proposer un algorithme... Mais... ils existent (nous en verrons un plus tard). Attention, ce n'est pas parce qu'un réel a un nombre infini de décimales qu'il n'est pas calculable. Par exemple tous les réels qui sont des limites de suites elles-mêmes calculables :

{% proposition %}
Soit $(u_n)_{n \geq 1}$ une suite réelle.

Si :

- $\lim_{n\rightarrow +\infty}u_n = x$
- il existe deux algorithmes $A$ et $B$ tels que :
  - $A(n)$ rende la partie entière de $u_n$
  - $B(n)$ rende les $n$ premiers bits de la partie fractionnaire de $u_n$
- il existe un algorithme $C$ tel que $C(i)$ rende un entier $N_i$ pour lequel $\mid x - u_n\mid < 2^{-i}$ pour tout $n > N_i$ (on connaît algorithmiquement la vitesse de convergence)

Alors le réel $x$ est calculable.

{% endproposition %}
{% details "preuve", "open" %}

Pour tout $i> 0$, l'algorithme $C$ nous donne $N_i$ tel que $\mid x - u_n\mid < 2^{-i}$ pour tout $n > N_i$. Si l'on veut calculer le $i$-ème bit de $x$, il suffit de calculer $u_{\max(i, N_{i}) + 1}$ avec $A$ et $B$ et de prendre son $i$-ème bit (au cas près où les bits suivants de $u_n$ sont tous des 1 ou des 0 : il faut alors aller un peu plus loin dans la suite pour lever l'ambiguïté).

{% enddetails %}

La proposition ci-dessus permet de montrer que la plupart des réels connus sont calculables. Par exemple $\pi$ puisqu'il est la limite de [la série de Leibniz de $\pi$](https://fr.wikipedia.org/wiki/Formule_de_Leibniz#S%C3%A9rie_altern%C3%A9e) (au XVIIe siècle), dont on sait borner l'erreur : $\mid \pi - 4\sum_{k=0}^{n}\frac{(-1)^k}{2k+1} \mid \leq \frac{4}{2n+3}$.

{% info %}
On sait que $\pi$ est calculable depuis bien plus longtemps que ça. [Archimède](https://fr.wikipedia.org/wiki/Archim%C3%A8de) en donnait une méthode d'approximation au IIIe siècle avant notre ère et le mathématicien chinois [刘徽](https://fr.wikipedia.org/wiki/Liu_Hui) en [proposait un algorithme](https://fr.wikipedia.org/wiki/Algorithme_de_Liu_Hui_pour_%CF%80) au IIIe siècle.

{% endinfo %}

**Attention cependant**, il faut que **le même algorithme** soit utilisé pour chaque élément de la suite **et** que l'on sache calculer la vitesse de convergence (l'algorithme $C$). Sans cette dernière condition, le réel obtenu n'est pas forcément calculable, c'est le cas des [suites de Specker](https://fr.wikipedia.org/wiki/Suite_de_Specker) par exemple : ce sont des suites croissantes et bornées de rationnels calculables dont la limite n'est pas calculable.

{% lien %}

[Page Wikipédia sur les nombres réels calculables](https://fr.wikipedia.org/wiki/Nombre_r%C3%A9el_calculable).
{% endlien %}

En conclusion :

{% retenir %}
La quasi-totalité des nombres réels utilisés en mathématiques en tant que tels ($\pi$, $e$, etc.) ou comme résultat de fonctions sont calculables : il existe un algorithme prenant un entier $i$ en paramètre et qui rend son $i$ème bit.
{% endretenir %}
{% info %}
Attention cependant à ne pas confondre le réel en tant que tel (non utilisable dans un algorithme puisqu'il possède une infinité de bits), son symbole utilisé en calcul formel et son approximation que l'on peut utiliser dans les calculs.
{% endinfo %}
{% attention %}
Même si deux réels sont calculables, leurs opérations ne se calculent pas bit à bit. Pour connaître le premier bit de $(0.0101\dots)\_2 + (0.1010\dots)\_2$, il faut savoir si une retenue finira par arriver de la droite : tant que les bits lus donnent une somme $(0.11\dots1)\_2$, on ne peut pas conclure. Calculer avec des réels, même calculables, est délicat.
{% endattention %}

## Algorithmes et fonctions

On a vu qu'un algorithme et tout ce qu'il manipulait pouvait être considéré comme un mot binaire. On en déduit immédiatement la proposition suivante :

<span id="algorithme-fonction"></span>

{% proposition %}
Un algorithme est une fonction :

<div>
$$
f: \{0, 1\}^\star \rightarrow \{0, 1\}^\star
$$
</div>

Où $\\{0, 1\\}^\star$ est l'ensemble des mots binaires.
{% endproposition %}

Comme un mot binaire est l'écriture en base 2 d'un entier positif on a aussi :

<span id="algorithme-fonction-N"></span>
{% proposition %}
Un algorithme est une fonction :

<div>
$$
f: \mathbb{N} \rightarrow \mathbb{N}
$$
</div>

{% endproposition %}

Par exemple la fonction identité est un algorithme :

```text
Nom : identité
Entrées :
    n : un entier
Programme :
    rendre n
```

De même, je vous laisse reprendre vos cours de primaire pour le faire, les fonctions $f(n) = 42 \cdot n$ ou encore $f(n) = 2 \cdot n$ sont des algorithmes. On dit que ces fonctions sont **_calculables_** :

{% definition "Fonction calculable" %}
Une fonction $f: \mathbb{N} \rightarrow \mathbb{N}$ est **_calculable_** s'il existe un algorithme qui permet de la calculer.

{% enddefinition %}

Montrons tout de suite que cette notion a un sens, c'est-à-dire que l'ensemble des fonctions calculables est strictement inclus dans l'ensemble des fonctions de $\mathbb{N}$ dans $\mathbb{N}$ :

{% proposition %}
Il y a strictement plus de fonctions $f: \mathbb{N} \rightarrow \\{0, 1\\}$ que de nombres entiers.

{% endproposition %}
{% details "preuve", "open" %}
La preuve utilise le même argument diagonal que celle du [théorème montrant qu'il y a strictement plus de réels que d'entiers](./#diagonale-cantor). Une fonction $u: \mathbb{N} \rightarrow \\{0, 1\\}$ est une suite infinie de bits $(u\_i)\_{i \in \mathbb{N}}$.

Les fonctions $e^n$ valant $1$ en $n$ et $0$ ailleurs sont [deux à deux différentes](/cours/misc/ensembles-fonctions/fonctions/#égalité-fonctions) lorsque $n$ parcourt $\mathbb{N}$ : il existe au moins autant de fonctions $f: \mathbb{N} \rightarrow \\{0, 1\\}$ que d'entiers.

Supposons qu'il en existe autant : on peut alors numéroter toutes les suites de bits $u^0, u^1, u^2, \dots$, où $u^k = (u^k\_i)\_{i \in \mathbb{N}}$. On les range dans un tableau infini, la ligne $k$ contenant les bits de $u^k$ :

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

On construit la suite $v$ en changeant chaque bit de la diagonale : $v\_i \coloneqq 1 - u^i\_i$ pour tout $i \in \mathbb{N}$. Cette suite de bits n'est égale à aucune suite $u^k$ puisqu'elle en diffère au moins à l'indice $k$ : $v\_k \neq u^k\_k$. C'est une contradiction : $v$ devrait apparaître dans la numérotation.

{% enddetails %}

Comme $\\{0, 1\\} \subseteq \mathbb{N}$, toute fonction de $\mathbb{N}$ dans $\\{0, 1\\}$ est aussi une fonction de $\mathbb{N}$ dans $\mathbb{N}$ : il y a donc aussi strictement plus de fonctions $f: \mathbb{N} \rightarrow \mathbb{N}$ que d'entiers.

{% info %}
Ce sont des cas particuliers de résultats généraux sur les cardinaux : les fonctions de $\mathbb{N}$ dans $\\{0, 1\\}$ sont en bijection avec les parties de $\mathbb{N}$, qui sont [strictement plus nombreuses que les entiers](/cours/misc/ensembles-fonctions/cardinaux/#théorème-cantor), et il y a [autant de fonctions de $\mathbb{N}$ dans $\mathbb{N}$ que de réels](/cours/misc/ensembles-fonctions/cardinaux/#cardinal-fonctions-N).
{% endinfo %}

Comme il existe [autant d'algorithmes que de nombres entiers](../définition/#proposition-nb-dénombrable-algorithmes) :

{% retenir %}
Il existe des fonctions $f: \mathbb{N} \rightarrow \mathbb{N}$ intraduisibles par un algorithme.
{% endretenir %}

### <span id="fonction-partielle"></span>Programmes et fonctions partielles

Une fonction associe une image à **chaque** élément de son ensemble de départ. Un programme qui ne s'arrête pas pour certaines entrées ne calcule donc pas une fonction au sens usuel. On utilise pour cela la notion de fonction partielle :

{% definition "Fonction partielle" %}
Une **_fonction partielle_** $f$ de $E$ dans $F$ est une fonction $f: D \rightarrow F$ où $D \subseteq E$. L'ensemble $D$ est le **_domaine de définition_** de $f$. Pour $x \in E \backslash D$, on dit que $f(x)$ n'est **_pas définie_**.

Une fonction partielle dont le domaine de définition est $E$ tout entier est dite **_totale_** : c'est une fonction au sens usuel.
{% enddefinition %}

Par exemple $x \mapsto 1/x$ est une fonction partielle de $\mathbb{R}$ dans $\mathbb{R}$, de domaine de définition $\mathbb{R} \backslash \\{0\\}$.

Les fonctions partielles apparaissent naturellement avec les programmes. Considérons le programme suivant :

```text
Nom : moitié
Entrée :
    n : un entier
Programme :
    m = 0
    tant que 2 * m est différent de n:
        m = m + 1
    rendre m
```

Pour un entier $n \in \mathbb{N}$ pair, il s'arrête et rend $n / 2$. Pour $n$ impair, la boucle ne s'arrête jamais et le programme ne rend rien. Ce programme calcule donc la fonction partielle de $\mathbb{N}$ dans $\mathbb{N}$ définie sur les entiers pairs par $n \mapsto n / 2$.

{% retenir %}

- un **programme** calcule une fonction **partielle** : elle n'est pas définie pour les entrées sur lesquelles il ne s'arrête pas,
- un **algorithme** s'arrête pour toute entrée : il calcule une fonction **totale**.

{% endretenir %}

### <span id="fonctions-et-algorithmes"></span>Une fonction, une infinité d'algorithmes

Le mot fonction a deux sens en informatique :

- la **fonction mathématique**, qui associe une sortie à une entrée,
- la **fonction informatique** (ou méthode, procédure, algorithme), qui est une suite d'instructions.

Un algorithme **calcule** une fonction mathématique, mais ce ne sont pas les mêmes objets : deux algorithmes différents peuvent calculer la même fonction. Par exemple, l'addition peut se calculer en n'ajoutant que des $1$, en posant $a + 0 \coloneqq a$ et $a + (b + 1) \coloneqq (a + b) + 1$ : on ajoute $b$ fois $1$, ce qui fait un nombre d'opérations de l'ordre de $2^k$ pour des entiers de $k$ bits (puisque $b$ peut valoir jusqu'à $2^k - 1$). L'addition posée de l'école, bit à bit avec retenue, en fait de l'ordre de $k$. Ce sont deux algorithmes différents qui calculent la même fonction, l'un étant bien plus rapide que l'autre.

On a même vu qu'il existait [une infinité d'algorithmes différents](../définition/#infinité-programmes) faisant la même chose : chaque fonction calculable est calculée par une infinité d'algorithmes différents.

Enfin, enchaîner deux algorithmes, en donnant la sortie du premier en entrée du second, revient à calculer la [composée](/cours/misc/ensembles-fonctions/fonctions/#image-réciproque) des deux fonctions qu'ils calculent.

### Exemple de fonction calculable

La plupart des fonctions connues sont calculables. Prenons la plus connue d'entre elles, la fonction $\operatorname{pgcd}(a, b)$ d'Euclide qui rend le plus grand commun diviseur de deux entiers positifs $a$ et $b$.

<span id="algorithme-euclide"></span>

Euclide (environ -300) décrit son algorithme permettant de calculer le plus grand commun diviseur ($\operatorname{pgcd}$) de deux nombres ainsi :

```text
- le pgcd de deux entiers identiques est cet entier,
- le pgcd de deux entiers différents est inchangé si on remplace le plus grand d'entre eux par leur différence.
```

{% exercice %}
Montrez que l'algorithme d'Euclide trouve bien le $\operatorname{pgcd}$ de deux entiers.
{% endexercice %}
{% details "corrigé" %}
Soit $k$ le $\operatorname{pgcd}$ de $a$ et $b$ : $k$ est le plus grand entier tel que $a = k \cdot a'$ et $b = k \cdot b'$ avec $a'$ et $b'$ entiers.

Si $a = b$ on a bien $k = a = b$ et si $a > b$ on a :

<div>
$$
\begin{cases}
a - b = \operatorname{pgcd}(a, b) \cdot(a' - b') > 0\\
b = \operatorname{pgcd}(a, b) \cdot b' > 0\\
\end{cases}
$$
</div>

Ce qui prouve que $\operatorname{pgcd}(a, b) \leq \operatorname{pgcd}(a-b, b)$. Réciproquement :

<div>
$$
\begin{cases}
a = \operatorname{pgcd}(a-b, b) \cdot c + b = \operatorname{pgcd}(a-b, b) \cdot (c + b'')\\
b = \operatorname{pgcd}(a-b, b) \cdot b''\\
\end{cases}
$$
</div>

Donc $\operatorname{pgcd}(a-b, b) \leq \operatorname{pgcd}(a, b)$ ce qui conclut la preuve.

{% enddetails %}

{% exercice %}
Montrer que l'algorithme d'Euclide peut s'écrire sous la forme d'une équation récurrente ayant un nombre fini d'étapes.
{% endexercice %}
{% details "corrigé" %}

<div>
$$
\begin{equation}
  \operatorname{pgcd}(a, b) =
  \begin{cases}
    \max(a, b) & \text{si $\min(a, b) = 0$}\\
    \operatorname{pgcd}(\max(a, b) - \min(a, b), \min(a, b)) & \text{sinon}.
  \end{cases}
\end{equation}
$$
</div>

Si $a$ et $b$ sont deux entiers positifs et tels que $\min(a, b) > 0$ alors : $\max(\max(a, b) - \min(a, b), \min(a, b)) < \max(a, b)$. Le maximum des deux paramètres est un entier positif qui décroît strictement à chaque récursion : il arrivera donc forcément un moment où $\min(a, b) = 0$.

{% enddetails %}

Un cas d'usage classique est une fonction qui admet [un développement en séries entières](https://fr.wikipedia.org/wiki/Formulaire_de_d%C3%A9veloppements_en_s%C3%A9ries) comme quasi toutes les fonctions mathématiques usuelles (comme $x \mapsto \cos(x)$, $x \mapsto \sin(x)$, $x \mapsto \sqrt{x}$, etc.) :

{% retenir %}

Si vous pensez à une fonction il y a toutes les chances qu'elle soit calculable.

{% endretenir %}

### Cas limites

Il existe tout un tas de cas limites rigolos. Nous allons en voir deux.

#### Fonctions calculables sans algorithme connu

Il existe aussi des fonctions que l'on sait calculables mais dont on ne connaît pas l'algorithme pour les calculer. Par exemple :

```text
Nom : 5-consécutifs
Entrées :
    n : un entier
Programme :
    s'il existe n "5" consécutifs dans les décimales de π:
        rendre 1
    sinon:
        rendre 0
```

Le texte ci-dessus n'est **pas** un programme car le "il existe" n'est pas une opération élémentaire que je peux effectuer de tête. De plus, sans connaissance a priori, je suis obligé de tester toutes les décimales de $\pi$ pour répondre à la question du "il existe", ce qui fait que s'il n'existe pas n "5" successifs, le programme ne s'arrêtera pas.

Mais en vrai, le texte ci-dessus peut se réécrire de deux façons.

Soit il existe n "5" consécutifs dans les décimales de $\pi$ quel que soit $n$ (ce qui est par exemple le cas si $\pi$ est [un nombre univers](https://fr.wikipedia.org/wiki/Nombre_univers), c'est-à-dire si toute suite finie de chiffres apparaît dans ses décimales) et alors le programme devient l'algorithme ci-dessous :

```text
Nom : 5-consécutifs
Entrées :
    n : un entier
Programme :
    rendre 1
```

Soit il existe au plus N "5" consécutifs dans les décimales de $\pi$ (avec N maximum) et le programme devient :

```text
Nom : 5-consécutifs
Entrées :
    n : un entier
Programme :
    si n < N + 1:
        rendre 1
    sinon:
        rendre 0
```

Dans les deux cas, c'est un algorithme. Le problème est que l'on ne sait pas dans quel cas on est (on ne sait par exemple pas si $\pi$ est [un nombre univers](https://fr.wikipedia.org/wiki/Nombre_univers)) et, dans le second cas, on ne connaît pas N : on ne sait pas quel algorithme est le bon.

{% retenir %}
Savoir qu'on peut créer un algorithme pour calculer une fonction ne signifie pas que c'est facile de le faire. Il faut souvent avoir des connaissances annexes, hors algorithmie, sur le problème à résoudre pour le faire.
{% endretenir %}

#### Fonction écran de fumée

{% lien %}
[Textbook Examples of Recursion, D. Knuth](https://arxiv.org/pdf/cs/9301113)
{% endlien %}

<span id="fonction-Takeuchi"></span>

La [fonction de Takeuchi](https://fr.wikipedia.org/wiki/Fonction_de_Takeuchi) est surprenante, bien malin qui sait ce qu'elle fait juste en la regardant.

{% definition "Fonction de Takeuchi" %}

La [fonction de Takeuchi](https://fr.wikipedia.org/wiki/Fonction_de_Takeuchi) est définie pour tous entiers relatifs $x$, $y$ et $z$ tels que :

<div>
$$
\tau(x, y, z) = \left\{
    \begin{array}{ll}
         y & \mbox{si } x \leq y\\
        \tau(\tau(x-1, y, z), \tau(y-1, z, x), \tau(z-1, x, y)) & \mbox{sinon.}
    \end{array}
\right.
$$
</div>
{% enddefinition %}

Pour prouver que cette fonction est calculable il faut montrer deux choses :

1. la véracité de la définition
2. que le nombre de récursions n'est pas infini

La proposition suivante le montre. Sa démonstration n'est pas triviale mais est accessible si vous connaissez bien le principe de la [preuve par récurrence](/cours/misc/récurrence/). Outre la démonstration, elle montre que ses valeurs sont toutes évidentes, mais bien malin qui aurait pu le deviner !

{% proposition %}

La fonction $\tau(x, y, z)$ de Takeuchi est bien définie pour tous triplets d'entiers relatifs et sa valeur vaut :

<div>
$$
\tau(x, y, z) = \left\{
    \begin{array}{ll}
        y & \mbox{si } x \leq y\\
        z & \mbox{si } x > y \mbox{ et } y \leq z\\
        x & \mbox{si } x > y \mbox{ et } y > z\\
    \end{array}
\right.
$$
</div>
{% endproposition %}
{% details "preuve", "open" %}

On ne peut pas faire ici une simple récurrence sur $x+y+z$ : les trois appels internes $\tau(x-1, y, z)$, $\tau(y-1, z, x)$ et $\tau(z-1, x, y)$ ont bien une somme de paramètres plus petite, mais pas forcément l'appel externe. Par exemple le calcul de $\tau(5, 1, 0)$ nécessite celui de $\tau(4, 0, 5)$, dont la somme des paramètres est plus grande.

Si $x\leq y$ l'algorithme renvoie $y$ en une seule étape sans appel récursif. On se concentre donc sur $x > y$. On associe au triplet $(x, y, z)$ le triplet d'entiers :

<div>
$$
\mu(x, y, z) = (\max(x, y, z) - \min(x, y, z), t, x - y) \text{ avec } t = 
\begin{cases}
1 & \text{si } y > z\\ 
0 & \text{sinon}
\end{cases}
$$
</div>

Que l'on peut ranger par [ordre lexicographique](/cours/misc/récurrence/#ordre-lexicographique). En effet, il n'existe qu'un nombre fini de triplets $\mu(x, y, z)$ ayant comme premier nombre $k$ puisque $t\in \\{0, 1\\}$ et $-k\leq x-y \leq k$ (il y a en revanche un nombre infini de triplets $(x, y, z)$ tels que $\mu(x, y, z)[0] = k$ mais ça on s'en fiche).

On montre alors par [récurrence sur l'ordre lexicographique](/cours/misc/récurrence/#récurrence-bien-fondée) des $\mu(x, y, z)$ que la fonction $\tau(x, y, z)$ a un nombre fini de récursions et vaut les valeurs annoncées.

Pour $\mu(x, y, z) = (0, 0, 0)$ on a $x = y$ et dans ce cas $\tau(x, y, z) = y$ sans récursion.

On suppose maintenant la propriété vraie pour tous les triplets $(x, y, z)$ tels que $\mu(x, y, z) \leq (a, b, c)$. Soit alors un triplet $(x, y, z)$ tel que $\mu(x, y, z)$ soit le successeur de $(a, b, c)$ dans l'ordre lexicographique. Ce successeur vaut :

- $(a, b, c + 1)$ si $c < a$. 
- $(a, 1, -a)$ si $c = a$ et $b=0$ : on a $x\leq y$ et $\tau(x, y, z) = y$ 
- $(a+1, 0, -(a+1))$ si $c = a$ et $b=1$ : on a $x\leq y$ et $\tau(x, y, z) = y$ 

Le seul cas d'intérêt est donc $(a, b, c + 1)$ et $0\leq c$ (si $c< 0$ $x\leq y$ et $\tau(x, y, z) = y$), qui se sépare encore en deux sous-cas selon la valeur de $b$:

1. $b = 0$, c'est-à-dire $y \leq z$  (et $x > y$ puisque $0\leq c$)
2. $b = 1$, c'est-à-dire $y > z$ (et $x > y$ puisque $0\leq c$)

On note $r_1 = \tau(x-1, y, z)$, $r_2 = \tau(y-1, z, x)$ et $r_3 = \tau(z-1, x, y)$ les trois appels internes. On a alors $\tau(x, y, z) = \tau(r_1, r_2, r_3)$.

Cas 1 ($y \leq z$ et $x > y$) :

- $r_2 = z$ sans récursion puisque $y - 1 < z$.
- si $x - 1 \leq y$, $r_1 = y$ sans récursion. Sinon $x-1 > y$ et $y \leq z$, et $\mu(x-1, y, z) = (\max(x-1, z) - y, 0, x - 1 - y)$ est strictement plus petit que $\mu(x, y, z) = (a, 0, x-y)$ : par hypothèse de récurrence, le calcul est fini et $r_1 = z$.
- si $z - 1 \leq x$, $r_3 = x$ sans récursion. Sinon $z - 1 > x > y$, donc $z$ est le maximum de $x$, $y$ et $z$ et l'écart de $(z-1, x, y)$ vaut $z - 1 - y < z - y = a$ : par hypothèse de récurrence, le calcul est fini (et $r_3 = z - 1$).
- comme $r_1 \leq z = r_2$, l'appel externe $\tau(r_1, r_2, r_3)$ vaut $z$ sans récursion.

Cas 2 ($x > y > z$) :

- $r_3 = x$ sans récursion puisque $z - 1 < x$.
- si $x - 1 = y$, $r_1 = y$ sans récursion. Sinon $x - 1 > y > z$ et l'écart de $(x-1, y, z)$ vaut $x - 1 - z < a$ : par hypothèse de récurrence, le calcul est fini et $r_1 = x - 1$.
- si $y - 1 = z$, $r_2 = z$ sans récursion. Sinon $y - 1 > z$ et $z \leq x$ : l'écart de $(y-1, z, x)$ vaut $x - z = a$ mais son $t$ vaut 0 : sa mesure est strictement plus petite. Par hypothèse de récurrence, le calcul est fini et $r_2 = x$.
- il reste l'appel externe $\tau(r_1, r_2, r_3)$, avec $r_3 = x$ :
  - $x-1 > y$ et $y-1>z$ : $\tau(x-1, x, x) = x$ sans récursion.
  - $x-1 = y$ et $y-1>z$ : $\tau(y, x, x) = x$ sans récursion puisque $y < x$.
  - $x-1 > y$ et $y-1=z$ : $\tau(x-1, z, x)$ avec $x - 1 > z$ et $z \leq x$. Son écart vaut $x - z = a$ et son $t$ vaut 0 : par hypothèse de récurrence, le calcul est fini et vaut $x$.
  - $x-1 = y$ et $y-1=z$ : $\tau(y, z, x)$ avec $y > z$ et $z \leq x$. Son écart vaut $x - z = a$ et son $t$ vaut 0 : par hypothèse de récurrence, le calcul est fini et vaut $x$.

Dans tous les cas, $\tau(x, y, z)$ se calcule en un nombre fini de récursions et vaut la valeur annoncée.

{% enddetails %}

Cette fonction montre, encore une fois, qu'il est très difficile de déterminer ce que fait un algorithme sans l'analyser finement (voyez-le comme un exemple du [théorème de Rice](../arrêt-rice/#théorème-rice) vu précédemment).

{% retenir %}
La fonction de Takeuchi montre que pour résoudre un problème simple il existe des solutions compliquées.

Lorsque vous essayez de résoudre un problème avec un algorithme, essayez toujours de trouver la solution la plus simple possible. Vous verrez que souvent, sans réfléchir on va produire la version compliquée plutôt que la version simple.
{% endretenir %}

Pour la bonne bouche, exécutez le code python ci-après qui calcule la fonction de Takeuchi et rend le nombre de récursions utilisé :

```python
def tak(x, y, z):
    if x <= y:
        return y
    return z if y <= z else x



def nb_appels_tak(x, y, z):
    if x <= y:
        return 1

    appels_internes = nb_appels_tak(x - 1, y, z) + nb_appels_tak(y - 1, z, x) + nb_appels_tak(z - 1, x, y)
    appel_externe = nb_appels_tak(tak(x - 1, y, z), tak(y - 1, z, x), tak(z - 1, x, y))
    return 1 + appels_internes + appel_externe


print(nb_appels_tak(11, 0, 12))  # 27091401

```

Notez que `tak(11, 0, 12)`{.language-} fait plus de 27 millions de récursions avant de rendre 12.

## <span id="non-calculable"></span>Non calculabilité

Trouver une fonction ou un nombre qu'on ne peut pas calculer est un exercice mental compliqué. En effet, si l'on pense à un nombre précis, on lui associe une définition et donc très souvent un moyen de le construire. Mais ces objets existent puisqu'il y a strictement plus de fonctions et de réels que d'algorithmes.

Nous allons donner un exemple de chaque ci-après.

### Un nombre non calculable : $\Omega$ de Chaitin

Nous allons montrer un nombre non calculable, dérivé du célèbre [nombre oméga de Chaitin](https://fr.wikipedia.org/wiki/Om%C3%A9ga_de_Chaitin), lui aussi non calculable.

Rangeons tous les programmes sans paramètre par longueur croissante puis, à longueur égale, dans l'ordre lexicographique (c'est la [numérotation des mots d'un alphabet](/cours/misc/ensembles-fonctions/cardinaux/#exercice-mots-dénombrable)). Nommons les programmes selon cet ordre : $P_1$ le premier programme, $P_2$ le second, etc.

Le nombre $\Omega$ est un réel entre 0 et 1 tel que son $i$-ème bit soit :

- égal à 1 si le programme $P_i$ s'arrête
- égal à 0 si le programme $P_i$ ne s'arrête pas

Ce nombre existe mais n'est évidemment pas calculable car si on pouvait le faire, [le problème de l'arrêt](../arrêt-rice) serait décidable.


### <span id="complexité-Kolmogorov"></span> Une fonction non calculable : la complexité de Kolmogorov

{% lien %}
- [Complexité de Kolmogorov](https://fr.wikipedia.org/wiki/Complexit%C3%A9_de_Kolmogorov)
- [Paradoxe de Berry](https://www.youtube.com/watch?v=FDXf1XxCXAk)
{% endlien %}

La complexité de Kolmogorov est un exemple classique de fonction non calculable.

{% definition "Complexité de Kolmogorov" %}
La complexité de Kolmogorov est une fonction $k: \mathbb{N} \rightarrow \mathbb{N}$ telle que $k(n)$ soit le nombre de caractères minimum d'un algorithme sans paramètre dont la sortie est l'affichage à l'écran du nombre $n$
{% enddefinition %}
{% info %}
La valeur de la fonction va dépendre de la langue utilisée bien sûr. Il est probable que la complexité de Kolmogorov allemande soit plus grande que la complexité de Kolmogorov anglaise ou chinoise.
{% endinfo %}

La définition semble idiote. Pour rendre 5 il suffit d'utiliser l'algorithme trivial qui écrit directement le nombre :

```text
affiche à l'écran la chaîne de caractères "5"
```

Mais il faut écrire $\log_{10}(n)$ chiffres dans l'algorithme, ce qui donne une taille de $\log_{10}(n) + 42 + 2$ (le nombre en base 10, le texte avant l'affichage et les deux `"`). Si ce nombre est gros, on peut faire bien mieux.

Par exemple :

```text
affiche à l'écran 1000 caractères "1" consécutifs
```

Possède 49 caractères et permet d'écrire un nombre de 1000 chiffres ! La question du nombre minimal de caractères est donc une question pertinente, ou au moins légitime.

{% proposition %}
La fonction $k(n)$ existe.
{% endproposition %}
{% details "preuve", "open" %}
En [rangeant tous les textes possibles](/cours/misc/ensembles-fonctions/cardinaux/#exercice-mots-dénombrable) par longueur puis par ordre lexicographique : d'abord les textes à 1 caractère, puis les textes à 2 caractères, etc. on va forcément trouver l'algorithme trivial qui donne une réponse. Parmi tous les textes plus petits ou égaux à l'algorithme trivial (le nôtre possède, on l'a vu $\log_{10}(n) + 42 + 2$ caractères), il y en a un nombre fini, on peut en extraire tous les programmes (facile, ce sont les textes qui veulent dire quelque chose algorithmiquement) et notre algorithme minimum est dedans.

{% enddetails %}

La difficulté réside bien sûr dans le fait de savoir si tel ou tel programme affiche $n$ ou pas (c'est encore une fois le [théorème de Rice](../arrêt-rice/#théorème-rice) qui entre en jeu).

On a maintenant assez de billes pour démontrer la non-calculabilité de la complexité de Kolmogorov :

{% proposition "", "Théorème" %}
La complexité de Kolmogorov n'est pas calculable.
{% endproposition %}
{% details "preuve", "open" %}

Supposons que la complexité de Kolmogorov soit calculable. Notons `Kolmogorov(n)`{.language-} un algorithme la calculant et $K$ le nombre de caractères de celui-ci.

On peut alors définir l'algorithme sans paramètre suivant :

```text
n = 0
tant que Kolmogorov(n) < K + 1000:
    n = n + 1
affiche n à l'écran
```

Ce programme (de 75 caractères, caractère "aller à la ligne" compris) est bien un algorithme car :

- `Kolmogorov(n)`{.language-} est un algorithme
- il y a un nombre infini de nombres mais seulement un nombre fini d'algorithmes sans paramètres ayant moins de $K + 1000$ caractères : il existe forcément un nombre qui n'est pas la sortie d'un algorithme sans paramètre de moins de $K + 1000$ caractères.

Le retour de cet algorithme sans paramètre est le plus petit nombre de complexité de Kolmogorov supérieure ou égale à $K + 1000$. Mais ceci est impossible puisqu'il est déterminé par notre algorithme qui fait, en lui concaténant l'algorithme de `Kolmogorov(n)`{.language-} pour qu'il soit indépendant, bien moins de $K + 1000$ caractères.

Notre hypothèse de départ est donc fausse : la complexité de Kolmogorov n'est pas calculable.
{% enddetails %}
