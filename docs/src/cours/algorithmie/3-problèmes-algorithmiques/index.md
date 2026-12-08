---
layout: layout/post.njk

title: "Complexité de problèmes algorithmiques"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Trouver le meilleur algorithme pour résoudre un problème donné.

## Complexité d'un problème

Cette notion est centrale en algorithmie, nous l'avons déjà abordée en creux et nous en reparlerons encore tout au long du cours.

{% aller %}
[Définitions](./définitions)
{% endaller %}

## Deux exemples

On va illustrer la recherche de la complexité d'un problème via deux exemples paradigmatiques à connaître.

### Problème de l'exponentiation

{% aller %}
[Problème de l'exponentiation](./exponentiation)
{% endaller %}

### Problème du tri

{% aller %}
[Problème du tri](./tris)
{% endaller %}

## On s'entraîne

> TBD somme croissantes
> TBD permutations ET MPCI 2025