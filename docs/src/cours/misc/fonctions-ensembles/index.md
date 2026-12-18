---
layout: layout/post.njk
title: "Fonctions et ensembles"
authors:
  - François Brucker
resume: "Rappels sur les ensembles et les fonctions utilisés en algorithmie : produit cartésien, mots, parties, suites, fonctions, cardinalité, construction des nombres à partir de {0, 1}, fonctions et algorithmes."

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

On rappelle ici les définitions et propriétés des ensembles et des fonctions dont on aura besoin pour parler de ce que calcule un algorithme. On en profite pour fixer le vocabulaire et les notations utilisés dans le cours.

## Ensembles

Notions intuitive d'u ensemble et de ce qu'on peut faire avec.

{% aller %}
[Ensembles](./ensembles/)
{% endaller %}

## Fonctions et cardinalité

On définit les fonctions entre ensembles (image, composition, injection, surjection, bijection), puis on s'en sert pour comparer la taille de deux ensembles, finis ou infinis : ensembles dénombrables, théorème de Cantor-Bernstein et arguments diagonaux de Cantor.

{% aller %}
[Fonctions et cardinalité](./fonctions-cardinalité/)
{% endaller %}

## L'ensemble $\\{0, 1\\}$ en informatique

Un ordinateur ne manipule que des $0$ et des $1$. On montre que l'on peut construire à partir de $\\{0, 1\\}$ les ensembles de nombres supposés connus dans la première partie : les entiers comme suites finies de bits et les réels comme suites infinies de bits.

{% aller %}
[L'ensemble {0, 1} en informatique](./binaire/)
{% endaller %}

## Fonctions et algorithmes

On fait le lien entre une fonction et un algorithme qui la calcule : fonctions partielles et totales, et différence entre une fonction et les algorithmes qui la calculent.

{% aller %}
[Fonctions et algorithmes](./fonctions-algorithmes/)
{% endaller %}
