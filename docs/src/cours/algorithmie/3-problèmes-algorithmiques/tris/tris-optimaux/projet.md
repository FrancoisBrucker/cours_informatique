---
layout: layout/post.njk

title: "Projet : tris optimaux"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Tout comme pour les tris simples, il existe de nombreux algorithmes de tri optimaux. Nous allons en voir trois, chacun avec leurs propres spécificités.

## Tim sort


[L'algorithme timsort](https://en.wikipedia.org/wiki/Timsort) est l'algorithme utilisé par python pour trier des listes :

```python
T = [1, 3, 2, 6, 4, 5]
T.sort()

print(T)
```

Ce tri modifie directement la liste (la méthode `sort`{.language-} ne rend rien) mais n'est pas **in place** au sens strict puisqu'il peut utiliser jusqu'à $n/2$ cases mémoire supplémentaires. C'est un mix entre le tri fusion et le tri par insertion. C'est un tri très efficace puisque :

{% note "**Complexités du timsort**" %}
Pour un tableau de taille $n$, [l'algorithme timsort](https://en.wikipedia.org/wiki/Timsort) a :

- une complexité de $\mathcal{O}(n\ln(n))$
- une complexité min de $\mathcal{O}(n)$ pour les tableaux (_presque_) triés
- une complexité en moyenne de $\mathcal{O}(n\ln(n))$

{% endnote %}

{% info %}
Ne perdez donc pas de temps à recoder un algorithme de tri : utilisez celui de python !
{% endinfo %}

Nous allons voir son fonctionnement en détail

### Tri par monotonie

### Tri par monotonie in place


### Algorithme final

<!-- TBD

 projet tri optimaux : tri par monotonie, voir comment on peut l'améliorer en in place  et finir sur tim sort 

-->

## Tri par patience

Si le tri par sélection est le tri du joueur de carte, le tri par patience est celui de ceux qui jouent trop au solitaire.

<!-- TBD

 Tri par patience
On distribue les cartes en piles décroissantes, chaque carte allant sur la pile la plus à gauche possible (glouton). Le théorème qui suit est joli : le nombre de piles est égal à la longueur de la plus longue sous-suite croissante. On obtient ainsi un algorithme en O(n log n) pour la LIS, et ce tri fait le lien avec la partie II.

-->

## Cycle sort

<https://en.wikipedia.org/wiki/Cycle_sort>

> TBD opti en nb d'écriture <https://www.youtube.com/watch?v=jTN7vLqzigc>

