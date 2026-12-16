---
layout: layout/post.njk 
title: "Algorithme du tri rapide"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---



Le tri rapide est un algorithme qui a été très utilisé par le passé. On le montre encore maintenant car c'est un exemple [d'algorithme diviser pour régner](../algorithme-fusion/) et, surtout, le calcul de ses complexités est très intéressant.

Le principe est ici de séparer le tableau en entrée `T`{.language-} en 2 tableaux `T₁`{.language-} et `T₂`{.language-} et une valeur nommée `pivot`{.language-} de telle sorte que :

- toutes les valeurs de `T₁`{.language-} soient plus petites que `pivot`{.language-}
- toutes les valeurs de `T₂`{.language-} soient strictement plus grandes que `pivot`{.language-}

On a coutume de prendre pivot comme étant `T[0]`{.language-}.

Une fois ce découpage des données fait, la fonction `combiner`{.language-} est triviale puisqu'il suffit de concaténer `T₁`{.language-} trié à `[T[0]]`{.language-} puis à `T₂`{.language-} trié.

{% note %}
Les preuves formelles de complexités sont ardues. On ne vous demande pas de les connaître (mais jetez-y un coup d'œil, elles valent le détour).

**En revanche** vous devez intégrer les preuves intuitives car les arguments exposés sont courants et vous permettront de sentir la complexité de nombreux algorithmes.
{% endnote %}

## pseudo-code

En pseudo-code cela pourrait donner :

```pseudocode/
algorithme rapide(T: []int) → []int:
    si T.longueur ≤ 1:
        rendre T[:]  # une copie de T

    ref T₁ ← [x pour chaque x de T[1:] si x ≤ T[0]]
    ref T₂ ← [x pour chaque x de T[1:] si x > T[0]]

    ref T₁' ← rapide(T₁)
    ref T₂' ← rapide(T₂)
    rendre T₁' + [T[0]] + T₂'
```

{% code "python" %}

Les listes en compréhension du pseudo-code se traduisent directement en [_list comprehensions_](/cours/coder-et-développer/apprendre-programmation/concepts/conteneurs/listes/#list-comprehension) python :

```python
def rapide(T):
    if len(T) <= 1:
        return T[:]  # une copie de T

    T1 = [x for x in T[1:] if x <= T[0]]
    T2 = [x for x in T[1:] if x > T[0]]

    T1_trié = rapide(T1)
    T2_trié = rapide(T2)
    return T1_trié + [T[0]] + T2_trié
```

Les _list comprehension_ sont un moyen clair et efficace de générer des listes. Utilisez-les !

{% endcode %}

## <span id="preuve-rapide"></span> Preuve

Comme `rapide`{.language-} est une implémentation de la méthode diviser pour régner : on trie deux tableaux, le premier contenant les éléments plus petits ou égaux à `T[0]`{.language-}, l'autre les éléments strictement plus grands, puis on les concatène. Son fonctionnement est donc assuré **si** les récursions s'arrêtent.

C'est effectivement le cas ici puisque les tableaux `T₁`{.language-} et `T₂`{.language-} sont strictement plus petits que  `T`{.language-} et qu'il y a une condition d'arrêt sur la taille du tableau.

## <span id="complexités-rapide"></span> Complexités

On va noter $n$ la taille du tableau $T$. Les lignes de l'algorithme `rapide`{.language-} hors récursions ne sont **pas** en $\mathcal{O}(1)$ :

- les lignes 5 et 6 sont chacune en $\mathcal{O}(n)$
- la ligne 10, une concaténation, est aussi en $\mathcal{O}(n)$

En ajoutant les lignes 8 et 9 qui effectuent la récursion, on a comme équation de récurrence pour la complexité $C(n)$ de l'algorithme `rapide`{.language-} :

<div>
$$
C(n) = \underbracket{\Theta(n)}_{\mbox{hors récursion}}{} + \underbracket{C(n_1) + C(n_2)}_{\mbox{récursions}}{}
$$
</div>

Où $n_1$ est la taille du tableau de gauche et $n_2$ celle de droite ($n_1 + n_2 = n-1$). Dans le cas le pire, il faut donc résoudre l'équation :

<div>
$$
\begin{cases}
C(n) = \Theta(n) + \max_{0 \leq i < n}(C(i) + C(n-i-1))\\
C(1) = \Theta(1)
\end{cases}
$$
</div>

On va montrer que :

{% retenir %}
Pour trier un tableau de longueur $n$, les complexités de `rapide`{.language-} sont :

- la complexité (maximale) est $C_{\max}(n) = \Theta(n^2)$,
- la complexité en moyenne est $C_{\mbox{\scriptsize moy}} =  \Theta(n\ln (n))$,
- la complexité minimale est $C_{\min}(n) = \Theta(n\ln (n))$,

{% endretenir %}

Retenez les complexités ci-dessus et les raisons intuitives de leurs calculs. Si vous voulez aller plus loin, vous pouvez étudier les preuves formelles, surtout qu'elles sont jolies et vous apprendront à calculer des complexités dans des cas non triviaux.

Commençons par une propriété intuitive (trier un tableau plus grand demande plus de travail) mais qui demande tout de même une preuve :

<span id="croissance-rapide"></span>

{% note "**Proposition**" %}
Si les opérations hors récursion coûtent exactement $c\cdot n$ opérations pour $n \geq 2$ (avec $c > 0$ une constante) et $d$ opérations pour $n \leq 1$, les complexités minimale $C_{\min}(n)$ et maximale $C_{\max}(n)$ du tri rapide sont des fonctions croissantes de $n$.
{% endnote %}
{% details "preuve", "open" %}

Notons $c \cdot n$ (avec $c$ une constante) le nombre d'opérations hors récursion. 

Faisons la preuve pour $C_{\max}$. Pour $n \geq 2$, on a :

<div>
$$
\begin{cases}
C_{\max}(n) = c\cdot n + \max_{0 \leq i < n}(C_{\max}(i) + C_{\max}(n-1-i))\\
C_{\max}(0) = C_{\max}(1) = d
\end{cases}
$$
</div>


Montrons par récurrence forte que $C_{\max}$ est croissante sur $[0 .. n]$ pour tout $n \geq 1$. C'est vrai pour $n = 1$. On a aussi $C_{\max}(2) = 2c + 2d \geq d$, ce qui prouve la propriété pour $n = 2$.

On suppose la propriété vraie pour $n \geq 2$. Un découpage d'un tableau de taille $n$ (pivot exclu) est un couple $(j, n-1-j)$ avec $0 \leq j < n$, et un découpage d'un tableau de taille $n+1$ est un couple $(i, n-i)$ avec $0 \leq i \leq n$. À chaque découpage $(j, n-1-j)$ de $n$ on associe le découpage $(j, n-j)$ de $n+1$, qui coûte plus cher par hypothèse de récurrence :

<div>
$$
C_{\max}(j) + C_{\max}(n-1-j) \leq C_{\max}(j) + C_{\max}(n-j)
$$
</div>

Le maximum sur les découpages de $n$ est donc plus petit que le maximum sur les découpages de $n+1$. Comme de plus $c\cdot n < c\cdot (n+1)$, on a $C_{\max}(n) \leq C_{\max}(n+1)$.

La preuve pour $C_{\min}$ est identique, en associant cette fois à chaque découpage de $n+1$ un découpage de $n$ moins coûteux, obtenu en retirant un élément d'un des deux côtés.

{% enddetails %}

Intuitivement, un découpage d'un tableau de taille $n+1$ contient un découpage d'un tableau de taille $n$ : il suffit d'enlever un élément d'un des deux côtés.

### Complexité (maximale) du tri rapide

Le tri rapide est un algorithme de tri bien spécial puisqu'il ne fonctionne pas bien lorsque le tableau en entrée est déjà trié :

{% note "**Proposition**" %}
La complexité du tri rapide est en $\Theta(n^2)$ avec $n$ la taille du tableau à trier.

Ce cas est atteint si le tableau est déjà trié (par ordre croissant ou décroissant).
{% endnote %}
{% details "preuve intuitive", "open" %}

La complexité maximale va arriver si un des deux tableaux est toujours vide. Par exemple lorsque le tableau est déjà trié.

Pour des tableaux triés, `T₁`{.language-} ou `T₂`{.language-} est vide et l'autre tableau est de taille $n-1$, ce qui donne une complexité de :

<div>
$$
\begin{array}{lcl}
C_{\mbox{\scriptsize  trié}}(n) &=& \Theta(n) + C_{\mbox{\scriptsize  trié}}(0) +  C_{\mbox{\scriptsize  trié}}(n-1)\\
&=&\Theta(n) + C_{\mbox{\scriptsize  trié}}(n-1)\\
&=& \Theta(n) + \Theta(n-1) + C_{\mbox{\scriptsize  trié}}(n-2)\\
&=& ...\\
&=& \sum_{i=1}^{n}\Theta(i) + C_{\mbox{\scriptsize  trié}}(0)\\
&=& \Theta(\sum_{i=1}^{n}i)\\
&=& \Theta(n^2)\\
\end{array}
$$
</div>

Et donc :

$$
C_{\max}(n) = \Theta(n^2)
$$
{% enddetails %}

{% details "preuve formelle" %}
Formellement, nous ne venons que de montrer que $C(n) = \Omega(n^2)$ puisque l'on n'a pas prouvé que les tableaux triés étaient le cas le pire. Pour conclure la preuve, il nous reste à montrer que $C(n) = \mathcal{O}(n^2)$.

Comme pour [la croissance](#croissance-rapide), notons $c \cdot n$ (avec $c$ une constante) le nombre d'opérations hors récursion pour $n \geq 2$ et $d$ le nombre d'opérations pour $n \leq 1$. Posons $K \coloneqq c + d$ et montrons par récurrence (forte) que $C_{\max}(n) \leq K \cdot n^2 + d$ pour tout $n\geq 0$.

Le terme $d$ est nécessaire car $C_{\max}(0) = d > 0$ : on ne pourrait pas avoir $C_{\max}(0) \leq K \cdot 0^2$.

Cette hypothèse est vraie pour $n = 0$ et $n = 1$ puisque $C_{\max}(0) = C_{\max}(1) = d$. Supposons-la vraie pour tout $m < n$ avec $n \geq 2$ et examinons le cas $n$ :

<div>
$$
\begin{array}{lcll}
C_{\max}(n) & = & c\cdot n + \max_{0 \leq i < n}(C_{\max}(i) + C_{\max}(n-i-1))&\\
& \leq & c\cdot n + \max_{0 \leq i < n}(K\cdot i^2 + K\cdot(n-i-1)^2) + 2d&\text{par hypothèse de récurrence}\\
& \leq & c\cdot n + \max_{0 \leq i < n}(K\cdot(i + n-i-1)^2) + 2d&\text{car } a^2+b^2 \leq (a+b)^2 \text{ pour des entiers positifs}\\
& \leq & c\cdot n + K\cdot(n-1)^2 + 2d&\\
& \leq & K\cdot n^2 + d + (c\cdot n + d - K(2n-1))&\\
& \leq & K\cdot n^2 + d & \text{car } K(2n-1) \geq K\cdot n = (c + d)\cdot n \geq c\cdot n + d\\
\end{array}
$$
</div>

Notre hypothèse est démontrée.

On a finalement l'encadrement : $\Omega(n^2) = C_{\max}(n) = \mathcal{O}(n^2)$, ce qui nous permet de conclure que la complexité (maximale) du tri rapide pour un tableau de taille $n$ est $\Theta(n^2)$.
{% enddetails %}

### Complexité minimale du tri rapide

{% note "**Proposition**" %}
La complexité minimale du tri rapide est en $\Theta(n\ln(n))$ avec $n$ la taille du tableau à trier.
{% endnote %}
{% details "preuve intuitive", "open" %}

Comme $C(n)$ est une [fonction croissante](#croissance-rapide) et que $C(n) = \Omega(n)$, la complexité de l'algorithme croît de façon linéaire ou plus. Si la forme de $C(n)$ est sans point d'inflexion, au moins asymptotiquement, la courbe de complexité sera au-dessus de sa tangente : c'est une fonction convexe.

![croissance convexe](tris-4.png)

On a alors $C_{\min}(\frac{n}{k}) + C_{\min}(\frac{(k-1)n}{k}) \geq 2\cdot C_{\min}(\frac{n}{2})$. Il sera donc **toujours** plus intéressant de couper notre tableau en 2 exactement. Dans ce cas-là, on a l'équation de récurrence : $C_\min(n) = \mathcal{O}(n) + 2 \cdot C_\min(\frac{n}{2})$ et [la preuve de l'algorithme fusion](../algorithme-fusion/#complexités-fusion) nous permet de conclure que :

$$
C_{\min}(n) = \mathcal{O}(n\ln(n))
$$

{% enddetails %}

{% info %}
De façon générale, les courbes de complexités sont sans points d'inflexions (d'où viendraient-ils de toute façon ?). Les complexités plus grandes que $\mathcal{O}(n)$ sont donc (quasiment) toutes convexes.
{% endinfo %}
{% details "preuve formelle" %}
Faisons la preuve de complexité rigoureusement.

Pour chaque exécution de l'algorithme, on crée (au maximum) deux tableaux à partir du tableau $T$ passé en paramètre. On peut ranger ces créations par *étage*, comme le montre la figure suivante :

![étages récursions](./étages-récursions.png)

On lance l’algorithme à l'étage 0 avec $T_0$ comme tableau originel. Ce tableau crée (au maximum) les tableaux $T_1$ et $T_2$ à l'étage 1 qui eux-mêmes vont créer d'autres tableaux qui formeront l'étage 2 et ainsi de suite.

Chaque tableau $T_i$ crée donc soit :

- 0 tableau
- 1 tableau nommé $T_{2\cdot i}$
- 2 tableaux nommés $T_{2\cdot i}$ et $T_{2\cdot i + 1}$

L'étage $k>1$ est ainsi formé d'au plus $2^{k-1}$ tableaux, allant des indices $(\sum_{0\leq i \leq k - 2}2^i) +1$ à $(\sum_{0\leq i \leq k-1}2^i)$.

Comme chaque exécution de l'algorithme hors récursion est proportionnelle à la taille du tableau en entrée, la complexité totale de l'exécution de toutes les récursions de l'algorithme sera proportionnelle à la somme des tailles des tableaux qui la composent (le tableau de $T_i$ ayant $n_i$ éléments) :

<div>
$$
C = \mathcal{O}(\sum_{i} n_i)
$$
</div>

**La complexité minimale sera atteinte pour la plus petite somme de $n_i$**.

Chaque élément est compté 1 fois pour chaque tableau qui le contient. L'ensemble des tableaux ayant un élément $x$ donné forme un chemin allant de $T_1$ à un tableau $T_i$ pour lequel $x$ est choisi comme pivot. En notant $e(x)$ l'étage pour lequel l'élément $x$ de $T_0$ a été choisi comme pivot, la complexité $C$ de l'algorithme vaut alors également :

<div>
$$
C = \mathcal{O}(\sum_{x \in T_0}e(x))
$$
</div>

La complexité minimale va donc être atteinte pour des arbres les plus tassés possibles puisqu'un élément $x$ choisi tard comme pivot aura un $e(x)$ plus important qu'un élément choisi plus tôt comme pivot. Comme chaque arbre de chaque étage produit 1 pivot on en conclut que :

**La complexité minimale est atteinte si chaque étage $k$ est constitué du nombre maximum d'arbres, c'est-à-dire $2^k$**.

Comme le nombre total d'arbres vaut $n$ on en déduit que pour les arbres réalisant la complexité minimale, on a :

<div>
$$
n = 1 + \sum_{2 \leq k \leq K}2^{k-1} = 2^K - 1
$$
</div>

La hauteur minimale de l'arbre est donc atteinte pour $K \simeq \log_2(n)$ avec des rangées pleines. Cet arbre minimisera effectivement $C = \mathcal{O}(\sum_{x \in T_0}e(x))$ puisque toutes les couches minimales seront prises. Pour cet arbre on aura $K=\log_2(n)$ et :

<div>
$$
C_{\min} = \mathcal{O}(\sum_{x \in T_0}e(x)) = \sum_{1 \leq k \leq K}k\cdot 2^{k-1} = (K-1)2^{K} + 1 = \mathcal{O}(n\log_2(n))
$$
</div>

On a utilisé le fait que $\sum_{1 \leq k \leq K}k\cdot 2^{k-1} = (K-1)2^{K} + 1$ ([on l'a démontré](../../../../intermède-1/sommes-classiques/#problème-i/2^i)).

{% enddetails %}

### <span id="tri-rapide-complexité-moyenne"></span>Complexité en moyenne du tri rapide

{% note "**Proposition**" %}
La complexité en moyenne du tri rapide est en $\Theta(n\ln(n))$ avec $n$ la taille du tableau à trier.
{% endnote %}
{% details "preuve intuitive", "open" %}

Si le tableau suit [le modèle aléatoire](../../../../2-complexités/complexité-moyenne/#définition-modèle-tableau-aléatoire), chaque élément de `T[1:]`{.language-} a [autant de chances d'être plus grand que plus petit](../../../../2-complexités/complexité-moyenne/#ordre-tableau-aléatoire) que `T[0]`{.language-}. Par linéarité de l'espérance, la moitié de `T[1:]`{.language-} est en moyenne plus grande que `T[0]`{.language-}. De là, en moyenne, on va toujours couper le tableau en 2 parties (plus ou moins) égales.

Si l'on coupe toujours au milieu on a alors la même équation que pour la complexité minimale : $C(n) = \mathcal{O}(n) + 2 \cdot C(\frac{n}{2})$, ce qui donne une complexité de $\mathcal{O}(n\ln(n))$.

{% enddetails %}
{% details "preuve formelle" %}
Il faut résoudre l'équation :

<div>
$$
C_{\mbox{moy}}(n) = \mathcal{O}(n) + \sum_{0 \leq i < n}p_i(C_{\mbox{moy}}(i) + C_{\mbox{moy}}(n-i-1))
$$
</div>

où $p_i$ est la probabilité que le pivot soit le $(i+1)$-ème plus petit élément du tableau. On suppose pour cela que notre tableau suit [le modèle aléatoire](../../../../2-complexités/complexité-moyenne/#définition-modèle-tableau-aléatoire) et donc [que $p_i = \frac{1}{n}$](../../../../2-complexités/complexité-moyenne/#proba-k-tableau-aléatoire) pour tout $i$.

<div>
$$
C_{\mbox{moy}}(n) = \mathcal{O}(n) + \frac{1}{n}\sum_{0 \leq i < n}(C_{\mbox{moy}}(i) + C_{\mbox{moy}}(n-i-1))
$$
</div>

Pour éviter de nous trimballer des $\mathcal{O}(n)$ partout, on va considérer que l'on y effectue $K\cdot n$ opérations où $K$ est une constante. On peut alors écrire :

<div>
$$
C_{\mbox{moy}}(n) = K\cdot n + \frac{1}{n}\sum_{0 \leq i < n}(C_{\mbox{moy}}(i) + C_{\mbox{moy}}(n-i-1))
$$
</div>

On peut simplifier cette écriture en remarquant que :

- $\sum_{0 \leq i < n}C_{\mbox{moy}}(i) = \sum_{1 \leq i \leq n}C_{\mbox{moy}}(i-1)$
- $\sum_{0 \leq i < n}C_{\mbox{moy}}(n-i-1) = \sum_{1 \leq i \leq n}C_{\mbox{moy}}(i-1)$

On doit donc résoudre l'équation :

<div>
$$
C_{\mbox{moy}}(n) = K\cdot n + \frac{2}{n}\sum_{1 \leq i \leq n}C_{\mbox{moy}}(i-1)
$$
</div>

Il va maintenant y avoir 2 astuces coup sur coup. La première astuce est de considérer l'équation $n\cdot C_{\mbox{moy}}(n) - (n-1)\cdot C_{\mbox{moy}}(n-1)$ qui va nous permettre d'éliminer la somme :

<div>
$$
\begin{array}{lcl}
n\cdot C_{\mbox{moy}}(n) - (n-1)\cdot C_{\mbox{moy}}(n-1) & = & K\cdot n^2 +2\sum_{1 \leq i \leq n}C_{\mbox{moy}}(i-1)\\
&&- K\cdot (n-1)^2 - 2\sum_{1 \leq i \leq n-1}C_{\mbox{moy}}(i-1)\\
&=& K(n^2 - (n-1)^2) + 2\cdot C_{\mbox{moy}}(n-1)\\
&=& K(2n - 1) + 2\cdot C_{\mbox{moy}}(n-1)\\
\end{array}
$$
</div>

On en déduit :

<div>
$$
n\cdot C_{\mbox{moy}}(n) = K(2n - 1) + (n+1)\cdot C_{\mbox{moy}}(n-1)
$$
</div>

Et maintenant la seconde astuce : on divise l'équation ci-dessus par $n(n+1)$ pour obtenir un terme générique identique des deux côtés de l'équation :

$$
\frac{C_{\mbox{moy}}(n)}{n+1}=\frac{C_{\mbox{moy}}(n-1)}{n} + K\cdot\frac{2n - 1}{n(n+1)}
$$

On peut alors poser $A(n) = \frac{1}{n+1} \cdot C_{\mbox{moy}}(n)$ et on doit maintenant résoudre :

$$
A(n) = A(n-1) + K\cdot\frac{2n - 1}{n(n+1)}
$$

Ce qui donne :

<div>
$$
\begin{array}{lcl}
A(n) &=& A(n-1) + K\cdot\frac{2n - 1}{n(n+1)}\\
&=& A(n-2) + K\cdot\frac{2(n-1) - 1}{(n-1)(n)} +  K\cdot\frac{2n - 1}{n(n+1)}\\
&=& \dots \\
&=&K \sum_{i=1}^{n}\frac{2i-1}{i(i+1)} + A(0)\\
&=&K \sum_{i=1}^{n}\frac{2}{(i+1)} - K \sum_{i=1}^{n}\frac{1}{i(i+1)} + A(0)\\
\end{array}
$$
</div>

On peut facilement montrer ([on l'a démontré](../../../../intermède-1/sommes-classiques/#problème-Bâle)) que $\sum_{i=1}^{n}\frac{1}{i(i+1)} = \frac{n}{n+1} = \mathcal{O}(1)$ et donc que :

<div>
$$
\begin{array}{lcl}
A(n) &=& 2K\sum_{i=1}^{n}\frac{1}{(i+1)} + \mathcal{O}(1)\\
&=& 2K\sum_{i=1}^{n}\frac{1}{i} - 2K + \mathcal{O}(1)\\
&=& 2K\sum_{i=1}^{n}\frac{1}{i} + \mathcal{O}(1)\\
&=& \mathcal{O}(\sum_{i=1}^{n}\frac{1}{i})\\
\end{array}
$$
</div>

La suite $A(n)$ se comporte comme un $\mathcal{O}(H(n))$ où $H(n) = \sum_{i=1}^{n}\frac{1}{i}$.

Cette fonction est connue, elle s'appelle la [série harmonique](https://fr.wikipedia.org/wiki/S%C3%A9rie_harmonique),
et est [équivalente](https://fr.wikipedia.org/wiki/%C3%89quivalent) à $\ln(n)$ lorsque $n$ tend vers $+\infty$ (ça aussi, [on l'a démontré](../../../../intermède-1/sommes-classiques/#Hn-équivalent)).  On a alors que $\mathcal{O}(H(n)) = \mathcal{O}(\ln(n))$, et enfin :

$$
A(n) = \mathcal{O}(\ln(n))
$$

Qui en revenant aux $C_{\mbox{moy}}(n) = (n+1)\cdot A(n)$ donne :

$$
C_{\mbox{moy}}(n) = \mathcal{O}(n\ln(n))
$$

ouf.

La complexité en moyenne du tri rapide pour un tableau de taille $n$ est $\mathcal{O}(n\ln(n))$ (et même $\Theta(n\ln(n))$ puisqu'elle est supérieure à la complexité minimale).
{% enddetails %}

## Optimisation

Le faire in place avec nos partitions des tris simples. Utilisation d'un fonction key pour trier selon le pivot

> TBD rappel 0/1. Cet algorithme est la **_partition de Hoare_**, proposée par Tony Hoare en 1961. on y sépare le tableau entre les valeurs plus petites et plus grandes qu'un pivot, ce qui revient à trier un tableau de 0 et de 1 en remplaçant chaque valeur par le résultat de sa comparaison au pivot.
>
> {% lien %}
> [Partition de Hoare](https://en.wikipedia.org/wiki/Quicksort#Hoare_partition_scheme)
> partition de Lomuto
> <https://www.geeksforgeeks.org/dsa/hoares-vs-lomuto-partition-scheme-quicksort/>
> [lomuto](../../tris-simples/projet/#partitionnement-lomuto)
> [hoare](../../tris-simples/projet/#partitionnement-hoare)
> {% endlien %}


## Conclusion

Le tri rapide a :

- une complexité moyenne qui vaut sa complexité minimale et qui est $\Theta(n \ln(n))$, donc la meilleure possible
- un comportement très rapide pour les tableaux en désordre et très lent pour les tableaux déjà triés.

C'est donc _rigolo_ :

{% note "**Fun fact**"  %}
Commencer par mélanger un tableau pour le trier avec `rapide`{.language-} ensuite est plus rapide en moyenne que de le trier directement.
{% endnote %}
