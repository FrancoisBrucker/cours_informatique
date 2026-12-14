---
layout: layout/post.njk

title: "Projet : Tris (simples)"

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

Le tri à bulles est très aimé des étudiants mais inefficace. Son procédé est similaire au tri par sélection dans le sens où au bout de la $i$ème itération les $i$ plus grandes valeurs du tableau sont à leur place. C'est un tri **in place**. Pour obtenir cela il va procéder par une série d'inversions :

<span id="algorithme-tr-bulles-naif"></span>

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
> **Invariant :** Au bout de $k$ itérations de la boucle principale, les $k$ plus grandes valeurs de $T$ sont triées et aux $k$ dernières places de $T$.
{% endexercice %}
{% details "corrigé" %}

La preuve de l'exercice précédent permet d'initialiser la preuve par récurrence. Si on suppose qu'au bout de $k-1$ itérations les $k-1$ plus grandes valeurs de $T$ sont triées et aux $k-1$ dernières places de $T$.

Lors de la $k$ème itération, il arrivera une itération de la boucle intérieure telle que $T[i]$ vaut la $k$-ème plus grande valeur de $T$. On ne pourra ensuite avoir $T[i] < T[i+1]$ que si l'on a $i\geq T.\mbox{\small longueur} - k$. La valeur $T[i]$ est ensuite _emmenée_ à la $k$ème dernière place de $T$ par la boucle intérieure.

{% enddetails %}
{% exercice %}
En déduire que l'algorithme du tri à bulles est un tri.
{% endexercice %}
{% details "corrigé" %}
En utilisant l'invariant, au bout des $T.\mbox{\small longueur} -1$ itérations de la boucle principale les $T.\mbox{\small longueur} -1$ plus grandes valeurs de $T$ sont triées aux $T.\mbox{\small longueur} -1$ dernières places de $T$. La plus petite valeur de $T$ est donc aussi en première place et le tableau $T$ est trié.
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

> après chaque déplacement le tableau `T[:p+1]`{.language-} est trié. Avec `p`{.language-} la position du nain.

Le premier déplacement du nain est forcément une avancée de la position 0 à la position 1 (il ne recule pas devant le premier pot), qui n'a lieu que si $T[0] \leq T[1]$ : l'invariant est donc vérifié après le premier déplacement. Si l'invariant est vérifié à l'étape $i$ (le nain se trouve à la position $p_i$ après son déplacement), à l'étape $i+1$ on a trois choix :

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

Ceci montre que la quantité suivante, qui est un entier positif ou nul, diminue strictement après chaque étape (de $2 - 1 = 1$ pour le premier cas, de 2 pour le second et de 1 pour le troisième cas) :

<div>
$$
f = 2 \cdot \text{inv}(T) + (n - 1 - p)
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

Cela peut sembler réducteur de considérer des tableaux avec un nombre fixé de différences mais c'est souvent le cas lorsqu'on associe des clés à chaque valeurs et que l'on trie par rapport à celle là. Par exemple une liste d'adresses triées par le numéro de la rue ou plus généralement une les élément d'une base base de donnée selon le résultat d'une requête.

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

Nous allons chercher plusieurs algorithmes permettant de trier optimalement (en nombre de lectures ou en nombres d'échanges) des tableaux prenant uniquement deux valeurs 0 et 1.

#### Nombre minimum d'échanges

{% exercice %}
Pour un tableau $T$ donné, combien d'échanges au minimum doit-on faire pour le trier ?
{% endexercice %}
{% details "corrigé" %}

il faut au minimum effectuer $p$ échanges, avec $p$ le nombres de 1 dans $T[:m]$ (égal au nombre de 0 dans $T[m:]$) puisqu'à la fin de l'algorithme le tableau $T[:m]$ doit être rempli de 0.
{% enddetails %}

{% exercice %}
Proposez un algorithme **simple** permettant de réaliser ce minimum. Combien de lecture fait-il ?
{% endexercice %}
{% details "corrigé" %}

```pseudocode
algorithme tri_01_naif(T: []int):
    ref m ← 0
    pour chaque x de T:
        si x == 0:
            m ← m + 1

    ref j ← T.longueur - 1
    pour chaque i de [0 .. m[:
        si T[i] == 1:
            tant que T[j] == 1:
                j ← j - 1
            T[i], T[j] ← T[j], T[i]
            j ← j - 1
```

On compte d'abord le nombre $m$ de 0 du tableau : il faut lire les $n = T.\texttt{longueur}$ cases.

On parcourt ensuite $T[:m]$ de gauche à droite. Chaque 1 rencontré est échangé avec le 0 de $T[m:]$ le plus à droite : l'indice $j$ part de la fin du tableau et saute les 1, qui sont déjà bien placés. Comme $T[:m]$ contient autant de 1 que $T[m:]$ contient de 0, on trouve toujours un 0 avec $j \geq m$. On fait donc exactement $p$ échanges, ce qui est le minimum.

Cette deuxième phase relit $m$ cases dans $T[:m]$, plus au plus $n - m$ cases dans $T[m:]$. Au total, l'algorithme fait au pire $2n$ lectures.

{% enddetails %}

On peut fair mieux en nombre de lectures en utilisant l'invariant suivant :

> **au début de chaque itération** `T[0 : i₀]`{.language-} ne contient que des 0 et `T[i₀:i₁]`{.language-} ne contient que des 1.

{% exercice %}
Montrer que si l'on possède l'invariant suivant alors on peut créer une boucle qui le maintient et trie le tableau en :
- `T.longueur - i₁`{.language-} lectures,
- `m -i₀`{.language-} échanges,
{% endexercice %}
{% details "corrigé" %}
> TBD
{% enddetails %}
{% exercice %}
Déduire de la question précédente un algorithme optimal en no,bre d'échanges et faisant `T.longueur`{.language-} lectures permettant de trier un tableau rempli de 0 et de 1.
{% endexercice %}
{% details "corrigé" %}
> TBD
{% enddetails %}

#### Nombre minimum de lecture

{% exercice %}
Montrez que tout algorithme devant trier un tableau $T$ de valeurs 0 et 1 devra faire au moins $T.\texttt{longueur}-1$ lectures.
{% endexercice %}
{% details "corrigé" %}

Si l'algorithme fait au plus $T.\texttt{longueur}-2$ lectures pour l'algorithme $T$, il existe $i$ et $j$ tels que le contenu de $T[i]$ et $T[j]$ est inconnu de l'algorithme (même s'il procède à des échanges).

On peut alors supposer sans perte de généralité qu'à la fin de l'algorithme le contenu de $T[i]$ se trouve en $T[i']$ et le contenu de $T[j]$ se trouve en $T[j']$ avec $i' < j'$.

Si l'algorithme tri bien $T$ il ne pourra pas trier le tableau $T'$ identique à $T$ sauf en $i$, $T'[i] = 1$, et en $j$, $T'[j] = 0$.
{% enddetails %}


> TBD opti nb d'échanges :
> 1. si m == nb 0 montrez que le nb min d'échange est ...
> 2. faire un algo qui le fait (il commence par compter puis)
> 3. nb de lectures ?
>
> TBD opti lecture
>  1. montrer que nb lecture > n-2
>  2. algo invariant == ok
>  3. faire algo
>
> tbd hoare un et presque l'autre.

> montrer que le 1er ne fait pas le 2eme et que le deuxième ne fait pas le premier.

On suppose dans cette partie que l'on a un tableau constitués de 0 et de 1.

{% exercice %}
On suppose que l'on possède un algorithme possédant une boucle avec l'invariant suivant :

> **à la fin de chaque itération** `T[0 : i₀]`{.language-} ne contient que des 0 et T[i₁+1:] ne contient que des 1.

Que doit valoir `i₀`{.language-} et `i₁`{.language-} pour le tableau soit trié à la fin de la boucle ?
{% endexercice %}
{% details "corrigé" %}

On a forcément `i₀ ≤ i₁`{.language-} et pour que l'algorithme soit un algorithme de tri, il faut qu'à la fin de la boucle `i₀ = i₁`{.language-}. En effet à ce moment là :

- `T[0 : i₀]`{.language-} ne contient que des 0
- `T[i₁+1:]`{.language-} ne contient que des 1
- quelque soit la valeur de `T[i₀] = T[i₁]`{.language-} le tableau sera trié.

{% enddetails %}
{% exercice %}
Proposez un algorithme de tri de tableaux de bits :

- in place,
- respectant l'invariant précédent,
- effectuant au plus le nombre de 0 échanges.
- lisant au plus `T.longueur - 1`{.language-} cases du tableau
{% endexercice %}
{% details "corrigé" %}


```pseudo-code
algorithme tri_2(T: []bit):
    ref i₀ ← 0
    ref i₁ ← T.longueur - 1

    tant que i₀ < i₁:
        si T[i₀] == 1:
            T[i₀], T[i₁] ← T[i₁], T[i₀]
            i₁ ← i₁ - 1
        sinon:
            i₀ ← i₀ + 1
```

L'invariant de boucle est trivialement vérifié à chaque itération.

L'algorithme s'arrête forcément puisqu'à chaque itération `|i₀ - i₁|`{.language-} diminue strictement. Comme au départ  `|i₀ - i₁| = T.longueur - 1`{.language-}, on aura au pire un nombre linéaire d'opérations.

Comme lors de l'arrêt on a `i₀ = i₁`{.language-}, le tableau sera bien trié.

{% enddetails %}
{% exercice %}
Démontrez que votre algorithme est optimal en nombre de lectures mais pas en nombre d'échange.

{% endexercice %}
{% details "corrigé" %}
Notre algorithme visite $n-1$ cases du tableau de longueur $n$ en entrée et effectue au pire le nombre de 0 du tableau échanges.

- si un algorithme de tri visitait toutes les cases d'un tableau à part 2, on pourrait avoir un 1 dans celle de plus petite indice et un 0 dans l'autre et le tableau ne serait pas trié
- s'il y a strictement moins de la moitié de 0 dans le tableau et qu'ils sont en queue de tableau il faut bien tous les déplacer.

{% enddetails %}

### Trois couleurs

Corsons un peu le problème et autorisons nous une valeur de plus. Soit un tableau d'entier pouvant prendre ses valeurs dans 0 ($n_0$ valeurs), 1 ($n_1$ valeurs) ou 2 ($n_2$ valeurs).

{% exercice %}
Généralisez l'algorithme précédent pour qu'il puisse trier des tableaux prenant leurs valeurs dans $\\{0, 1, 2\\}$ et qu'il satisfasse l'invariant suivant :

> à la fin de chaque itération,  `T[:i₀]`{.language-} ne contient que des 0, `T[i₀ + 1:i₁]`{.language-} que des 1,  et `T[i₂+1:]`{.language-} ne contient que des 2.

{% endexercice %}
{% details "corrigé" %}


```pseudo-code
algorithme tri_3(T: []int):
    ref i₀ ← 0
    ref i₁ ← 1
    ref i₂ ← T.longueur - 1

    tant que i₁ < i₂:
        si T[i₀] == 1:
            T[i₀], T[i₁] ← T[i₁], T[i₀]
            i₁ ← i₁ + 1
        sinon si T[i₀] == 2:
            T[i₀], T[i₂] ← T[i₂], T[i₀]
            i₂ ← i₂ - 1
        sinon :
            i₀ ← i₀ + 1
    si T[i₀] == 0 et T[i₂] == 0:
        T[i₀ + 1], T[i₂] ← T[i₂], T[i₀ + 1]
    sinon si (T[i₂] == 0) OU (T[i₀] == 2 et T[i₂] == 1):
        T[i₀], T[i₂] ← T[i₂], T[i₀]
    sinon si T[i₀] == 2 et T[i₂] == 2:
        T[i₀], T[i₂-1] ← T[i₂-1], T[i₀]

```



{% enddetails %}



On maintient trois indices lo, mid, hi avec l'invariant suivant :


```pseudocode
n₀, n₁, n₂
```

> Dijkstra. Couper en 3 ne diminue pas la complexité.


### $k$ couleurs

Souvent en informatique, la complexité de résolution vient lorsque l'on passe de 2 à 3. Ensuite, c'est un peu pareil qu'à trois. Vérifiez cet adage en exhibant des algorithmes optimaux pour trier des tableaux à au plus $k$ valeurs différentes.


## Réseau de comparateurs

> TBD donner un algo avec comparateur et montrer qu'il est équivalent au gnome sort
> TBD généralisation (citer knuth)
> TBD thm sur les 0-1
> TBD application Stooge sort
