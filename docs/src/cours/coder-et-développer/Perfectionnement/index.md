---
layout: layout/post.njk

title: Perfectionnement
tags: ["code", "go"]


eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

## Méthodes de développement

Dernière partie en python avant d'apprendre un nouveau langage. On montre comment développer du code au quotidien :

{% aller %}
[méthodes de développement](méthode-développement)
{% endaller %}

## Coder avec la mémoire

> TBD agent et code <https://www.youtube.com/watch?v=T--PEk43IuU>
> TBD 
>
> le go <https://google.github.io/styleguide/go/>
>
> - prérequis : git
> - outils de la partie A : 
>   - dépendances
>   - débogueur
> - pointeurs + ramasse miette 
> - programmation parallèle
> - profilage de code ?
> - interfaces
> - [mémoire](./données-mémoire/)
> aussi cache et bus pour les transferts. On doit pouvoir controler le tout.
> qu'est un entier python sous cette nomenclature ? Un tableau d'int64 
> sauf que longueur au max int64. Si on veut plus = liste chaînée int64 = taille et si taille = max, le prochain int64 est l'adresse du suivant.
> TBD python v2 :
> - <https://www.youtube.com/watch?v=IOYtguqoaYw>
> - décorateur
> - itérateurs
> - opérateurs comme ??
> - zip
