---
layout: layout/post.njk
title: "Ensembles et Fonctions"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

On rappelle ici les définitions et propriétés des ensembles et des fonctions dont on aura besoin pour parler de ce que calcule un algorithme. On en profite pour fixer le vocabulaire et les notations utilisés dans le cours.

## Ensembles

Qu'est ce qu'un ensemble et de ce qu'on peut faire avec.

{% aller %}
[Ensembles](./ensembles/)
{% endaller %}

## Fonctions

On définit les fonctions entre ensembles (image, composition, injection, surjection, bijection) et l'équipotence de deux ensembles.

{% aller %}
[Fonctions](./fonctions/)
{% endaller %}

## Cardinaux

On se sert des fonctions pour mesurer et comparer la taille de deux ensembles, finis ou infinis : ensembles finis, dénombrables, et au-delà.

{% aller %}
[Cardinaux](./cardinaux/)
{% endaller %}
