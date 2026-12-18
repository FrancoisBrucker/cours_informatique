---
layout: layout/post.njk
title: "Ensembles"
authors:
  - François Brucker
resume: "Ensembles, inclusion, ensembles usuels et ensembles construits à partir d'eux : produit cartésien, mots, ensemble des parties et suites."

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

On suppose connus, au moins intuitivement, les ensembles de nombres usuels :

- $\mathbb{N} \coloneqq \\{0, 1, 2, \dots \\}$ l'ensemble des entiers positifs (qui contient $0$),
- $\mathbb{Z}$ l'ensemble des entiers relatifs,
- $\mathbb{Q}$ l'ensemble des fractions (rationnels),
- $\mathbb{R}$ l'ensemble des réels, et $[a, b]$ l'intervalle des réels $x$ tels que $a \leq x \leq b$ ($[a, b[$ si l'on exclut $b$, _etc_).

Un ensemble est une collection d'objets, appelés ses **_éléments_**. Cantor le définissait comme :

> « _un groupement en un tout d'objets bien distincts de notre intuition ou de notre pensée_ » (Cantor, 1895)

{% lien %}
[Ensemble](https://fr.wikipedia.org/wiki/Ensemble)
{% endlien %}

On ne définira pas plus précisément ici ce qu'est un ensemble, on partira uniquement de cette notion d'appartenance pour définir tout le reste.

{% definition "Appartenance" %}
On note $x \in E$ le fait que $x$ est un **_élément_** de l'ensemble $E$ (on dit que $x$ **_appartient_** à $E$), et $x \notin E$ sinon.
{% enddefinition %}

{% info %}
Les éléments d'un ensemble peuvent eux-mêmes être des ensembles : $\\{1\\} \in \\{\\{1\\}, 2\\}$.
{% endinfo %}

Notre définition nous permet de décrire un ensemble de deux façons :

- En donnant la liste de ses éléments : $\\{a, b, c\\}$. C'est possible pour un ensemble fini et, avec des points de suspension, pour certains ensembles infinis comme $\\{0, 1, 2, \dots\\}$ (comme on l'a fait plus haut pour définir les entiers). C'est une description **_en extension_**.
- En donnant une propriété caractérisant ses éléments parmi ceux d'un autre ensemble **déjà connu**. Par exemple : $\\{ n \mid n \in \mathbb{N}, n \text{ est pair} \\}$ est l'ensemble des entiers pairs (la virgule se lit « et »). Ou plus généralement, $\\{x \mid x \in E, P(x)\\}$ est l'ensemble des éléments $x$ de $E$ pour lesquels la propriété $P(x)$ est vraie. C'est une description **_en compréhension_**. L'une des conditions doit toujours placer les éléments dans un ensemble déjà connu, ici $x \in E$ (voir le paradoxe de Russell ci-après).


{% info "**Paradoxe de Russell**" %}
La définition intuitive des ensembles mène à des contradictions si l'on autorise n'importe quelle propriété en compréhension, sans partir d'un ensemble déjà connu. Considérons « l'ensemble » des ensembles qui ne sont pas éléments d'eux-mêmes :

<div>
$$
E \coloneqq \{x \mid x \notin x\}
$$
</div>

Si $E \in E$, alors $E \notin E$ par définition de $E$, et si $E \notin E$, alors $E \in E$. Les deux cas sont impossibles : $E$ ne peut pas être un ensemble. C'est le [paradoxe de Russell](https://fr.wikipedia.org/wiki/Paradoxe_de_Russell) (1901). Notre définition, qui part d'un ensemble déjà connus (comme les ensembles d'entiers finis ou infinis), evite ce genre de soucis.

{% endinfo %}

## Inclusions et égalité

Un ensemble est entièrement déterminé par ses éléments :

{% definition "Égalité" %}
Deux ensembles sont **_égaux_** s'ils ont les mêmes éléments. 
{% enddefinition %}

 En conséquence :

- l'ordre ne compte pas : $\\{1, 2\\} = \\{2, 1\\}$,
- les répétitions ne comptent pas : $\\{1, 1, 2\\} = \\{1, 2\\}$, un objet ne peut pas appartenir « deux fois » à un ensemble,
- il n'existe qu'un seul ensemble sans élément, l'**_ensemble vide_**, noté $\varnothing$.

{% definition "Inclusion" %}
Un ensemble $A$ est **_inclus_** dans un ensemble $B$, noté $A \subseteq B$, si tout élément de $A$ est un élément de $B$ :

<div>
$$
A \subseteq B \quad \text{si} \quad \forall x, \; x \in A \Rightarrow x \in B
$$
</div>

On dit aussi que $A$ est une **_partie_** ou un **_sous-ensemble_** de $B$. L'inclusion est **_stricte_**, notée $A \subsetneq B$, si $A \subseteq B$ et $A \neq B$.
{% enddefinition %}

On a toujours $A \subseteq A$ et $\varnothing \subseteq A$ : l'ensemble vide n'a aucun élément qui pourrait ne pas être dans $A$. Comme un ensemble est déterminé par ses éléments, on obtient :

{% note "**Proposition (double inclusion)**" %}
Deux ensembles $A$ et $B$ sont égaux si et seulement si $A \subseteq B$ et $B \subseteq A$.
{% endnote %}
{% details "preuve", "open" %}
Si $A = B$, alors tout élément de $A$ est un élément de $B$ et réciproquement : on a $A \subseteq B$ et $B \subseteq A$.

Réciproquement, supposons $A \subseteq B$ et $B \subseteq A$. Soit $x$ un objet quelconque :

- si $x \in A$, alors $x \in B$ puisque $A \subseteq B$,
- si $x \in B$, alors $x \in A$ puisque $B \subseteq A$.

On a donc $x \in A$ si et seulement si $x \in B$ : les ensembles $A$ et $B$ ont les mêmes éléments. Comme un ensemble est entièrement déterminé par ses éléments, $A = B$.
{% enddetails %}

C'est la façon usuelle de démontrer que deux ensembles sont égaux : on montre que tout élément du premier est dans le second, puis l'inverse.

{% attention %}
Il ne faut pas confondre appartenance et inclusion : $1 \in \\{1, 2\\}$ mais $\\{1\\} \subseteq \\{1, 2\\}$. De même, $\varnothing \subseteq E$ est toujours vrai, alors que $\varnothing \in E$ n'est vrai que si l'ensemble vide est un élément de $E$, comme dans $E = \\{\varnothing, 1\\}$.
{% endattention %}

À partir de deux ensembles, on en construit de nouveaux :

{% definition "Union, intersection et différence" %}
Soient $A$ et $B$ deux parties d'un ensemble $E$. On définit :

- leur **_union_** $A \cup B \coloneqq \\{x \mid x \in A \text{ ou } x \in B\\}$,
- leur **_intersection_** $A \cap B \coloneqq \\{x \mid x \in A, x \in B\\}$. Si $A \cap B = \varnothing$, on dit que $A$ et $B$ sont **_disjoints_**,
- leur **_différence_** $A \backslash B \coloneqq \\{x \mid x \in A, x \notin B\\}$. La différence $E \backslash A$ est appelée **_complémentaire_** de $A$ dans $E$.

{% enddefinition %}


## <span id="produit-cartésien"></span>Produit cartésien

{% definition "Produit cartésien" %}
Le **_produit cartésien_** de deux ensembles $E$ et $F$ est l'ensemble des couples :

<div>
$$
E \times F \coloneqq \\{ (x, y) \mid x \in E, y \in F \\}
$$
</div>

Plus généralement, $E_1 \times \dots \times E_n$ est l'ensemble des $n$-uplets $(x_1, \dots, x_n)$ avec $x_i \in E_i$ pour tout $i$. On note $E^n \coloneqq E \times \dots \times E$ ($n$ fois).
{% enddefinition %}

L'ordre compte : $(1, 2) \neq (2, 1)$. Deux $n$-uplets sont égaux si et seulement s'ils sont égaux coordonnée par coordonnée.

{% info %}
Lorsque les ensembles sont finis, le nombre d'éléments de $E \times F$ est le produit du nombre d'éléments de $E$ et de celui de $F$, d'où le nom de _produit_.
{% endinfo %}

## <span id="mots"></span>Mots

Les données manipulées par un programme sont des suites finies de symboles :

{% definition "Mots" %}

- un **_alphabet_** $\mathcal{A}$ est un ensemble fini non vide dont les éléments sont appelés **_lettres_**,
- un **_mot_** de longueur $n \in \mathbb{N}$ sur l'alphabet $\mathcal{A}$ est un élément $(a_1, \dots, a_n)$ de $\mathcal{A}^n$, que l'on note simplement $a_1 a_2 \dots a_n$. Le mot de longueur $0$ est le **_mot vide_**, noté $\varepsilon$,
- on note $\mathcal{A}^\star$ l'ensemble de tous les mots de $\mathcal{A}$ :

<div>
$$
\mathcal{A}^\star \coloneqq \bigcup_{n \in \mathbb{N}} \mathcal{A}^n
$$
</div>

{% enddefinition %}

Par exemple $\\{0, 1\\}^\star$ est l'ensemble des suites finies de $0$ et de $1$ : $\varepsilon$, $0$, $1$, $00$, $01$, $10$, $11$, $000$, _etc_. On note $|u|$ la longueur du mot $u$ et $uv$ la **_concaténation_** de deux mots $u$ et $v$ : les lettres de $u$ suivies de celles de $v$, de sorte que $|uv| = |u| + |v|$.

{% attention %}
L'ensemble $\mathcal{A}^\star$ est infini mais chacun de ses éléments est de longueur **finie**. Une suite infinie de $0$ et de $1$ n'est pas un mot.
{% endattention %}

## <span id="parties"></span>Ensemble des parties

Les sous-ensembles d'un ensemble forment eux-mêmes un ensemble :

{% definition "Ensemble des parties" %}
L'**_ensemble des parties_** d'un ensemble $E$ est l'ensemble de tous ses sous-ensembles :

<div>
$$
\mathcal{P}(E) \coloneqq \\{ A \mid A \subseteq E \\}
$$
</div>

{% enddefinition %}

Les éléments de $\mathcal{P}(E)$ sont des ensembles. Il contient toujours $\varnothing$ et $E$. Par exemple :

<div>
$$
\mathcal{P}(\\{a, b, c\\}) = \\{\varnothing, \\{a\\}, \\{b\\}, \\{c\\}, \\{a, b\\}, \\{a, c\\}, \\{b, c\\}, \\{a, b, c\\}\\}
$$
</div>

{% attention %}
Il ne faut pas confondre un élément et un ensemble : si $x \in E$, alors $\\{x\\} \in \mathcal{P}(E)$ et $\\{x\\} \subseteq E$, mais $x \notin \mathcal{P}(E)$ en général. De même, $\mathcal{P}(\varnothing) = \\{\varnothing\\}$ n'est pas vide : il contient un élément, l'ensemble vide.
{% endattention %}

Lorsque $E$ est fini, on peut coder ses parties par des mots binaires. On numérote les éléments de $E = \\{e_1, \dots, e_n\\}$ et on associe à toute partie $A \subseteq E$ son **_mot caractéristique_** $b_1 \dots b_n \in \\{0, 1\\}^n$, où $b_i \coloneqq 1$ si $e_i \in A$ et $b_i \coloneqq 0$ sinon. Pour $E = \\{a, b, c\\}$ :

| partie | $\varnothing$ | $\\{a\\}$ | $\\{b\\}$ | $\\{c\\}$ | $\\{a, b\\}$ | $\\{a, c\\}$ | $\\{b, c\\}$ | $\\{a, b, c\\}$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| mot | $000$ | $100$ | $010$ | $001$ | $110$ | $101$ | $011$ | $111$ |

{% note "**Proposition**" %}
Si $E$ est un ensemble fini à $n$ éléments, $\mathcal{P}(E)$ a $2^n$ éléments.
{% endnote %}
{% details "preuve", "open" %}
Chaque partie a un unique mot caractéristique et, réciproquement, chaque mot $b_1 \dots b_n$ de $\\{0, 1\\}^n$ est le mot caractéristique d'une unique partie : $\\{e_i \mid b_i = 1\\}$. Il y a donc autant de parties de $E$ que de mots de $\\{0, 1\\}^n$, c'est-à-dire $2^n$ puisque $\\{0, 1\\}^n$ est un produit cartésien de $n$ ensembles à $2$ éléments.
{% enddetails %}

C'est pourquoi l'ensemble des parties de $E$ est parfois noté $2^E$.

{% exercice %}
Donnez $\mathcal{P}(\mathcal{P}(\\{0\\}))$.
{% endexercice %}
{% details "corrigé" %}
On a $\mathcal{P}(\\{0\\}) = \\{\varnothing, \\{0\\}\\}$, qui a deux éléments. Ses parties sont donc au nombre de $2^2 = 4$ :

<div>
$$
\mathcal{P}(\mathcal{P}(\\{0\\})) = \\{\varnothing, \\{\varnothing\\}, \\{\\{0\\}\\}, \\{\varnothing, \\{0\\}\\}\\}
$$
</div>

{% enddetails %}

{% exercice %}
Montrez que si $A \subseteq B$, alors $\mathcal{P}(A) \subseteq \mathcal{P}(B)$.
{% endexercice %}
{% details "corrigé" %}
Soit $X \in \mathcal{P}(A)$, c'est-à-dire $X \subseteq A$. Comme $A \subseteq B$, on a $X \subseteq B$ et donc $X \in \mathcal{P}(B)$.
{% enddetails %}

## <span id="suites"></span>Suites

Un mot est une suite **finie** de lettres. On a aussi besoin de suites **infinies** :

{% definition "Suite" %}
Une **_suite_** d'éléments d'un ensemble $E$ associe à chaque entier $i \in \mathbb{N}$ un élément $u_i \in E$, appelé **_terme_** d'indice $i$. On la note $(u_i)_{i \in \mathbb{N}}$, ou $(u_i)_{i \geq 0}$.
{% enddefinition %}

Une suite peut aussi commencer à un autre indice, par exemple $(u_i)_{i \geq 1}$. Deux suites sont égales si elles ont les mêmes termes à chaque indice : $(u_i)_{i \in \mathbb{N}} = (v_i)_{i \in \mathbb{N}}$ si $u_i = v_i$ pour tout $i$.

Par exemple, la suite $(b_i)_{i \geq 1}$ définie par $b_i \coloneqq 0$ si $i$ est impair et $b_i \coloneqq 1$ sinon est la suite infinie de bits $0, 1, 0, 1, 0, 1, \dots$

On dit qu'une suite $(u_i)_{i \in \mathbb{N}}$ est :

- **_constante_** si $u_i = u_0$ pour tout $i$,
- **_ultimement constante_** s'il existe un indice $n_0$ à partir duquel elle est constante : $u_i = u_{n_0}$ pour tout $i \geq n_0$,
- **_ultimement périodique_** s'il existe deux entiers $n_0 \geq 0$ et $T \geq 1$ tels que $u_{i + T} = u_i$ pour tout $i \geq n_0$ : à partir de l'indice $n_0$, le même motif de $T$ termes se répète indéfiniment.

La suite $0, 1, 0, 1, \dots$ est périodique de période $T = 2$, la suite $1, 1, 0, 0, 0, \dots$ est ultimement constante.

Les suites infinies de bits permettent de coder les parties de $\mathbb{N}$, comme les [mots caractéristiques](#parties) codent les parties d'un ensemble fini : on associe à $A \subseteq \mathbb{N}$ la suite $(b_i)_{i \in \mathbb{N}}$ telle que $b_i \coloneqq 1$ si $i \in A$ et $b_i \coloneqq 0$ sinon. Par exemple :

- l'ensemble des entiers pairs correspond à la suite $1, 0, 1, 0, \dots$,
- la partie $\{1, 2\}$ correspond à la suite $0, 1, 1, 0, 0, 0, \dots$

Chaque partie de $\mathbb{N}$ correspond à une unique suite de bits et chaque suite de bits à une unique partie de $\mathbb{N}$. Les parties **finies** de $\mathbb{N}$ correspondent exactement aux suites ultimement constantes égales à $0$.

On verra dans la [partie suivante](../fonctions-cardinalité/#ensemble-fonctions) qu'une suite d'éléments de $E$ n'est rien d'autre qu'une fonction de $\mathbb{N}$ dans $E$ : on note $E^\mathbb{N}$ l'ensemble des suites d'éléments de $E$. Par exemple $\\{0, 1\\}^\mathbb{N}$ est l'ensemble des suites infinies de bits.

{% info %}
Une suite finie $(u_1, \dots, u_n)$ est un $n$-uplet, c'est-à-dire un élément de $E^n$. Les mots sont donc les suites finies de lettres, et $\\{0, 1\\}^\star$ (suites finies de bits) est très différent de $\\{0, 1\\}^\mathbb{N}$ (suites infinies de bits) : on verra que le premier est [dénombrable](../fonctions-cardinalité/#dénombrable) et pas le second.
{% endinfo %}
