---
layout: layout/post.njk
title: "Fonctions et cardinalité"
authors:
  - François Brucker
resume: "Fonctions, image, composition, injection, surjection, bijection, et comparaison de la taille des ensembles finis et infinis : dénombrabilité, théorèmes de Cantor-Bernstein et de Cantor."

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

{% lien %}

- [Application (mathématiques)](https://fr.wikipedia.org/wiki/Application_(math%C3%A9matiques))
- [Injection, surjection et bijection](https://fr.wikipedia.org/wiki/Bijection)

{% endlien %}

On utilise les ensembles et notations de la [partie précédente](../ensembles/). On définit les fonctions entre ensembles, puis on s'en sert pour comparer la taille de deux ensembles, finis ou infinis.

## <span id="fonction"></span>Fonctions

### Définition

{% definition "Fonction" %}
Une **_fonction_** $f: E \rightarrow F$ associe à **chaque** élément $x$ de $E$ un **unique** élément de $F$, noté $f(x)$ :

- $E$ est l'**_ensemble de départ_** de $f$,
- $F$ est l'**_ensemble d'arrivée_** de $f$,
- $f(x)$ est l'**_image_** de $x$ par $f$, et $x$ est un **_antécédent_** de $f(x)$.

{% enddefinition %}

On écrit aussi $f: x \mapsto f(x)$ lorsque $E$ et $F$ sont clairs. Par exemple $x \mapsto 2x$ de $\mathbb{N}$ dans $\mathbb{N}$.

Une fonction est entièrement déterminée par ses ensembles de départ et d'arrivée et par la valeur qu'elle prend en chaque point. Formellement, on peut identifier $f$ à son **_graphe_**, la partie $\\{ (x, f(x)) \mid x \in E \\}$ de $E \times F$, qui contient exactement un couple $(x, y)$ pour chaque $x \in E$.

{% retenir %}
Deux fonctions $f, g: E \rightarrow F$ sont **égales** si $f(x) = g(x)$ pour **tout** $x \in E$. Elles sont donc **différentes** dès qu'il existe **un** $x$ tel que $f(x) \neq g(x)$.
{% endretenir %}

Peu importe la façon dont on décrit une fonction : $x \mapsto 2x$ et $x \mapsto x + x$ sont la même fonction de $\mathbb{N}$ dans $\mathbb{N}$.

### Fonctions à plusieurs paramètres

Une fonction à plusieurs paramètres est une fonction dont l'ensemble de départ est un produit cartésien. Par exemple l'addition des entiers est la fonction :

<div>
$$
\begin{array}{rcl}
+: \mathbb{N} \times \mathbb{N} & \rightarrow & \mathbb{N}\\
(a, b) & \mapsto & a + b
\end{array}
$$
</div>

De même, une fonction rendant plusieurs valeurs est une fonction dont l'ensemble d'arrivée est un produit cartésien. Il suffit donc de considérer des fonctions à un paramètre et une sortie, quitte à ce que ce paramètre et cette sortie soient des $n$-uplets.

### <span id="ensemble-fonctions"></span>Ensemble des fonctions

Une fonction est un objet mathématique comme un autre, on peut donc considérer des ensembles de fonctions :

{% definition "Ensemble des fonctions" %}
On note $F^E$ l'ensemble de toutes les fonctions de $E$ dans $F$.
{% enddefinition %}

La notation vient du cas fini : si $E$ a $n$ éléments et $F$ en a $m$, il y a $m$ choix pour l'image de chacun des $n$ éléments de $E$, donc $m^n$ fonctions de $E$ dans $F$.

Une [suite](../ensembles/#suites) $(u\_i)\_{i \in \mathbb{N}}$ d'éléments de $E$ est exactement la fonction $i \mapsto u\_i$ de $\mathbb{N}$ dans $E$ : c'est pourquoi on note $E^\mathbb{N}$ l'ensemble des suites d'éléments de $E$.

Par exemple $\mathbb{N}^\mathbb{N}$ est l'ensemble des fonctions de $\mathbb{N}$ dans $\mathbb{N}$. On peut alors parler d'une suite de fonctions $f\_0, f\_1, \dots$ de $\mathbb{N}^\mathbb{N}$, ou construire une nouvelle fonction à partir d'autres, comme $g: i \mapsto f\_i(i) + 1$. C'est ce que l'on fera dans [l'argument diagonal](#diagonale-fonctions).

{% exercice %}
Montrez que la fonction $g: i \mapsto f\_i(i) + 1$ est différente de chacune des fonctions $f\_i$.
{% endexercice %}
{% details "corrigé" %}
Soit $i \in \mathbb{N}$. On a $g(i) = f\_i(i) + 1 \neq f\_i(i)$ : les fonctions $g$ et $f\_i$ diffèrent au point $i$, elles sont donc différentes.
{% enddetails %}

## Image et image réciproque

{% definition "Image et image réciproque" %}
Soit $f: E \rightarrow F$ une fonction.

- l'**_image_** d'une partie $A \subseteq E$ est l'ensemble $f(A) \coloneqq \\{ f(x) \mid x \in A \\} \subseteq F$,
- l'**_image réciproque_** d'une partie $B \subseteq F$ est l'ensemble $f^{-1}(B) \coloneqq \\{ x \in E \mid f(x) \in B \\} \subseteq E$.

{% enddefinition %}

L'ensemble $f(E)$ est appelé **_image de $f$_**. Il est inclus dans l'ensemble d'arrivée $F$ mais ne lui est pas forcément égal : l'image de $x \mapsto 2x$ de $\mathbb{N}$ dans $\mathbb{N}$ est l'ensemble des entiers pairs.

{% attention %}
La notation $f^{-1}(B)$ a toujours un sens, même si $f$ n'a pas de fonction réciproque (voir [plus bas](#bijection)). L'image réciproque d'un singleton $f^{-1}(\\{y\\})$ est l'ensemble des antécédents de $y$, qui peut être vide ou contenir plusieurs éléments.
{% endattention %}

## Composition et restriction

{% definition "Composition" %}
Si $f: E \rightarrow F$ et $g: F \rightarrow G$, la **_composée_** de $f$ par $g$ est la fonction :

<div>
$$
\begin{array}{rcl}
g \circ f: E & \rightarrow & G\\
x & \mapsto & g(f(x))
\end{array}
$$
</div>

{% enddefinition %}

On applique d'abord $f$ **puis** $g$ : la notation se lit de droite à gauche. La composition est associative ($h \circ (g \circ f) = (h \circ g) \circ f$) mais pas commutative : avec $f: x \mapsto x + 1$ et $g: x \mapsto 2x$, on a $(g \circ f)(x) = 2x + 2$ et $(f \circ g)(x) = 2x + 1$.

La fonction **_identité_** $\text{id}\_E: x \mapsto x$ de $E$ dans $E$ est l'élément neutre de la composition : $f \circ \text{id}\_E = \text{id}\_F \circ f = f$ pour toute fonction $f: E \rightarrow F$.

{% definition "Restriction" %}
Si $f: E \rightarrow F$ et $A \subseteq E$, la **_restriction_** de $f$ à $A$ est la fonction $f\_{|A}: A \rightarrow F$ telle que $f\_{|A}(x) \coloneqq f(x)$ pour tout $x \in A$.
{% enddefinition %}

On peut aussi restreindre l'ensemble d'arrivée à toute partie $B$ de $F$ contenant $f(E)$, en particulier à l'image $f(E)$ elle-même.

{% info %}
La composition est l'opération mathématique qui correspond à l'enchaînement de deux algorithmes : on donne la sortie du premier en entrée du second.
{% endinfo %}

## Injection, surjection, bijection

### <span id="injection"></span>Injection

{% definition "Injection" %}
Une fonction $f: E \rightarrow F$ est une **_injection_** (on dit aussi qu'elle est **_injective_**) si deux éléments différents ont des images différentes :

<div>
$$
\forall x, x' \in E, \quad x \neq x' \Rightarrow f(x) \neq f(x')
$$
</div>

{% enddefinition %}

En pratique on démontre plutôt la contraposée, équivalente : si $f(x) = f(x')$ alors $x = x'$. Autrement dit, tout élément de $F$ a **au plus** un antécédent.

Une injection est un **encodage** sans perte d'information : connaissant $f(x)$, on peut retrouver $x$. C'est pourquoi on l'utilise constamment en informatique pour représenter des objets (caractères, couples, programmes) par d'autres (suites de $0$ et de $1$, entiers).

### <span id="surjection"></span>Surjection

{% definition "Surjection" %}
Une fonction $f: E \rightarrow F$ est une **_surjection_** (on dit aussi qu'elle est **_surjective_**) si tout élément de $F$ a **au moins** un antécédent :

<div>
$$
\forall y \in F, \exists x \in E, \quad f(x) = y
$$
</div>

{% enddefinition %}

De façon équivalente, $f$ est surjective si son image est égale à son ensemble d'arrivée : $f(E) = F$.

### <span id="bijection"></span>Bijection

{% definition "Bijection" %}
Une fonction $f: E \rightarrow F$ est une **_bijection_** (on dit aussi qu'elle est **_bijective_**) si elle est à la fois injective et surjective : tout élément de $F$ a **exactement** un antécédent.
{% enddefinition %}

{% note "**Proposition**" %}
Une fonction $f: E \rightarrow F$ est une bijection si et seulement s'il existe une fonction $g: F \rightarrow E$ telle que $g \circ f = \text{id}\_E$ et $f \circ g = \text{id}\_F$.

Cette fonction $g$ est alors unique, on l'appelle la **_réciproque_** de $f$ et on la note $f^{-1}$.
{% endnote %}
{% details "preuve", "open" %}
Si $f$ est une bijection, on définit $g(y)$ comme l'unique antécédent de $y$ par $f$. Par construction $f(g(y)) = y$ pour tout $y \in F$ et, comme $x$ est l'unique antécédent de $f(x)$, $g(f(x)) = x$ pour tout $x \in E$.

Réciproquement, supposons qu'un tel $g$ existe :

- $f$ est injective : si $f(x) = f(x')$ alors $x = g(f(x)) = g(f(x')) = x'$,
- $f$ est surjective : tout $y \in F$ s'écrit $y = f(g(y))$, il a donc $g(y)$ pour antécédent.

Enfin, si $g$ et $g'$ conviennent toutes les deux, alors $g = g \circ \text{id}\_F = g \circ (f \circ g') = (g \circ f) \circ g' = \text{id}\_E \circ g' = g'$.
{% enddetails %}

Toute injection $f: E \rightarrow F$ devient une bijection de $E$ sur son image $f(E)$ lorsque l'on restreint son ensemble d'arrivée à $f(E)$. On peut donc toujours « décoder » un élément de $f(E)$ en utilisant la réciproque de cette bijection.

### <span id="mot-caractéristique"></span>Mot caractéristique d'une partie

Les bijections permettent de coder les éléments d'un ensemble par ceux d'un autre, sans perte d'information. Un exemple important est le codage des [parties](../ensembles/#parties) d'un ensemble fini par des mots binaires. On numérote les éléments de $E = \\{e\_1, \dots, e\_n\\}$ et on associe à toute partie $A \subseteq E$ son **_mot caractéristique_** $b\_1 \dots b\_n \in \\{0, 1\\}^n$, où $b\_i \coloneqq 1$ si $e\_i \in A$ et $b\_i \coloneqq 0$ sinon. Pour $E = \\{a, b, c\\}$ :

| partie | $\varnothing$ | $\\{a\\}$ | $\\{b\\}$ | $\\{c\\}$ | $\\{a, b\\}$ | $\\{a, c\\}$ | $\\{b, c\\}$ | $\\{a, b, c\\}$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| mot | $000$ | $100$ | $010$ | $001$ | $110$ | $101$ | $011$ | $111$ |

{% note "**Proposition**" %}
Soit $E = \\{e\_1, \dots, e\_n\\}$ un ensemble fini à $n$ éléments. La fonction $\varphi: \mathcal{P}(E) \rightarrow \\{0, 1\\}^n$ qui associe à toute partie son mot caractéristique est une bijection, de réciproque :

<div>
$$
\begin{array}{rcl}
\varphi^{-1}: \{0, 1\}^n & \rightarrow & \mathcal{P}(E)\\
b_1 \dots b_n & \mapsto & \{e_i \mid b_i = 1\}
\end{array}
$$
</div>
{% endnote %}
{% details "preuve", "open" %}
Notons $\psi$ la fonction $b\_1 \dots b\_n \mapsto \\{e\_i \mid b\_i = 1\\}$. Pour toute partie $A$, la partie $\psi(\varphi(A))$ contient exactement les $e\_i$ tels que $e\_i \in A$ : $\psi \circ \varphi = \text{id}\_{\mathcal{P}(E)}$. Pour tout mot $b\_1 \dots b\_n$, le $i$ème bit du mot caractéristique de $\psi(b\_1 \dots b\_n)$ vaut $1$ si et seulement si $b\_i = 1$ : $\varphi \circ \psi = \text{id}\_{\\{0, 1\\}^n}$. La [proposition précédente](#bijection) montre que $\varphi$ est une bijection de réciproque $\psi$.
{% enddetails %}

Une bijection entre deux ensembles finis montre qu'ils ont le même nombre d'éléments : on retrouve qu'un ensemble à $n$ éléments a [$2^n$ parties](../ensembles/#nombre-parties), puisqu'il y a $2^n$ mots binaires de longueur $n$.

### Exemples et exercices

Pour les fonctions de $\mathbb{N}$ dans $\mathbb{N}$ :

- $x \mapsto x + 1$ est injective mais pas surjective ($0$ n'a pas d'antécédent),
- $x \mapsto \lfloor x / 2 \rfloor$ est surjective mais pas injective ($0$ et $1$ ont la même image),
- $x \mapsto x^2$ est injective mais pas surjective ($2$ n'est pas un carré),
- l'identité est une bijection.

Les propriétés dépendent des ensembles de départ et d'arrivée : $x \mapsto x^2$ n'est pas injective de $\mathbb{Z}$ dans $\mathbb{Z}$ puisque $(-1)^2 = 1^2$.

{% exercice %}
Montrez que la composée de deux injections est une injection et que la composée de deux surjections est une surjection. En déduire que la composée de deux bijections est une bijection et que $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$.
{% endexercice %}
{% details "corrigé" %}
Soient $f: E \rightarrow F$ et $g: F \rightarrow G$.

- si $f$ et $g$ sont injectives et $g(f(x)) = g(f(x'))$, alors $f(x) = f(x')$ par injectivité de $g$, puis $x = x'$ par injectivité de $f$,
- si $f$ et $g$ sont surjectives et $z \in G$, il existe $y \in F$ tel que $g(y) = z$ puis $x \in E$ tel que $f(x) = y$, donc $g(f(x)) = z$.

Une bijection étant injective et surjective, la composée de deux bijections est une bijection. Enfin $(f^{-1} \circ g^{-1}) \circ (g \circ f) = f^{-1} \circ (g^{-1} \circ g) \circ f = f^{-1} \circ f = \text{id}\_E$ et, de même, $(g \circ f) \circ (f^{-1} \circ g^{-1}) = \text{id}\_G$ : la proposition précédente montre que $f^{-1} \circ g^{-1}$ est la réciproque de $g \circ f$.
{% enddetails %}

{% exercice %}
Soient $f: E \rightarrow F$ et $g: F \rightarrow G$. Montrez que :

1. si $g \circ f$ est injective, alors $f$ est injective,
2. si $g \circ f$ est surjective, alors $g$ est surjective.

Donnez un exemple où $g \circ f$ est une bijection mais où ni $f$ ni $g$ ne sont des bijections.
{% endexercice %}
{% details "corrigé" %}

1. si $f(x) = f(x')$ alors $g(f(x)) = g(f(x'))$ et donc $x = x'$ par injectivité de $g \circ f$,
2. soit $z \in G$. Il existe $x \in E$ tel que $g(f(x)) = z$ : $f(x)$ est un antécédent de $z$ par $g$.

Avec $f: x \mapsto x + 1$ et $g: x \mapsto \max(x - 1, 0)$ de $\mathbb{N}$ dans $\mathbb{N}$, on a $g \circ f = \text{id}\_\mathbb{N}$ qui est une bijection, alors que $f$ n'est pas surjective et que $g$ n'est pas injective ($g(0) = g(1) = 0$).
{% enddetails %}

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

## <span id="entiers-ensemble-vide"></span>Construire les entiers à partir de l'ensemble vide

{% lien %}
[Construction des entiers naturels](https://fr.wikipedia.org/wiki/Construction_des_entiers_naturels)
{% endlien %}

On a supposé les entiers connus, mais on peut les construire à partir du seul ensemble vide, comme on l'a esquissé avec les [puissances itérées](../ensembles/#puissances-itérées) de $\varnothing$. Il suffit de choisir un ensemble pour représenter $0$ et une façon de construire, à partir de l'ensemble représentant un entier, celui qui représente l'entier suivant. Les bijections permettent alors de vérifier que l'on a bien obtenu une copie de $\mathbb{N}$. On présente deux constructions classiques.

### <span id="entiers-von-neumann"></span>Construction de von Neumann

{% definition "Entiers de von Neumann" %}
Les **_entiers de von Neumann_** sont les ensembles $v\_n$ définis par récurrence :

<div>
$$
v_0 \coloneqq \varnothing \qquad \text{et} \qquad v_{n+1} \coloneqq v_n \cup \{v_n\} \text{ pour tout } n \in \mathbb{N}
$$
</div>

{% enddefinition %}

On obtient :

<div>
$$
\begin{array}{rcl}
v_0 & = & \varnothing\\
v_1 & = & \{\varnothing\}\\
v_2 & = & \{\varnothing, \{\varnothing\}\}\\
v_3 & = & \{\varnothing, \{\varnothing\}, \{\varnothing, \{\varnothing\}\}\}
\end{array}
$$
</div>

Chaque entier est l'ensemble des entiers qui le précèdent : $v\_3 = \\{v\_0, v\_1, v\_2\\}$.

{% note "**Proposition**" %}
Pour tout $n \in \mathbb{N}$, $v\_n = \\{v\_0, \dots, v\_{n-1}\\}$ et $v\_n$ a exactement $n$ éléments. En particulier, la fonction $n \mapsto v\_n$ est une bijection de $\mathbb{N}$ dans l'ensemble $\mathcal{V} \coloneqq \\{v\_n \mid n \in \mathbb{N}\\}$.
{% endnote %}
{% details "preuve", "open" %}
On procède par récurrence sur $n$. Pour $n = 0$, $v\_0 = \varnothing$ n'a aucun élément.

Supposons que $v\_n = \\{v\_0, \dots, v\_{n-1}\\}$ ait $n$ éléments et que, pour tout $k < n$, $v\_k$ ait $k$ éléments. Alors $v\_{n+1} = v\_n \cup \\{v\_n\\} = \\{v\_0, \dots, v\_{n-1}, v\_n\\}$. De plus, $v\_n \notin v\_n$ : les éléments de $v\_n$ sont les $v\_k$ avec $k < n$, qui ont $k \neq n$ éléments et sont donc différents de $v\_n$. L'ensemble $v\_{n+1}$ a donc $n + 1$ éléments.

Enfin, deux entiers $n \neq m$ donnent des ensembles $v\_n$ et $v\_m$ qui n'ont pas le même nombre d'éléments, donc différents : $n \mapsto v\_n$ est injective. Elle est surjective sur $\mathcal{V}$ par définition de $\mathcal{V}$.
{% enddetails %}

Les entiers de von Neumann ont une propriété particulière : leurs éléments sont aussi des parties.

{% definition "Ensemble transitif" %}
Un ensemble $X$ est **_transitif_** si tout élément de $X$ est aussi une partie de $X$ : pour tout $x \in X$, on a $x \subseteq X$.
{% enddefinition %}

Par exemple $\\{\varnothing, \\{\varnothing\\}\\}$ est transitif : $\varnothing \subseteq X$ et $\\{\varnothing\\} \subseteq X$. En revanche $\\{\\{\varnothing\\}\\}$ ne l'est pas : son élément $\\{\varnothing\\}$ contient $\varnothing$, qui n'est pas un élément de $\\{\\{\varnothing\\}\\}$.

<span id="von-neumann-transitif"></span>

{% note "**Proposition**" %}
Pour tout $n \in \mathbb{N}$, l'ensemble $v\_n$ est transitif. En particulier, si $v\_m \in v\_n$ alors $v\_m \subseteq v\_n$.
{% endnote %}
{% details "preuve", "open" %}
Par récurrence sur $n$. L'ensemble $v\_0 = \varnothing$ est transitif puisqu'il n'a pas d'élément.

Supposons $v\_n$ transitif et soit $x \in v\_{n+1} = v\_n \cup \\{v\_n\\}$ :

- si $x \in v\_n$, alors $x \subseteq v\_n$ car $v\_n$ est transitif, et donc $x \subseteq v\_{n+1}$ puisque $v\_n \subseteq v\_{n+1}$,
- sinon $x = v\_n$, et $v\_n \subseteq v\_{n+1}$ par définition de $v\_{n+1}$.

Dans les deux cas $x \subseteq v\_{n+1}$ : $v\_{n+1}$ est transitif.
{% enddetails %}

Un ensemble $X$ est transitif si et seulement si $X \subseteq \mathcal{P}(X)$, puisque $x \subseteq X$ signifie $x \in \mathcal{P}(X)$. C'est ce que l'on a montré pour les [puissances itérées](../ensembles/#puissances-itérées) de l'ensemble vide : $\mathcal{P}^i(\varnothing) \subseteq \mathcal{P}^{i+1}(\varnothing)$ dit exactement que $\mathcal{P}^i(\varnothing)$ est transitif.

Cette construction a de bonnes propriétés : l'ordre des entiers se lit sur les ensembles ($m < n$ si et seulement si $v\_m \in v\_n$, si et seulement si $v\_m \subsetneq v\_n$) et l'ensemble $v\_n$ a $n$ éléments. Un ensemble fini a donc $n$ éléments s'il est en bijection avec $v\_n$ : c'est ainsi que l'on peut définir le nombre d'éléments d'un ensemble fini sans supposer les entiers connus.

{% info %}
Les trois premiers entiers de von Neumann sont les trois premières [puissances itérées](../ensembles/#puissances-itérées) de l'ensemble vide : $v\_0 = \varnothing$, $v\_1 = \mathcal{P}(\varnothing)$ et $v\_2 = \mathcal{P}^2(\varnothing)$. Mais $\mathcal{P}^3(\varnothing)$ a $4$ éléments alors que $v\_3$ en a $3$ : la suite des puissances itérées grandit trop vite pour représenter les entiers.
{% endinfo %}

### <span id="entiers-zermelo"></span>Construction de Zermelo

Une construction encore plus simple consiste à emballer l'entier précédent dans un ensemble :

{% definition "Entiers de Zermelo" %}
Les **_entiers de Zermelo_** sont les ensembles $z\_n$ définis par récurrence :

<div>
$$
z_0 \coloneqq \varnothing \qquad \text{et} \qquad z_{n+1} \coloneqq \{z_n\} \text{ pour tout } n \in \mathbb{N}
$$
</div>

{% enddefinition %}

On obtient $z\_0 = \varnothing$, $z\_1 = \\{\varnothing\\}$, $z\_2 = \\{\\{\varnothing\\}\\}$, $z\_3 = \\{\\{\\{\varnothing\\}\\}\\}$, _etc_.

{% note "**Proposition**" %}
La fonction $n \mapsto z\_n$ est une bijection de $\mathbb{N}$ dans l'ensemble $\mathcal{Z} \coloneqq \\{z\_n \mid n \in \mathbb{N}\\}$.
{% endnote %}
{% details "preuve", "open" %}
Elle est surjective sur $\mathcal{Z}$ par définition de $\mathcal{Z}$. Montrons par récurrence sur $n$ que $z\_n \neq z\_m$ pour tout $m \neq n$ :

- pour $n = 0$ : si $m \neq 0$, $z\_m = \\{z\_{m-1}\\}$ a un élément alors que $z\_0 = \varnothing$ n'en a pas,
- si la propriété est vraie pour $n$, soit $m \neq n + 1$. Si $m = 0$, on conclut comme ci-dessus. Sinon $z\_{n+1} = z\_m$ s'écrit $\\{z\_n\\} = \\{z\_{m-1}\\}$, donc $z\_n = z\_{m-1}$ et $m - 1 = n$ par hypothèse de récurrence, ce qui est exclu.

La fonction est donc injective.
{% enddetails %}

Ici, tous les entiers non nuls ont un seul élément : on ne peut pas lire le nombre d'éléments sur l'ensemble, mais seulement le nombre d'accolades.

### Tout reconstruire à partir de l'ensemble vide

Les ensembles $\mathcal{V}$ et $\mathcal{Z}$ sont différents, mais tous deux en bijection avec $\mathbb{N}$ : chacun est une représentation des entiers, et le choix de l'une ou de l'autre importe peu. Ce qui compte, c'est que l'on dispose d'un premier élément, d'un successeur et que tous les éléments soient obtenus à partir du premier en appliquant le successeur, sans jamais boucler : ce sont les [axiomes de Peano](/cours/misc/récurrence/#axiomes-peano).

On peut donc ne partir que de l'ensemble vide et tout reconstruire : les entiers comme ci-dessus, puis les entiers relatifs et les rationnels comme des couples d'entiers ([produit cartésien](../ensembles/#produit-cartésien)), puis les réels comme des suites ou des parties de rationnels. C'est le programme suivi par le groupe [Nicolas Bourbaki](https://fr.wikipedia.org/wiki/Nicolas_Bourbaki), qui a entrepris à partir de 1935 de refonder l'ensemble des mathématiques sur la seule théorie des ensembles. Bourbaki définit les entiers comme les nombres d'éléments (les cardinaux) des ensembles finis, en utilisant les bijections.


> TBD il suffit de supposer le rien pour avoir (le) tout.

## <span id="cardinalité"></span>Cardinalité

Les injections, surjections et bijections permettent de comparer la taille de deux ensembles, qu'ils soient finis ou infinis. C'est ce qui permettra de montrer qu'il existe des fonctions qu'aucun algorithme ne peut calculer : [il y a moins d'algorithmes que de fonctions](/cours/algorithmie/1-algorithme/bases-théoriques/calculabilité/#non-calculable).

### Ensembles finis

Pour un ensemble fini $E$, on note $|E|$ le nombre d'éléments de $E$, appelé **_cardinal_** de $E$. Pour deux ensembles finis $E$ et $F$ on a :

- s'il existe une injection de $E$ dans $F$, alors $|E| \leq |F|$ : c'est le [principe des tiroirs](https://fr.wikipedia.org/wiki/Principe_des_tiroirs), si l'on range plus de chaussettes que l'on a de tiroirs, un tiroir contient au moins deux chaussettes,
- s'il existe une surjection de $E$ dans $F$, alors $|E| \geq |F|$,
- il existe une bijection de $E$ dans $F$ si et seulement si $|E| = |F|$.

Compter les éléments d'un ensemble fini $E$, c'est d'ailleurs exactement construire une bijection entre $\\{1, \dots, n\\}$ et $E$ (on numérote les éléments) : on a alors $|E| = n$.

{% exercice %}
Montrez que si $E$ et $F$ sont finis et de même cardinal, une fonction $f: E \rightarrow F$ est injective si et seulement si elle est surjective. Montrez que c'est faux si $E = F = \mathbb{N}$.
{% endexercice %}
{% details "corrigé" %}
Notons $n = |E| = |F|$. L'image $f(E)$ a au plus $n$ éléments, et exactement $n$ éléments si et seulement si les images des $n$ éléments de $E$ sont deux à deux différentes, c'est-à-dire si $f$ est injective. Comme $f(E) \subseteq F$ et $|F| = n$, on a $f(E) = F$ si et seulement si $|f(E)| = n$. Donc $f$ est surjective si et seulement si elle est injective.

Sur $\mathbb{N}$, la fonction $x \mapsto x + 1$ est injective sans être surjective.
{% enddetails %}

### Ensembles infinis

On ne peut plus compter les éléments d'un ensemble infini, mais on peut toujours comparer deux ensembles à l'aide de fonctions. Les propriétés du cas fini deviennent des définitions :

{% definition "Comparaison de cardinaux" %}
Soient $E$ et $F$ deux ensembles :

- $E$ et $F$ ont **_même cardinal_**, noté $|E| = |F|$, s'il existe une bijection de $E$ dans $F$,
- le cardinal de $E$ est **_inférieur ou égal_** à celui de $F$, noté $|E| \leq |F|$, s'il existe une injection de $E$ dans $F$,
- le cardinal de $E$ est **_strictement inférieur_** à celui de $F$, noté $|E| < |F|$, si $|E| \leq |F|$ et $|E| \neq |F|$ : il existe une injection de $E$ dans $F$ mais aucune bijection.

{% enddefinition %}

Les propriétés des fonctions montrent que ces notations se comportent comme on l'attend : la composée de deux bijections (resp. injections) étant une bijection (resp. une injection), si $|E| = |F|$ et $|F| = |G|$ alors $|E| = |G|$, et si $|E| \leq |F|$ et $|F| \leq |G|$ alors $|E| \leq |G|$. Il est en revanche beaucoup moins évident que $|E| \leq |F|$ et $|F| \leq |E|$ impliquent $|E| = |F|$ : on dispose de deux injections, mais pas d'une bijection. C'est pourtant vrai, mais il faut le démontrer. On commence par un cas particulier :

{% note "**Proposition**" %}
S'il y a une injection d'un ensemble $E$ dans une partie $F$ de celui-ci, alors $E$ et $F$ sont en bijection.

{% endnote %}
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

Dont on déduit le célèbre théorème :

{% note "**Théorème (Cantor-Bernstein)**" %}
S'il y a une injection d'un ensemble $A$ dans un ensemble $B$ et une injection de $B$ dans $A$, alors $A$ et $B$ sont en bijection.
{% endnote %}
{% details "preuve" %}

Soit :

- $f$ une injection de $A$ vers $B$
- $g$ une injection de $B$ vers $A$

Donc $f \circ g$ est une injection de $B$ dans $f(A) \subseteq B$ : la proposition précédente montre qu'il existe une bijection $h$ de $B$ dans $f(A)$.

Comme $f$ est une bijection de $A$ dans son image $f(A)$, $h^{-1} \circ f$ est une bijection de $A$ vers $B$ ce qui conclut la preuve.

{% enddetails %}
{% info %}
[Référence](https://fr.wikipedia.org/wiki/Th%C3%A9or%C3%A8me_de_Cantor-Bernstein#Premi%C3%A8re_d%C3%A9monstration)
{% endinfo %}

Ce théorème est très pratique car il est souvent bien plus facile de trouver deux injections qu'une bijection.

{% attention %}
L'intuition des ensembles finis est trompeuse pour les ensembles infinis. Un ensemble infini peut avoir le même cardinal qu'une de ses parties strictes : $n \mapsto 2n$ est une bijection de $\mathbb{N}$ dans l'ensemble des entiers pairs, il y a donc « autant » d'entiers pairs que d'entiers.

C'est même une caractérisation : un ensemble est infini si et seulement s'il est en bijection avec une de ses parties strictes.
{% endattention %}

{% exercice %}
Montrez que les intervalles $[0, 1]$ et $]0, 1[$ ont même cardinal.
{% endexercice %}
{% details "corrigé" %}
L'identité est une injection de $]0, 1[$ dans $[0, 1]$, et $x \mapsto \frac{x + 1}{3}$ est une injection de $[0, 1]$ dans $[\frac{1}{3}, \frac{2}{3}] \subseteq ]0, 1[$. Le théorème de Cantor-Bernstein permet de conclure.
{% enddetails %}

### <span id="dénombrable"></span>Ensembles dénombrables

Le plus petit des infinis est celui des entiers :

{% definition "Ensemble dénombrable" %}
Un ensemble est **_dénombrable_** s'il est en bijection avec $\mathbb{N}$. On note $\aleph\_0 \coloneqq |\mathbb{N}|$ son cardinal.

Un ensemble est **_au plus dénombrable_** s'il est fini ou dénombrable, c'est-à-dire s'il existe une injection de cet ensemble dans $\mathbb{N}$.
{% enddefinition %}

Un ensemble $E$ est dénombrable si l'on peut numéroter ses éléments $e\_0, e\_1, \dots, e\_n, \dots$ de sorte que chaque élément ait un unique numéro : la bijection est $n \mapsto e\_n$.

{% note "**Proposition**" %}
Toute partie infinie $A$ de $\mathbb{N}$ est dénombrable.
{% endnote %}
{% details "preuve", "open" %}
On numérote les éléments de $A$ dans l'ordre croissant : $a\_0$ est le plus petit élément de $A$, puis, pour tout $n$, $a\_{n+1}$ est le plus petit élément de $A \backslash \\{a\_0, \dots, a\_n\\}$, qui existe car cet ensemble est une partie non vide de $\mathbb{N}$ (puisque $A$ est infini).

La fonction $n \mapsto a\_n$ est injective puisque $a\_0 < a\_1 < \dots$. Elle est surjective : si $x \in A$, il n'y a qu'un nombre fini d'éléments de $A$ plus petits que $x$, disons $k$, et on montre par récurrence que $a\_k = x$.
{% enddetails %}

On en déduit qu'un ensemble au plus dénombrable et infini est dénombrable : s'il existe une injection $f$ de $E$ dans $\mathbb{N}$ et que $E$ est infini, $E$ est en bijection avec la partie infinie $f(E)$ de $\mathbb{N}$, elle-même en bijection avec $\mathbb{N}$. Il n'y a donc pas d'infini « entre » le fini et le dénombrable.

Beaucoup d'ensembles infinis utilisés en informatique sont dénombrables :

- $\mathbb{Z}$ (voir l'exercice ci-dessous),
- $\mathbb{N} \times \mathbb{N}$, et plus généralement $\mathbb{N}^k$ pour tout $k \geq 1$ (voir l'[exercice sur la bijection $c$](#exercice-couples)),
- $\mathbb{Q}$, puisqu'une fraction irréductible est un couple d'entiers (le signe pouvant être codé dans le premier),
- l'ensemble $\mathcal{A}^\star$ des mots sur un alphabet $\mathcal{A}$, et donc l'ensemble des programmes, qui sont des mots.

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

{% exercice %}
Montrez que l'ensemble $\\{0, 1\\}^\star$ des mots binaires est dénombrable.
{% endexercice %}
{% details "corrigé" %}
On range les mots par longueur croissante puis, à longueur égale, dans l'ordre du dictionnaire : $\varepsilon$, $0$, $1$, $00$, $01$, $10$, $11$, $000$, _etc_. Comme il n'y a que $2^n$ mots de longueur $n$, chaque mot apparaît à une position finie et cette numérotation est une bijection entre $\mathbb{N}$ et $\\{0, 1\\}^\star$.

On peut aussi remarquer que le mot $w$ est à la position $n$ si et seulement si l'écriture binaire de $n + 1$ est $1w$.
{% enddetails %}

### <span id="non-dénombrable"></span>Au-delà du dénombrable

Tous les ensembles infinis ne sont pas dénombrables. L'outil pour le démontrer est l'**_argument diagonal_**, que l'on doit au mathématicien allemand [Georg Cantor](https://fr.wikipedia.org/wiki/Georg_Cantor). On le présente d'abord sur les suites de bits, où il est le plus simple, puis sur les réels et enfin dans sa version la plus générale.

#### <span id="diagonale-suites"></span>Suites infinies de bits

{% note "**Théorème (diagonale de Cantor)**" %}
L'ensemble $\\{0, 1\\}^\mathbb{N}$ des suites infinies de bits n'est pas dénombrable.
{% endnote %}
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

Comme les suites de bits [correspondent aux parties de $\mathbb{N}$](../ensembles/#suites), on en déduit que $\mathcal{P}(\mathbb{N})$ n'est pas dénombrable non plus.

<span id="diagonale-fonctions"></span>

Le même argument montre qu'il y a strictement plus de fonctions de $\mathbb{N}$ dans $\mathbb{N}$ que d'entiers :

{% note "**Proposition**" %}
L'ensemble $\mathbb{N}^\mathbb{N}$ des fonctions de $\mathbb{N}$ dans $\mathbb{N}$ n'est pas dénombrable.
{% endnote %}
{% details "preuve", "open" %}
Les fonctions constantes $x \mapsto k$, pour $k \in \mathbb{N}$, sont deux à deux différentes : il y a au moins autant de fonctions de $\mathbb{N}$ dans $\mathbb{N}$ que d'entiers. Supposons qu'il y en ait autant : on peut alors numéroter toutes ces fonctions $f\_0, f\_1, \dots, f\_n, \dots$ et construire la fonction :

<div>
$$
\begin{array}{rcl}
g: \mathbb{N} & \rightarrow & \mathbb{N}\\
i & \mapsto & f_i(i) + 1
\end{array}
$$
</div>

On a [vu](#ensemble-fonctions) que $g$ est différente de chaque $f\_i$ puisque $g(i) \neq f\_i(i)$ : $g$ n'apparaît pas dans la numérotation, ce qui est impossible.
{% enddetails %}

#### <span id="diagonale-réels"></span>Nombres réels

{% note "**Théorème**" %}
Il existe strictement plus de réels dans l'intervalle $[0, 1]$ que d'entiers.
{% endnote %}
{% details "preuve", "open" %}
Comme $\mathbb{N}$ est infini et que $n \mapsto \frac{1}{n + 1}$ est une injection de $\mathbb{N}$ dans $[0, 1]$, il suffit de montrer qu'il n'existe pas de bijection entre les deux ensembles.

On utilise le développement décimal des réels. Un réel peut en avoir deux, comme $0.1000\dots = 0.0999\dots$, mais un réel dont le développement ne contient ni $0$ ni $9$ n'en a qu'un ([référence](https://fr.wikipedia.org/wiki/D%C3%A9veloppement_d%C3%A9cimal#Cas_des_nombres_r%C3%A9els)).

Supposons qu'il existe une bijection entre $\mathbb{N}$ et $[0, 1]$ : on peut alors numéroter tous les réels de $[0, 1]$, $r\_0, r\_1, r\_2, \dots$, et écrire leur développement décimal :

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

On construit le réel $r \coloneqq 0.c\_1 c\_2 c\_3 \dots$ dont la $i$ème décimale vaut $c\_i \coloneqq 5$ si $r\_{i-1, i} \neq 5$ et $c\_i \coloneqq 4$ sinon. Le réel $r$ est dans $[0, 1]$ et son développement ne contient ni $0$ ni $9$ : c'est son unique développement décimal. Il diffère de celui de $r\_{i-1}$ à la $i$ème décimale, donc $r \neq r\_{i-1}$ pour tout $i \geq 1$. C'est une contradiction : $r$ devrait apparaître dans la numérotation.
{% enddetails %}

Comme $[0, 1] \subseteq \mathbb{R}$, l'ensemble $\mathbb{R}$ n'est pas dénombrable non plus.

#### <span id="théorème-cantor"></span>Version générale

Les preuves précédentes construisent toutes un objet qui diffère de chaque élément de la numérotation « sur la diagonale ». En voici la version la plus générale, qui porte sur l'[ensemble des parties](../ensembles/#parties) $\mathcal{P}(E)$ d'un ensemble $E$ quelconque :

{% note "**Théorème (Cantor)**" %}
Pour tout ensemble $E$, il n'existe pas de surjection de $E$ dans $\mathcal{P}(E)$. En particulier, $|E| < |\mathcal{P}(E)|$.
{% endnote %}
{% details "preuve", "open" %}
Soit $f: E \rightarrow \mathcal{P}(E)$ une fonction quelconque. On considère la partie :

<div>
$$
D \coloneqq \{ x \in E \mid x \notin f(x) \}
$$
</div>

Supposons qu'il existe $d \in E$ tel que $f(d) = D$. Alors :

- si $d \in D$, par définition de $D$ on a $d \notin f(d) = D$, ce qui est impossible,
- si $d \notin D$, alors $d \notin f(d)$ et donc $d \in D$ par définition de $D$, ce qui est impossible aussi.

$D$ n'a donc pas d'antécédent par $f$, qui n'est pas surjective. Une bijection étant surjective, $|E| \neq |\mathcal{P}(E)|$. Enfin, $x \mapsto \\{x\\}$ est une injection de $E$ dans $\mathcal{P}(E)$, donc $|E| \leq |\mathcal{P}(E)|$.
{% enddetails %}

La partie $D$ diffère de chaque $f(x)$ sur l'élément $x$ lui-même. Avec $E = \mathbb{N}$ et en codant chaque partie par sa suite de bits, c'est exactement la [preuve sur les suites de bits](#diagonale-suites) : $D$ correspond à la suite $v$ obtenue en changeant la diagonale. Ce même argument sert en informatique à démontrer qu'il existe des problèmes qu'aucun algorithme ne peut résoudre, comme le [problème de l'arrêt](/cours/algorithmie/1-algorithme/bases-théoriques/arrêt-rice/).

On en déduit qu'il existe une infinité d'infinis différents : $|\mathbb{N}| < |\mathcal{P}(\mathbb{N})| < |\mathcal{P}(\mathcal{P}(\mathbb{N}))| < \dots$

{% exercice %}
Montrez que $\mathbb{R}$ et $\mathcal{P}(\mathbb{N})$ ont même cardinal.
{% endexercice %}
{% details "corrigé" %}
On utilise le théorème de Cantor-Bernstein, et le fait que $\mathcal{P}(\mathbb{N})$ et $\\{0, 1\\}^\mathbb{N}$ ont même cardinal :

- $\mathbb{R}$ s'injecte dans $\mathcal{P}(\mathbb{Q})$ par $x \mapsto \\{ q \in \mathbb{Q} \mid q < x \\}$ (deux réels différents sont séparés par un rationnel), et $\mathcal{P}(\mathbb{Q})$ est en bijection avec $\mathcal{P}(\mathbb{N})$ puisque $\mathbb{Q}$ est dénombrable,
- $\\{0, 1\\}^\mathbb{N}$ s'injecte dans $\mathbb{R}$ en associant à la suite $(u\_n)\_{n \in \mathbb{N}}$ le réel dont le développement décimal est $0.u\_0 u\_1 u\_2 \dots$ : ce développement ne contient que des $0$ et des $1$ et ne finit donc pas par une infinité de $9$, il est l'unique développement décimal de ce réel.

{% enddetails %}

On note $2^{\aleph\_0} \coloneqq |\mathcal{P}(\mathbb{N})| = |\mathbb{R}|$ le cardinal du continu. Savoir s'il existe un ensemble de cardinal strictement compris entre $\aleph\_0$ et $2^{\aleph\_0}$ est l'[hypothèse du continu](https://fr.wikipedia.org/wiki/Hypoth%C3%A8se_du_continu) : Gödel (1938) puis Cohen (1963) ont montré qu'elle ne pouvait être ni démontrée ni réfutée avec les axiomes usuels des mathématiques.

{% retenir %}

- $|E| \leq |F|$ s'il existe une injection de $E$ dans $F$, et $|E| = |F|$ s'il existe une bijection,
- les ensembles finis, les mots, $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{Q}$ sont au plus dénombrables,
- $\\{0, 1\\}^\mathbb{N}$, $\mathcal{P}(\mathbb{N})$, $\mathbb{R}$ et l'ensemble $\mathbb{N}^\mathbb{N}$ des fonctions de $\mathbb{N}$ dans $\mathbb{N}$ ne sont pas dénombrables : on le démontre par l'argument diagonal de Cantor.

{% endretenir %}



## tbd a recaser 

Une suite finie $(u\_1, \dots, u\_n)$ est un $n$-uplet, c'est-à-dire un élément de $E^n$. Les mots sont donc les suites finies de lettres, et $\\{0, 1\\}^\star$ (suites finies de bits) est très différent de $\\{0, 1\\}^\mathbb{N}$ (suites infinies de bits) : lk'un dénombrable, l'autre non.