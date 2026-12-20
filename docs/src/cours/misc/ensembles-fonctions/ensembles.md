---
layout: layout/post.njk
title: "Ensembles"
authors:
  - François Brucker
resume: "Ensembles, inclusion, ensembles usuels et ensembles construits à partir d'eux : produit cartésien, mots, ensemble des parties et suites. Construction des entiers à partir de l'ensemble vide et des réels par les coupures de Dedekind."

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Un ensemble est une collection d'objets, appelés ses **_éléments_**. Cantor (1895) le définissait ainsi :

{% definition "Ensemble" %}
Un **_ensemble_** est un groupement en un tout d'objets bien distincts de notre intuition ou de notre pensée.
{% enddefinition %}

{% lien %}
[Ensemble](https://fr.wikipedia.org/wiki/Ensemble)
{% endlien %}

<span id="ensembles-usuels"></span>On suppose connus, au moins intuitivement, les ensembles de nombres usuels :

- $\mathbb{N} \coloneqq \\{0, 1, 2, \dots \\}$ l'ensemble des entiers positifs (qui contient $0$),
- $\mathbb{Z} \coloneqq \\{n \mid n \in \mathbb{N}\\} \cup \\{-n \mid n \in \mathbb{N}\\}$ l'ensemble des entiers relatifs,
- $\mathbb{Q} \coloneqq \\{\frac{p}{q} \mid p \in \mathbb{Z},\\; q \in \mathbb{N},\\; q \neq 0\\}$ l'ensemble des fractions (rationnels),
- $\mathbb{R}$ l'ensemble des réels, et $[a, b]$ l'intervalle des réels $x$ tels que $a \leq x \leq b$ ($[a, b[$ si l'on exclut $b$, _etc_).

On ne définira pas plus précisément ici ce qu'est un ensemble : on partira uniquement de la notion d'appartenance pour définir tout le reste.

{% definition "Appartenance" %}
On note $x \in E$ le fait que $x$ est un **_élément_** de l'ensemble $E$ (on dit que $x$ **_appartient_** à $E$), et $x \notin E$ sinon.
{% enddefinition %}

{% info %}
Les éléments d'un ensemble peuvent eux-mêmes être des ensembles : $\\{1\\} \in \\{\\{1\\}, 2\\}$.
{% endinfo %}

Notre définition nous permet de décrire un ensemble de deux façons :

{% definition "Extension et compréhension" %}
Un ensemble peut être décrit :

- **_en extension_**, en donnant la liste de ses éléments : $\\{a, b, c\\}$,
- **_en compréhension_**, en donnant une propriété $P$ caractérisant ses éléments parmi ceux d'un ensemble $E$ **déjà connu** : $\\{x \mid x \in E,\\; P(x)\\}$ est l'ensemble des éléments $x$ de $E$ pour lesquels la propriété $P(x)$ est vraie.

{% enddefinition %}

Une description en extension est possible pour un ensemble fini et, avec des points de suspension, pour certains ensembles infinis comme $\\{0, 1, 2, \dots\\}$ (c'est ainsi que l'on a défini $\mathbb{N}$ plus haut, on verra [plus loin](#ensembles-infinis) pourquoi cet ensemble existe). Dans une description en compréhension, la virgule se lit « et ». Par exemple, $\\{ n \mid n \in \mathbb{N},\\; n \text{ est pair} \\}$ est l'ensemble des entiers pairs.

<span id="paradoxe-russell"></span>

{% info "**Paradoxe de Russell**" %}
La définition intuitive des ensembles mène à des contradictions si l'on autorise n'importe quelle propriété en compréhension, sans partir d'un ensemble déjà connu. Considérons « l'ensemble » des ensembles qui ne sont pas éléments d'eux-mêmes :

<div>
$$
E \coloneqq \{x \mid x \notin x\}
$$
</div>

Si $E \in E$, alors $E \notin E$ par définition de $E$, et si $E \notin E$, alors $E \in E$. Les deux cas sont impossibles : $E$ ne peut pas être un ensemble. C'est le [paradoxe de Russell](https://fr.wikipedia.org/wiki/Paradoxe_de_Russell) (1901). Notre définition, qui part d'un ensemble déjà connu (comme les ensembles d'entiers finis ou infinis), évite ce genre de soucis.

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
A \subseteq B \quad \text{si} \quad \forall x \in A, \; x \in B
$$
</div>

On dit aussi que $A$ est une **_partie_** ou un **_sous-ensemble_** de $B$. Si $A \subseteq B$ et $A \neq B$ on dira que l'inclusion est **_stricte_** et on la note $A \subsetneq B$.
{% enddefinition %}

On a toujours $A \subseteq A$ et $\varnothing \subseteq A$ puisque l'ensemble vide n'a aucun élément qui pourrait ne pas être dans $A$. Comme un ensemble est déterminé par ses éléments, on obtient :

{% proposition "double inclusion" %}
Deux ensembles $A$ et $B$ sont égaux si et seulement si $A \subseteq B$ et $B \subseteq A$.
{% endproposition %}
{% details "preuve", "open" %}
Si $A = B$, alors tout élément de $A$ est un élément de $B$ et réciproquement : on a $A \subseteq B$ et $B \subseteq A$.

Réciproquement, supposons $A \subseteq B$ et $B \subseteq A$. Soit $x$ un objet quelconque :

- si $x \in A$, alors $x \in B$ puisque $A \subseteq B$,
- si $x \in B$, alors $x \in A$ puisque $B \subseteq A$.

On a donc $x \in A$ si et seulement si $x \in B$ : les ensembles $A$ et $B$ ont les mêmes éléments. Comme un ensemble est entièrement déterminé par ses éléments, $A = B$.
{% enddetails %}

{% attention %}
Il ne faut pas confondre appartenance et inclusion : $1 \in \\{1, 2\\}$ mais $\\{1\\} \subseteq \\{1, 2\\}$. De même, $\varnothing \subseteq E$ est toujours vrai, alors que $\varnothing \in E$ n'est vrai que si l'ensemble vide est un élément de $E$, comme dans $E = \\{\varnothing, 1\\}$.
{% endattention %}

## Composition d'ensembles

La compréhension permet de construire de nouveaux ensembles à partir de deux ensembles donnés :

{% definition "Union, intersection et différence" %}
Soient $A$ et $B$ deux parties d'un ensemble $E$. On définit :

- leur **_union_** $A \cup B \coloneqq \\{x \mid x \in A \text{ ou } x \in B\\}$,
- leur **_intersection_** $A \cap B \coloneqq \\{x \mid x \in A, x \in B\\}$. Si $A \cap B = \varnothing$, on dit que $A$ et $B$ sont **_disjoints_**,
- leur **_différence_** $A \backslash B \coloneqq \\{x \mid x \in A, x \notin B\\}$. La différence $E \backslash A$ est appelée **_complémentaire_** de $A$ dans $E$.

{% enddefinition %}

Il existe de nombreuses façons de composer des ensembles à partir d'autres. On va en voir 3 canoniques, chacune correspondant à un usage : le produit cartésien, les mots et l'ensemble des parties.

### <span id="produit-cartésien"></span>Produit cartésien

Le produit cartésien sert à regrouper un **nombre fixé** d'objets en tenant compte de leur ordre : les coordonnées d'un point, les paramètres d'une fonction ou d'un algorithme, _etc_.

{% definition "Produit cartésien" %}
Le **_produit cartésien_** de deux ensembles $E$ et $F$ est l'ensemble des couples :

<div>
$$
E \times F \coloneqq \{ (x, y) \mid x \in E, y \in F \}
$$
</div>

Plus généralement, $E\_1 \times \dots \times E\_n$ est l'ensemble des $n$-uplets $(x\_1, \dots, x\_n)$ avec $x\_i \in E\_i$ pour tout $i$. On note $E^n \coloneqq E \times \dots \times E$ ($n$ fois).
{% enddefinition %}

L'ordre compte : $(1, 2) \neq (2, 1)$. Deux $n$-uplets sont égaux si et seulement s'ils sont égaux coordonnée par coordonnée.

{% info %}
Lorsque les ensembles sont finis, le nombre d'éléments de $E \times F$ est le produit du nombre d'éléments de $E$ et de celui de $F$, d'où le nom de _produit_.
{% endinfo %}

### <span id="mots"></span>Mots d'un ensemble

Les mots servent à représenter des suites finies d'objets **de longueur quelconque**, pris dans un même ensemble : un texte, un nombre écrit en base 2, les données d'un programme, _etc_. Ce sont des suites finies de symboles :

{% definition "Mots" %}

- un **_alphabet_** $\mathcal{A}$ est un ensemble fini non vide dont les éléments sont appelés **_lettres_**,
- un **_mot_** de longueur $n \in \mathbb{N}$ sur l'alphabet $\mathcal{A}$ est un élément $(a\_1, \dots, a\_n)$ de $\mathcal{A}^n$, que l'on note simplement $a\_1 a\_2 \dots a\_n$. Le mot de longueur $0$ est le **_mot vide_**, noté $\varepsilon$,
- on note $\mathcal{A}^\star$ l'ensemble de tous les mots de $\mathcal{A}$ :

<div>
$$
\mathcal{A}^\star \coloneqq \bigcup_{n \in \mathbb{N}} \mathcal{A}^n
$$
</div>

{% enddefinition %}

Par exemple $\\{0, 1\\}^\star$ est l'ensemble des suites finies de $0$ et de $1$ : $\varepsilon$, $0$, $1$, $00$, $01$, $10$, $11$, $000$, _etc_.

{% definition "Longueur et concaténation" %}
Soient $u = u\_1 \dots u\_n$ et $v = v\_1 \dots v\_m$ deux mots de $\mathcal{A}^\star$ :

- la **_longueur_** de $u$, notée $|u|$, est son nombre de lettres : $|u| \coloneqq n$,
- la **_concaténation_** de $u$ et $v$ est le mot $uv \coloneqq u\_1 \dots u\_n v\_1 \dots v\_m$, formé des lettres de $u$ suivies de celles de $v$.

{% enddefinition %}

On a $|uv| = |u| + |v|$ et $u\varepsilon = \varepsilon u = u$ pour tous mots $u$ et $v$. Par exemple, la concaténation de $01$ et $110$ est $01110$, de longueur $5 = 2 + 3$.

Un mot de longueur $n$ n'est rien d'autre qu'un **$n$-uplet** : tout élément $(a\_1, \dots, a\_n)$ du produit cartésien $\mathcal{A}^n$ est un mot, que l'on écrit sans parenthèses ni virgules. Plus généralement, si $E\_1, \dots, E\_n$ sont des ensembles finis, un élément $(x\_1, \dots, x\_n)$ de $E\_1 \times \dots \times E\_n$ est un mot de longueur $n$ sur l'alphabet $E\_1 \cup \dots \cup E\_n$ : sa $i$ème lettre est $x\_i$.

{% attention %}
L'ensemble $\mathcal{A}^\star$ est infini mais chacun de ses éléments est de longueur **finie**. Une suite infinie de $0$ et de $1$ n'est pas un mot.
{% endattention %}

### <span id="parties"></span>Ensemble des parties d'un ensemble

L'ensemble des parties sert lorsque l'on **choisit des éléments** d'un ensemble, sans ordre ni répétition : un sous-ensemble de sommets d'un graphe, l'ensemble des solutions d'un problème, _etc_. Les sous-ensembles d'un ensemble forment eux-mêmes un ensemble :

{% definition "Ensemble des parties" %}
L'**_ensemble des parties_** d'un ensemble $E$ est l'ensemble de tous ses sous-ensembles :

<div>
$$
\mathcal{P}(E) \coloneqq \{ A \mid A \subseteq E \}
$$
</div>

{% enddefinition %}
{% attention %}
Il ne faut pas confondre un élément et un ensemble : si $x \in E$, alors $\\{x\\} \in \mathcal{P}(E)$ et $\\{x\\} \subseteq E$, mais $x \notin \mathcal{P}(E)$ en général. De même, $\mathcal{P}(\varnothing) = \\{\varnothing\\}$ n'est pas vide : il contient un élément, l'ensemble vide.
{% endattention %}

Les éléments de $\mathcal{P}(E)$ sont des ensembles. Il contient toujours $\varnothing$ et $E$. Par exemple :

<div>
$$
\mathcal{P}(\{a, b, c\}) = \{\varnothing, \{a\}, \{b\}, \{c\}, \{a, b\}, \{a, c\}, \{b, c\}, \{a, b, c\}\}
$$
</div>

{% exercice %}
Montrez que si $A \subseteq B$, alors $\mathcal{P}(A) \subseteq \mathcal{P}(B)$.
{% endexercice %}
{% details "corrigé" %}
Soit $C \in \mathcal{P}(A)$, c'est-à-dire $C \subseteq A$. Comme $A \subseteq B$, on a $C \subseteq B$ et donc $C \in \mathcal{P}(B)$.
{% enddetails %}

<span id="nombre-parties"></span>

{% proposition %}
Si $E$ est un ensemble fini à $n$ éléments, $\mathcal{P}(E)$ a $2^n$ éléments.
{% endproposition %}
{% details "preuve", "open" %}
On procède par récurrence sur $n$.

- **Initialisation** : si $n = 0$, alors $E = \varnothing$ et $\mathcal{P}(\varnothing) = \\{\varnothing\\}$ a $1 = 2^0$ élément.
- **Hérédité** : supposons la propriété vraie pour les ensembles à $n$ éléments et soit $E$ un ensemble à $n + 1$ éléments. On choisit un élément $x \in E$ et on note $E' \coloneqq E \backslash \\{x\\}$, qui a $n$ éléments. Les parties de $E$ se répartissent en deux groupes disjoints :
  - celles qui ne contiennent pas $x$ : ce sont exactement les parties de $E'$, il y en a $2^n$ par hypothèse de récurrence,
  - celles qui contiennent $x$ : elles s'écrivent de façon unique $A \cup \\{x\\}$ avec $A$ une partie de $E'$ (on retrouve $A$ en retirant $x$), il y en a donc aussi $2^n$.

  $E$ a donc $2^n + 2^n = 2^{n+1}$ parties.

{% enddetails %}

{% info %}
C'est pourquoi l'ensemble des parties de $E$ est parfois noté $2^E$.
{% endinfo %}

<span id="puissances-itérées"></span>

Comme $\mathcal{P}(E)$ est un ensemble, on peut à nouveau prendre l'ensemble de ses parties, et ainsi de suite. On définit les **_puissances itérées_** de $E$ par récurrence :

<div>
$$
\mathcal{P}^0(E) \coloneqq E \qquad \text{et} \qquad \mathcal{P}^{i+1}(E) \coloneqq \mathcal{P}(\mathcal{P}^i(E)) \text{ pour tout } i \in \mathbb{N}
$$
</div>

D'après la proposition précédente, si $E$ a $n$ éléments, $\mathcal{P}^2(E)$ en a $2^{2^n}$, $\mathcal{P}^3(E)$ en a $2^{2^{2^n}}$, _etc_ : leur nombre d'éléments croît extrêmement vite.

{% exercice %}
On part de l'ensemble vide :

1. donnez $\mathcal{P}^i(\varnothing)$ pour $0 \leq i \leq 3$,
2. donnez le nombre d'éléments de $\mathcal{P}^i(\varnothing)$ pour $0 \leq i \leq 5$,
3. montrez que $\mathcal{P}^i(\varnothing) \subsetneq \mathcal{P}^{i+1}(\varnothing)$ pour tout $i \in \mathbb{N}$.

{% endexercice %}
{% details "corrigé" %}

1. On obtient :

   <div>
   $$
   \begin{array}{rcl}
   \mathcal{P}^0(\varnothing) & = & \varnothing\\
   \mathcal{P}^1(\varnothing) & = & \{\varnothing\}\\
   \mathcal{P}^2(\varnothing) & = & \{\varnothing, \{\varnothing\}\}\\
   \mathcal{P}^3(\varnothing) & = & \{\varnothing, \{\varnothing\}, \{\{\varnothing\}\}, \{\varnothing, \{\varnothing\}\}\}
   \end{array}
   $$
   </div>

2. Si $\mathcal{P}^i(\varnothing)$ a $t\_i$ éléments, $\mathcal{P}^{i+1}(\varnothing)$ en a $t\_{i+1} = 2^{t\_i}$. Comme $t\_0 = 0$, on obtient successivement $0$, $1$, $2$, $4$, $16$ et $2^{16} = 65536$ éléments.
3. Par récurrence sur $i$. Pour $i = 0$, on a bien $\varnothing \subseteq \mathcal{P}^1(\varnothing)$. Si $\mathcal{P}^i(\varnothing) \subseteq \mathcal{P}^{i+1}(\varnothing)$, l'exercice précédent donne $\mathcal{P}(\mathcal{P}^i(\varnothing)) \subseteq \mathcal{P}(\mathcal{P}^{i+1}(\varnothing))$, c'est-à-dire $\mathcal{P}^{i+1}(\varnothing) \subseteq \mathcal{P}^{i+2}(\varnothing)$. L'inclusion est stricte puisque, d'après la question précédente, $\mathcal{P}^i(\varnothing)$ a $t\_i$ éléments et $\mathcal{P}^{i+1}(\varnothing)$ en a $2^{t\_i}$, et que $k < 2^k$ pour tout entier $k$.

{% enddetails %}

## <span id="suites"></span>Suites

Un mot est une suite **finie** de lettres d'un ensemble. Une suite est son pendant infini :

{% definition "Suite" %}
- Une **_suite_** d'éléments d'un ensemble $E$ associe à chaque entier $i \in \mathbb{N}$ un élément $u\_i \in E$, appelé **_terme_** d'indice $i$. On la note $(u\_i)\_{i \in \mathbb{N}}$, ou $(u\_i)\_{i \geq 0}$.
- On note $E^\mathbb{N}$ l'ensemble des suites d'éléments de $E$.
- Deux suites sont égales si elles ont les mêmes termes à chaque indice : $(u\_i)\_{i \in \mathbb{N}} = (v\_i)\_{i \in \mathbb{N}}$ si $u\_i = v\_i$ pour tout $i$.
{% enddefinition %}
{% info %}
Une suite peut aussi commencer à un autre indice, par exemple $(u\_i)\_{i \geq 1}$.
{% endinfo %}

Par exemple, la suite $(b\_i)\_{i \geq 1}$ définie par :

<div>
$$
b_i \coloneqq \begin{cases}
1 & \text{si } i \text{ est multiple de }42\\
0 & \text{sinon}
\end{cases}
$$
</div>

vaut $1$ aux indices multiples de $42$ et $0$ ailleurs.

Une suite finie $(u\_1, \dots, u\_n)$ est un $n$-uplet, c'est-à-dire un élément de $E^n$ : les [mots](#mots) sur $E$ sont les suites finies d'éléments de $E$. Il ne faut donc pas confondre :

- $E^\star$, l'ensemble des suites **finies** d'éléments de $E$,
- $E^\mathbb{N}$, l'ensemble des suites **infinies** d'éléments de $E$.

Par exemple $\\{0, 1\\}^\star$ est l'ensemble des suites finies de bits et $\\{0, 1\\}^\mathbb{N}$ celui des suites infinies de bits.

{% definition "Suites constantes et périodiques" %}
Une suite $(u\_i)\_{i \in \mathbb{N}}$ est :

- **_constante_** si $u\_i = u\_0$ pour tout $i$,
- **_ultimement constante_** s'il existe un indice $n\_0$ à partir duquel elle est constante : $u\_i = u\_{n\_0}$ pour tout $i \geq n\_0$,
- **_périodique_** de **_période_** $T \geq 1$ si $u\_{i + T} = u\_i$ pour tout $i \geq 0$ : le même motif de $T$ termes se répète indéfiniment,
- **_ultimement périodique_** s'il existe deux entiers $n\_0 \geq 0$ et $T \geq 1$ tels que $u\_{i + T} = u\_i$ pour tout $i \geq n\_0$ : à partir de l'indice $n\_0$, le même motif de $T$ termes se répète indéfiniment.

{% enddefinition %}

Par exemple :

- la suite $0, 1, 0, 1, \dots$ est périodique de période $T = 2$,
- la suite $(b\_i)\_{i \geq 1}$ ci-dessus est périodique de période $T = 42$,
- la suite $1, 1, 0, 0, 0, \dots$ est ultimement constante.

## <span id="ensembles-connus"></span>Retrouver les ensembles connus

On a supposé connus $\mathbb{N}$ et $\mathbb{R}$, et décrit $\mathbb{Z}$ et $\mathbb{Q}$ à partir de $\mathbb{N}$. On montre ici que l'on peut aussi construire $\mathbb{N}$ à partir du seul ensemble vide, $\mathbb{Z}$ à partir de $\mathbb{N}$, $\mathbb{Q}$ à partir de $\mathbb{Z}$, puis $\mathbb{R}$ à partir de $\mathbb{Q}$ : tous les ensembles de nombres usuels s'obtiennent alors avec les seuls outils de cette partie.

{% retenir %}
On verra que l'on peut reconstruire tous les ensembles de nombres connus, donc toutes les mathématiques, uniquement à partir de l'ensemble vide et des quelques définitions du début. Bref que _tout_ découle _du rien_ : C'est [le principe même du Tao](https://essentiels.bnf.fr/fr/extrait/a7c7d69b-37ed-4c43-bca3-cd635df77500-vide-espace-creation-1) !

C'est aussi le programme suivi par le groupe [Nicolas Bourbaki](https://fr.wikipedia.org/wiki/Nicolas_Bourbaki), qui a entrepris à partir de 1935 de refonder l'ensemble des mathématiques sur la seule théorie des ensembles (nous verrons sa construction des entiers un peu plus tard).

{% endretenir %}

### <span id="entiers-ensemble-vide"></span>Les entiers naturels à partir de $\varnothing$

{% lien %}
[Construction des entiers naturels](https://fr.wikipedia.org/wiki/Construction_des_entiers_naturels)
{% endlien %}

On a supposé les entiers connus, mais on peut les représenter par des ensembles construits à partir du seul ensemble vide, comme on l'a esquissé avec les [puissances itérées](#puissances-itérées) de $\varnothing$. Il suffit de choisir un ensemble pour représenter $0$ et une façon de construire, à partir de l'ensemble représentant un entier, celui qui représente l'entier suivant : on obtient une suite d'ensembles définie par récurrence.

<span id="entiers-von-neumann"></span>

{% definition "Entiers de von Neumann" %}
Les **_entiers de von Neumann_** sont les ensembles $v\_n$ définis par récurrence :

<div>
$$
v_n \coloneqq \begin{cases}
\varnothing & \text{si } n = 0\\
v_{n-1} \cup \{v_{n-1}\} & \text{sinon}
\end{cases}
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

Chaque entier est l'ensemble des entiers qui le précèdent : $v\_3 = \\{v\_0, v\_1, v\_2\\}$. C'est l'analogue ensembliste de l'intervalle d'indices $[0 .. n[$ d'un tableau de longueur $n$.

{% proposition %}
Pour tout $n \in \mathbb{N}$, $v\_n = \\{v\_0, \dots, v\_{n-1}\\}$ et $v\_n$ a exactement $n$ éléments. En particulier, les ensembles $v\_n$ sont deux à deux distincts.
{% endproposition %}
{% details "preuve", "open" %}
On procède par récurrence sur $n$. Pour $n = 0$, $v\_0 = \varnothing$ n'a aucun élément.

Supposons que $v\_n = \\{v\_0, \dots, v\_{n-1}\\}$ ait $n$ éléments et que, pour tout $k < n$, $v\_k$ ait $k$ éléments. Alors $v\_{n+1} = v\_n \cup \\{v\_n\\} = \\{v\_0, \dots, v\_{n-1}, v\_n\\}$. De plus, $v\_n \notin v\_n$ : les éléments de $v\_n$ sont les $v\_k$ avec $k < n$, qui ont $k \neq n$ éléments et sont donc différents de $v\_n$. L'ensemble $v\_{n+1}$ a donc $n + 1$ éléments.

Enfin, si $n \neq m$, les ensembles $v\_n$ et $v\_m$ n'ont pas le même nombre d'éléments : ils sont différents.
{% enddetails %}

Les entiers de von Neumann ont une propriété particulière : leurs éléments sont aussi des parties. Cette propriété, la transitivité, est importante : c'est elle qui permet de définir l'ordre sur $\mathbb{N}$ à partir des seuls ensembles, et cet ordre est à la base de tout ce que l'on fait avec les entiers (comparer, compter, raisonner par récurrence, _etc_).

{% definition "Ensemble transitif" %}
Un ensemble $E$ est **_transitif_** si tout élément de $E$ est aussi une partie de $E$ : pour tout $x \in E$, on a $x \subseteq E$.
{% enddefinition %}

Par exemple $\\{\varnothing, \\{\varnothing\\}\\}$ est transitif : $\varnothing \subseteq E$ et $\\{\varnothing\\} \subseteq E$. En revanche $\\{\\{\varnothing\\}\\}$ ne l'est pas : son élément $\\{\varnothing\\}$ contient $\varnothing$, qui n'est pas un élément de $\\{\\{\varnothing\\}\\}$.

<span id="von-neumann-transitif"></span>

{% proposition %}
Pour tout $n \in \mathbb{N}$, l'ensemble $v\_n$ est transitif. En particulier, si $v\_m \in v\_n$ alors $v\_m \subseteq v\_n$.
{% endproposition %}
{% details "preuve", "open" %}
Par récurrence sur $n$. L'ensemble $v\_0 = \varnothing$ est transitif puisqu'il n'a pas d'élément.

Supposons $v\_n$ transitif et soit $x \in v\_{n+1} = v\_n \cup \\{v\_n\\}$ :

- si $x \in v\_n$, alors $x \subseteq v\_n$ car $v\_n$ est transitif, et donc $x \subseteq v\_{n+1}$ puisque $v\_n \subseteq v\_{n+1}$,
- sinon $x = v\_n$, et $v\_n \subseteq v\_{n+1}$ par définition de $v\_{n+1}$.

Dans les deux cas $x \subseteq v\_{n+1}$ : $v\_{n+1}$ est transitif.
{% enddetails %}

La transitivité permet de lire l'ordre des entiers sur les ensembles :

<span id="von-neumann-ordre"></span>

{% proposition %}
Pour tous $m, n \in \mathbb{N}$, on a : $m \leq n \iff v\_m \subseteq v\_n$. De plus, $m < n \iff v\_m \in v\_n \iff v\_m \subsetneq v\_n$.
{% endproposition %}
{% details "preuve", "open" %}
On utilise que $v\_n = \\{v\_k \mid k \in \mathbb{N},\\; k < n\\}$ et que les $v\_k$ sont deux à deux distincts.

- $m < n \iff v\_m \in v\_n$ : $v\_m$ est un élément de $v\_n$ si et seulement s'il est égal à l'un des $v\_k$ avec $k < n$. Comme les $v\_k$ sont deux à deux distincts, cela revient à $m = k$ pour un certain $k < n$, c'est-à-dire $m < n$.
- $m < n \Rightarrow v\_m \subsetneq v\_n$ : si $m < n$, alors $v\_m \in v\_n$ d'après le point précédent, donc $v\_m \subseteq v\_n$ par transitivité de $v\_n$. L'inclusion est stricte car $v\_m \in v\_n$ alors que $v\_m \notin v\_m$ (on n'a pas $m < m$).
- $v\_m \subsetneq v\_n \Rightarrow m < n$ : si on n'avait pas $m < n$, on aurait soit $m = n$ et alors $v\_m = v\_n$, soit $n < m$ et alors $v\_n \subsetneq v\_m$ d'après le point précédent. Les deux cas contredisent $v\_m \subsetneq v\_n$.

On en déduit $m \leq n \iff v\_m \subseteq v\_n$ en ajoutant le cas $m = n$, pour lequel $v\_m = v\_n$.

{% enddetails %}

{% retenir %}
Grâce à la transitivité, l'ordre des entiers se lit sur les ensembles de von Neumann :

<div>
$$
m \leq n \iff v_m \subseteq v_n
$$
</div>

Les inégalités strictes correspondent à l'appartenance, $m < n \iff v\_m \in v\_n$, et l'ensemble $v\_n$ a exactement $n$ éléments.
{% endretenir %}

{% exercice %}

Montrez que les [puissances itérées](#puissances-itérées) $\mathcal{P}^i(\varnothing)$ de l'ensemble vide sont toutes transitives.

{% endexercice %}
{% info %}
Vous pourrez montrer qu'un ensemble $E$ est transitif si et seulement si $E \subseteq \mathcal{P}(E)$.
{% endinfo %}
{% details "corrigé" %}

Pour $x \in E$, dire que $x \subseteq E$ revient à dire que $x \in \mathcal{P}(E)$. Donc « tout élément de $E$ est une partie de $E$ » signifie exactement « tout élément de $E$ est un élément de $\mathcal{P}(E)$ », c'est-à-dire $E \subseteq \mathcal{P}(E)$.

On conclut en remarquant qu'on a montré dans l'exercice sur les puissances itérées que $\mathcal{P}^i(\varnothing) \subseteq \mathcal{P}^{i+1}(\varnothing) = \mathcal{P}(\mathcal{P}^i(\varnothing))$.

{% enddetails %}

### <span id="ensembles-infinis"></span>L'ensemble $\mathbb{N}$

La construction de von Neumann donne chaque entier $v\_n$, mais pas l'ensemble $\mathbb{N}$ de tous les entiers. Pourquoi cet ensemble existe-t-il ?

Les règles de construction d'ensembles vues jusqu'ici (réunion, [parties](#parties), compréhension, …) ne produisent que des ensembles finis à partir d'ensembles finis : elles permettent de construire chaque $v\_n$, mais jamais un ensemble qui les contienne tous. On ne peut pas non plus écrire $\\{x \mid x \text{ est un entier}\\}$ : la compréhension demande un ensemble de départ déjà connu. L'existence d'un ensemble infini doit donc être posée comme un axiome.

{% definition "Ensemble inductif" %}
Un ensemble $I$ est **_inductif_** si :

- $\varnothing \in I$,
- pour tout $x \in I$, on a $x \cup \\{x\\} \in I$.
{% enddefinition %}

Un ensemble inductif contient $v\_0 = \varnothing$, puis $v\_1$, $v\_2$, et tous les $v\_n$. Il peut aussi contenir d'autres éléments.

{% note "**Axiome de l'infini**" %}
Il existe un ensemble inductif.
{% endnote %}

On peut alors définir $\mathbb{N}$ en compréhension, en sélectionnant des éléments d'un ensemble inductif $I$ donné par l'axiome :

<div>
$$
\mathbb{N} \coloneqq \{x \mid x \in I,\; x \text{ appartient à tout ensemble inductif}\}
$$
</div>

Cet ensemble ne dépend pas du choix de $I$ : c'est le plus petit ensemble inductif, et ses éléments sont exactement les entiers de von Neumann $v\_n$.

Cette définition contient le principe de récurrence : une partie de $\mathbb{N}$ qui contient $0 = \varnothing$ et qui est stable par successeur $x \mapsto x \cup \\{x\\}$ est inductive, elle contient donc $\mathbb{N}$. Les entiers et la récurrence sont les deux faces d'une même notion, ce que l'on retrouve avec les [axiomes de Peano](../../récurrence/#axiomes-peano).

### <span id="relatifs-classes"></span>L'ensemble $\mathbb{Z}$

Au début de cette page, on a décrit $\mathbb{Z}$ comme $\\{n \mid n \in \mathbb{N}\\} \cup \\{-n \mid n \in \mathbb{N}\\}$, en supposant connu ce qu'est $-n$. Pour le construire à partir de $\mathbb{N}$ seul, l'idée est de représenter un entier relatif par une différence $a - b$ d'entiers naturels, c'est-à-dire par un couple $(a, b)$ de $\mathbb{N} \times \mathbb{N}$. Mais plusieurs couples représentent la même différence : $(0, 2)$, $(1, 3)$ et $(5, 7)$ représentent tous $-2$. Or $a - b = a' - b'$ si et seulement si $a + b' = a' + b$, égalité qui ne fait intervenir que des entiers naturels et des additions.

Pour regrouper les couples qui représentent le même entier, on utilise la notion de relation d'équivalence :

<span id="relation-équivalence"></span>

{% definition "Relation d'équivalence" %}
Une **_relation_** $\sim$ sur un ensemble $E$ associe à chaque couple $(x, y)$ de $E \times E$ une valeur vraie ou fausse, notée $x \sim y$ lorsqu'elle est vraie. C'est une **_relation d'équivalence_** si elle est :

- **_réflexive_** : $x \sim x$ pour tout $x \in E$,
- **_symétrique_** : si $x \sim y$ alors $y \sim x$,
- **_transitive_** : si $x \sim y$ et $y \sim z$ alors $x \sim z$.

La **_classe d'équivalence_** de $x \in E$ est l'ensemble $[x] \coloneqq \\{y \mid y \in E,\; x \sim y\\}$ des éléments équivalents à $x$.
{% enddefinition %}

Les classes d'équivalence de deux éléments sont soit égales (si $x \sim y$), soit disjointes : elles découpent $E$ en morceaux disjoints, et chaque élément de $E$ est dans exactement une classe.

{% proposition %}
La relation définie sur $\mathbb{N} \times \mathbb{N}$ par $(a, b) \sim (a', b')$ si $a + b' = a' + b$ est une relation d'équivalence.
{% endproposition %}
{% details "preuve", "open" %}
Elle est réflexive car $a + b = a + b$ et symétrique car l'égalité $a + b' = a' + b$ est symétrique.

Pour la transitivité, supposons $a + b' = a' + b$ et $a' + b'' = a'' + b'$. En additionnant les deux égalités :

<div>
$$
a + b'' + (a' + b') = a'' + b + (a' + b')
$$
</div>

et en simplifiant par $a' + b'$ : $a + b'' = a'' + b$, c'est-à-dire $(a, b) \sim (a'', b'')$.
{% enddetails %}

{% definition "Entiers relatifs" %}
L'ensemble des **_entiers relatifs_** est l'ensemble des classes d'équivalence de $\sim$ :

<div>
$$
\mathbb{Z} \coloneqq \{[(a, b)] \mid (a, b) \in \mathbb{N} \times \mathbb{N}\}
$$
</div>

On le munit de l'**_ordre_** $[(a, b)] \leq [(c, d)]$ si $a + d \leq c + b$, ce qui correspond à $a - b \leq c - d$. C'est un **_ordre total_** : deux entiers relatifs sont toujours comparables.
{% enddefinition %}

Il faut vérifier que cette définition ne dépend pas du couple choisi dans chaque classe : si $(a, b) \sim (a', b')$, alors $a + d \leq c + b$ si et seulement si $a + d + b' \leq c + b + b'$, c'est-à-dire $a' + b + d \leq c + b + b'$ puisque $a + b' = a' + b$, ou encore $a' + d \leq c + b'$ en retirant $b$. Cet ordre est total puisque l'ordre sur $\mathbb{N}$ l'est : on a toujours $a + d \leq c + b$ ou $c + b \leq a + d$.

Toute classe contient un unique couple de la forme $(n, 0)$ ou $(0, n)$ : si $a \geq b$ alors $(a, b) \sim (a - b, 0)$, et sinon $(a, b) \sim (0, b - a)$. On note donc $n \coloneqq [(n, 0)]$ et $-n \coloneqq [(0, n)]$, ce qui redonne la description du début de la page : $\mathbb{Z} = \\{n \mid n \in \mathbb{N}\\} \cup \\{-n \mid n \in \mathbb{N}\\}$, avec $0 = -0 = [(0, 0)]$. Par exemple :

<div>
$$
-2 = [(0, 2)] = \{(0, 2), (1, 3), (2, 4), \dots\}
$$
</div>

### <span id="rationnels-classes"></span>L'ensemble $\mathbb{Q}$

{% lien %}
[Nombre rationnel](https://fr.wikipedia.org/wiki/Nombre_rationnel)
{% endlien %}

Au début de cette page, on a écrit $\mathbb{Q}$ comme l'ensemble des fractions $\frac{p}{q}$, en supposant connu ce qu'est une fraction. Une fraction n'est cependant pas simplement un couple $(p, q)$ : les couples $(1, 2)$ et $(2, 4)$ sont différents alors que les fractions $\frac{1}{2}$ et $\frac{2}{4}$ sont égales. L'idée est de regrouper tous les couples qui représentent la même fraction : $\frac{p}{q} = \frac{p'}{q'}$ si et seulement si $p \cdot q' = p' \cdot q$, égalité qui ne fait intervenir que des entiers.

On procède donc comme pour $\mathbb{Z}$ : on considère des couples de $\mathbb{Z} \times \mathbb{N}^\star$, avec $\mathbb{N}^\star \coloneqq \mathbb{N} \backslash \\{0\\}$, et on regroupe ceux qui représentent la même fraction grâce à une [relation d'équivalence](#relation-équivalence).

{% proposition %}
La relation définie sur $\mathbb{Z} \times \mathbb{N}^\star$ par $(p, q) \sim (p', q')$ si $p \cdot q' = p' \cdot q$ est une relation d'équivalence.
{% endproposition %}
{% details "preuve", "open" %}
Elle est réflexive car $p \cdot q = p \cdot q$ et symétrique car l'égalité $p \cdot q' = p' \cdot q$ est symétrique.

Pour la transitivité, supposons $p \cdot q' = p' \cdot q$ et $p' \cdot q'' = p'' \cdot q'$. En multipliant la première égalité par $q''$ et en utilisant la seconde :

<div>
$$
p \cdot q'' \cdot q' = p' \cdot q'' \cdot q = p'' \cdot q' \cdot q
$$
</div>

Comme $q' \neq 0$, on peut simplifier par $q'$ : $p \cdot q'' = p'' \cdot q$, c'est-à-dire $(p, q) \sim (p'', q'')$.
{% enddetails %}

{% definition "Rationnels" %}
L'ensemble des **_rationnels_** est l'ensemble des classes d'équivalence de $\sim$ :

<div>
$$
\mathbb{Q} \coloneqq \{[(p, q)] \mid (p, q) \in \mathbb{Z} \times \mathbb{N}^\star\}
$$
</div>

On note $\frac{p}{q} \coloneqq [(p, q)]$ la classe du couple $(p, q)$, et on munit $\mathbb{Q}$ de l'**_ordre total_** $\frac{p}{q} \leq \frac{p'}{q'}$ si $p \cdot q' \leq p' \cdot q$.
{% enddefinition %}

Il faut vérifier que cette définition ne dépend pas du couple choisi dans chaque classe : si $(p, q) \sim (r, s)$, alors $p \cdot q' \leq p' \cdot q$ si et seulement si $p \cdot q' \cdot s \leq p' \cdot q \cdot s$ (on multiplie par $s > 0$), c'est-à-dire $r \cdot q \cdot q' \leq p' \cdot q \cdot s$ puisque $p \cdot s = r \cdot q$, ou encore $r \cdot q' \leq p' \cdot s$ en simplifiant par $q > 0$. Cet ordre est total puisque celui de $\mathbb{Z}$ l'est.

Chaque classe est une partie de $\mathbb{Z} \times \mathbb{N}^\star$ : $\mathbb{Q}$ est donc une partie de $\mathcal{P}(\mathbb{Z} \times \mathbb{N}^\star)$, ce qui en fait une définition en compréhension valide. Par exemple :

<div>
$$
\frac{1}{2} = [(1, 2)] = \{(1, 2), (2, 4), (3, 6), \dots\} = [(2, 4)] = \frac{2}{4}
$$
</div>

L'égalité $\frac{1}{2} = \frac{2}{4}$ n'est plus une convention : c'est l'égalité de deux ensembles.

### <span id="réels-coupures"></span>L'ensemble $\mathbb{R}$

{% lien %}

- [Coupure de Dedekind](https://fr.wikipedia.org/wiki/Coupure_de_Dedekind)
- [Construction des nombres réels](https://fr.wikipedia.org/wiki/Construction_des_nombres_r%C3%A9els)

{% endlien %}

Les rationnels ont été [construits à partir des entiers relatifs](#rationnels-classes). Pour les réels, l'idée de Dedekind (1872) est qu'un réel $x$ est entièrement déterminé par l'ensemble des rationnels qui lui sont strictement inférieurs : $\\{q \mid q \in \mathbb{Q},\\; q < x\\}$. On ne peut pas utiliser cette écriture comme définition, puisque $x$ n'existe pas encore, mais on peut caractériser les parties de $\mathbb{Q}$ qui ont cette forme :

{% definition "Coupure" %}
Une **_coupure_** est une partie $A$ de $\mathbb{Q}$ telle que :

- $A \neq \varnothing$ et $A \neq \mathbb{Q}$,
- $A$ est **_stable vers le bas_** : si $a \in A$ et $q \in \mathbb{Q}$ avec $q < a$, alors $q \in A$,
- $A$ n'a pas de plus grand élément : pour tout $a \in A$, il existe $a' \in A$ avec $a < a'$.

On définit alors l'ensemble des réels comme l'ensemble des coupures :

<div>
$$
\mathbb{R} \coloneqq \{A \mid A \in \mathcal{P}(\mathbb{Q}),\; A \text{ est une coupure}\}
$$
</div>

muni de l'**_ordre total_** donné par l'inclusion : $A \leq B$ si $A \subseteq B$.
{% enddefinition %}

C'est une description en compréhension au sens strict : on sélectionne des éléments de l'ensemble déjà connu $\mathcal{P}(\mathbb{Q})$ par une propriété.

On peut associer une coupure à tout réel $x$ en regardant son écriture décimale. Par exemple, si $x = 3.14159\dots$, ses troncatures $d\_0(x) = 3$, $d\_1(x) = 3.1$, $d\_2(x) = 3.14$, _etc_ sont des rationnels qui croissent vers $x$, avec $d\_n(x) \leq x < d\_n(x) + 10^{-n}$. Un rationnel $q$ est strictement plus petit que $x$ si et seulement s'il est strictement plus petit que l'une de ses troncatures. La coupure associée à $x$ est alors :

<div>
$$
\hat{x} \coloneqq \{q \mid q \in \mathbb{Q},\; \text{il existe } n \in \mathbb{N} \text{ tel que } q < d_n(x)\}
$$
</div>

L'ordre sur les réels est l'inclusion des coupures, comme pour les [entiers de von Neumann](#von-neumann-ordre) : $A \leq B$ si $A \subseteq B$ (et donc $A < B$ si $A \subsetneq B$). On retrouve ainsi l'ordre usuel des réels, et c'est bien un ordre total :

<span id="coupures-ordre"></span>

{% proposition %}
Si $A$ et $B$ sont deux coupures, alors $A \subseteq B$ ou $B \subseteq A$.
{% endproposition %}
{% details "preuve", "open" %}
Supposons que $A \not\subseteq B$ : il existe $a \in A$ avec $a \notin B$. Soit $b \in B$. Si on avait $a \leq b$, alors $a \in B$ (c'est $b$ lui-même si $a = b$, et par stabilité vers le bas sinon), ce qui est exclu. On a donc $b < a$, et $b \in A$ par stabilité vers le bas de $A$. Ceci étant vrai pour tout $b \in B$, on a $B \subseteq A$.
{% enddetails %}

{% retenir %}
L'ordre des réels se lit sur les coupures. Pour deux réels $x$ et $y$, de coupures respectives $\hat{x}$ et $\hat{y}$ :

<div>
$$
x \leq y \iff \hat{x} \subseteq \hat{y}
$$
</div>

{% endretenir %}

