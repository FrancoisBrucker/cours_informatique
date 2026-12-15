---
layout: layout/post.njk

title: Tris optimaux

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Les tris optimaux vont nécessiter un peu plus d'huile de coude pour prouver leur exactitude et leurs complexités. Tout comme pour les tris simples, il en existe une grande variété.

## Étude

Le tri fusion utilise une technique de création d'algorithme classique nommée _diviser pour régner_ et nous utiliserons le très utile _master theorem_ pour en calculer la complexité.

{% aller %}
[Tri fusion](./algorithme-fusion)
{% endaller %}

Le tri rapide est, malgré sa simplicité apparente, le plus difficile à implémenter proprement et pour en calculer la complexité. Il vous apprendra à avoir une intuition de la complexité d'un algorithme.

{% aller %}
[Tri rapide](./algorithme-rapide)
{% endaller %}

## On s'entraîne

> TBD ici tim sort + cycle sort
{% aller %}
[Projet : tris optimaux](./projet)
{% endaller %}


{% aller %}
[Projet (code) : tris optimaux](./projet-code)
{% endaller %}
