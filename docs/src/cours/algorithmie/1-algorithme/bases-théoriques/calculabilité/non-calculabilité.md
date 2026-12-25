---
layout: layout/post.njk
title: Non calculabilité

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---


Trouver une fonction ou un nombre qu'on ne peut pas calculer est un exercice mental compliqué. En effet, si l'on pense à un nombre précis, on lui associe une définition et donc très souvent un moyen de le construire. Mais ces objets existent puisqu'il y a [strictement plus](/cours/misc/mathématiques/ensembles-fonctions/cardinaux/#non-dénombrable) de [fonctions](/cours/misc/mathématiques/ensembles-fonctions/fonctions/) et de réels que d'algorithmes.

Nous allons donner un exemple de chaque ci-après.

## Un nombre non calculable : $\Omega$ de Chaitin

Nous allons montrer un nombre non calculable, dérivé du célèbre [nombre oméga de Chaitin](https://fr.wikipedia.org/wiki/Om%C3%A9ga_de_Chaitin), lui aussi non calculable.

Rangeons tous les programmes sans paramètre par longueur croissante puis, à longueur égale, dans l'[ordre lexicographique](/cours/misc/mathématiques/ensembles-fonctions/cardinaux/#ordre-lexicographique) (c'est la [numérotation des mots d'un alphabet](/cours/misc/mathématiques/ensembles-fonctions/cardinaux/#exercice-mots-dénombrable)). Nommons les programmes selon cet ordre : $P_1$ le premier programme, $P_2$ le second, etc.

Le nombre $\Omega$ est un réel entre 0 et 1 tel que son $i$-ème bit soit :

- égal à 1 si le programme $P_i$ s'arrête
- égal à 0 si le programme $P_i$ ne s'arrête pas

Ce nombre existe mais n'est évidemment pas calculable car si on pouvait le faire, [le problème de l'arrêt](../../arrêt-rice) serait décidable.


## <span id="complexité-Kolmogorov"></span> Une fonction non calculable : la complexité de Kolmogorov

{% lien %}
- [Complexité de Kolmogorov](https://fr.wikipedia.org/wiki/Complexit%C3%A9_de_Kolmogorov)
- [Paradoxe de Berry](https://www.youtube.com/watch?v=FDXf1XxCXAk)
{% endlien %}

La complexité de Kolmogorov est un exemple classique de fonction non calculable.

{% definition "Complexité de Kolmogorov" %}
La complexité de Kolmogorov est une fonction $k: \mathbb{N} \rightarrow \mathbb{N}$ telle que $k(n)$ soit le nombre de caractères minimum d'un algorithme sans paramètre dont la sortie est l'affichage à l'écran du nombre $n$
{% enddefinition %}
{% info %}
La valeur de la fonction va dépendre de la langue utilisée bien sûr. Il est probable que la complexité de Kolmogorov allemande soit plus grande que la complexité de Kolmogorov anglaise ou chinoise.
{% endinfo %}

La définition semble idiote. Pour rendre 5 il suffit d'utiliser l'algorithme trivial qui écrit directement le nombre :

```text
affiche à l'écran la chaîne de caractères "5"
```

Mais il faut écrire $\log_{10}(n)$ chiffres dans l'algorithme, ce qui donne une taille de $\log_{10}(n) + 42 + 2$ (le nombre en base 10, le texte avant l'affichage et les deux `"`). Si ce nombre est gros, on peut faire bien mieux.

Par exemple :

```text
affiche à l'écran 1000 caractères "1" consécutifs
```

Possède 49 caractères et permet d'écrire un nombre de 1000 chiffres ! La question du nombre minimal de caractères est donc une question pertinente, ou au moins légitime.

{% proposition %}
La fonction $k(n)$ existe.
{% endproposition %}
{% details "preuve", "open" %}
En rangeant tous les textes possibles par longueur puis par ordre lexicographique : d'abord les textes à 1 caractère, puis les textes à 2 caractères, etc. on va forcément trouver l'algorithme trivial qui donne une réponse. Parmi tous les textes plus petits ou égaux à l'algorithme trivial (le nôtre possède, on l'a vu $\log_{10}(n) + 42 + 2$ caractères), il y en a un nombre fini, on peut en extraire tous les programmes (facile, ce sont les textes qui veulent dire quelque chose algorithmiquement) et notre algorithme minimum est dedans.

{% enddetails %}

La difficulté réside bien sûr dans le fait de savoir si tel ou tel programme affiche $n$ ou pas (c'est encore une fois le [théorème de Rice](../../arrêt-rice/#théorème-rice) qui entre en jeu).

On a maintenant assez de billes pour démontrer la non-calculabilité de la complexité de Kolmogorov :

{% proposition "", "Théorème" %}
La complexité de Kolmogorov n'est pas calculable.
{% endproposition %}
{% details "preuve", "open" %}

Supposons que la complexité de Kolmogorov soit calculable. Notons `Kolmogorov(n)`{.language-} un algorithme la calculant et $K$ le nombre de caractères de celui-ci.

On peut alors définir l'algorithme sans paramètre suivant :

```text
n = 0
tant que Kolmogorov(n) < K + 1000:
    n = n + 1
affiche n à l'écran
```

Ce programme (de 75 caractères, caractère "aller à la ligne" compris) est bien un algorithme car :

- `Kolmogorov(n)`{.language-} est un algorithme
- il y a un nombre infini de nombres mais seulement un nombre fini d'algorithmes sans paramètres ayant moins de $K + 1000$ caractères : il existe forcément un nombre qui n'est pas la sortie d'un algorithme sans paramètre de moins de $K + 1000$ caractères.

Le retour de cet algorithme sans paramètre est le plus petit nombre de complexité de Kolmogorov supérieure ou égale à $K + 1000$. Mais ceci est impossible puisqu'il est déterminé par notre algorithme qui fait, en lui concaténant l'algorithme de `Kolmogorov(n)`{.language-} pour qu'il soit indépendant, bien moins de $K + 1000$ caractères.

Notre hypothèse de départ est donc fausse : la complexité de Kolmogorov n'est pas calculable.
{% enddetails %}
