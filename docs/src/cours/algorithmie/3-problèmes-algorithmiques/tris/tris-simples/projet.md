---
layout: layout/post.njk

title: "Projet : Tris simples"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Il existe une vaste gamme d'algorithme de tris. Nous allons en voir quelques uns mais il en existe de nombreux autres !

## Tri à bulles

{% lien %}
[Le tri à bulles](https://fr.wikipedia.org/wiki/Tri_%C3%A0_bulles)
{% endlien %}

Le tri à bulles est très aimé des étudiants mais inefficace. Son procédé est similaire au tri par sélection dans le sens où au bout de la $i$ème itération les $i$ plus grandes valeurs du tableau sont à leur place. C'est un tri **in place**. Pour obtenir cela il va procéder par une série d'inversions :

<span id="algorithme-tr-bulles-naif"></span>

```pseudocode
algorithme bulles_naif(T: []int):
    répéter T.longueur -1 fois:  # boucle principale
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
En déduire que l'algorithme du tri à bulles est un tri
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

    répéter T.longueur -1 fois:  # boucle principale
        trié ← Vrai
        pour chaque i de [0 .. T.longueur -1[:  # boucle intérieure
            si T[i] > T[i+1]:
                T[i], T[i+1] ← T[i+1], T[i]
                trié ← Faux
        si trié:
            rendre ∅
```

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

{% exercice %}
Pourquoi ?
{% endexercice %}
{% details "corrigé" %}

C'est exactement la même preuve que précédemment en remarquant qu'à la fin de la première boucle 2-5 (pour i=0) l'algorithme place la plus grande valeur en tête de tableau.

À partir de la seconde boucle, chaque boucle va trier les i+1 premiers éléments du tableau par ordre croissant.

{% enddetails %}

## Tri du Drapeau Hollandais

{% lien %}
<https://fr.wikipedia.org/wiki/Probl%C3%A8me_du_drapeau_hollandais>

{% endlien %}
{% lien %}
[Dijkstra, A Discipline of Programming (Prentice-Hall, 1976) chapitre 14](https://seriouscomputerist.atariverse.com/media/pdf/book/Discipline%20of%20Programming.pdf)
{% endlien %}

### Deux couleurs

0 et 1 
> TBD echanges monter et descente. Donner invariant et créer algo.
> TBD nb d'échanges est minimal

### Trois couleurs

0, 1 et 2.
> Dijkstra. Couper en 3 ne diminue pas la complexité.

## Tri du nain de jardin

<https://en.wikipedia.org/wiki/Gnome_sort>

Hamid Sarbazi-Azad l'a proposé en 2000 sous le nom de stupid sort. Dick Grune l'a ensuite rebaptisé gnome sort, avec cette image : un nain de jardin trie une rangée de pots de fleurs. S'il regarde deux pots dans le bon ordre, il avance d'un pas. Sinon, il les échange et recule d'un pas. Arrivé au début de la rangée, il avance. Il s'arrête quand il a dépassé le dernier pot.

## Réseau de comparateurs

> TBD donner un algo avec comparateur et montrer qu'il est équivalent au gnome sort
> TBD généralisation (citer knuth)
> TBD thm sur les 0-1
> TBD application Stooge sort

## Tri par cycles

> TBD <https://en.wikipedia.org/wiki/Cycle_sort>
> En algorithmique, le tri par cycles (cycle sort) est un algorithme de tri sur place qui minimise le nombre total d'écritures en mémoire.
