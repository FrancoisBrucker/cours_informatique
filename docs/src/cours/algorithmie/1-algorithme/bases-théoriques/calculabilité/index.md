---
layout: layout/post.njk
title: Calculabilité

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

On va s'intéresser ici à deux types de choses que peut (ou ne peut pas) calculer un algorithme : des [fonctions](/cours/misc/mathématiques/ensembles-fonctions/fonctions/) et des nombres. Cette introduction à ce que l'on appelle [calculabilité](https://fr.wikipedia.org/wiki/Th%C3%A9orie_de_la_calculabilit%C3%A9) en informatique théorique doit vous permettre de comprendre qu'un algorithme ne peut pas tout faire.

{% definition "Calculabilité" %}
Un objet mathématique est **_calculable_** s'il existe un algorithme permettant de le calculer.
{% enddefinition %}
{% lien %}

Vous pouvez [consulter ce lien](https://perso.ens-lyon.fr/pierre.lescanne/PUBLICATIONS/calculabilite.pdf) sur l'émergence en mathématiques de la notion de calculabilité.

{% endlien %}

On se place dans le cadre général où l'entrée et la sortie d'un algorithme sont deux mots binaires. On pourra alors interpréter le mot binaire en sortie comme un nombre, une chaîne de caractères, un booléen etc.

Dans tous les cas, être calculable signifie qu'**un seul** algorithme, donc un texte fini, suffit pour connaître un objet.

Commençons par voir les nombres, et les fonctions que peut calculer un algorithme :

{% aller %}

1. [Nombres calculables](./nombres-calculables)
2. [Fonctions calculables](./fonctions-calculables)

{% endaller %}

Avant de se pencher sur ce qu'on ne peut pas faire :

{% aller %}

[Non calculabilité](./non-calculabilité)

{% endaller %}
