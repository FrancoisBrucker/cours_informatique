---
layout: layout/post.njk 
title: "Bornes théoriques de la complexité du problème du tri"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Nous allons nous intéresser à la complexité du problème du tri, indépendamment de la connaissance des algorithmes.

Commençons par une remarque d'importance :

{% retenir %}
Si les éléments du tableau à trier sont tous différents, les permutations de celui-ci sont toutes différentes et une seule est la solution au problème "tri".
{% endretenir %}

Par exemple, pour un tableau à trois éléments :

1. $[1, 2, 3]$
2. $[1, 3, 2]$
3. $[2, 1, 3]$
4. $[2, 3, 1]$
5. $[3, 1, 2]$
6. $[3, 2, 1]$

Quelle que soit la forme de l'entrée (de 1 à 6), l'algorithme de tri doit rendre la forme 1 : un algorithme de tri doit pouvoir distinguer parmi toutes les permutations d'un tableau où toutes ses valeurs sont deux à deux différentes.

{% note "**Proposition**" %}

Tout algorithme de tri doit pouvoir distinguer parmi $n!$ choix.

{% endnote %}
{% details "preuve", "open" %}

Il y a $n!$ permutations différentes pour un tableau de taille $n$ dont les éléments sont deux à deux différents et une seule de ces permutations est triée.

{% enddetails %}

## Borne maximum

Classiquement, pour trouver une borne maximum à un problème algorithmique dont on connaît un algorithme de vérification efficace (c'est notre cas avec [l'algorithme `est_trie`{.language-}](../reconnaissance/#algorithme-est-trie) qui est de complexité linéaire) on parcourt toutes les possibilités jusqu'à en trouver une qui vérifie l'algorithme de vérification.

Mettons en œuvre cette stratégie en utilisant [l'algorithme `successeur`{.language-}](../../../intermède-1/algorithmes-classiques/#algorithme-successeur) que l'on a déjà vu :

```pseudocode
algorithme successeur(T: []int):
    ref i ← T.longueur - 2
    tant que (i ≥ 0) ET (T[i] > T[i + 1]):
        i ← i - 1

    ref i₁ ← i
    ref i* ← i + 1

    i ← i*
    ref j ← T.longueur - 1
    tant que (i < j):
        T[i], T[j] ← T[j], T[i]
        i ← i + 1
        j ← j - 1

    
    pour chaque i₂ de [i* .. T.longueur[:
        si T[i₂] > T[i₁]:
            T[i₂], T[i₁] ← T[i₁], T[i₂]
            rendre ∅

algorithme tri(T: []int) → []int:
    ref n ← T.longueur
    ref S ← [0 .. n[

    ref T' ← [n]int
    
    pour chaque _ de [1 .. n!]:
        pour chaque i de [0 .. n[:
            T'[i] ← T[S[i]]
        si est_trie(T'):
            rendre T'

        successeur(S)
```

La complexité totale de l'algorithme `tri(T: []int) → []int`{.language-} vaut :

- la complexité de **tous** les appels à `successeur`{.language-} que l'on avait estimée à $\Theta(n!)$,
- les créations du tableau `T'`{.language-} en $\Theta(n\cdot n!)$,
- les tests avec `est_trie`{.language-} en $\Theta(n\cdot n!)$.

On a donc une complexité totale en $\Theta(n\cdot n!)$. Ce n'est pas terrible mais au moins on a un algorithme qui résout notre problème et donne une borne max :

{% note "**Proposition**" %}
Une borne maximum de la complexité du problème du tri d'un tableau à $n$ éléments est $\mathcal{O}(n\cdot n!)$.
{% endnote %}

## Borne minimum

En utilisant la propriété [du nombre de cas à distinguer](../../définitions/#n-test-2n), on en déduit que comme tout algorithme de tri d'un tableau à $n$ éléments doit distinguer parmi $n!$ cas :

{% note "**Proposition**" %}
Une borne minimum de la complexité du problème du tri d'un tableau à $n$ éléments est $\Omega(\ln(n!))$.
{% endnote %}

On utilise [le résultat de l'intermède I](../../../intermède-1/sommes-classiques/#fact-n-ln-n) pour en donner une écriture bien plus jolie :

{% note "**Proposition**" %}
Tout algorithme de tri d'un tableau à $n$ éléments est en $\Omega(n\ln(n))$ opérations.
{% endnote %}

Une borne min du problème du *"tri"* est donc $\Omega(n\ln(n))$ où $n$ est la taille du tableau en entrée. La partie suivante montrera qu'il existe des algorithmes de tri de complexité $\mathcal{O}(n\ln(n))$ ([le tri fusion par exemple](../tris-optimaux/algorithme-fusion/)), on en conclut donc un peu en avance que :

<div id="complexité-problème"></div>
{% note "**Proposition**" %}
La complexité du problème du tri est en $\Theta(n\ln(n))$ opérations.
{% endnote %}
