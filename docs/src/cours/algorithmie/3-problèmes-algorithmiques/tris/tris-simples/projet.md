---
layout: layout/post.njk

title: "Projet : tris simples"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Il existe une vaste gamme d'algorithmes de tri. Nous allons en voir quelques-uns mais il en existe de nombreux autres ! Cela va également nous faire travailler nos invariants.

## Tri à bulles

{% lien %}
[Le tri à bulles](https://fr.wikipedia.org/wiki/Tri_%C3%A0_bulles)
{% endlien %}

Le tri à bulles est très aimé des étudiants (et [d'un ancien président états-unien](https://www.youtube.com/watch?v=1nnj7r1wCD4&t=431s)) mais inefficace. Son procédé est similaire au tri par sélection dans le sens où au bout de la $i$ème itération les $i$ plus grandes valeurs du tableau sont à leur place. C'est [un tri in place](../algorithme-sélection/#définition-in-place). Pour obtenir cela il va procéder par une série d'inversions :


```pseudocode
algorithme bulles_naif(T: []int):
    pour chaque _ de [1 .. T.longueur -1]:  # boucle principale
        pour chaque i de [0 .. T.longueur -1[:  # boucle intérieure
            si T[i] > T[i+1]:
                T[i], T[i+1] ← T[i+1], T[i]
```

{% exercice %}
Montrez qu'au bout de la première itération, la plus grande valeur de $T$ est à la dernière place de $T$.
{% endexercice %}
{% details "corrigé" %}

L'indice de la boucle intérieure va forcément arriver à un moment où la valeur de $T[i]$ vaudra le maximum des valeurs de $T$. À partir de ce moment, à chaque itération ultérieure on aura que $T[i]$ vaudra toujours le maximum. En effet si $T[i]$ vaut le max le test sera :

- soit Vrai et on déplace ce max vers l'indice i+1 qui sera le nouvel indice à l'itération suivante,
- soit Faux et $T[i + 1] = T[i]$.

{% enddetails %}

{% exercice %}
Montrez l'invariant de boucle suivant :
> **INVARIANT (1) :** Au bout de $k$ itérations de la boucle principale, les $k$ plus grandes valeurs de $T$ sont triées et aux $k$ dernières places de $T$.
{% endexercice %}
{% details "corrigé" %}

La preuve de l'exercice précédent permet d'initialiser la preuve par récurrence. Supposons qu'au bout de $k-1$ itérations les $k-1$ plus grandes valeurs de $T$ sont triées et aux $k-1$ dernières places de $T$.

Lors de la $k$ème itération, il arrivera une itération de la boucle intérieure telle que $T[i]$ vaut la $k$-ème plus grande valeur de $T$. On ne pourra ensuite avoir $T[i] < T[i+1]$ que si l'on a $i\geq T.\mbox{\small longueur} - k$. La valeur $T[i]$ est ensuite _emmenée_ à la $k$ème dernière place de $T$ par la boucle intérieure.

{% enddetails %}

{% exercice %}
En déduire que l'algorithme du tri à bulles est un tri.
{% endexercice %}
{% details "corrigé" %}
En utilisant l'invariant (1), au bout des $T.\mbox{\small longueur} -1$ itérations de la boucle principale les $T.\mbox{\small longueur} -1$ plus grandes valeurs de $T$ sont triées aux $T.\mbox{\small longueur} -1$ dernières places de $T$. La plus petite valeur de $T$ est donc aussi en première place et le tableau $T$ est trié.
{% enddetails %}

Les complexités maximale et minimale de l'algorithme précédent sont en $\Theta(T.\mbox{\small longueur}^2)$.

{% exercice %}
Proposez une amélioration de l'algorithme du tri à bulles pour que sa complexité minimale soit en $\mathcal{O}(T.\mbox{\small longueur})$.
{% endexercice %}
{% details "corrigé" %}

Pour que la complexité minimale soit en $\mathcal{O}(T.\mbox{\small longueur})$ il faut que l'on ne fasse au mieux qu'un nombre constant de fois la boucle intérieure dans le meilleur des cas, qui semble ici le cas où le tableau est déjà trié puisqu'on n'a pas besoin de faire remonter des valeurs.

Ceci est possible car un tableau est trié si et seulement si $T[i] \leq T[i+1]$ pour tout $0\leq i < T.\mbox{\small longueur} - 1$ (on a utilisé ceci pour [le problème de la reconnaissance](../../reconnaissance)), c'est-à-dire que le tableau est trié si le test de la boucle intérieure a toujours été faux !

On obtient alors l'algorithme suivant :

<span id="algorithme-tr-bulles"></span>

```pseudocode
algorithme bulles(T: []int):
    ref trié bool

    pour chaque _ de [1 .. T.longueur -1]:  # boucle principale
        trié ← Vrai
        pour chaque i de [0 .. T.longueur -1[:  # boucle intérieure
            si T[i] > T[i+1]:
                T[i], T[i+1] ← T[i+1], T[i]
                trié ← Faux
        si trié:
            rendre ∅
```

{% code "python" %}
```python
def bulles(T):
    for _ in range(len(T) - 1):
        trié = True
        for i in range(len(T) - 1):
            if T[i + 1] < T[i]:
                T[i + 1], T[i] = T[i], T[i + 1]
                trié = False
        if trié:
            return
```
{% endcode %}
{% enddetails %}

## Tri par permutation

Une petite bizarrerie algorithmique comme on les aime.

{% lien %}
[The Simplest Sorting Algorithm](https://www.youtube.com/watch?v=_W0yUJlscRA)
{% endlien %}
{% info %}

[La chaîne Youtube Polylog](https://www.youtube.com/@PolylogCS) est très bien ! Son niveau moyen est pour l'instant au-dessus de ce que l'on connaît ou que l'on sait faire, mais on abordera petit à petit toutes les notions qu'ils abordent et à l'issue du cours vous serez à l'aise avec son contenu.

{% endinfo %}

Vous allez voir quelques variantes surprenantes de tris simples.

Commençons par un petit échauffement. Le tri par sélection est équivalent à l'algorithme ci-dessous :

```pseudocode/
algorithme sélection(T: []int):
    pour chaque i de [0 .. T.longueur[:
        pour chaque j de [i + 1 .. T.longueur[:
            si T[j] < T[i]:
                T[i], T[j] ← T[j], T[i]
```

{% code "python" %}
```python
def sélection(T):
    for i in range(len(T)):
        for j in range(i+1, len(T)):
            if T[j] < T[i]:
                T[i], T[j] = T[j], T[i]
```
{% endcode %}

{% exercice %}
Pourquoi ?
{% endexercice %}
{% details "corrigé" %}
À chaque fois qu'un nombre `T[j]`{.language-} strictement plus petit que `T[i]`{.language-} est trouvé pour un $j > i$, on échange les deux valeurs. À la fin de l'itération la plus petite valeur de `T[i:]`{.language-} est placée en position `T[i]`{.language-}.

L'invariant de la boucle 2-5 est donc identique à celui de l'algorithme du [tri par sélection](../algorithme-sélection).
{% enddetails %}

Et maintenant un peu de magie :

```pseudocode/
algorithme sélection_opposé(T: []int):
    pour chaque i de [0 .. T.longueur[:
        pour chaque j de [0 .. T.longueur[:
            si T[j] < T[i]:
                T[i], T[j] ← T[j], T[i]
```

Il ressemble à un croisement improbable entre tri par sélection et tri par insertion.

{% exercice %}
Exécutez l'algorithme sur le tableau [1, 3, 2, 6, 4, 5]
{% endexercice %}
{% details "corrigé" %}

On note le tableau chaque fin de boucle 2-5 :

1. [1, 3, 2, 6, 4, 5]
2. [3, 1, 2, 6, 4, 5]
3. [3, 2, 1, 6, 4, 5]
4. [6, 3, 2, 1, 4, 5]
5. [6, 4, 3, 2, 1, 5]
6. [6, 5, 4, 3, 2, 1]

{% enddetails %}

Comme vous l'avez remarqué, cet algorithme trie aussi, mais dans le sens opposé.

{% exercice %}
Pourquoi ?
{% endexercice %}
{% details "corrigé" %}

La première boucle 2-5 (pour i=0) fait comme le tri par sélection : elle place la plus petite valeur en tête de tableau.

À partir de la seconde boucle, on peut montrer que chaque boucle va trier les i+1 premiers éléments du tableau par ordre décroissant. Il se comporte comme le tri par insertion, adaptons son invariant de boucle à cet algorithme.

Par récurrence, on suppose vrai à la fin de l'itération $i$. Au début de l'itération $i+1$, les éléments de 0 à i sont triés par ordre décroissant avec la plus petite valeur du tableau à la position $i$, lorsque j va progresser, il va commencer par placer $T[i+1]$ dans sa position dans le tableau (le plus petit indice i' tel que $T[i'] < T[i+1]$), puis placer l'indice échangé à sa nouvelle place et ainsi de suite jusqu'à placer la plus petite valeur du tableau en position $i+1$.

{% enddetails %}

Et terminons cette partie en montrant que cette dernière variante est bien un algorithme de tri nommé **_tri par permutation_** :

```pseudocode/
algorithme tri_permutation(T: []int):
    pour chaque i de [0 .. T.longueur[:
        pour chaque j de [0 .. T.longueur[:
            si T[i] < T[j]:
                T[i], T[j] ← T[j], T[i]
```
{% code "python" %}
```python
def tri_permutation(T):
    for i in range(len(T)):
        for j in range(len(T)):
            if T[i] < T[j]:
                T[i], T[j] = T[j], T[i]
```
{% endcode %}


{% exercice %}
Pourquoi ?
{% endexercice %}
{% details "corrigé" %}

C'est exactement la même preuve que précédemment en remarquant qu'à la fin de la première boucle 2-5 (pour i=0) l'algorithme place la plus grande valeur en tête de tableau.

À partir de la seconde boucle, chaque boucle va trier les i+1 premiers éléments du tableau par ordre croissant.

{% enddetails %}

## Tri du nain de jardin

{% lien %}
<https://en.wikipedia.org/wiki/Gnome_sort>
{% endlien %}

Hamid Sarbazi-Azad l'a proposé en 2000 sous le nom de stupid sort. Dick Grune l'a ensuite rebaptisé gnome sort, avec cette image :

> Un nain de jardin trie une rangée de pots de fleurs. Il commence en étant placé devant le premier pot. Si le pot devant lequel il est placé et le suivant sont dans le bon ordre, il avance d'un pas, sinon il les inverse et recule d'un pas s'il n'est pas devant le premier pot. Il s'arrête quand il est placé devant le dernier pot.

{% exercice %}
On modélise la rangée de pots par un tableau `T`{.language-} de taille $n$ et la position du nain par un indice `p`{.language-} (initialement `p = 0`{.language-}).

Donnez un invariant vérifié après chaque déplacement du nain.
{% endexercice %}
{% details "corrigé" %}
On va montrer l'invariant :

> **INVARIANT :** après chaque déplacement le tableau `T[:p+1]`{.language-} est trié. Avec `p`{.language-} la position du nain.

Le premier déplacement du nain est forcément une avancée de la position 0 à la position 1 (il ne recule pas devant le premier pot), qui n'a lieu que si $T[0] \leq T[1]$ : l'invariant est donc vérifié après le premier déplacement. Si l'invariant est vérifié à l'étape $i$ (le nain se trouve à la position $p_i$ après son déplacement), à l'étape $i+1$ on a trois cas :

- soit $T[p_i] > T[p_{i}+1]$ et $p_i = 0$ : le nain échange les deux pots sans se déplacer, $p_{i+1} = 0$ et on a bien $T[:p_{i+1}+1] = T[:1]$ qui est trié,
- soit $T[p_i] > T[p_{i}+1]$ et $p_i > 0$ : l'échange ne modifie pas $T[:p_i]$ et comme $p_{i+1} = p_i - 1$ on a bien $T[:p_i] = T[:p_{i+1}+1]$ qui est trié,
- soit $T[p_i] \leq T[p_{i}+1]$ et comme $p_{i+1} = p_i + 1$ on a bien $T[:(p_{i}+1)+1] = T[:p_{i+1}+1]$ qui est trié.
{% enddetails %}

{% exercice %}
Montrez que cette méthode va bien s'arrêter à un moment et que les pots de fleurs seront bien triés. Donnez les complexités minimale et maximale de cette approche.
{% endexercice %}
{% info %}
Vous pourrez utiliser le nombre d'inversions $\text{inv}(T)$ du tableau, c'est-à-dire le nombre de couples $(i, j)$ avec $i < j$ tels que $T[i] > T[j]$.
{% endinfo %}

{% details "corrigé" %}

Lorsque le nain avance, les pots avant lui sont rangés par taille croissante. Lorsqu'il recule plusieurs fois consécutives, il emmène avec lui toujours le même pot, plus petit que tous ceux avec lesquels il a été échangé. _In fine_, soit il arrive au début de la rangée, soit devant un pot de taille inférieure ou égale, et le pot est bien placé. Les étapes suivantes le feront avancer jusqu'à la position juste après celle qu'il avait avant de reculer.

Formalisons ceci en montrant que le nombre d'inversions du tableau n'augmente jamais et diminue à chaque échange. En effet, échanger deux pots voisins mal rangés supprime exactement cette inversion sans modifier l'ordre relatif des autres couples de pots. Après chaque étape, on a donc soit :

1. $\text{inv}(T)$ a diminué de 1 et le nain n'a pas bougé (il était devant le premier pot),
2. $\text{inv}(T)$ a diminué de 1 et le nain a reculé d'un pas,
3. $\text{inv}(T)$ est resté le même et le nain a avancé d'un pas.

Ceci montre que la quantité suivante, qui est un entier positif ou nul, diminue strictement après chaque étape (de 2 pour le premier cas, de $2 - 1 = 1$ pour le second et de 1 pour le troisième cas) :

<div>
$$
f \coloneqq 2 \cdot \text{inv}(T) + (n - 1 - p)
$$
</div>

L'algorithme s'arrête donc forcément. À l'arrêt, le nain est devant le dernier pot : on a $p = n-1$ et l'invariant de l'exercice précédent montre que $T[:n] = T$ est trié.

Comme $\text{inv}(T) \leq \frac{n(n-1)}{2}$, la valeur initiale de $f$ est au plus $n(n-1) + n - 1$ : le nombre d'étapes est en $\mathcal{O}(n^2)$ avec $n$ la taille du tableau. Cet ordre de grandeur est atteint pour un tableau trié par ordre décroissant : chacun des $\frac{n(n-1)}{2}$ couples est une inversion et chaque échange n'en supprime qu'une, il faut donc au moins $\frac{n(n-1)}{2}$ étapes. La complexité est donc de $\Theta(n^2)$ dans le pire des cas. Enfin, quel que soit le tableau, le nain doit avancer au moins $n-1$ fois pour aller du premier au dernier pot. Pour un tableau déjà trié, il ne fait qu'avancer : la complexité est de $\Theta(n)$ dans le meilleur des cas.
{% enddetails %}

{% exercice %}
Implémentez l'algorithme du tri du nain.
{% endexercice %}
{% details "corrigé" %}

```pseudocode
algorithme tri_nain_de_jardin(T: []int):
    ref p ← 0

    tant que p < T.longueur - 1:
        si T[p] > T[p+1]:
            T[p], T[p+1] ← T[p+1], T[p]
            si p > 0:
                p ← p - 1
        sinon:
            p ← p + 1
```
{% code "python" %}
```python
def tri_nain_de_jardin(T):
    p = 0
    while p < len(T) - 1:
        if T[p] > T[p + 1]:
            T[p], T[p+1] = T[p+1], T[p]
            if p > 0:
                p -= 1
        else:
            p += 1
```
{% endcode %}

{% enddetails %}

{% exercice %}
Ce tri ressemble à un tri connu. Lequel ?
{% endexercice %}
{% details "corrigé" %}
C'est le tri par insertion écrit avec une seule boucle. Lorsque le nain recule, il fait exactement ce que fait la boucle interne du tri par insertion (version par échanges) : il ramène le pot mal placé jusqu'à sa place. La seule différence est qu'ensuite il refait le chemin en avançant pas à pas, alors que le tri par insertion reprend directement là où il s'était arrêté.

Les deux algorithmes effectuent d'ailleurs exactement le même nombre d'échanges : le nombre d'inversions du tableau.
{% enddetails %}

## Tri du Drapeau Hollandais

{% lien %}
<https://fr.wikipedia.org/wiki/Probl%C3%A8me_du_drapeau_hollandais>

{% endlien %}
{% lien %}
[Dijkstra, A Discipline of Programming (Prentice-Hall, 1976) chapitre 14](https://seriouscomputerist.atariverse.com/media/pdf/book/Discipline%20of%20Programming.pdf)
{% endlien %}

Originellement posé pour des couleurs ordonnées selon le drapeau hollandais, on va généraliser ici le problème en cherchant à trier des tableaux avec un nombre fixé de valeurs différentes. On va chercher des algorithmes optimaux utilisant uniquement 2 opérations possibles sur le tableau :

- lire la valeur $T[i]$,
- échanger les valeurs $T[i]$ et $T[j]$ pour $i \neq j$.

Cela peut sembler réducteur de considérer des tableaux avec un nombre fixé de différences mais c'est souvent le cas lorsqu'on associe des clés à chaque valeur et que l'on trie par rapport à celles-ci. Par exemple une liste d'adresses triées par le numéro de la rue ou plus généralement les éléments d'une base de données selon le résultat d'une requête.

En python, on peut utiliser l'attribut `key`{.language-} de la [méthode `sort`{.language-}](https://docs.python.org/fr/3/library/stdtypes.html#list.sort) :

```python
>>> import random
>>> T = [random.randrange(100) for _ in range(20)]
>>> T
[79, 32, 94, 45, 88, 94, 83, 67, 3, 59, 99, 31, 83, 6, 20, 14, 47, 60, 31, 48]
>>> T.sort(key=lambda x: x % 3)
>>> T
[45, 3, 99, 6, 60, 48, 79, 94, 88, 94, 67, 31, 31, 32, 83, 59, 83, 20, 14, 47]
```

Le tableau est trié selon la clé `x % 3`{.language-}, calculée par la [fonction lambda](/cours/coder-et-développer/apprendre-programmation/concepts/fondements-programmation/écrire-fonctions/#lambda) `lambda x: x % 3`{.language-}. Cette clé ne prend que 3 valeurs différentes : on obtient d'abord les multiples de 3, puis les nombres dont le reste vaut 1, puis ceux dont le reste vaut 2. Cerise sur le gâteau, les nombres de même clé restent dans leur ordre initial car le tri de python est stable : 

<span id="tri-stable"></span>

{% definition %}
Un algorithme de tri est **_stable_** si deux éléments égaux (ou de même clé) du tableau en entrée sont dans le même ordre relatif dans le tableau en sortie : si $T[i] = T[j]$ avec $i < j$, l'élément $T[i]$ sera placé avant l'élément $T[j]$ dans le tableau trié.
{% enddefinition %}

### Deux couleurs

Nous allons chercher plusieurs algorithmes permettant de trier optimalement (en nombre de lectures ou en nombre d'échanges) des tableaux $T$ prenant uniquement deux valeurs 0 et 1.

#### Nombre minimum de lectures

{% exercice %}
Montrez que tout algorithme devant trier un tableau $T$ de valeurs 0 et 1 devra faire au moins $T.\texttt{longueur}-1$ lectures.
{% endexercice %}
{% details "corrigé" %}

Comme l'algorithme peut procéder à des échanges, on va noter $T$ le tableau tel qu'il est au début de l'algorithme et $T'$ son état à la fin, après échanges.

Si l'algorithme fait au plus $T.\texttt{longueur}-2$ lectures pour le tableau $T$, il lit au plus $T.\texttt{longueur}-2$ éléments distincts : il existe donc $i \neq j$ tels que les éléments initialement en $T[i]$ et en $T[j]$ ne sont jamais lus, quelles que soient les cases où ils se trouvent au cours des différents échanges que fait l'algorithme. On peut alors considérer sans perte de généralité qu'à la fin de l'algorithme le contenu de $T[i]$ se trouve en $T[i^\star]$ et le contenu de $T[j]$ se trouve en $T[j^\star]$ avec $i^\star < j^\star$. 

Tout tableau $U$ tel que $U[k] = T[k]$ pour tout $k \neq i, j$ se comportera de la même manière que $T$ puisque chaque lecture donne la même valeur pour $U$ et pour $T$ (l'algorithme ne lit jamais les éléments initialement en $i$ et $j$). Il effectue donc les mêmes échanges, en particulier pour les valeurs initialement en $i$ et en $j$ : $U'[i^\star] = U[i]$ et $U'[j^\star] = U[j]$ quelles que soient les valeurs de $U[i]$ et de $U[j]$. C'est impossible car si $U[i] = 1$ et $U[j] = 0$ le tableau $U'$ ne sera pas trié à la fin.

{% enddetails %}

On considère l'invariant suivant :

> **INVARIANT (2) :** à la **FIN** de chaque itération `i₀ < i₁`{.language-}, `T[:i₀]`{.language-} ne contient que des 0 et `T[i₁:]`{.language-} ne contient que des 1.

{% exercice %}

Si un algorithme possède une boucle respectant l'invariant (2), que doivent valoir `i₀`{.language-} et `i₁`{.language-} pour que le tableau soit trié à la fin de celle-ci ?
{% endexercice %}
{% details "corrigé" %}

Il suffit qu'à la fin de la boucle on ait `i₀ + 1 ≥ i₁`{.language-}. Comme l'invariant impose `i₀ < i₁`{.language-}, cela revient à avoir `i₀ + 1 = i₁`{.language-}. En effet à ce moment là :

- `T[:i₀]`{.language-} ne contient que des 0
- `T[i₁:]`{.language-} ne contient que des 1
- quelle que soit la valeur de `T[i₀]`{.language-} le tableau sera trié.

{% enddetails %}


<div id="algorithme-invariant-2"></div>

{% exercice %}
Proposez un algorithme de tri de tableaux prenant ses valeurs dans $\\{0, 1\\}$ ; il doit :

- être in place,
- respecter l'invariant (2),
- lire au plus `T.longueur - 1`{.language-} cases du tableau.
{% endexercice %}
{% details "corrigé" %}

```pseudocode
algorithme tri_01_opti(T: []int):
    ref i₀ ← 0
    ref i₁ ← T.longueur

    tant que i₀ + 1 < i₁:
        si T[i₀] == 1:
            T[i₀], T[i₁ - 1] ← T[i₁ - 1], T[i₀]
            i₁ ← i₁ - 1
        sinon:
            i₀ ← i₀ + 1
```

L'invariant (2) est trivialement vérifié à chaque itération.

L'algorithme s'arrête forcément puisqu'à chaque itération `i₁ - i₀`{.language-} diminue de 1. Comme au départ `i₁ - i₀ = T.longueur`{.language-} et qu'à l'arrêt `i₁ - i₀ = 1`{.language-}, la boucle effectue exactement `T.longueur - 1`{.language-} itérations, chacune faisant une lecture.

Comme lors de l'arrêt on a `i₀ + 1 = i₁`{.language-}, le tableau sera bien trié et on aura effectué `T.longueur - 1`{.language-} lectures : l'algorithme est optimal en nombre de lectures.

{% enddetails %}

L'algorithme précédent lit les éléments situés entre deux intervalles, celui contenant des 0, au début du tableau, et celui contenant des 1, à la fin. On peut aussi tout de suite coller l'intervalle contenant les 1 à celui contenant les 0 et lire les éléments situés après :

> **INVARIANT (3) :** au **DÉBUT** de chaque itération `i₀ ≤ i₁`{.language-}, `T[:i₀]`{.language-} ne contient que des 0 et `T[i₀:i₁]`{.language-} ne contient que des 1.


<div id="partitionnement-lomuto"></div>

{% exercice %}
Proposez un algorithme de tri de tableaux prenant ses valeurs dans $\\{0, 1\\}$ ; il doit :

- être in place,
- respecter l'invariant (3),
- lire au plus `T.longueur - 1`{.language-} cases du tableau.

{% endexercice %}
{% info %}
Cet algorithme est appelé _schéma de partitionnement de Lomuto_.
{% endinfo %}
{% details "corrigé" %}

```pseudocode
algorithme tri_01_lomuto(T: []int):
    ref i₀, i₁ ← 0, 0

    tant que i₁ < T.longueur - 1:
        si T[i₁] == 0:
            si i₀ < i₁:
                T[i₀], T[i₁] ← T[i₁], T[i₀]
            i₀ ← i₀ + 1
        i₁ ← i₁ + 1

    si i₀ < T.longueur - 1:
        T[i₀], T[T.longueur - 1] ← T[T.longueur - 1], T[i₀]
```

Au départ `i₀ = i₁ = 0`{.language-} : `T[:i₀]`{.language-} et `T[i₀:i₁]`{.language-} sont vides et l'invariant (3) est vrai. Lors d'une itération on lit `T[i₁]`{.language-} :

- si `T[i₁] = 1`{.language-}, il prolonge l'intervalle des 1 et il suffit d'incrémenter `i₁`{.language-},
- si `T[i₁] = 0`{.language-}, on l'échange avec le premier 1 de l'intervalle `T[i₀:i₁]`{.language-} (s'il existe, c'est-à-dire si `i₀ < i₁`{.language-}, ce qui garantit que l'on échange deux cases différentes) puis on incrémente `i₀`{.language-} et `i₁`{.language-}.

L'invariant (3) est donc conservé. La boucle s'arrête lorsque `i₁ = T.longueur - 1`{.language-} après exactement `T.longueur - 1`{.language-} itérations, chacune faisant une lecture.

À la fin de la boucle, `T[:i₀]`{.language-} ne contient que des 0, `T[i₀:T.longueur - 1]`{.language-} que des 1, mais la dernière case n'a pas été lue. Il n'est cependant pas nécessaire de la lire : si `i₀ < T.longueur - 1`{.language-}, on échange `T[i₀]`{.language-}, qui vaut 1, avec la dernière case. Après cet échange `T[:i₀]`{.language-} ne contient que des 0, `T[i₀ + 1:]`{.language-} que des 1 et quelle que soit la valeur de `T[i₀]`{.language-} le tableau est trié. Si `i₀ = T.longueur - 1`{.language-}, le tableau est déjà trié.

L'algorithme effectue `T.longueur - 1`{.language-} lectures : il est optimal en nombre de lectures, au prix d'un échange « à l'aveugle » de plus.

{% enddetails %}

#### Nombre minimum d'échanges


On note $m_0$ le nombre de 0 du tableau $T$.

{% exercice %}
Pour un tableau $T$ donné, combien d'échanges au minimum doit-on faire pour le trier ?
{% endexercice %}
{% details "corrigé" %}

À la fin de l'algorithme $T'[:m_0]$ ne doit contenir que des 0, tous les 1 de $T[:m_0]$ doivent donc avoir été échangés avec un 0 de $T[m_0:]$. Comme un échange ne peut faire sortir qu'un seul 1 de $T[:m_0]$, le nombre minimum d'échanges est le nombre de 1 de $T[:m_0]$.
{% enddetails %}

<div id="algorithme-01-opti-naif"></div>

{% exercice %}
Proposez un algorithme **simple** permettant de réaliser ce minimum. Combien de lectures fait-il ?
{% endexercice %}
{% details "corrigé" %}

```pseudocode
algorithme tri_01_échange_naif(T: []int):
    ref m₀ ← 0
    pour chaque x de T:
        si x == 0:
            m₀ ← m₀ + 1

    ref j ← T.longueur - 1
    pour chaque i de [0 .. m₀[:
        si T[i] == 1:
            tant que T[j] == 1:
                j ← j - 1
            T[i], T[j] ← T[j], T[i]
            j ← j - 1
```

On compte d'abord le nombre $m_0$ de 0 du tableau : il faut lire chaque case du tableau.

On parcourt ensuite $T[:m_0]$ de gauche à droite. Chaque 1 rencontré est échangé avec le 0 de $T[m_0:]$ le plus à droite : l'indice $j$ part de la fin du tableau et saute les 1, qui sont déjà bien placés. Comme $T[:m_0]$ contient autant de 1 que $T[m_0:]$ contient de 0, on trouve toujours un 0 avec $j \geq m_0$. On fait donc exactement autant d'échanges qu'il y a de 1 dans $T[:m_0]$, c'est minimal.

Cette deuxième phase relit $m_0$ cases dans $T[:m_0]$, plus au plus $T.\texttt{longueur} - m_0$ cases dans $T[m_0:]$. Au total, l'algorithme fait au pire $2 \cdot T.\texttt{longueur}$ lectures.

{% enddetails %}

On peut faire mieux en nombre de lectures. Remarquons cependant d'ores et déjà que les algorithmes optimaux en nombre de lectures ne conviennent pas :

{% exercice %}
Démontrez que vos deux algorithmes optimaux en nombre de lectures (respectant les invariants (2) et (3)) ne sont pas optimaux en nombre d'échanges.

{% endexercice %}
{% details "corrigé" %}

Il suffit d'exhiber un tableau pour lequel ils font plus que le nombre minimum $p$ d'échanges. Prenons un tableau $T$ de longueur $n \geq 2$ ne contenant que des 1 : il est déjà trié, $m_0 = 0$ et $p = 0$.

- `tri_01_opti`{.language-} lit `T[i₀]`{.language-} qui vaut toujours 1 : chaque itération fait un échange et décrémente `i₁`{.language-}. L'algorithme fait donc $n - 1$ échanges.
- `tri_01_lomuto`{.language-} ne fait aucun échange dans la boucle puisqu'il ne lit que des 1, mais à la sortie de la boucle on a `i₀ = 0 < T.longueur - 1`{.language-} : il fait l'échange final « à l'aveugle » entre `T[0]`{.language-} et `T[n - 1]`{.language-}. L'algorithme fait donc 1 échange.

Dans les deux cas, on fait strictement plus que $p = 0$ échanges.

{% enddetails %}

Tout n'est pas perdu, on peut modifier [l'algorithme respectant l'invariant (2)](#algorithme-invariant-2) pour qu'il soit optimal en nombre d'échanges au prix d'une lecture supplémentaire :

<div id="partitionnement-hoare"></div>

{% exercice %}
Modifiez [l'algorithme respectant l'invariant (2)](#algorithme-invariant-2) pour qu'il ait :

- au plus `T.longueur`{.language-} lectures,
- un nombre optimal d'échanges.

{% endexercice %}
{% info %}
Cet algorithme est appelé _schéma de partitionnement de Hoare_.
{% endinfo %}
{% details "corrigé" %}

[L'algorithme respectant l'invariant (2)](#algorithme-invariant-2) échange `T[i₀]`{.language-} avec `T[i₁ - 1]`{.language-} sans savoir ce que contient `T[i₁ - 1]`{.language-}, ce qui peut produire des échanges inutiles. L'idée est de ne procéder à un échange que s'il est utile, donc seulement si `T[i₀] = 1`{.language-} **et** `T[i₁ - 1] = 0`{.language-}.

```pseudocode
algorithme tri_01_hoare(T: []int):
    ref i₀ ← 0
    ref i₁ ← T.longueur

    tant que i₀ < i₁:
        tant que (i₀ < i₁) et (T[i₀] == 0):          # on cherche T[i₀] = 1
            i₀ ← i₀ + 1
        tant que (i₀ < i₁ - 1) et (T[i₁ - 1] == 1):  # on cherche T[i₁ - 1] = 0
            i₁ ← i₁ - 1
        si i₀ < i₁ - 1:
            T[i₀], T[i₁ - 1] ← T[i₁ - 1], T[i₀]
            i₀ ← i₀ + 1
            i₁ ← i₁ - 1
        sinon:
            i₁ ← i₀
```

Au départ `T[:i₀]`{.language-} et `T[i₁:]`{.language-} sont vides. Les deux boucles internes prolongent l'intervalle des 0 au début et celui des 1 à la fin : à la fin de chaque itération, `T[:i₀]`{.language-} ne contient que des 0 et `T[i₁:]`{.language-} que des 1. La dernière branche (`i₁ ← i₀`{.language-}) arrête la boucle lorsque les deux intervalles se touchent ou ne sont séparés que par une case, qui vaut alors forcément 1 : le tableau est trié.

**Lectures.** Chaque case est lue au plus une fois : une case lue valant 0 à gauche (resp. 1 à droite) est aussitôt ajoutée à `T[:i₀]`{.language-} (resp. `T[i₁:]`{.language-}), et les deux cases lues `T[i₀] = 1`{.language-} et `T[i₁ - 1] = 0`{.language-} sont ajoutées aux intervalles juste après leur échange. L'algorithme fait donc au plus `T.longueur`{.language-} lectures.

**Échanges.** Lors d'un échange, `T[:i₀]`{.language-} ne contient que des 0, `T[i₁:]`{.language-} que des 1, `T[i₀] = 1`{.language-} et `T[i₁ - 1] = 0`{.language-}. Le nombre $m_0$ de 0 du tableau vérifie donc `i₀ + 1 ≤ m₀ ≤ i₁ - 1`{.language-} : on échange un 1 de $T[:m_0]$ avec un 0 de $T[m_0:]$. Chaque échange diminue donc de 1 le nombre de 1 de $T[:m_0]$, qui vaut $p$ au départ et 0 à la fin : l'algorithme fait exactement $p$ échanges, ce qui est optimal.

{% enddetails %}

On a gagné l'optimalité en échanges, mais perdu une lecture. Ce n'est pas un hasard.

#### Impossibilité d'avoir les deux

{% exercice %}
Montrez qu'aucun algorithme ne peut trier tous les tableaux de 0 et de 1 de longueur $n \geq 2$ en étant à la fois optimal en nombre de lectures ($n - 1$ lectures) et en nombre d'échanges (nombre de 1 de $T[:m_0]$).

{% endexercice %}
{% details "corrigé" %}

Supposons qu'un tel algorithme existe et regardons son exécution sur le tableau $T$ ne contenant que des 1.

Comme $p = 0$ pour $T$, l'algorithme ne fait aucun échange : chaque case contient toujours son élément initial. D'après l'[exercice sur le nombre minimum de lectures](#nombre-minimum-de-lectures), il lit exactement $n - 1$ cases différentes ; soit $k$ la case qu'il ne lit pas. Le tableau valant 0 en $k$ et 1 partout ailleurs donne exactement les mêmes lectures, donc aucun échange : il n'est trié que si $k = 0$. L'algorithme lit donc les cases $1, \dots, n-1$ sans faire d'échange ; notons $\ell \geq 1$ la dernière case lue.

Considérons maintenant les deux tableaux $A$ et $B$ valant 0 en $\ell$, 1 partout ailleurs sauf en 0 où $A[0] = 0$ et $B[0] = 1$. Jusqu'à la lecture de la case $\ell$, l'algorithme lit les mêmes valeurs que pour $T$, il ne fait donc aucun échange. Il lit ensuite 0 en $\ell$, puis n'a plus le droit de lire : il fait donc les mêmes échanges pour $A$ et pour $B$.

- si $\ell = 1$, $A$ est déjà trié ($p = 0$) alors que $B$ ne l'est pas : l'algorithme ne peut pas faire 0 échange pour $A$ et au moins un pour $B$,
- si $\ell \geq 2$, $A$ et $B$ nécessitent chacun $p = 1$ échange, mais le seul échange qui trie $A$ est celui des cases $1$ et $\ell$ alors que le seul qui trie $B$ est celui des cases $0$ et $\ell$.

Dans les deux cas l'algorithme ne peut être optimal pour $A$ et pour $B$ : c'est absurde.

{% enddetails %}

En pratique, on préférera l'optimalité en nombre d'échanges : un échange coûte plus cher qu'une lecture puisqu'il nécessite des lectures et des écritures.

### Trois couleurs

Corsons un peu le problème et autorisons-nous une valeur de plus : on considère des tableaux $T$ de longueur $n$ prenant leurs valeurs dans $\\{0, 1, 2\\}$, avec $m_0$ valeurs 0, $m_1$ valeurs 1 et $m_2$ valeurs 2.

Commençons par montrer qu'il faut maintenant forcément lire tout le tableau. Il n'y a donc plus qu'un seul optimum à chercher, celui du nombre d'échanges.


<div id="lectures-trois-couleurs"></div>

{% exercice %}
Montrez que pour $n \geq 2$, tout algorithme devant trier les tableaux de valeurs 0, 1 et 2 de longueur $n$ doit faire au moins $n$ lectures sur le tableau ne contenant que des 1.

{% endexercice %}
{% details "corrigé" %}

Supposons que l'algorithme fasse au plus $n - 1$ lectures sur le tableau $T$ ne contenant que des 1 : il existe un élément, initialement en $T[k]$, qui n'est jamais lu. Notons $k^\star$ la case où il se trouve à la fin de l'algorithme.

Comme pour deux couleurs, tout tableau $U$ égal à $T$ sauf en $k$ donne exactement les mêmes lectures, donc les mêmes échanges : à la fin de l'algorithme $U[k]$ se trouve en $k^\star$ et toutes les autres cases valent 1.

- si $U[k] = 0$, le tableau final n'est trié que si $k^\star = 0$,
- si $U[k] = 2$, le tableau final n'est trié que si $k^\star = n - 1$.

Comme $n \geq 2$, c'est impossible.

{% enddetails %}

#### Algorithme de Dijkstra

Maintenant qu'on a 3 valeurs, notre invariant doit être un mix entre l'invariant (2) qui stipule qu'on place les éléments de grande valeur à la fin (ici les 2) et l'invariant (3) qui force à coller les valeurs 0 et 1 ensemble. Ceci est décrit dans l'invariant suivant :

> **INVARIANT (4) :** au **DÉBUT** de chaque itération `i₀ ≤ i₁ ≤ i₂`{.language-}, `T[:i₀]`{.language-} ne contient que des 0, `T[i₀:i₁]`{.language-} que des 1 et `T[i₂:]`{.language-} que des 2.

Les éléments non encore lus sont dans `T[i₁:i₂]`{.language-}.

<div id="drapeau-dijkstra"></div>

{% exercice %}
Proposez une généralisation de [l'algorithme respectant l'invariant (2)](#algorithme-invariant-2) et de [l'algorithme respectant l'invariant (3)](#partitionnement-lomuto) qui permet de trier des tableaux prenant leurs valeurs dans $\\{0, 1, 2\\}$. Il doit :

- être in place,
- respecter l'invariant (4),
- lire exactement `T.longueur`{.language-} cases du tableau,
- faire au plus `T.longueur - 1`{.language-} échanges.

{% endexercice %}
{% info %}
Cet algorithme est l'algorithme du _drapeau hollandais_ proposé par Dijkstra.
{% endinfo %}
{% details "corrigé" %}

```pseudocode
algorithme tri_012_dijkstra(T: []int):
    ref i₀, i₁, i₂ ← 0, 0, T.longueur

    tant que i₁ < i₂:
        si T[i₁] == 0:
            si i₀ < i₁:
                T[i₀], T[i₁] ← T[i₁], T[i₀]
            i₀ ← i₀ + 1
            i₁ ← i₁ + 1
        sinon si T[i₁] == 1:
            i₁ ← i₁ + 1
        sinon:
            si i₁ < i₂ - 1:
                T[i₁], T[i₂ - 1] ← T[i₂ - 1], T[i₁]
            i₂ ← i₂ - 1
```

Au départ `T[:i₀]`{.language-}, `T[i₀:i₁]`{.language-} et `T[i₂:]`{.language-} sont vides : l'invariant (4) est vrai. Lors d'une itération on lit `T[i₁]`{.language-} :

- si `T[i₁] = 0`{.language-}, on l'échange avec le premier 1 de `T[i₀:i₁]`{.language-} (s'il existe), puis on décale les deux frontières,
- si `T[i₁] = 1`{.language-}, il prolonge l'intervalle des 1,
- si `T[i₁] = 2`{.language-}, on l'échange avec le dernier élément non lu `T[i₂ - 1]`{.language-} (s'il est différent de lui), qui sera lu à l'itération suivante, et on prolonge l'intervalle des 2.

L'invariant (4) est donc conservé. À chaque itération `i₂ - i₁`{.language-} diminue de 1 : la boucle fait exactement `T.longueur`{.language-} itérations, chacune avec une lecture. À la fin `i₁ = i₂`{.language-} et le tableau est trié.

L'algorithme est donc optimal en nombre de lectures.

Chaque itération fait au plus un échange. Pour montrer que l'algorithme fait au plus `T.longueur - 1`{.language-} échanges, il suffit donc de montrer qu'une des itérations ne fait pas d'échange :

- si une itération lit un 1, elle ne fait pas d'échange,
- sinon, l'intervalle des 1 `T[i₀:i₁]`{.language-} reste vide et on a toujours `i₀ = i₁`{.language-} : la lecture d'un 0 ne produit jamais d'échange. Lors de la dernière itération on a `i₁ = i₂ - 1`{.language-} : la lecture d'un 0 ne produit pas d'échange (car `i₀ = i₁`{.language-}) et la lecture d'un 2 non plus (car `i₁ = i₂ - 1`{.language-}).

{% enddetails %}

Cependant cet algorithme hérite des échanges inutiles des deux algorithmes qu'il généralise :

- comme [l'algorithme respectant l'invariant (2)](#algorithme-invariant-2), il envoie les 2 à la fin du tableau sans savoir ce qui s'y trouve : pour un tableau ne contenant que des 2, il fait $T.\texttt{longueur} - 1$ échanges (inutiles),
- comme [l'algorithme respectant l'invariant (3)](#partitionnement-lomuto), il déplace l'intervalle des 1 à chaque 0 lu : pour le tableau `[1, 0, 0, …, 0]`{.language-}, qui ne nécessite qu'un seul échange (le 1 avec le dernier 0), chaque 0 lu est échangé avec le 1, qui avance d'une case à chaque fois, et il fait aussi $T.\texttt{longueur} - 1$ échanges.

#### Nombre minimum d'échanges

Comme pour deux couleurs, on découpe le tableau trié en zones : $Z_0 \coloneqq T[:m_0]$ est la zone des 0, $Z_1 \coloneqq T[m_0:m_0 + m_1]$ celle des 1 et $Z_2 \coloneqq T[m_0 + m_1:]$ celle des 2. On note $c_{ab}$ le nombre d'éléments de valeur $b$ dans la zone $Z_a$ et on note :

<div>
$$
M \coloneqq \sum_{a \neq b} c_{ab}
$$
</div>

{% exercice %}
Montrez que :

<div>
$$
c_{01} - c_{10} = c_{12} - c_{21} = c_{20} - c_{02}
$$
</div>

{% endexercice %}
{% details "corrigé" %}

La zone $Z_0$ contient $m_0$ cases et le tableau contient $m_0$ valeurs 0 : il y a autant de 0 hors de $Z_0$ que d'éléments différents de 0 dans $Z_0$, c'est-à-dire $c_{10} + c_{20} = c_{01} + c_{02}$, donc $c_{01} - c_{10} = c_{20} - c_{02}$.

Le même raisonnement pour la zone $Z_1$ donne $c_{01} + c_{21} = c_{10} + c_{12}$, donc $c_{12} - c_{21} = c_{01} - c_{10}$.

{% enddetails %}

On pose alors :

<div>
$$
r \coloneqq |c_{01} - c_{10}|
$$
</div>


{% exercice %}

Montrez qu'il faut au moins $\frac{M + r}{2}$ échanges pour trier $T$.

{% endexercice %}
{% info %}
Vous pourrez commencer par montrer qu'un échange :

1. fait diminuer $M$ d'au plus 2, et que s'il fait diminuer $M$ de 2, il ne change pas $r$,
2. fait diminuer $r$ d'au plus 1.

{% endinfo %}
{% details "corrigé" %}

1. Un échange ne modifie que deux cases : au mieux, les deux éléments échangés sont mal placés avant et bien placés après, et $M$ diminue de 2. C'est le cas si et seulement si on échange un élément de valeur $b$ de la zone $Z_a$ avec un élément de valeur $a$ de la zone $Z_b$ : $c_{ab}$ et $c_{ba}$ diminuent alors tous les deux de 1 et les différences de l'exercice précédent ne changent pas.
2. Un échange entre deux cases d'une même zone ne change aucun $c_{ab}$. Sinon, il modifie les zones $Z_a$ et $Z_b$ mais pas la troisième zone $Z_c$. D'après l'exercice précédent, $r = |c_{ca} - c_{ac}|$ : l'échange ne modifie pas $c_{ca}$ (zone $Z_c$) et modifie $c_{ac}$ d'au plus 1 (la zone $Z_a$ perd un élément et en gagne un). Donc $r$ varie d'au plus 1.

Un échange fait donc diminuer $M + r$ d'au plus 2. Comme $M + r = 0$ pour un tableau trié, il faut au moins $\frac{M + r}{2}$ échanges.

{% enddetails %}

Pour deux couleurs, on a toujours $r = 0$ et $M = 2p$ : on retrouve bien le minimum de $p$ échanges.

Pour trouver un algorithme effectuant le nombre minimal d'échanges il faut procéder comme pour [sa version en 2 couleurs](#partitionnement-hoare), ne faire un échange que s'il est nécessaire (2 valeurs mal placées). Cela ne suffit cependant pas car si $Z_0$ contient un 1, $Z_1$ un 2 et $Z_2$ un 0, aucun échange ne place deux éléments d'un coup. Ces _cycles_ de trois éléments mal placés nécessitent deux échanges.

{% exercice %}
On suppose que l'on a fait tous les échanges plaçant deux éléments, c'est-à-dire que l'on a $c_{ab} = 0$ ou $c_{ba} = 0$ pour tous $a \neq b$. Montrez que :

1. les éléments encore mal placés forment $r$ cycles de trois éléments : soit $c_{01} = c_{12} = c_{20} = r$ (et les autres $c_{ab}$ sont nuls pour $a \neq b$), soit $c_{02} = c_{21} = c_{10} = r$,
2. on peut placer les trois éléments d'un cycle en deux échanges.

{% endexercice %}
{% details "corrigé" %}

1. Si par exemple $c_{01} > 0$ alors $c_{10} = 0$ et, d'après l'égalité $c_{01} + c_{02} = c_{10} + c_{20}$, on a $c_{20} > 0$, donc $c_{02} = 0$ : $c_{20} = c_{01}$. De même $c_{12} - c_{21} = c_{01} - c_{10} = c_{01} > 0$ donc $c_{21} = 0$ et $c_{12} = c_{01}$. On a bien $c_{01} = c_{12} = c_{20} = r$. Le cas $c_{01} = 0$ se traite de la même manière.
2. Pour un 1 en $Z_0$, un 2 en $Z_1$ et un 0 en $Z_2$ : on échange le 1 de $Z_0$ avec le 0 de $Z_2$ (le 0 est placé), puis le 1 maintenant dans $Z_2$ avec le 2 de $Z_1$ (les deux sont placés).

Au départ, il y a $\min(c_{01}, c_{10}) + \min(c_{02}, c_{20}) + \min(c_{12}, c_{21})$ échanges plaçant deux éléments chacun, puis $r$ cycles de trois éléments : on place ainsi les $M$ éléments mal placés en $\frac{M - 3r}{2} + 2r = \frac{M + r}{2}$ échanges, ce qui est optimal.

{% enddetails %}

On peut maintenant généraliser l'algorithme naif pour obtenir un algorithme optimal en nombre d'échanges :

{% exercice %}
Généralisez [l'algorithme naif à 2 couleurs](#algorithme-01-opti-naif) pour obtenir un algorithme optimal en nombre d'échanges pour 3 couleurs.
{% endexercice %}
{% details "corrigé" %}

On commence par compter le nombre de 0, de 1 et de 2 dans un tableau `V`{.language-} : `V[v]`{.language-} vaut $m_v$. Chaque fonction en déduit le tableau `début ← [0, V[0], V[0] + V[1]]`{.language-} des débuts de zones : la zone $Z_a$ est alors `T[début[a]:début[a] + V[a]]`{.language-}.

L'algorithme procède ensuite en deux phases :

1. **échanges plaçant deux éléments** (fonction `échange_2_éléments`{.language-}). Pour chaque couple de zones $Z_a$ et $Z_b$ avec $a < b$, on parcourt $Z_a$ de gauche à droite et chaque $b$ rencontré est échangé avec le $a$ de $Z_b$ le plus à droite. Comme pour deux couleurs, l'indice `j`{.language-} part de la fin de $Z_b$ et ne fait que reculer : une case de $Z_b$ dépassée ne contient pas de $a$, et une case échangée contient désormais un $b$. Si `j`{.language-} sort de $Z_b$, il n'y a plus de $a$ dans $Z_b$ et les $b$ restant dans $Z_a$ ne peuvent plus être placés deux par deux.
2. **cycles de trois éléments** (fonction `échange_cycles`{.language-}). Après la première phase, chaque élément de valeur $b \neq 0$ de $Z_0$ fait partie d'un cycle : $Z_b$ contient autant de $c \coloneqq 3 - b$ et $Z_c$ autant de 0. On échange le $b$ avec un 0 de $Z_c$, puis, le $b$ se trouvant maintenant dans $Z_c$, on l'échange avec un $c$ de $Z_b$ : les trois éléments sont placés en deux échanges.

```pseudocode
fonction échange_2_éléments(T: []int, V: []int):
    ref début ← [0, V[0], V[0] + V[1]]
    ref j int

    pour chaque a de [0 .. 2[:
        pour chaque b de [a + 1 .. 2]:
            j ← début[b] + V[b] - 1  # cherche les a de Z_b, de droite à gauche
            pour chaque i de [début[a] .. début[a] + V[a][:
                si T[i] == b:
                    tant que (j ≥ début[b]) et (T[j] ≠ a):
                        j ← j - 1
                    si j ≥ début[b]:
                        T[i], T[j] ← T[j], T[i]  # le a et le b sont placés
                        j ← j - 1

fonction échange_cycles(T: []int, V: []int):
    ref début ← [0, V[0], V[0] + V[1]]
    ref c, j, k int

    pour chaque b de [1 .. 2]:
        c ← 3 - b
        j ← début[c]  # cherche les 0 de Z_c
        k ← début[b]  # cherche les c de Z_b
        pour chaque i de [0 .. V[0][:
            si T[i] == b:
                tant que T[j] ≠ 0:
                    j ← j + 1
                tant que T[k] ≠ c:
                    k ← k + 1
                T[i], T[j] ← T[j], T[i]  # le 0 est placé, b va en Z_c
                T[j], T[k] ← T[k], T[j]  # c et b sont placés
                j ← j + 1
                k ← k + 1

algorithme tri_012_échange_naif(T: []int):
    ref V ← [0, 0, 0]
    pour chaque x de T:
        V[x] ← V[x] + 1

    échange_2_éléments(T, V)
    échange_cycles(T, V)
```

La première phase fait $\min(c_{01}, c_{10}) + \min(c_{02}, c_{20}) + \min(c_{12}, c_{21})$ échanges et la seconde $2r$ échanges : l'algorithme fait $\frac{M + r}{2}$ échanges, ce qui est optimal d'après l'exercice précédent.

{% enddetails %}

Cet algorithme est optimal en nombre d'échanges, mais il le paye cher en lectures : il faut vérifier que chaque échange est pertinent avant de le faire, ce qui l'amène à relire plusieurs fois les zones. On voit facilement qu'il fait au plus $5 \cdot T.\texttt{longueur}$ lectures : $T.\texttt{longueur}$ pour le comptage, puis chaque phase parcourt chaque zone au plus deux fois. L'algorithme de Dijkstra fait lui exactement $T.\texttt{longueur}$ lectures et au plus $T.\texttt{longueur} - 1$ échanges : en économisant au mieux $T.\texttt{longueur} - 1$ échanges, on a payé jusqu'à $4 \cdot T.\texttt{longueur}$ lectures supplémentaires. Comme un échange coûte en pratique de l'ordre de deux lectures et deux écritures, le gain est au mieux nul et on préférera l'algorithme de Dijkstra, plus simple.

La situation est différente de celle à deux couleurs, où le partitionnement de Hoare n'ajoutait qu'une seule lecture pour devenir optimal en échanges. Retenez cette leçon, elle est fondamentale :

{% retenir %}
Il faut **toujours** se méfier des optimisations qui au final font perdre du temps ailleurs.

> We should forget about small efficiencies, say about 97% of the time: premature optimization is the root of all evil. Yet we should not pass up our opportunities in that critical 3%.
>
> — Donald Knuth, _Structured Programming with go to Statements_, 1974

Optimiser un critère peut en dégrader un autre : avant d'optimiser, il faut savoir ce qui coûte vraiment et mesurer le coût total de l'algorithme.

{% endretenir %}

### $k$ couleurs

{% exercice %}
Montrez que tout algorithme triant les tableaux à $k \geq 3$ valeurs doit lire tout le tableau dans le pire des cas.

{% endexercice %}
{% details "corrigé" %}

Les tableaux à 3 valeurs sont des cas particuliers de tableaux à $k \geq 3$ valeurs : l'exercice sur le [nombre minimum de lectures pour trois couleurs](#lectures-trois-couleurs) s'applique directement.

{% enddetails %}

Souvent en informatique, la difficulté apparaît lorsque l'on passe de 2 à 3. Ensuite, c'est un peu pareil qu'à trois. Vérifions cet adage pour des tableaux prenant leurs valeurs dans $\\{0, \dots, k-1\\}$ avec $k \geq 3$. Ainsi l'algorithme suivant est une généralisation « _immédiate_ » de [l'algorithme de Dijkstra](#algorithme-de-dijkstra) :

```pseudocode
algorithme tri_k_dijkstra(T: []int, k: int):
    ref h ← (k + 1) // 2      # valeurs < h à gauche, valeurs ≥ h à droite
    ref début ← [k + 1]int    # début[w] : début de la zone des w
    début[:h] ← 0
    début[h:] ← T.longueur

    ref i₁ ← 0                # T[i₁:début[h]] : éléments non lus
    ref v, pos, w int

    tant que i₁ < début[h]:
        v ← T[i₁]
        si v < h:
            pos ← i₁          # position courante de v
            w ← h - 1
            tant que w > v:
                si début[w] < pos:  # la zone des w n'est pas vide
                    T[début[w]], T[pos] ← T[pos], T[début[w]]
                pos ← début[w]
                début[w] ← début[w] + 1
                w ← w - 1
            i₁ ← i₁ + 1
        sinon:
            pos ← début[h] - 1  # position courante de v
            si i₁ < pos:
                T[i₁], T[pos] ← T[pos], T[i₁]
            w ← h
            tant que w < v:
                si pos < début[w + 1] - 1:  # la zone des w n'est pas vide
                    T[pos], T[début[w + 1] - 1] ← T[début[w + 1] - 1], T[pos]
                début[w] ← début[w] - 1
                pos ← début[w + 1] - 1
                w ← w + 1
            début[v] ← début[v] - 1
```

{% code "python" %}
```python
def tri_k_dijkstra(T, k):
    h = (k + 1) // 2
    début = [0] * h + [len(T)] * (k + 1 - h)
    i1 = 0

    while i1 < début[h]:
        v = T[i1]
        if v < h:
            pos = i1
            w = h - 1
            while w > v:
                if début[w] < pos:
                    T[début[w]], T[pos] = T[pos], T[début[w]]
                pos = début[w]
                début[w] += 1
                w -= 1
            i1 += 1
        else:
            pos = début[h] - 1
            if i1 < pos:
                T[i1], T[pos] = T[pos], T[i1]
            w = h
            while w < v:
                if pos < début[w + 1] - 1:
                    T[pos], T[début[w + 1] - 1] = T[début[w + 1] - 1], T[pos]
                début[w] -= 1
                pos = début[w + 1] - 1
                w += 1
            début[v] -= 1
```
{% endcode %}

{% exercice %}
Montrez que l'algorithme `tri_k_dijkstra(T: []int, k: int)`{.language-} trie un tableau à $k$ valeurs en lisant exactement `T.longueur`{.language-} cases et en faisant au plus $\lfloor k/2 \rfloor \cdot$ `T.longueur`{.language-} échanges.
{% endexercice %}
{% details "corrigé" %}

Comme pour l'algorithme de Dijkstra, on place les petites valeurs à gauche et les grandes à droite, la partie non lue du tableau étant au milieu. On pose $h \coloneqq \lceil k/2 \rceil$ :

- les zones des valeurs $0, \dots, h - 1$ sont à gauche, les unes à la suite des autres,
- les zones des valeurs $h, \dots, k - 1$ sont à droite, les unes à la suite des autres.

On stocke dans `début[w]`{.language-} l'indice de début de la zone des $w$, avec `début[k] = T.longueur`{.language-}. Ceci donne l'invariant :

> **INVARIANT (5) :** au **DÉBUT** de chaque itération, `T[:i₁]`{.language-} contient les zones des $w < h$ : `T[début[w]:début[w + 1]]`{.language-} ne contient que des $w$ (`T[début[h - 1]:i₁]`{.language-} pour $w = h - 1$), `T[début[h]:]`{.language-} contient les zones des $w \geq h$ : `T[début[w]:début[w + 1]]`{.language-} ne contient que des $w$, et `T[i₁:début[h]]`{.language-} contient les éléments non encore lus.

Pour $k = 3$, on a $h = 2$ et on retrouve l'invariant (4) avec `i₀ = début[1]`{.language-} et `i₂ = début[2]`{.language-}.

Lors d'une itération on lit `v = T[i₁]`{.language-} :

- si $v < h$, il faut décaler d'une case vers la droite les zones de gauche des valeurs $w$ allant de $h - 1$ à $v + 1$ : pour chacune, on échange son premier élément avec la case juste après sa fin, où se trouve `v`{.language-}. Ceci fait au plus $h - 1$ échanges.
- si $v \geq h$, on l'échange avec le dernier élément non lu `T[début[h] - 1]`{.language-}, qui sera lu à une itération suivante, puis on décale d'une case vers la gauche les zones de droite des valeurs $w$ allant de $h$ à $v - 1$ : pour chacune, on échange son dernier élément avec la case juste avant son début, où se trouve `v`{.language-}. Ceci fait au plus $1 + (k - 1 - h) = k - h$ échanges.


À chaque itération `début[h] - i₁`{.language-} diminue de 1 : la boucle fait exactement `T.longueur`{.language-} itérations, chacune avec une lecture. À la fin `i₁ = début[h]`{.language-}, il n'y a plus d'élément non lu et le tableau est trié.

Comme $h = \lceil k/2 \rceil$, on a $h - 1 \leq \lfloor k/2 \rfloor$ et $k - h = \lfloor k/2 \rfloor$ : chaque lecture entraîne au plus $\lfloor k/2 \rfloor$ échanges.

{% enddetails %}

Pour terminer, voyons ce que donne cet algorithme pour des tableaux d'entiers positifs quelconques.

<div id="algorithme-tri-dijkstra"></div>

{% exercice %}
En utilisant l'algorithme `tri_k_dijkstra(T: []int, k: int)`{.language-}, écrivez l'algorithme `tri_dijkstra(T: []int)`{.language-} qui trie un tableau $T$ de $n$ entiers positifs.

Donnez ses complexités temporelle et en mémoire.
{% endexercice %}
{% details "corrigé" %}

Les valeurs de $T$ sont dans $\\{0, \dots, \max(T)\\}$ : il suffit de calculer $\max(T)$ puis de trier le tableau avec $k = \max(T) + 1$.

```pseudocode
algorithme tri_dijkstra(T: []int):
    ref M ← 0
    pour chaque x de T:
        si x > M:
            M ← x

    tri_k_dijkstra(T, M + 1)
```
{% code "python" %}
```python
def tri_dijkstra(T):
    M = 0
    for x in T:
        if x > M:
            M = x

    tri_k_dijkstra(T, M + 1)
```
{% endcode %}

**Complexité temporelle.** Le calcul de $\max(T)$ est en $\mathcal{O}(n)$. L'algorithme `tri_k_dijkstra`{.language-} crée le tableau `début`{.language-} en $\mathcal{O}(\max(T))$ puis fait $n$ itérations, chacune contenant une boucle `tant que`{.language-} d'au plus $\lfloor (\max(T)+1)/2 \rfloor$ itérations en $\mathcal{O}(1)$. La complexité temporelle est donc en $\mathcal{O}(n + \max(T) + n \cdot \max(T)) = \mathcal{O}(n \cdot \max(1, \max(T)))$.

**Complexité en mémoire.** En plus du tableau $T$, qui est modifié directement, l'algorithme utilise un nombre constant de variables et le tableau `début`{.language-} de taille $\max(T) + 2$ : la complexité en mémoire supplémentaire est en $\mathcal{O}(\max(T))$. L'algorithme n'est donc [in place](../algorithme-sélection/#définition-in-place) que si $\max(T)$ est borné par une constante.

{% enddetails %}

{% exercice %}
L'algorithme `tri_dijkstra`{.language-} contredit-il le fait que [la complexité du problème du tri est en $\Theta(n\ln(n))$](../../complexité-problème/#complexité-problème) ?
{% endexercice %}
{% details "corrigé" %}

Non. La complexité de `tri_dijkstra`{.language-} dépend de $\max(T)$, qui n'est pas borné : il peut être aussi grand que l'on veut. Pour un tableau de taille $n$, il peut par exemple valoir $2^n$ et la complexité est alors en $\mathcal{O}(n \cdot 2^n)$, bien plus que $n\ln(n)$ et même que $n^2$, la complexité [du tri par sélection](../algorithme-sélection/#complexités-sélection).

{% enddetails %}

{% exercice %}
Quand est-il intéressant d'utiliser l'algorithme `tri_dijkstra`{.language-} ?
{% endexercice %}
{% details "corrigé" %}

Lorsque $\max(T)$ est petit :

- en temps, la complexité $\mathcal{O}(n \cdot \max(T))$ est meilleure que $\mathcal{O}(n\ln(n))$ dès que $\max(T)$ est négligeable devant $\ln(n)$, et elle est linéaire si $\max(T)$ est une constante,
- en mémoire, le tableau `début`{.language-} de taille $\max(T) + 2$ reste petit.

Attention, $\max(T)$ ne dépend pas du nombre de valeurs différentes du tableau mais de sa plus grande valeur : le tableau `[0, 1000000]`{.language-} ne contient que deux valeurs mais nécessite un tableau `début`{.language-} d'un million de cases et jusqu'à un demi-million d'itérations de la boucle `tant que`{.language-} pour une seule lecture.

{% enddetails %}

En pratique, on utilise souvent une variante de l'algorithme `tri_dijkstra`{.language-} : plutôt que de déplacer les zones des différentes valeurs au fur et à mesure de la lecture, on répartit les éléments du tableau dans des paquets selon leur valeur (ou leur clé), puis on concatène les paquets dans l'ordre. C'est le [tri par paquets (_bucket sort_)](https://fr.wikipedia.org/wiki/Tri_par_paquets).
