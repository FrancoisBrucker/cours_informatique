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

Quelques algorithmes simples (mais loin d'être simplistes) pour trier un tableau.

{% aller %}
[Tris simples](./tris-simples/)
{% endaller %}

## <span id="tris-optimaux"></span>Algorithmes de tri optimaux

Quelques algorithmes optimaux de tris :

{% aller %}
[Tris optimaux](./tris-optimaux/)
{% endaller %}
