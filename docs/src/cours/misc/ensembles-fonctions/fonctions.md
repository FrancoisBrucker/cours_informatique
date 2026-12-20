---
layout: layout/post.njk
title: "Fonctions"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---


La plupart de ces notions devraient être connues. On rappelle juste toutes les notions qui nous seront utiles dans les différents cours.

{% definition "Fonction" %}
Une **_fonction_** $f: E \rightarrow F$ associe à **chaque** élément $x$ de $E$ un **unique** élément de $F$, noté $f(x)$ :

- $E$ est l'**_ensemble de départ_** de $f$,
- $F$ est l'**_ensemble d'arrivée_** de $f$,
- $f(x)$ est l'**_image_** de $x$ par $f$, et $x$ est un **_antécédent_** de $f(x)$.

{% enddefinition %}
{% info %}
Lorsque ce sera clair, on se passera de définir les ensembles de départ et d'arrivée et on écrira directement ce que fait la fonction : $f: x \mapsto f(x)$. Par exemple $x \mapsto 2x$ pour des entiers.
{% endinfo %}

<span id="égalité-fonctions"></span>Une fonction est entièrement déterminée par ses ensembles de départ et d'arrivée et par la valeur qu'elle prend en chaque point.  Deux fonctions $f, g: E \rightarrow F$ sont **égales** si $f(x) = g(x)$ pour tout $x \in E$. Elles sont donc **différentes** dès qu'il existe un $x \in E$ tel que $f(x) \neq g(x)$.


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

<span id="ensemble-fonctions"></span>Enfin, une [suite](../ensembles/#suites) $(u\_i)\_{i \in \mathbb{N}}$ d'éléments de $E$ est exactement la fonction $i \mapsto u\_i$ de $\mathbb{N}$ dans $E$.


Une fonction est un objet mathématique comme un autre, on peut donc considérer des ensembles de fonctions :

{% definition "Ensemble des fonctions" %}
On note $F^E$ l'ensemble de toutes les fonctions de $E$ dans $F$.
{% enddefinition %}
{% info %}
La notation vient du cas fini : si $E$ a $n$ éléments et $F$ en a $m$, il y a $m$ choix pour l'image de chacun des $n$ éléments de $E$, donc $m^n$ fonctions de $E$ dans $F$.
{% endinfo %}

<span id="fonction-caractéristique"></span>Une fonction très utile, que l'on retrouvera souvent, permet de représenter une partie d'un ensemble par une fonction à valeurs dans $\\{0, 1\\}$ :

{% definition "Fonction caractéristique" %}
Soit $A \subseteq E$. La **_fonction caractéristique_** de $A$ est la fonction $\chi\_A: E \rightarrow \\{0, 1\\}$ définie par $\chi\_A(x) \coloneqq 1$ si $x \in A$ et $\chi\_A(x) \coloneqq 0$ sinon.
{% enddefinition %}


Utilisons là pour créer des fonctions :
<span id="exercice-fonction-caractéristique"></span>

{% exercice %}
Pour $E = \\{a, b, c\\}$, donnez les fonctions caractéristiques $\chi\_\varnothing$, $\chi\_{\\{a, c\\}}$ et $\chi\_E$.
{% endexercice %}
{% details "corrigé" %}

- $\chi\_\varnothing$ est la fonction constante égale à $0$ : $a \mapsto 0$, $b \mapsto 0$, $c \mapsto 0$,
- $\chi\_{\\{a, c\\}}$ est la fonction $a \mapsto 1$, $b \mapsto 0$, $c \mapsto 1$,
- $\chi\_E$ est la fonction constante égale à $1$ : $a \mapsto 1$, $b \mapsto 1$, $c \mapsto 1$.

{% enddetails %}
{% exercice %}
Soit $E$ un ensemble. Montrez que l'on définit une fonction $\Phi: \mathcal{P}(E) \rightarrow \\{0, 1\\}^E$ en associant à toute partie $A \subseteq E$ sa fonction caractéristique : $\Phi(A) \coloneqq \chi\_A$.


{% endexercice %}
{% details "corrigé" %}
Pour toute partie $A \subseteq E$, la fonction caractéristique $\chi\_A$ est une fonction de $E$ dans $\\{0, 1\\}$, c'est-à-dire un élément de $\\{0, 1\\}^E$, et elle est entièrement déterminée par $A$. On associe donc à chaque élément de $\mathcal{P}(E)$ un unique élément de $\\{0, 1\\}^E$ : $\Phi$ est bien une fonction.

{% enddetails %}

## <span id="image-réciproque"></span>Image et image réciproque de fonctions

{% definition "Image et image réciproque" %}
Soit $f: E \rightarrow F$ une fonction.

- l'**_image_** d'une partie $A \subseteq E$ est l'ensemble $f(A) \coloneqq \\{ f(x) \mid x \in A \\} \subseteq F$,
- l'**_image réciproque_** d'une partie $B \subseteq F$ est l'ensemble $f^{-1}(B) \coloneqq \\{ x \in E \mid f(x) \in B \\} \subseteq E$ (cet ensemble peut être vide).

L'ensemble $f(E)$ est appelé **_image de $f$_**. Il est inclus dans l'ensemble d'arrivée $F$ mais ne lui est pas forcément égal : l'image de $x \mapsto 2x$ de $\mathbb{N}$ dans $\mathbb{N}$ est l'ensemble des entiers pairs.

{% enddefinition %}
{% definition %}
Si $f: E \rightarrow F$ et $A \subseteq E$, la **_restriction_** de $f$ à $A$ est la fonction $f\_{|A}: A \rightarrow F$ telle que $f\_{|A}(x) \coloneqq f(x)$ pour tout $x \in A$.
{% enddefinition %}

On peut composer les fonctions et utiliser l'espace d'arrivée de l'une comme départ de l'autre :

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

{% exercice %}
Montrez que la composition est associative : si $f: E \rightarrow F$, $g: F \rightarrow G$ et $h: G \rightarrow H$, alors $h \circ (g \circ f) = (h \circ g) \circ f$.
{% endexercice %}
{% details "corrigé" %}
Les deux fonctions vont de $E$ dans $H$ et, pour tout $x \in E$ :

- $(h \circ (g \circ f))(x) = h((g \circ f)(x)) = h(g(f(x)))$,
- $((h \circ g) \circ f)(x) = (h \circ g)(f(x)) = h(g(f(x)))$.

Elles prennent la même valeur en tout point : elles sont égales.

{% enddetails %}

On note $\text{id}\_E: x \mapsto x$ la fonction **_identité_** de $E$ dans $E$.

{% proposition %}
La fonction identité est l'élément neutre de la composition : pour toute fonction $f: E \rightarrow F$, on a $f \circ \text{id}\_E = \text{id}\_F \circ f = f$.
{% endproposition %}
{% details "preuve", "open" %}
Les trois fonctions vont de $E$ dans $F$ et, pour tout $x \in E$ : $(f \circ \text{id}\_E)(x) = f(\text{id}\_E(x)) = f(x)$ et $(\text{id}\_F \circ f)(x) = \text{id}\_F(f(x)) = f(x)$.
{% enddetails %}


On peut aussi faire le contraire et restreindre la fonction à une partie de son ensemble de départ :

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

{% exercice %}
Soient $f: E \rightarrow F$ et $g: F \rightarrow G$. Montrez que si $g \circ f$ est injective, alors $f$ est injective,

{% endexercice %}
{% details "corrigé" %}

Si $f(x) = f(x')$ alors $g(f(x)) = g(f(x'))$ et donc $x = x'$ par injectivité de $g \circ f$.
{% enddetails %}

<span id="exercice-composée-injections"></span>

{% exercice %}
Montrez que la composée de deux injections est une injection.
{% endexercice %}
{% details "corrigé" %}
Soient $f: E \rightarrow F$ et $g: F \rightarrow G$.

Si $f$ et $g$ sont injectives et $g(f(x)) = g(f(x'))$, alors $f(x) = f(x')$ par injectivité de $g$, puis $x = x'$ par injectivité de $f$.
{% enddetails %}

<span id="exercice-caractéristique-injection"></span>

{% exercice %}
Montrez que la fonction $\Phi: A \mapsto \chi\_A$ de $\mathcal{P}(E)$ dans $\\{0, 1\\}^E$, définie dans l'[exercice sur la fonction caractéristique](#exercice-fonction-caractéristique), est injective.
{% endexercice %}
{% details "corrigé" %}
Soient $A$ et $A'$ deux parties différentes de $E$. Il existe alors un élément $x$ qui appartient à l'une sans appartenir à l'autre, par exemple $x \in A$ et $x \notin A'$ (sinon, on échange $A$ et $A'$). On a alors $\chi\_A(x) = 1 \neq 0 = \chi\_{A'}(x)$ : les fonctions $\chi\_A$ et $\chi\_{A'}$ sont [différentes](#égalité-fonctions), donc $\Phi(A) \neq \Phi(A')$.
{% enddetails %}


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

{% info %}
Toute fonction est surjective sur son image : si l'on restreint l'ensemble d'arrivée de $f: E \rightarrow F$ à $f(E)$, la fonction $f: E \rightarrow f(E)$ obtenue est surjective, puisque tout élément de $f(E)$ s'écrit $f(x)$ avec $x \in E$. Par exemple, $x \mapsto 2x$ n'est pas surjective de $\mathbb{N}$ dans $\mathbb{N}$, mais elle l'est de $\mathbb{N}$ dans l'ensemble des entiers pairs.
{% endinfo %}

{% exercice %}
Soient $f: E \rightarrow F$ et $g: F \rightarrow G$. Montrez que si $g \circ f$ est surjective, alors $g$ est surjective.
{% endexercice %}
{% details "corrigé" %}

Soit $z \in G$. Il existe $x \in E$ tel que $g(f(x)) = z$ : $f(x)$ est un antécédent de $z$ par $g$.

{% enddetails %}

{% exercice %}
Montrez que la composée de deux surjections est une surjection. 
{% endexercice %}
{% details "corrigé" %}
Soient $f: E \rightarrow F$ et $g: F \rightarrow G$.

Si $f$ et $g$ sont surjectives et $z \in G$, il existe $y \in F$ tel que $g(y) = z$ puis $x \in E$ tel que $f(x) = y$, donc $g(f(x)) = z$.

{% enddetails %}

<span id="exercice-caractéristique-surjection"></span>

{% exercice %}
Montrez que la fonction $\Phi: A \mapsto \chi\_A$ de $\mathcal{P}(E)$ dans $\\{0, 1\\}^E$, définie dans l'[exercice sur la fonction caractéristique](#exercice-fonction-caractéristique), est surjective.
{% endexercice %}
{% details "corrigé" %}
Soit $g: E \rightarrow \\{0, 1\\}$. On considère son [image réciproque](#image-réciproque) $A \coloneqq g^{-1}(\\{1\\}) = \\{x \in E \mid g(x) = 1\\}$, qui est une partie de $E$. Pour tout $x \in E$ :

<div>
$$
\chi_A(x) = 1 \iff x \in A \iff g(x) = 1
$$
</div>

Comme $\chi\_A$ et $g$ ne prennent que les valeurs $0$ et $1$, on a $\chi\_A(x) = g(x)$ pour tout $x \in E$, donc $\Phi(A) = \chi\_A = g$ : $g$ a un antécédent par $\Phi$.
{% enddetails %}


## <span id="bijection"></span>Bijections

{% definition "Bijection" %}
Une fonction $f: E \rightarrow F$ est une **_bijection_** (on dit aussi qu'elle est **_bijective_**) si elle est à la fois injective et surjective : tout élément de $F$ a **exactement** un antécédent.
{% enddefinition %}

{% proposition %}
Une fonction $f: E \rightarrow F$ est une bijection si et seulement s'il existe une fonction $g: F \rightarrow E$ telle que $g \circ f = \text{id}\_E$ et $f \circ g = \text{id}\_F$.

Cette fonction $g$ est alors unique, on l'appelle la **_réciproque_** de $f$ et on la note $f^{-1}$.
{% endproposition %}
{% details "preuve", "open" %}
Si $f$ est une bijection, on définit $g(y)$ comme l'unique antécédent de $y$ par $f$. Par construction $f(g(y)) = y$ pour tout $y \in F$ et, comme $x$ est l'unique antécédent de $f(x)$, $g(f(x)) = x$ pour tout $x \in E$.

Réciproquement, supposons qu'un tel $g$ existe :

- $f$ est injective : si $f(x) = f(x')$ alors $x = g(f(x)) = g(f(x')) = x'$,
- $f$ est surjective : tout $y \in F$ s'écrit $y = f(g(y))$, il a donc $g(y)$ pour antécédent.

Enfin, si $g$ et $g'$ conviennent toutes les deux, alors $g = g \circ \text{id}\_F = g \circ (f \circ g') = (g \circ f) \circ g' = \text{id}\_E \circ g' = g'$.
{% enddetails %}

{% attention %}
La notation $f^{-1}$ désigne deux choses différentes :

- l'[image réciproque](#image-réciproque) $f^{-1}(B)$ d'une partie $B \subseteq F$ est une **partie** de $E$, définie pour **toute** fonction $f$,
- la réciproque $f^{-1}: F \rightarrow E$ est une **fonction**, qui n'existe que si $f$ est une bijection.

Par exemple, pour $f: x \mapsto x^2$ de $\mathbb{Z}$ dans $\mathbb{Z}$, l'image réciproque $f^{-1}(\\{4\\}) = \\{-2, 2\\}$ existe, mais la fonction $f^{-1}$ n'existe pas. Lorsque $f$ est une bijection, les deux notations sont cohérentes : l'image réciproque $f^{-1}(B)$ est égale à l'image de $B$ par la fonction réciproque $f^{-1}$.
{% endattention %}

Toute injection $f: E \rightarrow F$ devient une bijection de $E$ sur son image $f(E)$ lorsque l'on restreint son ensemble d'arrivée à $f(E)$. On peut donc toujours « décoder » un élément de $f(E)$ en utilisant la réciproque de cette bijection.


{% exercice %}
Donnez un exemple où $g \circ f$ est une bijection mais où ni $f$ ni $g$ ne sont des bijections.
{% endexercice %}
{% details "corrigé" %}
Avec $f: x \mapsto x + 1$ et $g: x \mapsto \max(x - 1, 0)$ de $\mathbb{N}$ dans $\mathbb{N}$, on a $g \circ f = \text{id}\_\mathbb{N}$ qui est une bijection, alors que $f$ n'est pas surjective et que $g$ n'est pas injective ($g(0) = g(1) = 0$).
{% enddetails %}

<span id="exercice-composée-bijections"></span>

{% exercice %}
Montrez que la composée de deux bijections est une bijection et que $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$.
{% endexercice %}
{% details "corrigé" %}
Une bijection étant injective et surjective, la composée de deux bijections est une bijection. Enfin $(f^{-1} \circ g^{-1}) \circ (g \circ f) = f^{-1} \circ (g^{-1} \circ g) \circ f = f^{-1} \circ f = \text{id}\_E$ et, de même, $(g \circ f) \circ (f^{-1} \circ g^{-1}) = \text{id}\_G$ : la proposition précédente montre que $f^{-1} \circ g^{-1}$ est la réciproque de $g \circ f$.
{% enddetails %}

<span id="exercice-caractéristique-bijection"></span>

{% exercice %}
Montrez que la fonction $\Phi: A \mapsto \chi\_A$ de $\mathcal{P}(E)$ dans $\\{0, 1\\}^E$ est une bijection, et donnez sa réciproque.
{% endexercice %}
{% details "corrigé" %}
On a montré que $\Phi$ est [injective](#exercice-caractéristique-injection) et [surjective](#exercice-caractéristique-surjection) : c'est une bijection.

Sa réciproque est $\Phi^{-1}: g \mapsto g^{-1}(\\{1\\})$. En effet, l'exercice sur la surjectivité montre que $\Phi(g^{-1}(\\{1\\})) = g$ pour tout $g \in \\{0, 1\\}^E$, et pour toute partie $A$ on a $\chi\_A^{-1}(\\{1\\}) = \\{x \in E \mid \chi\_A(x) = 1\\} = A$. La [caractérisation des bijections](#bijection) permet de conclure.

On remarque les deux usages de la notation $^{-1}$ : $\Phi^{-1}$ est la fonction réciproque de la bijection $\Phi$, alors que $g^{-1}(\\{1\\})$ est l'image réciproque d'une partie par une fonction $g$ quelconque.
{% enddetails %}

Il peut se passer des choses "bizarres" avec les bijections lorsque les ensembles sont infinis. Par exemple :

<span id="exercice-pairs-impairs"></span>

{% exercice %}
Montrez que l'ensemble des entiers pairs $\\{2n \mid n \in \mathbb{N}\\}$ est en bijection avec l'ensemble des entiers impairs $\\{2n + 1 \mid n \in \mathbb{N}\\}$, lui même en bijection avec l'ensemble des entiers $\mathbb{N}$.
{% endexercice %}
{% details "corrigé" %}

On note $P \coloneqq \\{2n \mid n \in \mathbb{N}\\}$ et $I \coloneqq \\{2n + 1 \mid n \in \mathbb{N}\\}$.

- La fonction $f: P \rightarrow I$ définie par $f(x) \coloneqq x + 1$ est bien à valeurs dans $I$, puisque $2n + 1$ est impair. La fonction $g: I \rightarrow P$ définie par $g(y) \coloneqq y - 1$ est bien à valeurs dans $P$, puisque $(2n + 1) - 1 = 2n$. On a $g(f(x)) = x$ pour tout $x \in P$ et $f(g(y)) = y$ pour tout $y \in I$ : $f$ est une [bijection](#bijection) de réciproque $g$.
- La fonction $h: \mathbb{N} \rightarrow I$ définie par $h(n) \coloneqq 2n + 1$ a pour réciproque $y \mapsto \frac{y - 1}{2}$, qui est bien à valeurs dans $\mathbb{N}$ puisque tout $y \in I$ s'écrit $2n + 1$ : $h$ est une bijection, et $I$ est en bijection avec $\mathbb{N}$.

Enfin, la composée $h^{-1} \circ f$ est une bijection de $P$ dans $\mathbb{N}$ (voir l'[exercice sur la composée de deux bijections](#exercice-composée-bijections)) : il y a « autant » d'entiers pairs que d'entiers impairs, et autant que d'entiers.

{% enddetails %}

## <span id="opérations"></span>Fonctions et opérations

Les opérations usuelles sont des fonctions comme les autres. L'addition des entiers associe à deux entiers un troisième, leur somme : c'est une fonction de $\mathbb{N} \times \mathbb{N}$ dans $\mathbb{N}$.

{% definition "Opération" %}
Une **_opération_** (ou **_loi interne_**) sur un ensemble $E$ est une fonction $\star: E \times E \rightarrow E$. On note $x \star y$ plutôt que $\star((x, y))$ l'image du couple $(x, y)$.
{% enddefinition %}

Dans la partie sur les ensembles, on a [construit](../ensembles/#ensembles-connus) $\mathbb{N}$, puis $\mathbb{Z}$, $\mathbb{Q}$ et $\mathbb{R}$, chacun à partir du précédent. On peut construire leurs opérations de la même manière, en définissant celle d'un ensemble à partir de celle de l'ensemble précédent. Voyons-le pour l'addition et la multiplication.

{% retenir %}
Chaque opération sera une fonction définie à partir de l'opération de l'ensemble précédent :

<div>
$$
\underbrace{s}_{\text{von Neumann}} \longrightarrow +_{\mathbb{N}} \longrightarrow +_{\mathbb{Z}} \longrightarrow +_{\mathbb{Q}} \longrightarrow +_{\mathbb{R}}
$$
</div>

Tout reposera finalement sur le successeur $s(n) = n \cup \\{n\\}$ d'un entier, c'est-à-dire sur l'ensemble vide et les règles de construction des ensembles.
{% endretenir %}

### <span id="opérations-N"></span>Opérations sur $\mathbb{N}$

Avec les [entiers de von Neumann](../ensembles/#entiers-von-neumann), le seul outil de départ est le **_successeur_** $s: \mathbb{N} \rightarrow \mathbb{N}$, défini par $s(n) \coloneqq n \cup \\{n\\}$ : c'est l'entier qui suit $n$. L'addition $+: \mathbb{N} \times \mathbb{N} \rightarrow \mathbb{N}$ se définit alors par récurrence sur le second argument :

<div>
$$
\begin{array}{rcl}
a + 0 & \coloneqq & a\\
a + s(b) & \coloneqq & s(a + b)
\end{array}
$$
</div>

Ajouter $b + 1$, c'est ajouter $b$ puis passer au suivant. Par exemple, comme $1 = s(0)$ et $2 = s(1)$ :

<div>
$$
2 + 2 = 2 + s(1) = s(2 + 1) = s(2 + s(0)) = s(s(2 + 0)) = s(s(2)) = s(3) = 4
$$
</div>

La multiplication $\cdot: \mathbb{N} \times \mathbb{N} \rightarrow \mathbb{N}$ se définit de la même façon à partir de l'addition : multiplier par $b + 1$, c'est multiplier par $b$ puis ajouter une fois de plus $a$.

<div>
$$
\begin{array}{rcl}
a \cdot 0 & \coloneqq & 0\\
a \cdot s(b) & \coloneqq & a \cdot b + a
\end{array}
$$
</div>

Par exemple $2 \cdot 2 = 2 \cdot s(1) = 2 \cdot 1 + 2 = (2 \cdot 0 + 2) + 2 = (0 + 2) + 2 = 4$.

### <span id="opérations-Z"></span>Opérations sur $\mathbb{Z}$

Un entier relatif est une [classe de couples](../ensembles/#relatifs-classes) $[(a, b)]$ d'entiers naturels, le couple $(a, b)$ représentant la différence $a - b$. Comme $(a - b) + (c - d) = (a + c) - (b + d)$ et $(a - b) \cdot (c - d) = (a \cdot c + b \cdot d) - (a \cdot d + b \cdot c)$, on pose :

<div>
$$
\begin{array}{rcl}
[(a, b)] + [(c, d)] & \coloneqq & [(a + c, b + d)]\\
{[(a, b)]} \cdot [(c, d)] & \coloneqq & [(a \cdot c + b \cdot d, a \cdot d + b \cdot c)]
\end{array}
$$
</div>

Les membres de droite n'utilisent que l'addition et la multiplication **sur $\mathbb{N}$**, déjà définies. L'opposé de $[(a, b)]$ est $[(b, a)]$ : on a bien $[(a, b)] + [(b, a)] = [(a + b, a + b)] = [(0, 0)] = 0$.

Il faut cependant vérifier que le résultat ne dépend pas des couples choisis pour représenter chaque classe :

{% exercice %}
Montrez que l'addition des entiers relatifs ne dépend pas des couples choisis : si $(a, b) \sim (a', b')$, alors $[(a, b)] + [(c, d)] = [(a', b')] + [(c, d)]$.
{% endexercice %}
{% details "corrigé" %}
Il faut montrer que $(a + c, b + d) \sim (a' + c, b' + d)$, c'est-à-dire $(a + c) + (b' + d) = (a' + c) + (b + d)$. Après avoir retiré $c + d$ des deux côtés, c'est exactement l'hypothèse $a + b' = a' + b$.
{% enddetails %}

### <span id="opérations-Q"></span>Opérations sur $\mathbb{Q}$

Un rationnel est une [classe de couples](../ensembles/#rationnels-classes) $\frac{p}{q} = [(p, q)]$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N} \backslash \\{0\\}$. On met les deux fractions au même dénominateur pour l'addition, et on multiplie numérateurs et dénominateurs entre eux pour la multiplication :

<div>
$$
\begin{array}{rcl}
\frac{p}{q} + \frac{p'}{q'} & \coloneqq & \frac{p \cdot q' + p' \cdot q}{q \cdot q'}\\
\frac{p}{q} \cdot \frac{p'}{q'} & \coloneqq & \frac{p \cdot p'}{q \cdot q'}
\end{array}
$$
</div>

Les membres de droite n'utilisent que l'addition et la multiplication **sur $\mathbb{Z}$**, déjà définies. Il faut là encore vérifier que le résultat ne dépend pas des couples choisis :

{% exercice %}
Montrez que l'addition des rationnels ne dépend pas des couples choisis : si $(p, q) \sim (r, s)$, alors $\frac{p}{q} + \frac{p'}{q'} = \frac{r}{s} + \frac{p'}{q'}$.
{% endexercice %}
{% details "corrigé" %}
Il faut montrer que $(p \cdot q' + p' \cdot q, q \cdot q') \sim (r \cdot q' + p' \cdot s, s \cdot q')$, c'est-à-dire :

<div>
$$
(p \cdot q' + p' \cdot q) \cdot s \cdot q' = (r \cdot q' + p' \cdot s) \cdot q \cdot q'
$$
</div>

En développant, le membre de gauche vaut $p \cdot s \cdot q'^2 + p' \cdot q \cdot s \cdot q'$ et celui de droite $r \cdot q \cdot q'^2 + p' \cdot s \cdot q \cdot q'$. Les seconds termes sont égaux, et les premiers aussi puisque $p \cdot s = r \cdot q$.
{% enddetails %}

### <span id="opérations-R"></span>Opérations sur $\mathbb{R}$

Un réel est une [coupure](../ensembles/#réels-coupures) : l'ensemble $A$ des rationnels strictement plus petits que lui. Les rationnels plus petits que $x + y$ s'obtiennent en ajoutant un rationnel plus petit que $x$ et un rationnel plus petit que $y$. On pose donc :

<div>
$$
A + B \coloneqq \{q \mid q \in \mathbb{Q},\; \text{il existe } a \in A \text{ et } b \in B \text{ tels que } q = a + b\}
$$
</div>

La multiplication est plus délicate à cause des signes : multiplier deux rationnels négatifs donne un rationnel positif. Pour deux réels strictement positifs (c'est-à-dire $0 \in A$ et $0 \in B$), les rationnels plus petits que $x \cdot y$ sont les rationnels négatifs ou nuls et les produits d'un rationnel strictement positif plus petit que $x$ par un rationnel strictement positif plus petit que $y$ :

<div>
$$
A \cdot B \coloneqq \{q \mid q \in \mathbb{Q},\; q \leq 0 \text{ ou il existe } a \in A \text{ et } b \in B \text{ tels que } a > 0,\; b > 0 \text{ et } q = a \cdot b\}
$$
</div>

On étend ensuite la multiplication aux autres réels avec la règle des signes : $(-x) \cdot y = -(x \cdot y)$, _etc_. Ces définitions n'utilisent que l'addition, la multiplication et l'ordre **sur $\mathbb{Q}$**, et l'on vérifie que $A + B$ et $A \cdot B$ sont bien des coupures.

### Et le reste

De là, on construit toutes les mathématiques usuelles de la même façon :

- la **soustraction** et la **division** s'obtiennent avec l'opposé ($-[(a, b)] = [(b, a)]$ dans $\mathbb{Z}$) et l'inverse ($\frac{q}{p}$ est l'inverse de $\frac{p}{q}$ si $p \neq 0$),
- les **puissances** se définissent par récurrence à partir de la multiplication ($a^0 \coloneqq 1$ et $a^{s(b)} \coloneqq a^b \cdot a$),
- les **fonctions de la variable réelle** (polynômes, racines, exponentielle, logarithme, sinus, …) sont des fonctions de $\mathbb{R}$ dans $\mathbb{R}$, définies à partir de ces opérations et de limites, elles-mêmes définies à partir de l'ordre.

Les nombres sont des ensembles, et les opérations sur ces nombres sont des fonctions. Une fonction $f: E \rightarrow F$ peut elle-même être vue comme un ensemble : son **_graphe_** $\\{(x, f(x)) \mid x \in E\\}$, qui est une partie de $E \times F$. C'est en ce sens que la théorie des ensembles fonde toutes les mathématiques.

## <span id="équipotence"></span>Ensembles équipotents

Une bijection $f: E \rightarrow F$ associe à chaque élément de $E$ un unique élément de $F$, et réciproquement. On peut remplacer les éléments de $E$ par ceux de $F$ sans perte d'information, $E$ et $F$ sont interchangeables :

{% definition "Ensembles équipotents" %}
Deux ensembles $E$ et $F$ sont **_équipotents_** s'il existe une bijection de $E$ dans $F$. On note alors $E \sim F$.
{% enddefinition %}

Par exemple :

- $\\{a, b\\} \sim \\{1, 2\\}$ : la fonction $f$ définie par $f(a) = 1$ et $f(b) = 2$ est une bijection,
- $\mathcal{P}(\\{a, b\\}) \sim \\{1, 2, 3, 4\\}$ : la fonction $g$ définie par $g(\varnothing) = 1$, $g(\\{a\\}) = 2$, $g(\\{b\\}) = 3$ et $g(\\{a, b\\}) = 4$ est une bijection. Les éléments des deux ensembles n'ont pas la même nature (des entiers d'un côté, des ensembles de l'autre), mais seul compte qu'on puisse les associer un à un.

{% proposition %}
L'équipotence est une relation d'équivalence. Pour tous ensembles $E$, $F$ et $G$ :

- **réflexivité** : $E \sim E$,
- **symétrie** : si $E \sim F$ alors $F \sim E$,
- **transitivité** : si $E \sim F$ et $F \sim G$ alors $E \sim G$.

{% endproposition %}
{% details "preuve", "open" %}
On utilise la [caractérisation des bijections](#bijection) par l'existence d'une réciproque :

- $\text{id}\_E$ est une bijection de $E$ dans $E$, puisque $\text{id}\_E \circ \text{id}\_E = \text{id}\_E$,
- si $f: E \rightarrow F$ est une bijection, sa réciproque $f^{-1}: F \rightarrow E$ en est une aussi, de réciproque $f$, puisque $f \circ f^{-1} = \text{id}\_F$ et $f^{-1} \circ f = \text{id}\_E$,
- si $f: E \rightarrow F$ et $g: F \rightarrow G$ sont des bijections, $g \circ f: E \rightarrow G$ est une bijection de réciproque $f^{-1} \circ g^{-1}$, puisque $(f^{-1} \circ g^{-1}) \circ (g \circ f) = f^{-1} \circ (g^{-1} \circ g) \circ f = f^{-1} \circ f = \text{id}\_E$ et, de même, $(g \circ f) \circ (f^{-1} \circ g^{-1}) = \text{id}\_G$.

{% enddetails %}

Comme toute relation d'équivalence, l'équipotence répartit les ensembles en **_classes d'équivalence_** : la classe de $E$ regroupe tous les ensembles équipotents à $E$, et deux ensembles sont dans la même classe si et seulement s'ils sont en bijection. 
