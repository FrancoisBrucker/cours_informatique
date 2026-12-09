---
layout: layout/post.njk

title: "Algorithmie et aléatoire"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Un ordinateur et encore plus un algorithme est forcément déterministe : répéter un algorithme avec les mêmes entrées doit rendre la même sortie. Alors comment expliquer que python fournisse [le module random](https://docs.python.org/fr/3.15/library/random.html) qui génère des nombres aléatoires ([`random.random`{.language-}](https://docs.python.org/fr/3.15/library/random.html#random.random)) ou mélange des tableaux ([`random.shuffle`{.language-}](https://docs.python.org/fr/3.15/library/random.html#random.shuffle)) ?

Il y a trois techniques qu'utilise un ordinateur peut proposer de l'aléatoire :

- il demande de l'aide extérieure,
- il fait semblant,
- il relâche des conditions.

On va montrer le principe des trois techniques dans ce qui suit. Ce ne sera cependant qu'une introduction le sujet est vaste et peut devenir vite (très) compliqué et contre intuitif. 

{% info %}
"_Random numbers should not be generated with a method chosen at random. Some theory
should be used._" (Donald Knuth, 1969)
{% endinfo %}
{% lien %}
[![comic](./dilbert-random.png)](https://fr.wikipedia.org/wiki/Dilbert)
[![xkcd](./xkcd-random.png)](https://xkcd.com/221/)
{% endlien %}

Donc dans le doute :

{% retenir %}
Ne recodez pas vos propres algorithmes pour gérer l'aléatoire : utilisez des bibliothèques ou modules développés par des professionnels.
{% endretenir %}

## Nombres aléatoires

{% aller %}
[Nombres aléatoires](./nombres-aléatoires)
{% endaller %}

## Nombres pseudo-aléatoires

{% aller %}
[Nombres pseudo-aléatoires](./pseudo-aléatoire)
{% endaller %}

## Mélanger un tableau

> TBD tirage avec/sans remise 

{% aller %}
[Permutation uniforme d'un tableau](./permutation-tableau)
{% endaller %}

## Humain et aléatoire

> TBD les home n'aiment pas l'aléatoire parfait (ex cartes) et si on leur demande de générer des nombre aléatoires ils ne le seront pas.
> TBD si aléatoire pour les humains alors ce n'est pas uniforme qu'on cherche c'est même proportions.
> répartition non uniforme <https://www.youtube.com/watch?v=XP-QED-VYp0> ou encore <https://www.youtube.com/watch?v=xA2DkYIiLTM> Permet de voir si les données sont générées aléatoirement ou pas <https://fr.wikipedia.org/wiki/Loi_de_Benford> <https://www.youtube.com/watch?v=xA2DkYIiLTM>

## Complexité et aléatoire

Terminons cette partie par un résultat qui démontre lorsqu'un algorithme utilisant l'aléatoire est borné.
> TBD toute suite infinie fixée est de proba 0, mais toutes celles qui commencent par est > 0 (c'est une partition de l'espace) donc s'il existe une suite qui ne fini jamais on peut grandir notre algo aussi longtemps que l'on veut.
on est allé un peut vite
> Ici borne = s'arrête tout le temps
> différent de s'arrête pour toute suite infinie de random. Donner thm. a une complexité = borné <=> s'arrête sur toute suite infini.
> donc ici juste complexité en moyenne qui est utile + proba que ça prenne plus que K opérations.

> enfin, il n'existe pas d'algo qui marche avec une complexité sauf pour les puissance de 2. Si on veut ce genre de chose il faut soit tricher soit ruser. Commençons par tricher, ie. presque équiprobable.

## Randomized algorithms

> TBD une intro introductive.