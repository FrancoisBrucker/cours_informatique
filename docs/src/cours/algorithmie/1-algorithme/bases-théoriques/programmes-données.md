---
layout: layout/post.njk
title: Programmes et données

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---


On a vu qu'un programme manipule des données : des chaînes de caractères, ou de façon équivalente des entiers. Mais un programme est lui-même un texte, donc une chaîne de caractères : **un programme est aussi une donnée**. Cette partie tire les conséquences de cette remarque :

1. il existe une infinité de programmes différents, mais il y en a exactement autant que d'entiers : on peut les numéroter ;
2. un programme peut être donné en paramètre à un autre programme, qui peut le lire ou l'exécuter.

Ces deux résultats sont les outils qui vont nous permettre de comprendre les limites des algorithmes. Le premier montre qu'il y a « peu » de programmes : s'il y a plus de choses à calculer que d'entiers, certaines ne pourront pas l'être. Le second permet de faire travailler des programmes sur d'autres programmes et de leur poser des questions comme « ce programme donne-t-il la réponse à la grande question sur la vie, l'univers et le reste ? ».

{% prerequis %}
Nous allons ici encore utiliser des notions du [cours sur les ensembles](/cours/misc/mathématiques/ensembles-fonctions/) et plus précisément ceux de [la partie  les cardinaux d'ensemble](/cours/misc/mathématiques/ensembles-fonctions/cardinaux/). 

Vous pouvez prendre ces résultats comme acquis mais si cela vous titille, regardez le. Comment compter des ensembles infinis est quelque chose qui vaut le détour (mais nécessite d'avoir compris ce qu'est un ensemble et comment le manipuler avec des fonctions).

{% endprerequis %}

## <span id="infinité-programmes"></span>Une infinité de programmes différents

La définition générale d'un programme stipule qu'il doit être constitué d'**un nombre fini** d'instructions, chaque instruction décrite par **un nombre fini** de symboles. De plus, c'est implicite, mais un programme doit être compris par un humain. On peut donc déjà conclure que :

{% proposition %}
Il existe une infinité d'algorithmes différents.
{% endproposition %}
{% details "preuve", "open" %}
Le texte ci-dessous est un algorithme de deux instructions :

```text
Ne rien faire
rendre 1
```

En notant alors $R_k$ ($k > 0$) l'algorithme de $k$ instructions `Ne rien faire`{.language-} à la suite suivi de l'instruction `rendre 1` (l'algorithme précédent est $R_1$), les algorithmes $R_k$ sont tous différents puisque leurs suites d'instructions sont différentes. Il existe donc une infinité d'algorithmes différents.
{% enddetails %}

La preuve de la proposition précédente montre qu'il existe une infinité d'algorithmes différents mais faisant la même chose : tous les algorithmes $R_k$ pour $k$ entier font la même chose, rien, puis rendent 1.

{% info %}
On y reviendra, mais savoir ce que fait un algorithme n'est pas un problème simple du tout dans le cas général.
{% endinfo %}

On peut cependant aussi démontrer que :

{% proposition %}
Il existe une infinité d'algorithmes faisant des choses deux à deux différentes.
{% endproposition %}
{% details "preuve", "open" %}

Considérons la famille $A_k$ d'algorithmes ($k > 0$) définis tels que $A_k$ soit constitué d'une seule instruction :

```text
Rend l'entier k
```

Les $A_k$ sont bien des algorithmes puisque chaque entier $k$ se décrit avec un nombre fini de chiffres. De plus, les $A_k$ rendent tous des entiers différents.

{% enddetails %}

Il y a donc **beaucoup** d'algorithmes possibles... mais en réalité pas tant que ça.

## Mais seulement une infinité dénombrable

D'après ce qui précède, un programme est un texte, c'est-à-dire une [chaîne de caractères](../définition/#définition-mot), un mot de $\mathcal{U}^\star$. On en déduit donc la proposition suivante qui est fondamentale :

<span id="proposition-nb-dénombrable-algorithmes"></span>
{% proposition %}
L'ensemble $\mathbb{P}$ de tous les programmes est [dénombrable](/cours/misc/mathématiques/ensembles-fonctions/cardinaux/#dénombrable).
{% endproposition %}
{% details "preuve", "open" %}

L'ensemble des programmes est une [partie](/cours/misc/mathématiques/ensembles-fonctions/ensembles/#parties) de l'ensemble $\mathcal{U}^\star$ des chaînes de caractères. Comme ce dernier est [dénombrable](/cours/misc/mathématiques/ensembles-fonctions/cardinaux/#exercice-mots-dénombrable) et que l'ensemble des programmes est [infini](#infinité-programmes), le résultat en découle puisqu'[une partie infinie d'un ensemble dénombrable est dénombrable](/cours/misc/mathématiques/ensembles-fonctions/cardinaux/#parties-de-N).

{% enddetails %}
{% info %}
La preuve ci-dessus repose sur le fait que deux ensembles ont même cardinal s'il existe une [bijection](/cours/misc/mathématiques/ensembles-fonctions/fonctions/#bijection) entre eux. Évidente pour les ensembles finis, cette définition permet de comparer la taille des ensembles infinis et donne des résultats contre-intuitifs : il y a autant d'entiers pairs que d'entiers, autant de fractions que d'entiers, mais strictement plus de réels que d'entiers. Si cela vous intrigue, allez jeter un coup d'œil au cours sur la [cardinalité des ensembles](/cours/misc/mathématiques/ensembles-fonctions/cardinaux/).
{% endinfo %}

Comme il y a autant de programmes que d'entiers, on peut les numéroter : $P_1, P_2, P_3, \dots$ ! 

Concrètement, on range les chaînes de caractères par longueur croissante puis, à longueur égale, dans l'ordre des points de code de leurs caractères (c'est l'[ordre lexicographique](/cours/misc/mathématiques/ensembles-fonctions/cardinaux/#ordre-lexicographique), comme dans un dictionnaire). On parcourt ensuite cette liste en ne gardant que les chaînes qui sont des programmes : le premier rencontré est $P_1$, le suivant $P_2$, etc.

{% attention %}
Il faut bien commencer par ranger les chaînes par longueur : si on les rangeait uniquement dans l'ordre du dictionnaire, on n'en finirait pas d'énumérer les chaînes `a`, `aa`, `aaa`, … et la chaîne `b` n'aurait pas de numéro.
{% endattention %}

## <span id="programme-paramètre"></span>Un programme comme paramètre

Un programme étant un texte, ou de façon équivalente un entier, on peut le donner en paramètre à un autre programme. Ce dernier peut alors le lire, l'analyser, le modifier ou même l'exécuter. C'est exactement ce que fait l'interpréteur python : c'est un programme qui prend en paramètre le texte d'un programme python et qui l'exécute.

On peut par exemple écrire le programme suivant, qui exécute le programme $P_i$ de la partie précédente sur l'entrée $x$ :

```text
Nom : exécute
Entrées :
    i : un entier strictement positif
    x : un entier
Programme :
    énumérer les chaînes de caractères par longueur puis dans l'ordre du dictionnaire,
    en ne gardant que les programmes, jusqu'au programme P_i
    suivre les instructions de P_i avec x comme paramètre
    s'il s'arrête, rendre ce qu'il rend
```

Le programme `exécute`{.language-} n'est pas un algorithme : si le programme $P_i$ ne s'arrête pas sur l'entrée $x$, `exécute`{.language-} ne s'arrête pas non plus.

L'idée n'est pas nouvelle : c'est celle de la [machine de Turing universelle](https://fr.wikipedia.org/wiki/Machine_de_Turing_universelle), imaginée par Turing dès 1936. Cette machine reçoit en entrée la description d'une autre machine de Turing et son entrée, et se comporte exactement comme elle. Une seule machine suffit donc pour exécuter tous les programmes : c'est le principe de nos ordinateurs dans lesquels les programmes sont enregistrés en mémoire comme n'importe quelle autre donnée.


{% retenir %}

- Il y a autant de programmes que d'entiers : on peut les numéroter $P_1, P_2, P_3, \dots$
- Un programme peut être donné en paramètre à un autre programme, via son texte ou son numéro, et y être exécuté.

{% endretenir %}
