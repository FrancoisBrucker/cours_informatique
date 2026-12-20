---
layout: layout/post.njk
title: "Fonctions et algorithmes"
authors:
  - François Brucker
resume: "Fonctions partielles, fonctions totales, et différence entre une fonction et un algorithme qui la calcule."

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---



> TBD à remettre soit au départ dans les définitions des algorithmes
> TBD soit lorsque l'on parlera (si on en parle) de lambda calcul.


On utilise les définitions et notations des parties [ensembles](../ensembles/) et [fonctions](../fonctions/). On s'intéresse ici au lien entre une fonction et un algorithme qui la calcule.

## <span id="fonction-partielle"></span>Fonctions partielles

Une fonction associe une image à **chaque** élément de son ensemble de départ. Il est cependant souvent utile de considérer des « fonctions » qui ne sont définies que pour certains éléments :

{% definition "Fonction partielle" %}
Une **_fonction partielle_** $f$ de $E$ dans $F$ est une fonction $f: D \rightarrow F$ où $D \subseteq E$. L'ensemble $D$ est le **_domaine de définition_** de $f$. Pour $x \in E \backslash D$, on dit que $f(x)$ n'est **_pas définie_**.

Une fonction partielle dont le domaine de définition est $E$ tout entier est dite **_totale_** : c'est une fonction au sens usuel.
{% enddefinition %}

Par exemple $x \mapsto 1/x$ est une fonction partielle de $\mathbb{R}$ dans $\mathbb{R}$, de domaine de définition $\mathbb{R} \backslash \\{0\\}$.

Les fonctions partielles apparaissent naturellement avec les programmes. Considérons le programme suivant :

```pseudocode
algorithme moitié(n: int) → int:
    ref m ← 0
    tant que 2 * m ≠ n:
        m ← m + 1
    rendre m
```

Pour un entier $n \in \mathbb{N}$ pair, il s'arrête et rend $n / 2$. Pour $n$ impair, la boucle ne s'arrête jamais et le programme ne rend rien. Ce programme calcule donc la fonction partielle de $\mathbb{N}$ dans $\mathbb{N}$ définie sur les entiers pairs par $n \mapsto n / 2$.

{% retenir %}

- un **programme** calcule une fonction **partielle** : elle n'est pas définie pour les entrées sur lesquelles il ne s'arrête pas,
- un **algorithme** s'arrête pour toute entrée : il calcule une fonction **totale**.

{% endretenir %}

## <span id="fonctions-et-algorithmes"></span>Fonctions et algorithmes

Le mot fonction a deux sens en informatique :

- la **fonction mathématique**, qui associe une sortie à une entrée,
- la **fonction informatique** (ou méthode, procédure, algorithme), qui est une suite d'instructions.

Une fonction informatique **calcule** une fonction mathématique, mais ce ne sont pas les mêmes objets : deux algorithmes différents peuvent calculer la même fonction. Par exemple l'algorithme suivant calcule, pour $n \in \mathbb{N}$, la même fonction $n \mapsto 2n$ que l'algorithme qui rend directement `2 * n`{.language-} :

```pseudocode
algorithme double(n: int) → int:
    ref r ← 0
    pour chaque i de [0 .. n[:
        r ← r + 2
    rendre r
```

Ils calculent la même fonction (ils rendent la même sortie pour chaque entrée) mais ce sont deux algorithmes différents, l'un étant bien plus rapide que l'autre. Il y a donc beaucoup plus d'algorithmes que de fonctions calculables : chaque fonction calculable est calculée par une infinité d'algorithmes différents.

{% exercice %}
Expliquez pourquoi il existe une infinité d'algorithmes différents calculant la fonction $n \mapsto 2n$.
{% endexercice %}
{% details "corrigé" %}
On peut par exemple ajouter $k$ fois l'instruction inutile `r ← r`{.language-} juste avant le `rendre r`{.language-} de l'algorithme `double`{.language-}, pour tout $k \in \mathbb{N}$. Les algorithmes obtenus sont tous différents (ils n'ont pas le même nombre d'instructions) mais calculent tous la même fonction.
{% enddetails %}


## TBD

La composition est l'opération mathématique qui correspond à l'enchaînement de deux algorithmes : on donne la sortie du premier en entrée du second.

