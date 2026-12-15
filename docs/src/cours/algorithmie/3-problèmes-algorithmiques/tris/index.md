---
layout: layout/post.njk

title: Problème du tri

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Étude du problème du tri et implémentation de quelques algorithmes pour _voir_ les différentes façons de trier et leurs complexités.

Les informaticiens adorent [les algorithmes de tri](https://fr.wikipedia.org/wiki/Algorithme_de_tri). Pas parce qu'ils aiment l'ordre — loin de là — mais parce qu'il existe des millions de façons différentes de trier.

{% info %}
Les algorithmes de tri que nous verrons dans cette partie nous permettront non seulement de mettre en œuvre tout ce que nous avons vu sur les techniques de preuves et de calcul de complexités, mais également d'apprendre de nouveaux outils, comme le master theorem.
{% endinfo %}

Commençons par définir le problème :

{% note "**Problème**" %}

- **Nom** : tri
- **Entrée** : un tableau d'entiers
- **Sortie** : un tableau contenant les valeurs du tableau en entrée triées selon l'ordre croissant

{% endnote %}

Souvent les algorithme de tri vont modifier le tableau en entrée. La sortie est donc aussi l'entrée. Ce genre de tris sont appelés _tri in place_ :

<div id="définition-in-place"></div>

{% definition %}
Un algorithme est dit  **_in place_** s'il modifie ses entrées. Habituellement ils ne rendent rien.
{% enddefinition %}

## Reconnaissance

Commençons par travailler sur un problème connexe au problème du tri, celui de savoir si un tableau d'entiers est trié ou non. Le problème du tri présuppose en effet que l'on sache ce qu'est un tableau trié et, en creux, qu'on puisse vérifier (rapidement) qu'un tableau est trié ou non.

{% aller %}
[Reconnaissance d'un tableau trié](./reconnaissance)
{% endaller %}

Pouvoir vérifier qu'une solution à un problème en est vraiment une est un point crucial en algorithmie. Nous y reviendrons intensivement lorsque nous parlerons de classes de problèmes.

## Complexité du problème du tri

{% aller %}
[Complexité du problème](./complexité-problème)
{% endaller %}

## <span id="tris-simples"></span>Algorithmes de tri simples

Deux algorithmes simples pour trier un tableau.

{% aller %}
[Tris simples](./tris-simples/)
{% endaller %}

## <span id="tris-optimaux"></span>Algorithmes de tris optimaux

## Cycle sort

<https://en.wikipedia.org/wiki/Cycle_sort>

> TBD opti en nb d'écriture <https://www.youtube.com/watch?v=jTN7vLqzigc>

### Tri fusion

Le tri fusion utilise une technique de création d'algorithme classique nommée _diviser pour régner_ et nous utiliserons le très utile _master theorem_ pour en calculer la complexité.

{% aller %}
[Algorithme du tri fusion](./algorithme-fusion)
{% endaller %}

### Tri de python


<!-- TBD

 projet tri optimaux : tri par monotonie, voir comment on peut l'améliorer en in place  et finir sur tim sort 

 Tri par patience
On distribue les cartes en piles décroissantes, chaque carte allant sur la pile la plus à gauche possible (glouton). Le théorème qui suit est joli : le nombre de piles est égal à la longueur de la plus longue sous-suite croissante. On obtient ainsi un algorithme en O(n log n) pour la LIS, et ce tri fait le lien avec la partie II.

-->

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

## Cas du tri rapide

Le tri rapide est, malgré sa simplicité apparente, le plus difficile à implémenter proprement et pour en calculer la complexité. Il vous apprendra à avoir une intuition de la complexité d'un algorithme.

{% aller %}
[Algorithme du tri rapide](./algorithme-rapide)
{% endaller %}

## Implémentations

Projet de développement pour voir les tris se trier.

{% aller %}
[Projet implémentation des algorithmes de tri](./projet-tris)
{% endaller %}
