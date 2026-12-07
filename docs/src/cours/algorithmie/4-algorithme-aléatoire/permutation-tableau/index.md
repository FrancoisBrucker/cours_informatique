---
layout: layout/post.njk

title: "Permutation uniforme de tableaux"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---


> TBD dire que modulo est déjà un mélange aléatoire mais on ne maîtrise pas la taille du modulo.
> 
> TBD reprendre projet-mélange de algorithmie. Pour qu'ils testent.

> Permutation et Tableaux aléatoires

> Tableau aléatoire parler de fisher-yates et du moyen de trouver des choses aléatoires en informatique. Notion de pseudo-aléatoire et de process physique pour l'aléatoire trouver des ref.

> TBD commencer par tous les trouver récursivement puis en déduire Fisher-Yates.

La complexité en moyenne est également un moyen rapide et simple d'estimer la complexité d'un code. Pour estimer la complexité en moyenne d'un algorithme codé, on mesure le temps pris par l'algorithme pour s'exécuter avec des données aléatoires et on en fait la moyenne (c'est [un estimateur sans biais de la moyenne théorique](<https://fr.wikipedia.org/wiki/Estimateur_(statistique)#Estimateur_de_la_moyenne_de_Y>)).

Linux/mac :

```shell
> shuf -i 1-10
```

Powershell :

```shell
1..10 | Get-Random -Shuffle
```
