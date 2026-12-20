---
layout: layout/post.njk

title: Arbres

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Explorer les propriétés et l'intérêt de l'arbre.

{% definition "Arbre" %}
Un **_arbre_** est un _graphe_ $T = (V, E)$ qui est :

- [connexe](../../chemins-cycles-connexite/#définition-connexe)
- [sans cycle](../../chemins-cycles-connexite/#définition-cycle)

{% enddefinition %}

Par exemple, seul le graphe du milieu est un arbre parmi les 3 graphes ci-dessous :

| :-: | :-: | :-: |
|![graphe A](./arbre-A.png)|![graphe B](./arbre-B.png)|![graphe C](./arbre-C.png)
|graphe connexe mais contient des cycles|graphe connexe et sans cycle| graphe sans cycle mais pas connexe|

Finissons cette partie par une définissions filant la métaphore botaniste :

{% definition "Forêt" %}
Un _graphe_ dont chaque partie connexe est un arbre est appelée une **_forêt_**.

{% enddefinition %}


Les définitions précédentes concernaient les graphes, il existe un pendant pour les graphes orientés, les arborescences :

{% definition "Arborescence" %}
Une _**arborescence**_ est un graphe orienté $G = (V, E)$ tel que :

- si $xy \in E$ alors $yx \notin E$
- le graphe $T = (V, E')$ tel que $xy \in E'$ si et seulement si $xy \in E$ ou $yx \in E$ est un arbre
- tel qu'il existe un sommet $r$, appelé **_racine_** tel que pour tout $x \in V$ il existe un chemin allant de $r$ à $x$ dans $G$.

{% enddefinition %}

On a parfois envie que les chemin ailles vers la racine plutôt qu'en partent et a pour ça la notion d'arbre dirigé enraciné :

{% definition "Arbre dirigé enraciné" %}
Un _**arbre dirigé enraciné en $r$**_ (on dit aussi _**arbre dirigé planté en $r$**_) est un graphe orienté $G = (V, E)$ si et seulement le graphe $G' = (V, E')$ tel que $xy \in E'$ si et seulement si $yx \in E$ est une arborescence de racine $r$.

{% enddefinition %}

Ainsi le graphe de gauche est un arbre, celui du milieu une arborescence avec le sommet rouge en racine et celui de droite un arbre dirigé enraciné en le sommet rouge :

![arbre et arborescence](./arbre-arbo.png)


## Propriétés fondamentales

Nous allons montrer ici 5 propriétés équivalentes permettant de caractériser un arbre. Les propriétés sont intéressantes et la façon de les prouver également :

{% proposition "", "Théorème" %}
Les cinq propositions suivantes sont équivalentes :

1. $G=(V, E)$ est un arbre
2. $G=(V, E)$ est connexe et $\vert E \vert = \vert V \vert - 1$
3. $G=(V, E)$ est sans cycle et $\vert E \vert = \vert V \vert - 1$
4. $G=(V, E)$ est sans cycle et l'ajout d'une arête quelconque crée un cycle
5. $G=(V, E)$ est connexe et la suppression d'une arête quelconque le déconnecte

{% endproposition %}

{% details "preuve", "open" %}
- $1 \Rightarrow 2$ : par définition
- $2 \Rightarrow 3$ : S'il existait un cycle, on pourrait en enlever une arête et $G$ resterait connexe. Or [on a vu](../../chemins-cycles-connexite/#prop-connexe-min) que tout graphe connexe possède au moins $\vert V \vert - 1$ arêtes ce qui apporte une contradiction
- $3 \Rightarrow 4$ [On a vu](../../chemins-cycles-connexite/#prop-connexe-cycles) que tout graphe sans cycle possède au plus $\vert V \vert - 1$ arêtes
- $4 \Rightarrow 5$ Si le graphe n'était pas connexe, on pourrait ajouter une arête reliant deux de ses composantes connexes sans rajouter de cycle
- $5 \Rightarrow 1$ Si le graphe possédait un cycle, on pourrait supprimer une arête de ce cycle sans déconnecter le graphe

{% enddetails %}

Ces équivalences nous permettent de trouver un algorithme efficace pour savoir si un graphe est un arbre. Trouvez le :

{% exercice %}

Montrez que la proposition précédente permet de créer un algorithme en $\mathcal{O}(\vert V \vert)$ pour savoir si un graphe $G=(V, E)$ est un arbre.

{% endexercice %}
{% details "solution" %}

On commence par vérifier que le graphe a $\vert V \vert -1$ arêtes. Si c'est le cas, on utilise [l'algorithme de recherche des composantes connexes](../../chemins-cycles-connexite/#algorithme-connexe) qui est en $\mathcal{O}(\vert E \vert)$, donc en $\mathcal{O}(\vert V \vert)$ dans notre cas pour vérifier qu'il n'y a bien qu'une composante connexe.

{% enddetails %}

Le théorème précédent est important car il montre l'optimalité d'un arbre : c'est le graphe avec un nombre minimum d'arête qui est connexe. C'est pourquoi cette structure est très utilisé dans les problèmes de réseaux réels. Cette optimalité vient avec un coût puisque si une arête casse, on déconnecte le graphe.

De plus, cette optimalité minimale fait que nombre de problèmes compliqués (voir NP-complets) deviennent facile (polynomial et souvent linéaire) sur les arbres.

{% proposition "", "Théorème" %}
Les trois propositions suivantes sont équivalentes :

1. $G=(V, E)$ est une arborescence de racine $r$
2. $G=(V, E)$ est sans circuit et il existe un sommet $r$ pour lequel $\delta^{-}(r) = 0$ et  $\delta^{-}(x) = 1$ pour tout autre sommet
3. $G=(V, E)$ est connexe et il existe un sommet $r$ pour lequel $\delta^{-}(r) = 0$ et  $\delta^{-}(x) = 1$ pour tout autre sommet
{% endproposition %}

{% details "preuve", "open" %}

> TBD (mais clair)

{% enddetails %}

<!-- > TBD 
> 
> existence de la médiane
 -->


## Sommets et feuilles

{% definition "Feuille et sommet interne d'un arbre" %}
Une **_feuille_** d'un arbre $T = (V, E)$ est un sommet de degré 1. Un **_sommet interne_** est un sommet de degré strictement supérieur à 1.
{% enddefinition %}
{% definition "Feuille et sommet interne d'une arborescence" %}
Une **_feuille_** d'une arborescence $T = (V, E)$ est un sommet de degré sortant 0. Un **_sommet interne_** est un sommet de degré sortant strictement supérieur à 0.
{% enddefinition %}

Commençons par une propriété sympathique des feuilles d'un arbre :

{% proposition %}
Tout arbre avec 3 sommets ou plus possède toujours :

- au moins 2 feuilles
- au moins un sommet interne.

{% endproposition %}
{% details "preuve", "open" %}
Comme un arbre est connexe, tout sommet a un degré supérieur ou égal à 1.
S'il y avait 1 feuille ou moins, on aurait $\sum\delta(x) \geq 2(n-1) + 1 = 2n-1$. Or $\sum\delta(x) = 2\vert E \vert = 2n-2$, ce qui est impossible.

Enfin, si un arbre ne possédait que des feuilles, on aurait $\sum\delta(x) = n = 2\vert E \vert = 2n-2$, ce qui n'est possible que pour $n=2$.
{% enddetails %}

Pour se familiariser avec les feuilles, commençons par résoudre l'exercice suivant :

<span id="exercice-3-régulier"></span>
{% exercice %}

Montrez que si $T = (V, E)$ est un arbre tel que tout sommet interne est de degré 3 (on appelle ces arbres **_ternaire_**) alors si $p$ est le nombre de ses feuilles et $q$ le nombre de ses sommets internes on a :

- $p = q + 2$
- $\vert V \vert = 2p-2$
- $\vert E \vert = 2p-3$

{% endexercice %}
{% details "solution" %}

Si on note $p$ le nombre de feuilles et $q$ le nombre de sommets intérieur, on a : $\vert V \vert = p + q = \vert E \vert +1 $. De là si $p = q + 2$ on a bien $\vert V \vert = 2p-2$ et $\vert E \vert = 2p-3$.

Comme la somme des degrés $p + 3q$ vaut 2 fois le nombre d'arête, donc $\vert E \vert = 1/2 \cdot (p+3q) = p + q - 1$.
On a alors $2(p+q-1) = p+3q$, ce qui donne $p = q + 2$ et termine la preuve.

{% enddetails %}

Un des principal intérêt des feuilles est que cela permet d'associer aux arbres un **_schéma d'élimination_** aux arbres. Commençons par un petit exercice pour le voir :

{% exercice %}

Montrez que si $T = (V, E)$ est un arbre et $x\in V$ une de ses feuilles, alors $T\backslash \\{x\\}$ est un arbre.

{% endexercice %}
{% details "solution" %}

Comme $x$ est une feuille de $T$ :

- $T\backslash \\{x\\}$ est connexe,
- $T\backslash \\{x\\}$ à $\vert V \vert - 2$ arêtes

C'est donc un arbre.
{% enddetails %}

Et que se passe-t-il si on supprime un sommet interne ?

{% exercice %}

Montrez que si $T = (V, E)$ est un arbre et $x\in V$ un de ses sommets internes, alors $T\backslash \\{x\\}$ est une forêt avec $\delta_T(x) > 1$ parties connexes.

{% endexercice %}
{% details "solution" %}

Comme le degré d'un sommet interne est strictement plus grand que 1, $T\backslash \\{x\\}$ ne peut pas être connexe (il n'a pas assez d'arête) mais chaque composante connexe ne peut avoir de cycles (sinon $T$ en aurait) : ce sont des arbres.

Le même raisonnement implique que supprimer une arête d'un arbre produit une forêt de 2 arbres. Comme on en supprime $\delta(x)$, on produit $\delta(x)$ composantes connexes (on supprime itérativement les arêtes $xy$ de la composante connexe contenant $x$).

{% enddetails %}

Les deux exercices précédents nous permettent de conclure sur l'existence des **_ordres d'effeuillage_** pur tout arbre :

{% definition "Ordre d'effeuillage" %}

Pour tout arbre $T = (V, E)$, les ordres $x_1, \dots, x_n$ de ses sommets tels que $T \backslash \\{x_1, x_2, \dots x_i\\}$ est un arbre pour tout $1\leq i < \vert V \vert$ sont appelées **_ordre d'effeuillage_**.
{% enddefinition %}

Les ordre d'effeuillage permettent tout un tas de raisonnements par récurrence et sont a la base de nombre d'algorithmes d'arbres car ils préserve la structure de l'arbre.

Terminons cette partie par un petit exercice utilisant les feuilles et les ordres d'effeuillages.

{% exercice %}
Montrez que si $T = (V, E)$ est un arbre et $x$ un sommet :

- tout parcours DFS en partant de $x$ est un effeuillage de $T$,
- les ensembles $S(x, y) = \\{z | y \text{ est sur le chemin entre }x \text{ et } z\\}$ sont des intervalles.
{% endexercice %}
{% details "corrigé" %}

Un DFS sur un arbre va s'arrêter aux feuilles. De plus il est clair que l'ordre produit par une DFS à partir de $x$ va placer les éléments de $S(x, y)$ avant $y$ en un bloc : lorsque le DFS passe par $y$ la première fois tous les éléments suivant placés dans l'ordre jusqu'à l'ajout de $y$ seront dans $S(x, y)$.

On en déduit que :

- en supprimant tous les sommets avant $y$ dans l'ordre du DFS, $y$ est une feuille,
- si $z, z' \in S(x, y)$, alors tout l'intervalle $[z, z']$ est dans $S(x, y)$

{% enddetails %}

## Chemins et arbres

{% proposition %}

Un graphe est un arbre si et seulement si quels que soient deux sommets $x$ et $y$, il n'existe qu'un seul chemin entre $x$ et $y$.

{% endproposition %}
{% details "preuve", "open" %}
Le graphe est connexe.

S'il existait 2 chemins distincts pour aller de $x$ à $y$ on se placerait au premier élément distinct et au premier élément en commun après celui-ci et on aurait un cycle.
{% enddetails %}

{% proposition "", "Corollaire" %}

Pour une arborescence de racine $r$, pour chaque sommet $x$ il existe un unique chemin allant $r$ à $x$.

{% endproposition %}
{% details "preuve", "open" %}

> TBD : clair car le graphe associé est un arbre.
{% enddetails %}

Enfin terminons cette partie par un petit exercice structurel qui introduit la notion de médiane dans les arbres :

{% exercice %}
Montrez que si $T = (V, E)$ est un arbre et $x$, $y$ et $z$ trois sommets. Il existe un unique sommet qui est à la fois sur le chemin entre $x$ et $y$, le chemin entre $x$ et $z$ et sur le chemin entre $y$ et $z$.

{% endexercice %}
{% details "corrigé" %}

Se déduit de l'unicité des chemins. Considérant les chemins :

- $x = u_0 \dots u_k = y$
- $z = v_0 \dots v_l = z$

Si $u_i = v_j$ alors $u_i \dots u_k = v_j \dots v_l$ car sinon, comme $u_k = v_l - y$ il existerait un cycle dans l'arbre. Le plus petit indice $i$ et $j$ tel que $u_i = v_j$ est aussi sur le chemin entre $x$ et $z$ et on est dans la situation ci-dessous ($t$ pouvant être égal à $x$, $y$ ou $z$) :

![médiane](./mediane.png)

Et $t$ est bien l'unique intersection des 3 chemins.
{% enddetails %}
{% info %}
Cette notion d'intersection de chemins se généralise dans un type de graphes particulier appelé [graphes médians](https://fr.wikipedia.org/wiki/Graphe_m%C3%A9dian). Les[hypercubes](https://fr.wikipedia.org/wiki/Hypercube_(graphe)) en sont des exemples.
{% endinfo %}

## Encodage

> TBD écrire propre

Codage par parant pour les arborescence se dérive en un codage pour les arbre en choisissant une racine ($T[r] = r$ pour celle là)

> Trouver un encodage par racine peut se faire facilement avec un parcours.
<!-- TBD

> TBD une fois qu'on a un codage par père on peut trouve un chemin entre tout x et y en O(longueur du chemin).
> On remonte de 1 étape en x et en y en marquant chaque père par la position trouvée (pas besoin de savoir lequel puisqu'on va le marquer par l'un et le retrouver par l'autre). Lorsqu'on trouve un élément déjà vu on s'arrête.
> et on raboute les deux chemins jusqu'à la position du sommet marqué
> ON peut faire une marque (x, y, position) comme ça on peut faire plusieurs chemins 
>
> On peut faire tout x et tout y et mettre l'élément en commun (la médiane) dans M[x, y] 

-->
