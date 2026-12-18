---
layout: layout/post.njk 
title: "Algorithme du tri par sélection"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Le tri par sélection est un algorithme simple qui fonctionne de la même manière quel que soit le tableau en entrée. L'algorithme procède ainsi : à chaque itération $i$ de l'algorithme (en commençant à 0), on place à l'indice $i$ du tableau son $(i+1)$-ème plus petit élément.

On en déduit l'algorithme en pseudo-code suivant :

<span id="algorithme-tri-sélection"></span>

```pseudocode/
algorithme sélection(T: []int):
    ref min_index int
    pour chaque i de [0 .. T.longueur - 1[:  # boucle principale
        min_index ← i
        pour chaque j de [i + 1 .. T.longueur[:  # boucle intérieure
            si T[j] < T[min_index]:
                min_index ← j
        T[i], T[min_index] ← T[min_index], T[i]
```

{% code "python" %}

```python
def sélection(T):
    for i in range(len(T) - 1):
        min_index = i
        for j in range(i + 1, len(T)):
            if T[j] < T[min_index]:
                min_index = j
        T[i], T[min_index] = T[min_index], T[i]
```

{% endcode %}

L'algorithme `sélection`{.language-} **modifie** le tableau passé en paramètre : c'est un tri _in place_ :

<span id="définition-in-place"></span>

{% definition "Algorithme in place" %}
Les algorithmes qui modifient directement leurs entrées, sans utiliser de mémoire supplémentaire autre qu'un nombre constant de variables, sont appelés [**_in place_**](https://en.wikipedia.org/wiki/In-place_algorithm)
{% enddefinition %}

## <span id="fonctionnement-sélection"></span> Fonctionnement

{% faire %}
Vérifiez que l'algorithme fonctionne pour :

- un petit tableau trié : `[1, 2, 3]`{.language-}
- un petit tableau non trié où le plus petit est en dernière place : `[3, 2, 1]`{.language-}

{% endfaire %}

## <span id="preuve-sélection"></span> Preuve

Le principe de fonctionnement est clair :

1. la boucle `pour chaque`{.language-} de la ligne 5 trouve l'indice du plus petit élément du tableau `T[i:]`{.language-}.
2. la ligne 8 échange le minimum du tableau `T[i:]`{.language-} avec `T[i]`{.language-}
3. la boucle principale fait recommencer cette procédure pour chaque indice de $T$.

On a alors clairement l'invariant de boucle :

> **Invariant de boucle :** À la fin de chaque étape $i$ de l'algorithme les $i+1$ plus petites valeurs du tableau sont triées aux $i+1$ premiers indices du tableau.

Qui permet de prouver qu'à la fin de la boucle principale, le tableau est trié : après la dernière étape ($i = n-2$ avec $n$ la taille du tableau), les $n-1$ plus petites valeurs sont triées aux $n-1$ premiers indices, la dernière case contient donc la plus grande valeur.

## <span id="complexités-sélection"></span> Complexités

On suppose que la taille du tableau est $n$.

La complexité de l'algorithme est aisée :

- toutes les instructions sont en $\mathcal{O}(1)$
- la boucle principale effectue $\mathcal{O}(n)$ itérations ($n-1$ exactement mais ce n'est pas important)
- la boucle intérieure fait $n-i-1$ itérations

Le nombre d'itérations de la boucle intérieure n'est pas constant, mais il décroît puisque $i$ augmente à chaque itération de la boucle `pour chaque`{.language-} de la ligne 3. On peut alors utiliser [la règle de croissance](../../../../2-complexités/complexité-algorithmes/#règle-croissance) pour utiliser le maximum, $n-1$, pour le calcul de la complexité.

Ce qui donne une complexité de :

<div>
$$
\begin{array}{lcl}
C & = & \mathcal{O}(1) + \mathcal{O}(n) \cdot (\mathcal{O}(1) + \mathcal{O}(n) \cdot \mathcal{O}(1))\\
& = & \mathcal{O}(1) + \mathcal{O}(n) \cdot \mathcal{O}(n)\\
& = & \mathcal{O}(n^2) \\
\end{array}
$$
</div>

Le nombre d'itérations est le même quel que soit le tableau, on a donc :

{% note "**Proposition**" %}
La complexité de l'algorithme `sélection`{.language-} est ($n$ est la taille du tableau passé en entrée) :

- la **complexité min** vaut $\Theta(n^2)$
- la **complexité (max)** vaut $\Theta(n^2)$
- la **complexité en moyenne** vaut également $\Theta(n^2)$ (car les complexités min et max sont égales)

{% endnote %}
