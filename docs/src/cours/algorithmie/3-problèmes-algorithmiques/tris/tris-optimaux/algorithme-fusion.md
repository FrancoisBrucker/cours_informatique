---
layout: layout/post.njk
title: "Algorithme de tri fusion"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Le [tri fusion](https://fr.wikipedia.org/wiki/Tri_fusion) est un tri de complexité optimale : $\Theta(n\ln(n))$ opérations où $n$ est la taille de la liste en entrée. Il fonctionne selon le principe algorithmique [diviser pour régner](<https://fr.wikipedia.org/wiki/Diviser_pour_r%C3%A9gner_(informatique)>) :

Un algorithme de la forme **_diviser pour régner_** fonctionne en deux parties :

1. **résoudre** $k$ sous-problèmes du problème initial
2. **combiner** les $k$ solutions des sous-problèmes en une solution du problème initial

Comme il s'utilise lui-même pour résoudre les sous-problèmes, sa forme générale est :

```pseudocode

fonction création_données_sous_problèmes(données: T) → []T                    # dépend de l'algorithme
fonction combiner_solutions_sous_problèmes(données_sous_problèmes: []T') → T'  # dépend de l'algorithme

algorithme diviser_pour_régner(données: T) → T':
    ref données_sous_problèmes ← création_données_sous_problèmes(données)
    ref solutions_sous_problèmes ← [diviser_pour_régner(d) pour chaque d de données_sous_problèmes]
    ref solution ← combiner(solutions_sous_problèmes)

    rendre solution
```

{% retenir %}
L'intérêt de cette méthode est que si la complexité de la fonction `combiner`{.language-} est faible, c'est à dire s'**il est facile de créer une solution globale à partir de solutions partielles**, la complexité de l'algorithme l'est également.
{% endretenir %}

## Combiner

Pour un tri, si on scinde le tableau en tableaux plus petits que l'on trie, le but de la fonction `combiner`{.language-} est de créer un tableau trié à partir de tableaux **triés**.

L'algorithme ci-après le fait de façon optimale, en $\mathcal{O}(\vert T_1 \vert + \vert T_2 \vert)$ :

```pseudocode/

algorithme combiner(T₁: []int, T₂: []int) → []int:
    ref i₁ ← 0
    ref i₂ ← 0
    ref T ← [T₁.longueur + T₂.longueur]int

    pour chaque i de [0 .. T.longueur[:
        si i₂ == T₂.longueur:
            T[i] ← T₁[i₁]
            i₁ ← i₁ + 1
        sinon si i₁ == T₁.longueur:
            T[i] ← T₂[i₂]
            i₂ ← i₂ + 1
        sinon si T₁[i₁] < T₂[i₂]:
            T[i] ← T₁[i₁]
            i₁ ← i₁ + 1
        sinon:
            T[i] ← T₂[i₂]
            i₂ ← i₂ + 1
    rendre T
```

### <span id="fonctionnement-colle"></span> Fonctionnement

On vérifie pour deux petits tableaux **triés**. Les indices `i₁`{.language-} et `i₂`{.language-} marquent les positions possibles du prochain élément à ajouter dans `T`{.language-}. Par exemple pour `T₁=[1, 4, 7]`{.language-} et `T₂=[0, 2, 3, 98]`{.language-}. `T`{.language-} vaudra :

1. `[0]`{.language-} après la 1ère itération (`i₁=0`{.language-} et `i₂=1`{.language-})
2. `[0, 1]`{.language-} après la 2nde itération (`i₁=1`{.language-} et `i₂=1`{.language-})
3. `[0, 1, 2]`{.language-} après la 3ème itération (`i₁=1`{.language-} et `i₂=2`{.language-})
4. `[0, 1, 2, 3]`{.language-} après la 4ème itération (`i₁=1`{.language-} et `i₂=3`{.language-})
5. `[0, 1, 2, 3, 4]`{.language-} après la 5ème itération (`i₁=2`{.language-} et `i₂=3`{.language-})
6. `[0, 1, 2, 3, 4, 7]`{.language-} après la 6ème itération (`i₁=3`{.language-} et `i₂=3`{.language-})
7. `[0, 1, 2, 3, 4, 7, 98]`{.language-} après la 7ème itération (`i₁=3`{.language-} et `i₂=4`{.language-})

### <span id="preuve-colle"></span> Preuve

À chaque itération de la boucle, soit `i₁`{.language-} soit `i₂`{.language-} augmente. Au bout des `T.longueur`{.language-} itérations on aura `i₁`{.language-} = `T₁.longueur`{.language-} et `i₂`{.language-} = `T₂.longueur`{.language-}. Les indices `i₁`{.language-} et `i₂`{.language-} marquant les positions possibles du prochain élément à ajouter dans `T`{.language-}, l'invariant de boucle que l'on peut facilement prouver est :

> **INVARIANT :** À la **fin** de chaque itération, `T[:i]`{.language-} est trié et contient les `i₁`{.language-} premiers éléments de `T₁`{.language-} et les `i₂`{.language-} premiers éléments de `T₂`{.language-}

### <span id="complexités-colle"></span> Complexités

Allons un peu plus vite :

- on a une boucle `pour chaque`{.language-} de `T₁.longueur + T₂.longueur`{.language-} itérations
- chaque ligne de l'algorithme est en $\mathcal{O}(1)$

{% note "**Proposition**" %}
Les complexités max et min de `combiner`{.language-} sont en $\Theta(n_1 + n_2)$ avec $n_1$ et $n_2$ les tailles des tableaux `T₁`{.language-} et `T₂`{.language-} respectivement.
{% endnote %}

Faites très attention aux conditions lors de votre implémentation. C'est très souvent source d'erreurs quand on va trop vite :

{% exercice "**Attention**" %}
Montrer que l'algorithme combiner précédent **n'est pas équivalent** à celui-ci :

```pseudocode/
algorithme combiner_faux(T₁: []int, T₂: []int) → []int:
    ref i₁ ← 0
    ref i₂ ← 0
    ref T ← [T₁.longueur + T₂.longueur]int

    pour chaque i de [0 .. T.longueur[:
        si (i₂ == T₂.longueur) OU (T₁[i₁] < T₂[i₂]):
            T[i] ← T₁[i₁]
            i₁ ← i₁ + 1
        sinon:
            T[i] ← T₂[i₂]
            i₂ ← i₂ + 1

    rendre T
```

{% endexercice %}
{% details "corrigé" %}
Si `i₂ < T₂.longueur`{.language-} mais que `i₁ = T₁.longueur`{.language-} l'algorithme va planter car il va tenter d'accéder à `T₁[i₁]`{.language-} qui n'existe pas.

{% enddetails %}

## Pseudo-code

Avec notre fonction `combiner(T₁, T₂)`{.language-} le pseudo code de l'algorithme fusion est :

```pseudocode
algorithme fusion(T: []int) → []int:
    si T.longueur < 2:
        rendre T[:]  # une copie de T
    
    # création des sous problèmes
    ref milieu ← T.longueur // 2         # division entière. Attention aux longueurs impaires
    ref T₁, T₂ ← T[:milieu], T[milieu:]  # les tableau ne seront pas de même longueur

    # combiner
    ref T₁_trié, T₂_trié ← fusion(T₁), fusion(T₂)
    ref T_trié ← combiner(T₁_trié, T₂_trié)

    rendre T_trié

```

{% code "python" %}

Les indices `₁`{.language-} et `₂`{.language-} n'étant pas autorisés dans les noms de variables python, on les remplace par `1`{.language-} et `2`{.language-} :

```python
def combiner(T1, T2):
    i1 = i2 = 0
    T = [None] * (len(T1) + len(T2))

    for i in range(len(T)):
        if i2 == len(T2):
            T[i] = T1[i1]
            i1 += 1
        elif i1 == len(T1):
            T[i] = T2[i2]
            i2 += 1
        elif T1[i1] < T2[i2]:
            T[i] = T1[i1]
            i1 += 1
        else:
            T[i] = T2[i2]
            i2 += 1
    return T


def fusion(T):
    if len(T) < 2:
        return T[:]  # une copie de T

    # création des sous problèmes
    milieu = len(T) // 2
    T1, T2 = T[:milieu], T[milieu:]

    # combiner
    T1_trié, T2_trié = fusion(T1), fusion(T2)
    T_trié = combiner(T1_trié, T2_trié)

    return T_trié
```

{% endcode %}

## <span id="preuve-fusion"></span> Preuve

Comme `milieu < T.longueur`{.language-} si `T.longueur > 1`{.language-}, l'algorithme va bien converger et s'arrêter. De plus, comme l'algorithme `combiner`{.language-} est démontré, `fusion`{.language-} est bien un algorithme de tri.

## <span id="complexités-fusion"></span> Complexités

La complexité de l'algorithme `fusion`{.language-} est (avec $n$ la taille du tableau passé en entrée) :

$$C(n) = 2 \cdot C(\frac{n}{2}) + D(n)$$

Où :

- $C(n)$ est la complexité de l'algorithme fusion pour une liste à $n$ éléments (algorithme `fusion`{.language-})
- $D(n)$ est la complexité de fusionner deux listes triées en une unique liste triée (algorithme `combiner`{.language-}).

Comme l'algorithme `combiner`{.language-} est en $\mathcal{O}(n)$, l'équation de récurrence de la complexité est :

<div>
$$
C(n) = 2 \cdot C(\frac{n}{2}) + \mathcal{O}(n)
$$
</div>

Pour connaître la valeur de la complexité on peut utiliser [le master theorem](https://fr.wikipedia.org/wiki/Master_theorem) qui est **LE** théorème des complexités pour les algorithmes récursifs. Mais ici pas besoin d'invoquer l'artillerie lourde, puisqu'[on a déjà fait le calcul dans l'intermède I](../../../../intermède-1/équations-classiques/#équation-2C(n/2)+O(n)) :

{% note "**Proposition**" %}
La complexité de l'algorithme `fusion`{.language-} est $\mathcal{O}(n\ln(n))$ où $n$ est la taille de la liste en entrée (et même $\Theta(n\ln(n))$ puisque `combiner`{.language-} est en $\Theta(n)$)
{% endnote %}
{% details "preuve", "open" %}

<div>
$$
\begin{array}{lcl}
C(n) &=& 2 \cdot C(\frac{n}{2}) + \mathcal{O}(n)\\
&=& ...\\
&=& \mathcal{O}(n\ln(n))
\end{array}
$$
</div>

La résolution complète est [dans l'intermède I](../../../../intermède-1/équations-classiques/#équation-2C(n/2)+O(n)).
{% enddetails %}

Tout comme le tri par sélection, le tri fusion a la particularité d'avoir toujours le même ordre de grandeur d'opérations quelle que soit la liste en entrée. Attention cependant, le tri fusion n'est pas in place, il rend un nouveau tableau.
