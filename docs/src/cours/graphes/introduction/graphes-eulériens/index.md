---
layout: layout/post.njk
title: Parcours Eulériens

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Voir grâce à l'exemple des circuits eulériens ce qu'est un chemin, un cycle, et nos premiers algorithmes de graphes.

## Le problème concret ou _"comment ne pas aller se promener"_

C'est un retour aux sources s'il l'on peut dire puisqu'il s'agit du problème des [7 ponts de Königsberg](https://fr.wikipedia.org/wiki/Probl%C3%A8me_des_sept_ponts_de_K%C3%B6nigsberg), qui permit à [Euler](https://fr.wikipedia.org/wiki/Leonhard_Euler) d'inventer la théorie des graphes pour éviter d'aller se balader.

La ville de Kaliningrad (anciennement appelée Königsberg) possédait 7 ponts aux 18ème siècle qui enjambent la Pregel. Ca ressemblait un peu à ça ([cliquez pour voir les 7 ponts en vrai](https://www.google.com/maps/d/viewer?msa=0&mid=1eyTkT4J8X_GRGc1qccm-iDbdZQo&ll=54.708383%2C20.508084000000014&z=15)):

![ponts de Königsberg](https://upload.wikimedia.org/wikipedia/commons/5/5d/Konigsberg_bridges.png)


L'histoire veut qu'une tradition bourgeoise (et noble) de l'époque soit de faire les ballades digestives autour de ces ponts en essayant de tous les traverser une fois et de revenir à son point de départ.

Personne n'y arrivant, le jeu devint fort populaire. Sauf qu'Euler, s'il y a bien une chose qu'il n'aimait pas, c'était les ballades.

Du coup, un après-midi, plutôt que d'aller se balader il griffonna le schéma suivant sur un coin de nappe et démontra à l'assistance médusée qu'il était impossible de faire ce qu'ils voulaient faire et que donc il préférait reprendre un peu de tarte que d'essayer un truc impossible.

Euler avait d'un coup prix 1kg et inventé la théorie des graphes. Le dessin qu'Euler griffonna était celui-ci :

![graphe_7_ponts](./graphe_7_ponts.png)

C'est un multi-graphe non orienté et est une modélisation du problème, les sommets $A$, $B$, $C$ et $D$ représentant les quatre berges de la ville et les arêtes les 7 ponts.

Le problème revient maintenant de trouver un cycle qui passe par toutes les arêtes du multi-graphe.

## Problème de graphe

<div id="definition-cycle-eulerien"></div>
{% definition "Cycle eulérien" %}
Soit $G= (V, E)$ un **multi-graphe non orienté**. Un **cycle eulérien** de $G$ est un cycle passant par toutes les arêtes du graphe.
{% enddefinition %}
{% info %}
Comme les arêtes d'un cycle n'y apparaissent qu'une seule fois, un cycle eulérien passe exactement une fois par toutes les arêtes du graphe.
{% endinfo %}

### C'est impossible dans l'exemple

Avec notre graphe c'est **impossible** car il faut pouvoir repartir d'un sommet après en être arrivé. Si $u_0\dots u_m$ était un tel cycle ($u_0 = u_m$) alors pour tout $u_i$ on aurait que $u_{i-1}u_i$ (pour $0< i$) et $u_iu_{i+1}$ (pour $i < m$) seraient des arêtes du graphes. Comme le chemin passe une seule fois par chaque arête toutes les arêtes de $u_i$ sont dans le cycle et on en conclut que $\delta(u_i)$ est paire.

Comme $\delta(C) = 3$ et est impair, il est impossible de trouver un cycle eulérien dans notre graphe.

### Une implication

La remarque précédente nous donne une implication importante :

{% note "**Proposition**" %}
**S'il existe** un cycle eulérien pour un multi-graphe non-orienté $G$, **alors** tout sommet de ce graphe est de degré pair.
{% endnote %}

### La réciproque sur un exemple ?

Le graphe suivant a tous ses degrés pair :

![est-ce possible](./possible_eulerien.png)

{% exercice %}
Pouvez-vous trouver un cycle eulérien ?
{% endexercice %}
{% details "solution" %}
Oui c'est possible avec l'ordre dans lequel examiner les sommets du chemin.

![une réponse possible](./possible_eulerien_!.png)

Mais il y en a plein d'autres possibles !

{% enddetails %}

## Equivalence

Ce qui est très beau c'est que la réciproque complète est vraie. On a le théorème suivant :

{% note "**Proposition**" %}
Un multi-graphe non orienté connexe admet un cycle eulérien si et seulement si le degré de tout ses sommets est pair.
{% endnote %}
{% details "démonstration ⇒", "open" %}
On l'a déjà prouvé, mais refaisons le pour la complétion.

Si un cycle Eulérien $u_0 \dots u_k$ existe, à chaque $u_i$ : $u_{i-1}u_i$ et $u_iu_{i+1}$ sont des arêtes du graphes. Comme le chemin passe une seule fois par chaque arête du graphe, à chaque fois que l'on rencontre un sommet donné $x$, on lui trouve 2 nouvelles arêtes. On en conclut que $\delta(x)$ est égal au nombre de fois où $x$ apparaît dans le cycle fois 2 : c'est donc pair.
{% enddetails %}
{% details "démonstration ⇐", "open" %}

1. Comme notre graphe est eulérien et connexe, les degrés de tous les sommets sont pairs et strictement positif : donc supérieur ou égal à 2. Il existe alors un cycle dans notre graphe.
2. en supprimant le cycle du graphe, on obtient toujours un graphe dont les degrés sont pairs (en supprimant un cycle on a supprimé un nombre pair d'arête pour chaque sommet apparaissant dans le cycle)
3. on supprime tous les sommets de degrés 0.
4. on est ramené à notre hypothèse de départ, c'est à dire un graphe où tous les sommets sont de degrés pairs et strictement positif.

L'algorithme ci-dessus nous permet de décomposer notre graphe en une série de cycles, disons qu'il y en a $m$. Il nous reste à former un énorme cycle à partir de ces petits cycle.

Pour cela, comme le graphe est connexe il va exister deux cycles $C_1$ et $C_2$ qui partagent un sommet $x$. On peut alors faire commencer les cycles $C_1$ et $C_2$ par $x$ et on peut coller les deux cycles ensemble en formant le cycle : $C_1 + C_2[1:]$. On est passé de $m$ cycles à $m-1$ cycles et on peut recommencer la procédure jusqu'à n'obtenir qu'un unique cycle qui est notre cycle eulérien.

{% enddetails %}

## Trouver un cycle Eulérien

On va se restreindre aux graphes non-orienté. Pour cela, notre codage par dictionnaire fonctionne tout à fait. Prenons par exemple le graphe :

![exemple Euler](./euler_exemple_1.png)

Nous n'allons pas encore nous préoccuper d'encodage du graphe pour les algorithmes : on utilisera celui (ou ceux !) qui impliquera la plus petite complexité.

### <span id="principe-algorithme"></span> Principe de l'Algorithme

La démonstration de la réciproque nous donne un algorithme de construction d'un cycle Eulérien pour un graphe $G = (V, E)$ vérifiant les conditions du théorème d'existence de cycle Eulérien :

```text
cycles = []
tant que G est non vide:
    soit c un cycle de G
    ajoute c à la liste cycles
    supprimer les arêtes de c dans G
    supprimer les sommets de degré 0 dans G

on concatène les cycles de la liste en un seul cycle qui est eulérien
```

#### 1ère itération

En prenant $1231$ comme premier cycle :

![exemple Euler](./euler_exemple_2.png)

#### 2ème itération

En prenant $35243$ comme second cycle :

![exemple Euler](./euler_exemple_3.png)

#### 3ème itération

Enfin, le troisième cycle est $4564$ :

![exemple Euler](./euler_exemple_4.png)

Une fois le graphe vidé, on concatène les cycles ensemble en collant deux à deux des cycles ayant un élément en commun. Ici, en commençant par concaténer le second $43524$ et troisième cycle $4564$ ensemble en $43524564$. On peut ensuite rajouter le premier cycle faisant commencer le cycle $43524564$ par deux $24564352$ puis en les collant ensemble $24564352312$ pour donner le cycle eulérien final.

### Gestion des cycles

Trouver un cycle peut se faire en utilisant l'algorithme du cours [`cycle_non_orienté(G,x)`{.language-}](../chemins-cycles-connexite#algo-cycle-non-oriente) (même s'il n'est pas optimal, pour de petits graphes le temps de calcul ne sera pas rédhibitoire). Il faut juste trouver un sommet de départ. Si on s'arrange pour supprimer du graphe les sommets sans arêtes, on peut prendre n'importe lequel.


Après itération des cycles, j'obtient la liste de cycles :

<div>
$$
[[1, 2, 5, 3, 1], [4, 2, 3, 4], [5, 4, 6, 5]]
$$
</div>

Pour concaténer deux cycles ensemble, il faut pouvoir faire commencer deux cycles par le même sommet par un sommet donné `x`{.language-}. Si le cycle est représenté par sa liste $c = [x_0, \dots, x_p]$ avec $x_0 = x_p$ il suffit de faire un décalage de liste. Par exemple le cycle commençant en $x_i$ est :

<div>
$$
c[i:] + c[:i] + [c[i]]
$$
</div>

Puis coller deux cycles $c_1$ et $c_2$ par un sommet commun `x`{.language-} (le premier et les dernier) :


<div>
$$
c_1 \oplus c_2 = c_1 + c_2[1:]
$$
</div>


Il suffit d'itérer le processus pour deux cycles en cherchant des cycles ayant un élément en commun.  Commençons par concaténer les deux derniers cycles de la liste par le sommet 4 :

<div>
$$
[4, 2, 3, 4] \oplus [5, 4, 6, 5] = [4, 2, 3, 4] \oplus [4, 6, 5, 4] = [4, 2, 3, 6, 5, 4]
$$
</div>

Notre liste devient :


<div>
$$
[[1, 2, 5, 3, 1], [4, 2, 3, 6, 5, 4]]
$$
</div>

On procède de même en concaténant nos cycle avec le sommet 3 :

<div>
$$
[1, 2, 5, 3, 1] \oplus [4, 2, 3, 6, 5, 4] = [ 3, 1, 2, 5, 3] \oplus [3, 6, 5, 4, 2, 3] = [3, 1, 2, 5, 4, 6, 5, 3, 4, 2, 3]
$$
</div>

## Algorithme optimal

> TBD à finir.
>
> TBD écrire algo cycle partant de x

On utilise [l'algorithme de Hierholzer](https://fr.wikipedia.org/wiki/Graphe_eul%C3%A9rien#Algorithme_de_Hierholzer) qui implémente l'idée précédente mais l'optimise.

Il fonctionne via cet algorithme :

```text
chemin(x, G):
    
    soit y un voisin de x dans G.
    on supprime xy de G
    c = [x, y]
    tant que c[-1] ≠ x:
        soit y un voisin de c[-1]
        on supprime c[-1]y de G
        c = c + [y]

    rendre c

```

{% note "**Proposition**" %}
Si G est eulérien l'algorithme chemin fonctionne.
{% endnote %}
{% details "preuve", "open" %}

Seuls c[0] et c[-1] sont de degrés impair dans le G courant. Comme initialement les sommets de G sont tous de degré pair : on retombera forcément sur c[0] à un moment.
{% enddetails %}

1. Construction d'un premier cycle élémentaire : partir d'un sommet arbitraire et suivre des arêtes non encore utilisées jusqu'à revenir nécessairement à ce sommet (c'est garanti par la parité des degrés — chaque fois qu'on entre dans un sommet autre que le départ, il reste une arête pour en sortir).
2. Extension du circuit : tant qu'il existe un sommet du circuit courant ayant des arêtes non utilisées, on part de ce sommet, on construit un nouveau circuit avec les arêtes restantes (on pourra toujours retomber sur le sommet d'origine !), et on l'insère dans le circuit courant à cet endroit en repérant la position des nouveaux éléments
3. On répète jusqu'à épuisement de toutes les arêtes.

```text
itérativement les cycles avec xi 

T[1] = [x1 ... x1 ... x1 ... x1]
T[2] = [x2 ... x2]
...

T[n] = [xn]
```

Certaines listes vont être vide. Mais la construction de tout ça se fait en m

```
E = T[1]
T[1] =  vide
i = 0
tant que i < |E|:
    si T[E[i]] non vide
        E = E[:i] + T[i] + E[i:]
        T[i] = vide
    i += 1
```

puis on concatène petit à petit en ajoutant un à un les élément de la liste i et on stope si on trouve un élément non encore vu : on ajoute tout ses éléments ceci se fait aussi en m si on utilise des liste chaînées par exemple.

## Généralisations

Il existe de nombreuses généralisations aux cycles eulérien. Citons en trois : les chemins eulériens, les circuits eulériens des graphes orientés et les cycles Eulérien des graphes mixtes.

### Chemin eulérien

<div id="definition-chemin-eulerien"></div>
{% definition "Chemin eulérien" %}
Soit $G= (V, E)$ un multi-graphe non orienté. Un **chemin eulérien entre $x$ et $y$** est un chemin entre $x$ et $y$ qui prend toutes les arêtes du graphe
{% enddefinition %}

Connaître les multigraphes qui possèdent un chemin eulérien est facile à partir de la caractérisation des graphes eulérien :

{% note "**Proposition**" %}
Un multi-graphe non orienté $G= (V, E)$ possède un chemin eulérien entre deux de ses sommets $x$ et $y$ si et seulement si :

- les degrés des sommets $x$ et $y$ sont impair
- les degrés des autres sommets sont tous pair.
  {% endnote %}
  {% details "preuve", "open" %}
  Un multigraphe possède un chemin eulérien si et seulement si $G'= (V, E \cup \\{xy\\})$ possède un cycle eulérien.
  {% enddetails %}

### Graphes orientés

{% definition "Circuit eulérien" %}
Soit $G= (V, E)$ un multi-graphe orienté. Un **circuit eulérien** de $G$ est un circuit passant par tous les arcs du graphe.
{% enddefinition %}

La encore les multi-graphes orientés qui possèdent un circuit eulérien est facile à partir de la caractérisation des graphes eulérien :

{% note "**Proposition**" %}
Un multi-graphe orienté $G= (V, E)$ possède un circuit eulérien si et seulement si on a $\delta^+(x) = \delta^-(x)$ pour tout sommet $x$.
{% endnote %}
{% details "preuve", "open" %}
Tout circuit rentre et sort de chaque sommet du cycle, on a donc clairement que l'existence d'un circuit eulérien implique $\delta^+(x) = \delta^-(x)$ pour tout sommet $x$.

Réciproquement, [l'exercice sur les degrés d'un graphe orienté](../chemins-cycles-connexite/#exercice-circuit-oriente) montre l'existence d'un circuit pour des graphes où $\delta^+(x) = \delta^-(x) \geq 1$ pour tout $x$.

{% enddetails %}

### Graphes mixtes

Le cas d'intérêt pratique des circuit eulérien est lorsque l'on utilise des multi-graphes mixtes puisqu'ils permettent de modéliser un réseau routier avec des routes à sens unique ou à double sens et plusieurs routes menant à des mêmes croisements.

{% definition "Circuit eulérien d'un graphe mixte" %}
Soit $G= (V, E, A)$ un multi-graphe mixte. Un **circuit eulérien** de $G$ est alors un circuit de $G$ prenant tous les arc et toutes les arêtes de $G$.
{% enddefinition %}

Ce qui est intéressant ici, c'est que la condition nécessaire et suffisante pour que le multi-graphe mixte soit eulérien n'est pas juste l'union des conditions pour les multi-graphes non orienté et orienté. S'il est clair que l'union de ces deux conditions fonctionne (tout se passe comme si on avait deux graphes disjoints que l'on raboute ensuite), la condition nécessaire et suffisante est plus générale comme le montre l'exemple suivant, qui fonctionne mais ne correspond pas à l'union des conditions orientées et non orientées :

![multi euler](./multi-euler.png)

Pour que cela fonctionne, on doit modifier la condition de parité pour prendre en compte les deux types d'arêtes et ajouter une condition dites d'équilibre :

{% note "**Proposition**" %}

Un (multi-)graphe mixte $G$ possède un circuit eulérien si et seulement si :

- il est **pair** : pour tout sommet $x$ le nombre $\delta(x) + \delta^+(x) + \delta^-(x)$ est pair
- il est **équilibré** : quelque soit $S \subseteq V$ :

$$
\vert \\{ xy \in A \mid x \in S, y \in V \backslash S\\} \vert - \vert \\{ yx \in A \mid x \in S, y \in V \backslash S\\} \vert \leq \vert \\{ xy \in E \mid x \in S, y \in V \backslash S\\} \vert
$$

{% endnote %}
{% details "preuve", "open" %}

Tout d'abord, on peut toujours s'arranger pour que $
\vert \\{ xy \in A \mid x \in S, y \in V \backslash S\\} \vert - \vert \\{ yx \in A \mid x \in S, y \in V \backslash S\\} \vert$ soit positif, au pire on prend le complémentaire $S\backslash V$ de $S$.

La condition d'équilibre est nécessaire puisque si un circuit eulérien existe il faut pouvoir passer un nombre égal de fois de $V$ à $S\backslash V$ et de $S\backslash V$ à $S$. De plus comme pour le circuit eulérien on entre et on sort de chaque sommet à chacune de ses apparition sur le cycle la parité est également nécessaire.

Réciproquement, si le degré est pair, on peut trouver un cycle mixte au multi-graphe mixte en utilisant [la technique classique](../chemins-cycles-connexite/#prop-cycles-graphe) et en progressant s'il existe un arc ou une arête permettant de faire grandir le chemin, soit en reculant car s'il n'existe pas d'arc sortant du chemin, il existe forcément un arc (ou une arête entrant).

 Le supprimer du graphe va conserver les deux propriétés puisque sur ce cycle, on va rentrer et sortir un nombre égal de fois de tout $V \subseteq V$. On peut donc procéder itérativement, comme on l'a fait pour le multi-graphe non orienté, pour trouver un circuit mixte eulérien à notre multi-graphe mixte.

{% enddetails %}
