---
layout: layout/post.njk

title: Tris simples

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Quelques algorithmes simples (mais loin d'être simplistes) pour trier un tableau.

## Étude

Le plus simple des algorithmes de tri, pour s'échauffer :

{% aller %}
[Tri par sélection](./algorithme-sélection)
{% endaller %}

La prochaine méthode de tri, par insertion, va nécessiter d'utiliser une nouvelle technique nommée le placement de sentinelles et démontrer ses complexités va demander un peu de travail car son nombre d'instructions est très variable selon le tableau passé en paramètre :

{% aller %}
[Tri par insertion](./algorithme-insertion)
{% endaller %}

## On s'entraîne

{% aller %}
[Projet : tris simples](./projet)
{% endaller %}

{% aller %}
[Projet (code) : tris simples](./projet-code)
{% endaller %}
