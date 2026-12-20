---
layout: layout/post.njk
title: "Cardinaux"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

On utilise les [fonctions](../fonctions/) pour mesurer la taille d'un ensemble, fini ou infini. Deux ensembles sont [équipotents](../fonctions/#équipotence) s'ils sont en bijection, et l'équipotence est une relation d'équivalence qui répartit les ensembles en classes.

{% definition "Cardinal" %}
Le **_cardinal_** d'un ensemble $E$, noté $|E|$, est sa classe d'équivalence pour l'équipotence. On a donc $|E| = |F|$ si et seulement si $E$ et $F$ sont équipotents.
{% enddefinition %}

## Taille et ordonnancements  

La notion de cardinal permet de comparer des ensembles quelconques, finis ou infinis :

{% definition "Comparaison de cardinaux" %}
Soient $E$ et $F$ deux ensembles :

- $E$ et $F$ ont **_même cardinal_**, noté $|E| = |F|$, s'il existe une bijection de $E$ dans $F$ (ils sont [équipotents](../fonctions/#équipotence)),
- le cardinal de $E$ est **_inférieur ou égal_** à celui de $F$, noté $|E| \leq |F|$, s'il existe une injection de $E$ dans $F$,
- le cardinal de $E$ est **_strictement inférieur_** à celui de $F$, noté $|E| < |F|$, si $|E| \leq |F|$ et $|E| \neq |F|$ : il existe une injection de $E$ dans $F$ mais aucune bijection.

{% enddefinition %}

Les propriétés des fonctions montrent que ces notations se comportent comme on l'attend : la composée de deux bijections (resp. injections) étant une bijection (resp. une injection), si $|E| = |F|$ et $|F| = |G|$ alors $|E| = |G|$, et si $|E| \leq |F|$ et $|F| \leq |G|$ alors $|E| \leq |G|$. Il est en revanche beaucoup moins évident que $|E| \leq |F|$ et $|F| \leq |E|$ impliquent $|E| = |F|$ : on dispose de deux injections, mais pas d'une bijection. C'est pourtant vrai : c'est le [théorème de Cantor-Bernstein](https://fr.wikipedia.org/wiki/Th%C3%A9or%C3%A8me_de_Cantor-Bernstein) :


{% proposition %}
S'il y a une injection d'un ensemble $E$ dans une partie $F$ de celui-ci, alors $E$ et $F$ sont en bijection.

{% endproposition %}
{% details "preuve" %}

On suppose que $f$ est une injection de $E$ dans $F \subsetneq E$ et on note :

<div>
$$
G_i \coloneqq \begin{cases}
        G_0 = E \backslash F & \text{si } i = 0\\
        G_{i} = f(G_{i-1}) & \text{sinon }
    \end{cases}
$$
</div>

On note alors :

<div>
$$
G \coloneqq \bigcup_{i \in \mathbb{N}} G_i
$$
</div>

Et $g$ la fonction de $E$ dans $F$ telle que :

<div>
$$
g(x) \coloneqq \begin{cases}
        f(x) & \text{si } x \in G\\
        x & \text{sinon}
    \end{cases}
$$
</div>

Nous allons montrer que $g$ est une bijection de $E$ dans $F$, ce qui conclura la preuve :

- $g$ est une injection car :
  - si $x \in G$, alors $g(x) = f(x) \in G$ et $g$ restreinte à $G$ est une injection de $G$ dans $G$ (car $f(G) \subseteq G$)
  - si $x \notin G$, $g$ restreinte à $E\backslash G$ est l'identité de $E\backslash G$ dans $E\backslash G$
  - les images de $G$ et de $E\backslash G$ par $g$ sont donc disjointes
- $g$ est bien à valeurs dans $F$ : $f(E) \subseteq F$ et $E\backslash G \subseteq F$ puisque $G\_0 = E \backslash F \subseteq G$
- $g$ est une surjection sur $F$ : soit $x \in F$. Si $x \notin G$ alors $g(x) = x$. Sinon il existe un entier $i$ tel que $x \in G\_i$. Soit $i^\star$ le plus petit $i$ tel que $x \in G\_{i^\star}$. On a $i^\star > 0$ puisque $F \cap G\_0 = \varnothing$ et donc il existe $y \in G\_{i^\star -1} \subseteq G$ tel que $g(y) = f(y) = x$

{% enddetails %}

<span id="théorème-cantor-bernstein"></span>

{% proposition "Cantor-Bernstein", "Théorème" %}
S'il y a une injection d'un ensemble $A$ dans un ensemble $B$ et une injection de $B$ dans $A$, alors $A$ et $B$ sont en bijection.
{% endproposition %}
{% details "preuve" %}

Soit :

- $f$ une injection de $A$ vers $B$
- $g$ une injection de $B$ vers $A$

Donc $f \circ g$ est une injection de $B$ dans $f(A) \subseteq B$ : la proposition précédente montre qu'il existe une bijection $h$ de $B$ dans $f(A)$.

Comme $f$ est une bijection de $A$ dans son image $f(A)$, $h^{-1} \circ f$ est une bijection de $A$ vers $B$ ce qui conclut la preuve.

{% enddetails %}

Ce théorème rend l'idée utilisable en pratique : pour montrer que deux ensembles ont même cardinal, il suffit de trouver une injection dans chaque sens et permet d'obtenir une relation d'ordre transitive.


<span id="ordre-cardinaux"></span>

{% retenir %}
Ce qui importe pour un ensemble, c'est son cardinal : deux ensembles de même cardinal sont en bijection, et l'on peut passer de l'un à l'autre sans perte d'information. Tous les ensembles d'un même cardinal se comportent donc de la même manière : ce que l'on montre sur l'un se transporte aux autres par la bijection.

Le cardinal range donc les ensembles en classes d'équivalence, et ces classes sont **ordonnées** par $\leq$ :

- **réflexivité** : $|E| \leq |E|$ (l'identité est une injection),
- **transitivité** : si $|E| \leq |F|$ et $|F| \leq |G|$ alors $|E| \leq |G|$ (la composée de deux injections est une injection),
- **antisymétrie** : si $|E| \leq |F|$ et $|F| \leq |E|$ alors $|E| = |F|$ : c'est exactement le théorème de Cantor-Bernstein.

{% endretenir %}

Enfin finissons cette partie en montrant qu'il y a une infinité de cardinaux (quel'on peut de plus ordonner) puisque :

<span id="théorème-cantor"></span>

{% proposition "Cantor", "Théorème" %}
Pour tout ensemble $E$ on a :

<div>
$$
|E| < |\mathcal{P}(E)|
$$
</div>

{% endproposition %}
{% details "preuve", "open" %}

La fonction $x \mapsto \\{x\\}$ est une injection de $E$ dans $\mathcal{P}(E)$, puisque $\\{x\\} = \\{y\\}$ implique $x = y$ : on a donc $|E| \leq |\mathcal{P}(E)|$.

Il nous reste à montrer qu'il n'existe pas de surjection de $E$ dans $\mathcal{P}(E)$ pour conclure.

Soit $f: E \rightarrow \mathcal{P}(E)$ une fonction quelconque. On considère la partie :

<div>
$$
D \coloneqq \{ x \in E \mid x \notin f(x) \}
$$
</div>

Supposons qu'il existe $d \in E$ tel que $f(d) = D$. Alors :

- si $d \in D$, par définition de $D$ on a $d \notin f(d) = D$, ce qui est impossible,
- si $d \notin D$, alors $d \notin f(d)$ et donc $d \in D$ par définition de $D$, ce qui est impossible aussi.

$D$ n'a donc pas d'antécédent par $f$, qui ne peut donc pas être surjective.
{% enddetails %}


La proposition précédente est très générale puisqu'elle ne présuppose rien sur les ensembles. Ils peuvent être infini. Si les classes d'équivalence d'ensembles s'appellent cardinal, c'est qu'il doit y avoir une relation avec des nombres ou au moins quelque chose qu'on appelle nombre. Ceci peut se faire en choisissant un représentant pour chaque classe d'équivalence :

- $\\{1, \dots, n\\}$ pour les ensembles finis à $n$ éléments,
- $\mathbb{N}$ pour les ensembles dénombrables,
- $\mathbb{R}$ pour le premier cardinal non dénombrable que l'on rencontre, celui du continu.

Les cardinaux ont un plus petit élément, celui de l'ensemble vide, que l'on note $|\varnothing| = 0$ :

<span id="cardinal-vide"></span>

{% proposition %}
Pour tout ensemble $E$, on a $|\varnothing| \leq |E|$, et $|\varnothing| < |E|$ si $E$ n'est pas vide.
{% endproposition %}
{% details "preuve", "open" %}
La fonction vide, qui n'associe rien puisque $\varnothing$ n'a pas d'élément, est une fonction de $\varnothing$ dans $E$. Elle est injective : il n'existe pas deux éléments différents de $\varnothing$ ayant la même image. On a donc $|\varnothing| \leq |E|$.

Si $E$ n'est pas vide, il n'existe aucune fonction de $E$ dans $\varnothing$, puisqu'un élément de $E$ n'aurait pas d'image. Il n'y a donc pas de bijection entre $\varnothing$ et $E$, et $|\varnothing| < |E|$.
{% enddetails %}

On va voir comment ordonner les ensembles en partant de ce minimum : d'abord les ensembles finis, puis les ensembles dénombrables, et enfin au-delà.

## <span id="ensembles-finis"></span>Ensembles finis

Pour les ensembles finis, le cardinal est bien le nombre d'éléments au sens usuel. Compter les éléments d'un ensemble fini $E$, c'est exactement construire une bijection entre $\\{1, \dots, n\\}$ et $E$ (on numérote les éléments). Avec les [entiers de von Neumann](../ensembles/#entiers-von-neumann), on peut même en faire une définition qui ne suppose pas les entiers connus : 

{% definition %}
Un ensemble $E$ a $n$ éléments si $|E| = |v\_n|$ (si $E$ est en bijection avec $v\_n$).
{% enddefinition %}

Cette correspondance est fondamentale, elle permet d'ordonner les éléments d'un ensemble fini et est à la base de tout ce qu'on peut faire avec des ensembles :
<span id="ordonner-fini"></span>

{% retenir %}

 Dès que l'on écrit $E = \\{e\_1, \dots, e\_n\\}$, on utilise cette bijection. C'est elle qui permet de compter les éléments, de coder les parties par des mots binaires ou de parcourir les éléments un à un dans une boucle.
{% endretenir %}

Deux ensembles finis sont alors équipotents si et seulement s'ils ont le même nombre d'éléments. Si $E$ et $F$ ont tous les deux $n$ éléments, numérotés par les bijections $\alpha: \\{1, \dots, n\\} \rightarrow E$ et $\beta: \\{1, \dots, n\\} \rightarrow F$, la composée $\beta \circ \alpha^{-1}$ est une bijection de $E$ dans $F$. Réciproquement, il n'existe pas de bijection entre $\\{1, \dots, n\\}$ et $\\{1, \dots, m\\}$ si $n \neq m$. C'est une conséquence du [principe des tiroirs](https://fr.wikipedia.org/wiki/Principe_des_tiroirs) (si l'on range plus de chaussettes que l'on a de tiroirs, un tiroir contient au moins deux chaussettes), que l'on peut démontrer par récurrence :

<span id="principe-tiroirs"></span>

{% proposition "Principe des tiroirs" %}
Soient $m, n \geq 1$. Il existe une injection de $\\{1, \dots, m\\}$ dans $\\{1, \dots, n\\}$ si et seulement si $m \leq n$.
{% endproposition %}
{% details "preuve", "open" %}
Si $m \leq n$, on a $\\{1, \dots, m\\} \subseteq \\{1, \dots, n\\}$ et la fonction $i \mapsto i$ est une injection de $\\{1, \dots, m\\}$ dans $\\{1, \dots, n\\}$.

Réciproquement, on montre par récurrence sur $n$ que l'existence d'une injection implique $m \leq n$. Pour $n = 1$, une fonction $f$ de $\\{1, \dots, m\\}$ dans $\\{1\\}$ vaut $1$ partout. Si $m \geq 2$, on aurait $f(1) = f(2)$ avec $1 \neq 2$ : $f$ ne serait pas injective. On a donc $m = 1 \leq n$.

Supposons la propriété vraie pour $n$ et soit $f$ une injection de $\\{1, \dots, m\\}$ dans $\\{1, \dots, n + 1\\}$. Si $m = 1$, on a bien $m \leq n + 1$. Sinon $m \geq 2$, on pose $k \coloneqq f(m)$ et on note $\tau$ la fonction de $\\{1, \dots, n + 1\\}$ dans lui-même qui échange $k$ et $n + 1$ et laisse les autres éléments fixes. On a $\tau \circ \tau = \text{id}$, donc $\tau$ est une bijection et $g \coloneqq \tau \circ f$ est une injection, [composée de deux injections](../fonctions/#exercice-composée-injections), qui vérifie $g(m) = n + 1$.

Comme $g$ est injective, $g(i) \neq n + 1$ pour tout $i < m$ : la restriction de $g$ à $\\{1, \dots, m - 1\\}$ est une injection dans $\\{1, \dots, n\\}$. L'hypothèse de récurrence donne $m - 1 \leq n$, c'est-à-dire $m \leq n + 1$.
{% enddetails %}

Si $\\{1, \dots, m\\}$ et $\\{1, \dots, n\\}$ sont en bijection, la bijection et sa réciproque sont des injections dans chaque sens : on a $m \leq n$ et $n \leq m$, donc $m = n$.

{% retenir %}
On identifie donc le cardinal d'un ensemble fini à $n$ éléments à l'entier $n$, et on écrit $|E| = n$.
{% endretenir %}

### Cardinaux connus

On peut alors calculer le cardinal d'ensembles construits à partir d'ensembles finis. Commençons par le [produit cartésien](../ensembles/#produit-cartésien) :

<span id="cardinal-produit"></span>

{% proposition %}
Si $E$ et $F$ sont deux ensembles finis, alors $|E \times F| = |E| \cdot |F|$.
{% endproposition %}
{% details "preuve", "open" %}
Si $E$ ou $F$ est vide, $E \times F$ est vide et le résultat est vrai. Sinon, on numérote les éléments $E = \\{e\_1, \dots, e\_n\\}$ et $F = \\{f\_1, \dots, f\_m\\}$ et on range les couples ligne par ligne :

<div>
$$
\begin{array}{rcl}
h: E \times F & \rightarrow & \{1, \dots, n \cdot m\}\\
(e_i, f_j) & \mapsto & (i - 1) \cdot m + j
\end{array}
$$
</div>

Pour tout $k \in \\{1, \dots, n \cdot m\\}$, la division euclidienne de $k - 1$ par $m$ s'écrit de façon unique $k - 1 = q \cdot m + r$ avec $0 \leq q < n$ et $0 \leq r < m$. Le couple $(e\_{q + 1}, f\_{r + 1})$ est donc l'unique antécédent de $k$ par $h$ : $h$ est une bijection et $|E \times F| = n \cdot m$.
{% enddetails %}

<span id="exercice-cardinal-mots"></span>

{% exercice %}
Soit $\mathcal{A}$ un alphabet à $b$ lettres. Montrez que pour tout $n \geq 1$, l'ensemble $\mathcal{A}^n$ des mots de longueur $n$ sur $\mathcal{A}$ a $b^n$ éléments.
{% endexercice %}
{% details "corrigé" %}
Par récurrence sur $n$. Pour $n = 1$, les mots de longueur $1$ sont les lettres : $|\mathcal{A}^1| = |\mathcal{A}| = b$.

Si $|\mathcal{A}^n| = b^n$, la fonction $(a\_1 \dots a\_n, a) \mapsto a\_1 \dots a\_n a$, qui ajoute une lettre à la fin d'un mot, est une bijection de $\mathcal{A}^n \times \mathcal{A}$ dans $\mathcal{A}^{n+1}$ : sa réciproque retire la dernière lettre. Le cardinal du produit cartésien donne $|\mathcal{A}^{n+1}| = b^n \cdot b = b^{n+1}$.
{% enddetails %}

<span id="exercice-babel"></span>

{% exercice %}
Dans la nouvelle [La Bibliothèque de Babel](https://fr.wikipedia.org/wiki/La_Biblioth%C3%A8que_de_Babel) (1941), Jorge Luis Borges imagine une bibliothèque qui contient tous les livres possibles : chaque livre a 410 pages de 40 lignes de 80 caractères, et chaque caractère est l'un des 25 symboles d'un alphabet $\mathcal{A}$ (22 lettres, l'espace, le point et la virgule).

Combien la bibliothèque contient-elle de livres ? Est-elle finie ?
{% endexercice %}
{% details "corrigé" %}
Un livre contient $n \coloneqq 410 \cdot 40 \cdot 80 = 1\\,312\\,000$ caractères. C'est donc un mot de $\mathcal{A}^n$, et la bibliothèque contient $|\mathcal{A}^n| = 25^{1\\,312\\,000}$ livres d'après l'[exercice précédent](#exercice-cardinal-mots). Ce nombre, qui s'écrit avec $1\\,834\\,098$ chiffres, est gigantesque, mais la bibliothèque est finie.
{% enddetails %}

<span id="mot-caractéristique"></span>On peut alors trouver le nombre d'éléments d'un ensemble fini en le mettant en bijection avec un ensemble dont on connaît déjà le nombre d'éléments. Un exemple important est le codage des [parties](../ensembles/#parties) d'un ensemble fini par des mots binaires :

{% definition "Mot caractéristique" %}
Soit $E = \\{e\_1, \dots, e\_n\\}$ un ensemble fini dont on a numéroté les éléments. Le **_mot caractéristique_** $\varphi(A)$ d'une partie $A \subseteq E$ est la suite des valeurs de sa [fonction caractéristique](../fonctions/#fonction-caractéristique) $\chi\_A$ sur les éléments de $E$ pris dans l'ordre :

<div>
$$
\begin{array}{rcl}
\varphi: \mathcal{P}(E) & \rightarrow & \{0, 1\}^n\\
A & \mapsto & \chi_A(e_1) \chi_A(e_2) \dots \chi_A(e_n)
\end{array}
$$
</div>

La $i$ème lettre de $\varphi(A)$ vaut $1$ si $e\_i \in A$ et $0$ sinon.
{% enddefinition %}

Par exemple, pour $E = \\{a, b, c\\}$ numéroté dans cet ordre :

| partie | $\varnothing$ | $\\{a\\}$ | $\\{b\\}$ | $\\{c\\}$ | $\\{a, b\\}$ | $\\{a, c\\}$ | $\\{b, c\\}$ | $\\{a, b, c\\}$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| mot | $000$ | $100$ | $010$ | $001$ | $110$ | $101$ | $011$ | $111$ |

{% proposition %}
Soit $E = \\{e\_1, \dots, e\_n\\}$ un ensemble fini à $n$ éléments. La fonction $\varphi$ qui associe à toute partie son mot caractéristique est une bijection, de réciproque :

<div>
$$
\begin{array}{rcl}
\varphi^{-1}: \{0, 1\}^n & \rightarrow & \mathcal{P}(E)\\
b_1 \dots b_n & \mapsto & \{e_i \mid b_i = 1\}
\end{array}
$$
</div>
{% endproposition %}
{% details "preuve", "open" %}
Notons $\psi$ la fonction $b\_1 \dots b\_n \mapsto \\{e\_i \mid b\_i = 1\\}$. Pour toute partie $A$, la partie $\psi(\varphi(A))$ contient exactement les $e\_i$ tels que $e\_i \in A$ : $\psi \circ \varphi = \text{id}\_{\mathcal{P}(E)}$. Pour tout mot $b\_1 \dots b\_n$, le $i$ème bit du mot caractéristique de $\psi(b\_1 \dots b\_n)$ vaut $1$ si et seulement si $b\_i = 1$ : $\varphi \circ \psi = \text{id}\_{\\{0, 1\\}^n}$. La [caractérisation des bijections](../fonctions/#bijection) montre que $\varphi$ est une bijection de réciproque $\psi$.
{% enddetails %}

Les ensembles $\mathcal{P}(E)$ et $\\{0, 1\\}^n$ sont donc équipotents, ce qui permet de compter les parties d'un ensemble fini :

<span id="cardinal-parties"></span>

{% proposition %}
Si $E$ est un ensemble fini, alors $|\mathcal{P}(E)| = 2^{|E|}$.
{% endproposition %}
{% details "preuve", "open" %}
Si $E$ est vide, $\mathcal{P}(E) = \\{\varnothing\\}$ a bien $1 = 2^0$ élément. Sinon, notons $n \coloneqq |E| \geq 1$. D'après la proposition précédente, $|\mathcal{P}(E)| = |\\{0, 1\\}^n|$. On montre par récurrence sur $n$ que $|\\{0, 1\\}^n| = 2^n$.

Pour $n = 1$, il y a deux mots, $0$ et $1$. Si $|\\{0, 1\\}^n| = 2^n$, la fonction $(b\_1 \dots b\_n, b) \mapsto b\_1 \dots b\_n b$ est une bijection de $\\{0, 1\\}^n \times \\{0, 1\\}$ dans $\\{0, 1\\}^{n + 1}$ (on ajoute une lettre à la fin d'un mot, ou on l'enlève). Le cardinal du produit cartésien donne $|\\{0, 1\\}^{n + 1}| = 2^n \cdot 2 = 2^{n + 1}$.
{% enddetails %}

On retrouve ainsi qu'un ensemble à $n$ éléments a [$2^n$ parties](../ensembles/#nombre-parties).

<span id="exercice-collectionneurs"></span>

{% exercice %}
Dans la [Bibliothèque de Babel](#exercice-babel), dont on a compté le nombre $N$ de livres dans la partie précédente, les livres sont rangés par **collection**, c'est-à-dire un ensemble de livres de la bibliothèque (éventuellement vide).

1. Combien de collections différentes peut-on constituer ?
2. On fixe un livre $x$ de la bibliothèque. Combien de collections contiennent $x$ ?
3. Montrez qu'il y a autant de collections contenant un nombre pair de livres que de collections contenant un nombre impair de livres.
{% endexercice %}
{% details "corrigé" %}

On note $\mathcal{B}$ l'ensemble des livres de la bibliothèque. Une collection est une partie de $\mathcal{B}$.

1. Il y a $|\mathcal{P}(\mathcal{B})| = 2^N = 2^{25^{1\\,312\\,000}}$ collections, d'après le cardinal de l'ensemble des parties. Ce nombre est encore plus vertigineux que celui des livres, mais il est fini.
2. La fonction $A \mapsto A \backslash \\{x\\}$ est une bijection entre les collections qui contiennent $x$ et les parties de $\mathcal{B} \backslash \\{x\\}$ : sa réciproque est $A' \mapsto A' \cup \\{x\\}$. Comme $\mathcal{B} \backslash \\{x\\}$ a $N - 1$ éléments, il y a $2^{N-1}$ collections qui contiennent $x$.
3. On fixe un livre $x$ et on considère la fonction $\sigma$ qui ajoute $x$ à une collection s'il n'y est pas, et l'enlève s'il y est :

    <div>
    $$
    \sigma(A) \coloneqq \begin{cases}
    A \cup \{x\} & \text{si } x \notin A\\
    A \backslash \{x\} & \text{si } x \in A
    \end{cases}
    $$
    </div>

    Appliquer $\sigma$ deux fois redonne la collection de départ : $\sigma \circ \sigma = \text{id}$, donc $\sigma$ est une [bijection](../fonctions/#bijection), qui est sa propre réciproque. Comme $\sigma$ ajoute ou retire exactement un livre, elle envoie les collections de taille paire sur celles de taille impaire, et réciproquement : elle est donc une bijection entre ces deux ensembles de collections. Il y en a autant de chaque sorte, c'est-à-dire $2^{N-1}$.

{% enddetails %}


### Ordre total

On peut ranger les ensembles finis par cardinal croissant : $|v\_0| < |v\_1| < |v\_2| < \dots$ D'après le principe des tiroirs, $|v\_m| \leq |v\_n|$ si et seulement si $m \leq n$ : cet ordre est celui des entiers, il est donc **total**. Deux ensembles finis sont toujours comparables. On va montrer ici qu'il n'y a pas d'autre cardinal parmi eux : un ensemble dont le cardinal est coincé entre ceux de deux entiers consécutifs est fini, et son cardinal est l'un de ces deux entiers. 

 On commence par remarquer qu'une partie d'un ensemble fini est elle-même finie, et a moins d'éléments que lui :

<span id="parties-ensemble-fini"></span>

{% proposition %}
Si $F$ est un ensemble fini à $k \geq 1$ éléments, toute partie $A \subseteq F$ est finie et a $m \leq k$ éléments.
{% endproposition %}
{% details "preuve", "open" %}
Par récurrence sur $k$, en numérotant $F = \\{e\_1, \dots, e\_k\\}$.

Pour $k = 1$, on a $A = \varnothing$, qui a $0$ élément, ou $A = \\{e\_1\\}$, qui en a $1$.

Supposons la propriété vraie pour $k$ et soit $A \subseteq \\{e\_1, \dots, e\_{k+1}\\}$. La partie $A' \coloneqq A \backslash \\{e\_{k+1}\\}$ est incluse dans $\\{e\_1, \dots, e\_k\\}$ : par hypothèse de récurrence, elle est finie et a $m' \leq k$ éléments, numérotés par une bijection $\alpha: \\{1, \dots, m'\\} \rightarrow A'$.

- Si $e\_{k+1} \notin A$, alors $A = A'$ a $m' \leq k + 1$ éléments.
- Sinon, $A = A' \cup \\{e\_{k+1}\\}$, et on prolonge la numérotation en associant $m' + 1$ à $e\_{k+1}$ : on obtient une bijection de $\\{1, \dots, m' + 1\\}$ dans $A$, qui a donc $m' + 1 \leq k + 1$ éléments.
{% enddetails %}

<span id="pas-entre-entiers"></span>

{% proposition %}
Il n'y a pas de cardinal strictement compris entre $|v\_n|$ et $|v\_{n+1}|$ : si $E$ est un ensemble tel que $|v\_n| \leq |E| \leq |v\_{n+1}|$, alors $|E| = |v\_n|$ ou $|E| = |v\_{n+1}|$.
{% endproposition %}
{% details "preuve", "open" %}

Comme $|E| \leq |v\_{n+1}|$, il existe une injection $f$ de $E$ dans $v\_{n+1}$. L'ensemble $E$ est alors en bijection avec son image $f(E)$, qui est une partie de $v\_{n+1}$ : d'après la [proposition précédente](#parties-ensemble-fini), $E$ est fini et a $m \leq n + 1$ éléments.

Comme $|v\_n| \leq |E|$, il existe une injection de $v\_n$ dans $E$, donc une injection de $\\{1, \dots, n\\}$ dans $\\{1, \dots, m\\}$ en composant avec les numérotations. Le principe des tiroirs donne $n \leq m$. Il est énoncé pour $m, n \geq 1$, et les cas restants sont immédiats :

- si $n = 0$, on a bien $n \leq m$,
- si $m = 0$ et $n \geq 1$, il faudrait une fonction de $\\{1, \dots, n\\}$ dans $\varnothing$, ce qui est impossible puisque $1$ n'aurait pas d'image : ce cas ne se produit pas.

On a donc $n \leq m \leq n + 1$, c'est-à-dire $m = n$ ou $m = n + 1$.

Entre deux entiers consécutifs, il n'y a donc pas de cardinal intermédiaire. C'est exactement la question que l'on ne sait pas trancher entre $\mathbb{N}$ et $\mathbb{R}$ : c'est l'hypothèse du continu.

{% enddetails %}


On peut donc ordonner tous ensembles selon qu'ils sont plus grand ou plus petit qu'un entier donné et tout ensemble est plus grand que 0. De plus tous les ensembles finis s'ordonnent totalement.

## <span id="dénombrable"></span>Ensembles dénombrables

Les choses se corsent pour les ensembles infinis : on ne peut plus les numéroter de $1$ à $n$, et l'intuition acquise sur les ensembles finis devient trompeuse. Ajouter ou retirer un élément ne change pas le cardinal d'un ensemble infini : la fonction $n \mapsto n + 1$ est une bijection de $\mathbb{N}$ dans $\mathbb{N} \backslash \\{0\\}$. On peut même retirer une infinité d'éléments puisque l'ensemble des entiers pairs est équipotent à $\mathbb{N}$ (via la fonction la bijection $n \mapsto \frac{n}{2}$) !


{% attention %}
Un ensemble infini peut être équipotent à une de ses parties strictes : $n \mapsto 2n$ est une bijection de $\mathbb{N}$ dans l'ensemble des entiers pairs, il y a donc « autant » d'entiers pairs que d'entiers.

C'est même une caractérisation : un ensemble est infini si et seulement s'il est en bijection avec une de ses parties strictes.
{% endattention %}

On va maintenant caractériser le cardinal de $\mathbb{N}$. On commence par vérifier qu'il est strictement plus grand que tous les cardinaux finis :

<span id="entiers-infini"></span>

{% proposition %}
Pour tout entier $n$, on a $|v\_n| < |\mathbb{N}|$.
{% endproposition %}
{% details "preuve", "open" %}
Si $n = 0$, c'est la proposition sur le cardinal de l'ensemble vide, puisque $\mathbb{N}$ n'est pas vide.

Si $n \geq 1$, la fonction $i \mapsto i$ est une injection de $\\{1, \dots, n\\}$ dans $\mathbb{N}$, donc $|v\_n| \leq |\mathbb{N}|$. S'il existait une bijection $f$ de $\mathbb{N}$ dans $\\{1, \dots, n\\}$, sa restriction à $\\{1, \dots, n + 1\\} \subseteq \mathbb{N}$ serait une injection de $\\{1, \dots, n + 1\\}$ dans $\\{1, \dots, n\\}$, ce qui est impossible d'après le principe des tiroirs. On a donc $|v\_n| < |\mathbb{N}|$.
{% enddetails %}

L'ensemble $\mathbb{N}$ n'est donc équipotent à aucun $v\_n$ : il est infini, et son cardinal est au-dessus de tous les cardinaux finis. Il n'y a de plus pas d'infini « entre » les cardinaux finis et celui de $\mathbb{N}$ :

<span id="plus-petit-que-N"></span>

{% proposition %}
Si $|E| < |\mathbb{N}|$, alors $E$ est fini.
{% endproposition %}
{% details "preuve", "open" %}
Comme $|E| \leq |\mathbb{N}|$, il existe une injection $f$ de $E$ dans $\mathbb{N}$, et $E$ est en bijection avec son image $A \coloneqq f(E)$, qui est une partie de $\mathbb{N}$. Il suffit de montrer que si $A$ est infinie, elle est en bijection avec $\mathbb{N}$ : par composition $E$ le serait aussi, ce qui contredit $|E| < |\mathbb{N}|$.

On suppose donc $A$ infinie et on numérote ses éléments dans l'ordre croissant : $a\_0$ est le plus petit élément de $A$, puis, pour tout $n$, $a\_{n+1}$ est le plus petit élément de $A \backslash \\{a\_0, \dots, a\_n\\}$, qui existe car cet ensemble est une partie non vide de $\mathbb{N}$ (puisque $A$ est infinie).

La fonction $n \mapsto a\_n$ est injective puisque $a\_0 < a\_1 < \dots$. Elle est surjective : si $x \in A$, il n'y a qu'un nombre fini d'éléments de $A$ plus petits que $x$, disons $k$, et on montre par récurrence que $a\_k = x$.
{% enddetails %}

Les cardinaux plus petits que $|\mathbb{N}|$ sont donc exactement les cardinaux finis $|v\_0| < |v\_1| < |v\_2| < \dots$, totalement ordonnés : tout ensemble $E$ tel que $|E| \leq |\mathbb{N}|$ est fini ou équipotent à $\mathbb{N}$, et deux tels ensembles sont toujours comparables. Le plus petit des infinis est ainsi celui des entiers :

{% definition "Ensemble dénombrable" %}
Un ensemble est **_dénombrable_** s'il est en bijection avec $\mathbb{N}$. On note $\aleph\_0 \coloneqq |\mathbb{N}|$ son cardinal.

Un ensemble est **_au plus dénombrable_** s'il est fini ou dénombrable, c'est-à-dire s'il existe une injection de cet ensemble dans $\mathbb{N}$.
{% enddefinition %}

{% retenir %}
L'utilité d'un ensemble dénombrable est son **ordre**. Comme pour les ensembles finis, une bijection $n \mapsto e\_n$ de $\mathbb{N}$ dans $E$ permet d'ordonner ses éléments : $E = \\{e\_0, e\_1, \dots, e\_n, \dots\\}$, chaque élément ayant un unique numéro. On peut ainsi parcourir tous ses éléments un à un, chacun étant atteint après un nombre fini d'étapes.

C'est ce qui permet d'utiliser la [récurrence](../../récurrence/) : pour montrer qu'une propriété est vraie pour tous les éléments de $E$, il suffit de montrer par récurrence sur $n$ qu'elle est vraie pour $e\_n$.
{% endretenir %}

On n'a donc souvent pas besoin que nos ensembles soient finis, juste dénombrables :

{% proposition %}
Toute partie $A$ de $\mathbb{N}$ est au plus dénombrable : elle est finie, ou dénombrable si elle est infinie.
{% endproposition %}
{% details "preuve", "open" %}
Si $A$ est finie, elle est au plus dénombrable par définition. Si elle est infinie, la preuve de la [proposition précédente](#plus-petit-que-N) montre qu'elle est en bijection avec $\mathbb{N}$ : elle est dénombrable.
{% enddetails %}



Des ensembles qui semblent beaucoup plus gros que $\mathbb{N}$ lui sont en fait équipotents. Par exemple $\mathbb{Z}$ :

<span id="exercice-relatifs"></span>

{% exercice %}
Donnez une bijection explicite de $\mathbb{N}$ dans $\mathbb{Z}$.
{% endexercice %}
{% details "corrigé" %}
On numérote les entiers relatifs dans l'ordre $0, 1, -1, 2, -2, 3, -3, \dots$, ce qui correspond à la fonction :

<div>
$$
f(n) \coloneqq
\begin{cases}
n / 2 & \text{si } n \text{ est pair}\\
-(n + 1) / 2 & \text{si } n \text{ est impair}
\end{cases}
$$
</div>

Les entiers pairs sont envoyés de façon bijective sur $\mathbb{N}$ et les entiers impairs de façon bijective sur les entiers strictement négatifs : $f$ est une bijection.
{% enddetails %}

Le produit cartésien $\mathbb{N} \times \mathbb{N}$ et par extension tout produit cartésien fini :

<span id="exercice-couples"></span>

{% exercice %}
Montrez que la fonction :

<div>
$$
\begin{array}{rcl}
c: \mathbb{N} \times \mathbb{N} & \rightarrow & \mathbb{N}\\
(a, b) & \mapsto & 2^a \cdot (2b + 1) - 1
\end{array}
$$
</div>

est une bijection. On peut donc encoder deux entiers en un seul entier et les retrouver ensuite.
{% endexercice %}
{% details "corrigé" %}
Tout entier $n \geq 1$ s'écrit de façon unique sous la forme $n = 2^a \cdot m$ avec $m$ impair : $a$ est le nombre de fois que l'on peut diviser $n$ par $2$ et $m = 2b + 1$ le quotient obtenu. Ceci montre que $(a, b) \mapsto 2^a \cdot (2b + 1)$ est une bijection de $\mathbb{N} \times \mathbb{N}$ dans $\mathbb{N} \backslash \\{0\\}$, et donc que $c$ est une bijection de $\mathbb{N} \times \mathbb{N}$ dans $\mathbb{N}$ (composée avec la bijection $n \mapsto n - 1$ de $\mathbb{N} \backslash \\{0\\}$ dans $\mathbb{N}$).
{% enddetails %}

{% exercice %}
Déduire de l'exercice précédent que tout produit cartésien fini est dénombrable.
{% endexercice %}
{% details "corrigé" %}

On montre d'abord par récurrence sur $k \geq 1$ que $\mathbb{N}^k$ est dénombrable. Pour $k = 1$, l'identité convient. Si $h: \mathbb{N}^k \rightarrow \mathbb{N}$ est une bijection, la fonction :

<div>
$$
\begin{array}{rcl}
\mathbb{N}^{k+1} & \rightarrow & \mathbb{N}\\
(x_1, \dots, x_k, x_{k+1}) & \mapsto & c(h(x_1, \dots, x_k), x_{k+1})
\end{array}
$$
</div>

est une bijection : on retrouve $h(x\_1, \dots, x\_k)$ et $x\_{k+1}$ à partir de leur image puisque $c$ est une bijection, puis $(x\_1, \dots, x\_k)$ puisque $h$ est une bijection.

Si maintenant $E\_1, \dots, E\_k$ sont dénombrables, de bijections $f\_i: E\_i \rightarrow \mathbb{N}$, la fonction $(x\_1, \dots, x\_k) \mapsto (f\_1(x\_1), \dots, f\_k(x\_k))$ est une bijection de $E\_1 \times \dots \times E\_k$ dans $\mathbb{N}^k$, de réciproque $(n\_1, \dots, n\_k) \mapsto (f\_1^{-1}(n\_1), \dots, f\_k^{-1}(n\_k))$. Le produit est donc dénombrable.

{% enddetails %}

Ce qui amène (trivialement) la dénombrabilité de $\mathbb{Q}$ :

<span id="exercice-rationnels"></span>

{% exercice %}
Déduire des exercices précédents que $\mathbb{Q}$ est dénombrable.
{% endexercice %}
{% details "corrigé" %}
Tout rationnel $x$ s'écrit $x = \frac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N} \backslash \\{0\\}$, de plusieurs façons. On en choisit une en prenant pour $q$ le plus petit entier strictement positif tel que $q \cdot x \in \mathbb{Z}$, et $p \coloneqq q \cdot x$. La fonction $x \mapsto (p, q)$ est alors une injection de $\mathbb{Q}$ dans $\mathbb{Z} \times (\mathbb{N} \backslash \\{0\\})$, puisque l'on retrouve $x = \frac{p}{q}$ à partir de son image.

Or $\mathbb{Z}$ et $\mathbb{N} \backslash \\{0\\}$ sont dénombrables, donc leur produit cartésien l'est aussi d'après l'exercice précédent. On a ainsi $|\mathbb{Q}| \leq |\mathbb{N}|$.

Enfin $\mathbb{N} \subseteq \mathbb{Q}$, donc $n \mapsto n$ est une injection de $\mathbb{N}$ dans $\mathbb{Q}$ et $|\mathbb{N}| \leq |\mathbb{Q}|$. Le théorème de Cantor-Bernstein permet de conclure que $|\mathbb{Q}| = |\mathbb{N}|$.
{% enddetails %}

L'intérêt de la dénombrabilité est que l'on peut ordonner les éléments de l'ensemble : une bijection $n \mapsto e\_n$ de $\mathbb{N}$ dans $E$ définit l'ordre $e\_0 \prec e\_1 \prec e\_2 \prec \dots$ On ne peut pas y descendre indéfiniment :

<span id="ordre-bien-fondé"></span>

{% definition "Ordre bien fondé" %}
Un ordre strict $\prec$ sur un ensemble $E$ est **_bien fondé_** s'il n'existe pas de suite infinie strictement décroissante $x\_0 \succ x\_1 \succ x\_2 \succ \dots$ d'éléments de $E$.
{% enddefinition %}

L'ordre $e\_0 \prec e\_1 \prec \dots$ d'un ensemble dénombrable est bien fondé, puisque chaque élément n'a qu'un nombre fini d'éléments plus petits que lui. C'est cette propriété qui sera cruciale pour le [raisonnement par récurrence](../../récurrence/#récurrence-bien-fondée).


Cet ordre n'est cependant pas donné avec l'ensemble : savoir qu'une bijection existe (par exemple grâce au théorème de Cantor-Bernstein, comme pour $\mathbb{Q}$) ne dit pas comment ranger ses éléments. Il faut le trouver. Par exemple l'ordre usuel entre entiers $<$ est bien fondé sur $\mathbb{N}$ mais pas sur $\mathbb{Z}$ (la suite $0 > -1 > -2 > \dots$ est infinie) ni sur les rationnels positifs (la suite $1 > \frac{1}{2} > \frac{1}{4} > \dots$ est infinie). Il est parfois cependant simple d'en expliciter un :

<span id="ordre-relatifs"></span>

{% exercice %}
L'ordre usuel $<$ n'est pas bien fondé sur $\mathbb{Z}$. Donnez un ordre bien fondé $\prec$ sur $\mathbb{Z}$.
{% endexercice %}
{% info %}
Vous pourrez Utiliser la [bijection de $\mathbb{N}$ dans $\mathbb{Z}$](#exercice-relatifs) trouvée précédemment.
{% endinfo %}
{% details "corrigé" %}
La bijection $f$ range les entiers relatifs dans l'ordre :

<div>
$$
0 \prec 1 \prec -1 \prec 2 \prec -2 \prec 3 \prec -3 \prec \dots
$$
</div>

c'est-à-dire $x \prec y$ si $|x| < |y|$, ou si $|x| = |y|$ avec $x > 0 > y$.

Cet ordre est bien fondé : un entier relatif $x$ n'a avant lui que les entiers $y$ tels que $|y| < |x|$, plus éventuellement $-x$ si $x < 0$. Il y en a au plus $2|x|$, donc une suite strictement décroissante partant de $x$ ne peut pas avoir plus de $2|x| + 1$ termes.
{% enddetails %}

Pour les rationnels, on peut généraliser cette idée en deux dimensions :

<span id="exercice-ordre-rationnels"></span>

{% exercice %}
Tout rationnel s'écrit $\frac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \geq 1$, c'est-à-dire comme un point $(p, q)$ de $\mathbb{Z} \times \mathbb{Z}$, mais de plusieurs façons : $\frac{1}{2} = \frac{2}{4}$.

1. Généralisez la preuve de l'[exercice précédent](#ordre-relatifs) pour obtenir un ordre bien fondé sur $\mathbb{Z} \times \mathbb{Z}$ provenant d'une bijection avec $\mathbb{N}$. On pourra remplacer la valeur absolue $|x|$ par $\max(|p|, |q|)$.
2. En déduire une bijection explicite entre $\mathbb{N}$ et $\mathbb{Q}$ en faisant attention aux rationnels représentés par plusieurs points, et donnez les $10$ premiers rationnels dans votre ordre.
{% endexercice %}
{% details "corrigé" %}

1. L'ordre sur $\mathbb{Z}$ range les entiers par valeur absolue croissante, en alternant de part et d'autre de $0$. En deux dimensions, on range les points $(p, q)$ par $k \coloneqq \max(|p|, |q|)$ croissant : les points tels que $\max(|p|, |q|) = k$ forment le bord du carré de côté $2k$ centré en l'origine, qui contient $8k$ points si $k \geq 1$. On parcourt chacun de ces carrés à la suite en tournant en colimaçon :

   ![parcours en colimaçon des couples (p, q)](./colimaçon-rationnels.svg)

   Cet ordre est bien fondé : un point $(p, q)$ avec $\max(|p|, |q|) = k$ n'a avant lui que des points de carrés de côté au plus $2k$, il y en a au plus $(2k + 1)^2$. En associant à tout $n \in \mathbb{N}$ le point placé en position $n$, on obtient une bijection de $\mathbb{N}$ dans $\mathbb{Z} \times \mathbb{Z}$.

2. On parcourt le colimaçon en ne regardant que les points $(p, q)$ avec $q \geq 1$, et on saute un point si le rationnel $\frac{p}{q}$ a déjà été rencontré : chaque rationnel est ainsi placé à sa **première** apparition (les points pleins du dessin). Par exemple $(2, 2)$ est sauté, car $\frac{2}{2} = 1$ a été rencontré en $(1, 1)$. Chaque rationnel apparaît en un point du colimaçon, donc n'a qu'un nombre fini de rationnels avant lui : en associant à tout $n \in \mathbb{N}$ le rationnel placé en position $n$, on obtient une bijection de $\mathbb{N}$ dans $\mathbb{Q}$, sans passer par le théorème de Cantor-Bernstein. Les $10$ premiers rationnels sont :

   <div>
   $$
   1, 0, -1, 2, \frac{1}{2}, -\frac{1}{2}, -2, 3, \frac{3}{2}, \frac{2}{3}
   $$
   </div>

Cantor parcourait le tableau des fractions diagonale par diagonale plutôt qu'en colimaçon : le principe est le même, chaque diagonale étant finie.
{% enddetails %}

Enfin, pour ranger des mots, on utilise l'ordre du dictionnaire, qui généralise l'[ordre lexicographique](../../récurrence/#ordre-lexicographique) sur les couples d'entiers :

<span id="ordre-lexicographique"></span>

{% definition "Ordre lexicographique" %}
Soit $\mathcal{A}$ un alphabet dont les lettres sont ordonnées : $\mathcal{A} = \\{a\_1, \dots, a\_b\\}$ avec $a\_1 < a\_2 < \dots < a\_b$. Pour deux mots différents $u = u\_1 \dots u\_n$ et $v = v\_1 \dots v\_n$ de même longueur, on a $u \prec v$ pour l'**_ordre lexicographique_** si, à la première position $i$ où ils diffèrent, $u\_i < v\_i$.
{% enddefinition %}

Comme un mot de longueur $n$ n'est rien d'autre qu'un [$n$-uplet de $\mathcal{A}^n$](../ensembles/#mots), cet ordre est aussi celui du produit cartésien $\mathcal{A}^n$. Il se généralise directement à un produit cartésien $E\_1 \times \dots \times E\_n$ d'ensembles ordonnés : $(x\_1, \dots, x\_n) \prec (y\_1, \dots, y\_n)$ si, à la première coordonnée $i$ où ils diffèrent, $x\_i < y\_i$ dans $E\_i$.

Par exemple, avec $\mathcal{A} = \\{0, 1\\}$ et $0 < 1$, les mots de longueur $3$ sont rangés dans l'ordre $000 \prec 001 \prec 010 \prec 011 \prec 100 \prec 101 \prec 110 \prec 111$ : c'est l'ordre des entiers de $0$ à $7$ écrits en base $2$.

{% exercice %}
Soit $\mathcal{A}$ un alphabet ordonné à $b$ lettres et $n \geq 1$. On numérote exceptionnellement ses lettres à partir de $0$, $\mathcal{A} = \\{a\_0, \dots, a\_{b-1}\\}$ avec $a\_0 < \dots < a\_{b-1}$, pour que leurs indices soient exactement les chiffres de la base $b$. On associe à tout mot $u = a\_{i\_1} a\_{i\_2} \dots a\_{i\_n}$ de $\mathcal{A}^n$ l'entier :

<div>
$$
r(u) \coloneqq i_1 \cdot b^{n-1} + i_2 \cdot b^{n-2} + \dots + i_n \cdot b^0
$$
</div>

dont l'écriture en base $b$ est $i\_1 i\_2 \dots i\_n$. Montrez que $r$ est une bijection de $\mathcal{A}^n$ dans $\\{0, \dots, b^n - 1\\}$, et que $u \prec v$ si et seulement si $r(u) < r(v)$ : $r(u)$ est la position de $u$ quand on range les mots de $\mathcal{A}^n$ dans l'ordre lexicographique.
{% endexercice %}
{% details "corrigé" %}

Chaque $i\_k$ est compris entre $0$ et $b - 1$, donc $0 \leq r(u) \leq (b - 1) \cdot (b^{n-1} + \dots + b^0) = b^n - 1$. Tout entier de $\\{0, \dots, b^n - 1\\}$ s'écrit de façon unique en base $b$ avec exactement $n$ chiffres (en complétant à gauche par des $0$) : il a donc un unique antécédent par $r$, et $r$ est une bijection.

Si $u \prec v$, soit $i$ la première position où ils diffèrent. Les termes d'indice $k < i$ sont égaux dans $r(u)$ et $r(v)$, et $v\_i$ a un indice au moins égal à celui de $u\_i$ plus $1$. Les termes d'indice $k > i$ valent au plus $(b - 1) \cdot (b^{n-i-1} + \dots + b^0) = b^{n-i} - 1$ dans $r(u)$ et au moins $0$ dans $r(v)$. On a donc :

<div>
$$
r(v) - r(u) \geq b^{n-i} - (b^{n-i} - 1) = 1 > 0
$$
</div>

Réciproquement, si $u \neq v$ et $r(u) < r(v)$, on ne peut pas avoir $v \prec u$ d'après ce qui précède : on a donc $u \prec v$.

{% enddetails %}



On peut alors ranger tous les mots, quelle que soit leur longueur :

<span id="exercice-mots-dénombrable"></span>

{% exercice %}
Montrez que l'ensemble $\mathcal{A}^\star$ des mots sur un alphabet $\mathcal{A}$ est dénombrable. Pourquoi ne peut-on pas simplement ranger tous les mots dans l'ordre lexicographique ?
{% endexercice %}
{% details "corrigé" %}

On note $b \coloneqq |\mathcal{A}|$ et on range les mots par longueur croissante puis, à longueur égale, dans l'ordre lexicographique. Avec $\mathcal{A} = \\{0, 1\\}$, on obtient $\varepsilon$, $0$, $1$, $00$, $01$, $10$, $11$, $000$, _etc_.

Il y a $b^\ell$ mots de longueur $\ell$, donc $S\_n \coloneqq b^0 + b^1 + \dots + b^{n-1}$ mots de longueur strictement inférieure à $n$. Un mot $u$ de longueur $n$ est donc à la position $p(u) \coloneqq S\_n + r(u)$, où $r$ est la bijection de l'exercice précédent. Les mots de longueur $n$ occupent exactement les positions $S\_n, \dots, S\_{n+1} - 1$ puisque $S\_{n+1} = S\_n + b^n$, et ces intervalles recouvrent $\mathbb{N}$ sans se chevaucher : $p$ est une bijection de $\mathcal{A}^\star$ dans $\mathbb{N}$.

On ne peut pas ranger tous les mots dans l'ordre lexicographique (en plaçant un mot avant ceux qui le prolongent, comme dans un dictionnaire). Avec $\mathcal{A} = \\{0, 1\\}$, les mots $0$, $00$, $000$, … passeraient tous avant le mot $1$, qui n'aurait pas de position finie.

{% enddetails %}

En déduire que l'on peut améliorer la [Bibliothèque de Babel](#exercice-babel) :

<span id="exercice-babel-infinie"></span>

{% exercice %}
On suppose que l'on possède une bibliothèque contenant tous les livres d'un alphabet $\mathcal{A}$ (chaque livre doit pouvoir être lu, il sont donc tous de longueur finie).

Montrez que l'on peut tout de même écrire une table des matières ordonnée de la bibliothèque, où chaque livre apparaît à une position finie : on peut toujours trouver un livre, même si la bibliothèque est infinie. Qu'en déduit-on sur l'ensemble des livres ?
{% endexercice %}
{% details "corrigé" %}

La bibliothèque est l'ensemble $\mathcal{A}^\star$ des mots sur $\mathcal{A}$. On range les livres comme dans l'[exercice précédent](#exercice-mots-dénombrable) : par longueur croissante puis, à longueur égale, dans l'ordre lexicographique. Chaque livre apparaît à une position finie de cette table : pour trouver un livre, il suffit de parcourir la table jusqu'à lui. La table des matières est une bijection entre $\mathbb{N}$ et la bibliothèque, qui est donc dénombrable.

{% enddetails %}



## <span id="non-dénombrable"></span>Au-delà du dénombrable

Le cardinal de $\mathbb{N}$ est la limite des ensembles finis : tout ensemble $E$ tel que $|E| < |\mathbb{N}|$ est fini, comme on l'a démontré. Au-delà de $\mathbb{N}$, c'est le far-west : on va voir que les ensembles infinis peuvent être de tailles très différentes, et que l'intuition ne nous aide plus beaucoup.

Commençons par montrer que $|\mathbb{N}| < |\mathbb{R}|$ en utilisant le (ou plutôt un des) célébrissime théorème de Cantor :

<span id="diagonale-réels"></span>

{% proposition "", "Théorème" %}
Il existe strictement plus de réels dans l'intervalle $]0, 1[$ que d'entiers.
{% endproposition %}
{% details "preuve", "open" %}
Comme $\mathbb{N}$ est infini et que $n \mapsto \frac{1}{n + 2}$ est une injection de $\mathbb{N}$ dans $]0, 1[$, il suffit de montrer qu'il n'existe pas de bijection entre les deux ensembles.

On utilise le développement décimal des réels. Un réel de $]0, 1[$ peut en avoir deux, comme $0.1000\dots = 0.0999\dots$, mais il en a toujours exactement un qui ne se termine pas par une infinité de $9$ : son [**_développement propre_**](https://fr.wikipedia.org/wiki/D%C3%A9veloppement_d%C3%A9cimal#Cas_des_nombres_r%C3%A9els). Ceci nous donne une bijection entre les réels et leurs développements propres.

Supposons qu'il existe une bijection entre $\mathbb{N}$ et $]0, 1[$ : on peut alors numéroter tous les réels de $]0, 1[$, $r\_0, r\_1, r\_2, \dots$, et écrire le développement propre de chacun d'eux :

<div>
$$
\begin{array}{ccl}
r_0 & = & 0.\mathbf{r_{0,1}} r_{0,2} r_{0,3} \dots\\
r_1 & = & 0.r_{1,1} \mathbf{r_{1,2}} r_{1,3} \dots\\
r_2 & = & 0.r_{2,1} r_{2,2} \mathbf{r_{2,3}} \dots\\
    & \vdots &
\end{array}
$$
</div>

On construit le réel $r \coloneqq 0.c\_1 c\_2 c\_3 \dots$ dont la $i$ème décimale vaut $c\_i \coloneqq 1$ si $r\_{i-1, i} \neq 1$ et $c\_i \coloneqq 2$ sinon. Le réel $r$ est dans $]0, 1[$ et son développement ne se termine pas par une infinité de $9$ : c'est son développement propre et doit donc se trouver dans notre liste. Ceci est cependant impossible puisque pour tout $i \geq 1$, les développements propres de $r$ et de $r\_{i-1}$ diffèrent à la $i$ème décimale, donc $r \neq r\_{i-1}$ par unicité du développement propre.

C'est une contradiction : $r$ devrait apparaître dans la numérotation.
{% enddetails %}

Comme $]0, 1[ \subseteq \mathbb{R}$, l'ensemble $\mathbb{R}$ n'est pas dénombrable non plus : on a bien $|\mathbb{N}| < |\mathbb{R}|$. Comme il n'y pas plus de réels dans $]0, 1[$ que dans $\mathbb{R}$ (la fonction $x \mapsto \frac{1}{2} \cdot (1 + \frac{x}{1 + |x|})$ étant une bijection de $\mathbb{R}$ dans $]0, 1[$) on a au final :

{% retenir %}

<div>
$$
|\mathbb{N}| < |]0, 1[| = |\mathbb{R}|
$$
</div>
La droite réelle n'a pas plus d'éléments que l'intervalle $]0, 1[$, mais strictement plus que $\mathbb{N}$.
{% endretenir %}

<span id="hypothèse-continu"></span>
On a noté $\aleph\_0 \coloneqq |\mathbb{N}|$ le cardinal des ensembles dénombrables. On note $\aleph\_1$ le cardinal qui vient juste après : le plus petit cardinal strictement plus grand que $\aleph\_0$. Il serait naturel de penser que $|\mathbb{R}| = \aleph\_1$, c'est-à-dire qu'il n'y a « personne » entre $\mathbb{N}$ et $\mathbb{R}$, mais on ne le sait pas.  Savoir s'il existe un ensemble de cardinal strictement compris entre $|\mathbb{N}|$ et $|\mathbb{R}|$ est l'[hypothèse du continu](https://fr.wikipedia.org/wiki/Hypoth%C3%A8se_du_continu) : Gödel (1938) puis Cohen (1963) ont montré qu'elle ne pouvait être ni démontrée ni réfutée avec les axiomes usuels des mathématiques.

{% lien %}
[Aleph (nombre)](https://fr.wikipedia.org/wiki/Aleph_%28nombre%29)
{% endlien %}

Continuons cette partie en montrant quelques passages de $|\mathbb{N}|$ à $|\mathbb{R}|$. On commence par les suites infinies de lettres d'un alphabet :

<span id="cardinal-suites"></span>

{% proposition %}
Soit $\mathcal{A}$ un alphabet fini ayant au moins deux lettres. L'ensemble $\mathcal{A}^\mathbb{N}$ des suites infinies de lettres de $\mathcal{A}$ a même cardinal que $\mathbb{R}$ :

<div>
$$
|\mathcal{A}^\mathbb{N}| = |\mathbb{R}|
$$
</div>
{% endproposition %}
{% details "preuve", "open" %}
Comme $|\mathbb{R}| = |]0, 1[|$, il suffit de montrer que $|\mathcal{A}^\mathbb{N}| = |]0, 1|$, ce que l'on fait avec le [théorème de Cantor-Bernstein en construisant une injection dans chaque sens. On note $b \geq 2$ le nombre de lettres de $\mathcal{A}$, que l'on numérote $\mathcal{A} = \\{a\_1, \dots, a\_b\\}$. On code chaque lettre $a\_i$ par le [mot caractéristique](#mot-caractéristique) $\varphi(\\{a\_i\\})$ de la partie $\\{a\_i\\}$ de $\mathcal{A}$ : c'est le mot binaire de longueur $b$ dont seule la $i$ème lettre vaut $1$. De même, on code chaque chiffre $d$ par le mot caractéristique de la partie $\\{d\\}$ de $\\{0, \dots, 9\\}$, mot binaire de longueur $10$ dont seule la $(d + 1)$ème lettre vaut $1$. Comme $\varphi$ est une bijection, deux lettres (ou deux chiffres) différentes ont des codes différents.

- **De $\mathcal{A}^\mathbb{N}$ dans $]0, 1[$.** On remplace chaque lettre de la suite par son mot caractéristique, dans lequel on remplace chaque bit $0$ par le chiffre $1$ et chaque bit $1$ par le chiffre $2$. En mettant bout à bout ces blocs de $b$ chiffres, on obtient le développement décimal d'un réel. Ce réel est dans $]0, 1[$ puisqu'il est compris entre $0.111\dots$ et $0.222\dots$, et ce développement est son développement propre puisqu'il ne se termine pas par une infinité de $9$. Deux suites différentes donnent deux développements propres différents (on retrouve les lettres en découpant en blocs de $b$ chiffres), donc deux réels différents par unicité du développement propre : la fonction est injective.
- **De $]0, 1[$ dans $\mathcal{A}^\mathbb{N}$.** On associe au réel $x$ de développement propre $0.d\_1 d\_2 d\_3 \dots$ la suite obtenue en mettant bout à bout les mots caractéristiques de $d\_1$, $d\_2$, $d\_3$, _etc_, puis en remplaçant chaque bit $0$ par la lettre $a\_1$ et chaque bit $1$ par la lettre $a\_2$. On retrouve les $d\_i$ en découpant la suite en blocs de $10$ lettres, puis $x$ grâce à l'unicité du développement propre : la fonction est injective.
{% enddetails %}

Ce résultat montre bien le passage de fini vers dénombrable vers continu : 

- un alphabet fini,
- l'ensemble de ses mots est dénombrable,
- l'ensemble de ses suites a la puissance du continu.

<span id="exercice-babel-livres-infinis"></span>

{% exercice %}
On reprend la [bibliothèque infinie](#exercice-babel-infinie), dont on a pu écrire une table des matières. Peut-on encore écrire une telle table des matières si l'on autorise les livres infinis ?
{% endexercice %}
{% details "corrigé" %}
Non. Un livre infini est une suite $(a\_n)\_{n \in \mathbb{N}}$ de caractères, c'est-à-dire un élément de $\mathcal{A}^\mathbb{N}$. D'après la proposition précédente, cet ensemble a le même cardinal que $\mathbb{R}$ : il n'est pas dénombrable. Une table des matières, qui serait une bijection avec $\mathbb{N}$, ne peut donc pas exister.
{% enddetails %}

On peut maintenant passer aux entiers :

{% proposition %}
On a : 
<div>
$$
|\mathcal{P}(\mathbb{N})| = |\mathbb{R}|
$$
</div>
{% endproposition %}
{% details "preuve", "open" %}
La fonction $A \mapsto \chi\_A$ qui associe à une partie de $\mathbb{N}$ sa [fonction caractéristique](../fonctions/#fonction-caractéristique) est une [bijection](../fonctions/#exercice-caractéristique-bijection) de $\mathcal{P}(\mathbb{N})$ dans $\\{0, 1\\}^\mathbb{N}$. D'après la [proposition précédente](#cardinal-suites) appliquée à l'alphabet $\\{0, 1\\}$, on a donc $|\mathcal{P}(\mathbb{N})| = |\\{0, 1\\}^\mathbb{N}| = |\mathbb{R}|$.
{% enddetails %}


{% proposition %}

On a : 
<div>
$$
|\mathbb{N}^\mathbb{N}| = |\mathbb{R}|
$$
</div>
($\mathbb{N}^\mathbb{N}$ est l'ensemble des fonctions de $\mathbb{N}$ dans $\mathbb{N}$)
{% endproposition %}
{% details "preuve", "open" %}
On a vu que $|\\{0, 1\\}^\mathbb{N}| = |\mathbb{R}|$ [en appliquant](#cardinal-suites) la proposition sur les suites à l'alphabet $\\{0, 1\\}$. On montre que $|\mathbb{N}^\mathbb{N}| = |\\{0, 1\\}^\mathbb{N}|$ avec le théorème de Cantor-Bernstein :

- **De $\\{0, 1\\}^\mathbb{N}$ dans $\mathbb{N}^\mathbb{N}$.** Une suite de bits est une fonction de $\mathbb{N}$ dans $\\{0, 1\\} \subseteq \mathbb{N}$ : l'identité est une injection.
- **De $\mathbb{N}^\mathbb{N}$ dans $\\{0, 1\\}^\mathbb{N}$.** On écrit chaque valeur $f(i)$ « en bâtons », par $f(i)$ bits $1$, et on sépare les valeurs successives par un $0$ :

  <div>
  $$
  f \mapsto \underbrace{1 \dots 1}_{f(0)} \, 0 \, \underbrace{1 \dots 1}_{f(1)} \, 0 \, \underbrace{1 \dots 1}_{f(2)} \, 0 \dots
  $$
  </div>

  La suite obtenue est infinie puisqu'elle contient une infinité de $0$. On retrouve $f$ à partir d'elle : $f(i)$ est le nombre de $1$ entre le $i$ème et le $(i + 1)$ème $0$ (avant le premier $0$ pour $f(0)$). La fonction est donc injective.

On a donc $|\mathbb{N}^\mathbb{N}| = |\\{0, 1\\}^\mathbb{N}| = |\mathbb{R}|$.
{% enddetails %}


<span id="exercice-babel-collections"></span>

{% exercice %}
On reprend la [bibliothèque infinie](#exercice-babel-infinie), qui contient tous les livres de longueur finie sur $\mathcal{A}$. Comme dans l'[exercice des collectionneurs](#exercice-collectionneurs), une collection est un ensemble de livres de la bibliothèque. Peut-on écrire une table des matières de toutes les collections possibles, où chaque collection apparaît à une position finie ?
{% endexercice %}
{% details "corrigé" %}
Non. L'ensemble des livres est $\mathcal{A}^\star$, qui est dénombrable, et l'ensemble des collections est $\mathcal{P}(\mathcal{A}^\star)$. Une telle table des matières serait une bijection entre $\mathbb{N}$ et $\mathcal{P}(\mathcal{A}^\star)$. Comme $\mathcal{A}^\star$ est en bijection avec $\mathbb{N}$, on aurait aussi une bijection entre $\mathcal{A}^\star$ et $\mathcal{P}(\mathcal{A}^\star)$, ce qui est impossible d'après le théorème de Cantor.

On peut donc cataloguer tous les livres, mais pas toutes les collections de livres.
{% enddetails %}

Terminons cette partie par le soucis principal que l'on va avoir avec les réels : on ne peut pas directement bien les ordonner. Il faut rajouter un axiome qui dit qu'on peut le faire, c'est 
l'[axiome du choix](https://fr.wikipedia.org/wiki/Axiome_du_choix). À partir de lui on peut démontrer le [théorème de Zermelo](https://fr.wikipedia.org/wiki/Th%C3%A9or%C3%A8me_de_Zermelo), qui affirme que tout ensemble peut être muni d'un bon ordre. Cet axiome semble être parfait puisque grace à lui, il est aussi possible de démontrer que pour deux ensembles $E$ et $F$ quelconques, on a toujours $|E| \leq |F|$ ou $|F| \leq |E|$. On peut le comprendre avec le théorème de Zermelo : une fois $E$ et $F$ munis d'un bon ordre, on associe leurs éléments un à un dans l'ordre, du plus petit au plus grand, jusqu'à épuiser l'un des deux ensembles, ce qui donne une injection de l'un dans l'autre. Sans l'axiome du choix, on ne peut pas démontrer que deux cardinaux sont toujours comparables : c'est même équivalent à l'axiome du choix.


{% attention %}
L'axiome du choix a cependant de grandes conséquences sur la théorie. Il permet par exemple de démontrer l'existence de parties de $\mathbb{R}$ auxquelles on ne peut pas attribuer de longueur (les ensembles de Vitali), ou rend possible l'existence du [paradoxe de Banach-Tarski](https://fr.wikipedia.org/wiki/Paradoxe_de_Banach-Tarski) : on peut découper une boule en un nombre fini de morceaux et les réassembler en deux boules identiques à la première.

Il est accepté par la plupart des mathématiciens, mais on signale en général les résultats qui l'utilisent.
{% endattention %}
