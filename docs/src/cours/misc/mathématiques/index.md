---
layout: layout/post.njk
title: "Éléments de mathématiques"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Propédeutique mathématique pour un cours d'informatique.

## Ensembles et fonctions

{% aller %}
[Ensembles et fonctions](./ensembles-fonctions/)
{% endaller %}

## Raisonnement par récurrence

{% aller %}
[Raisonnement par récurrence](./récurrence/)
{% endaller %}

## Aléatoire

{% aller %}
[Travailler avec l'aléatoire](./aléatoire/)
{% endaller %}
