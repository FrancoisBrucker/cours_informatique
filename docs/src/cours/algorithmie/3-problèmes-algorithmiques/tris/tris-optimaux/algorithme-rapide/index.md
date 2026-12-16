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

- toutes les valeurs de `T₁`{.language-} soient plus petites ou égales à `pivot`{.language-}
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

L'algorithme `rapide`{.language-} est une implémentation de la méthode diviser pour régner : on trie deux tableaux, le premier contenant les éléments plus petits ou égaux à `T[0]`{.language-}, l'autre les éléments strictement plus grands, puis on les concatène. Son fonctionnement est donc assuré **si** les récursions s'arrêtent.

C'est effectivement le cas ici puisque les tableaux `T₁`{.language-} et `T₂`{.language-} sont strictement plus petits que  `T`{.language-} et qu'il y a une condition d'arrêt sur la taille du tableau.

## <span id="complexités-rapide"></span> Complexités

On va noter $n$ la taille du tableau $T$. Les lignes de l'algorithme `rapide`{.language-} hors récursions ne sont **pas** en $\mathcal{O}(1)$ :

- les lignes 5 et 6 sont chacune en $\Theta(n)$
- la ligne 10, une concaténation, est aussi en $\Theta(n)$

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
C(0) = C(1) = \Theta(1)
\end{cases}
$$
</div>

On va montrer que :

{% retenir %}
Pour trier un tableau de longueur $n$, les complexités de `rapide`{.language-} sont :

- la complexité (maximale) est $C_{\max}(n) = \Theta(n^2)$,
- la complexité en moyenne est $C_{\mbox{\scriptsize moy}}(n) = \Theta(n\ln (n))$,
- la complexité minimale est $C_{\min}(n) = \Theta(n\ln (n))$.

{% endretenir %}

Retenez les complexités ci-dessus et les raisons intuitives de leurs calculs. Si vous voulez aller plus loin, vous pouvez étudier les preuves formelles, surtout qu'elles sont jolies et vous apprendront à calculer des complexités dans des cas non triviaux.

Commençons par une propriété intuitive (trier un tableau plus grand demande plus de travail) mais qui demande tout de même une preuve :

<span id="croissance-rapide"></span>

{% note "**Proposition**" %}
Les complexités minimale $C_{\min}(n)$ et maximale $C_{\max}(n)$ du tri rapide sont des fonctions croissantes de $n$.
{% endnote %}
{% details "preuve intuitive", "open" %}
Un découpage d'un tableau de taille $n+1$ contient un découpage d'un tableau de taille $n$ : il suffit d'enlever un élément d'un des deux côtés.

{% enddetails %}
{% retenir %}
Les complexités sont (presque) toujours croissantes en leur paramètre, sinon c'est un mauvais paramètre.
{% endretenir %}
{% details "preuve formelle", "open" %}

Notons $c \cdot n$ (avec $c$ une constante) le nombre d'opérations hors récursion pour $n \geq 2$ et $d$ le nombre d'opérations pour $n \leq 1$, et faisons la preuve pour $C_{\max}$. On a :

<div>
$$
\begin{cases}
C_{\max}(n) = c\cdot n + \max_{0 \leq i < n}(C_{\max}(i) + C_{\max}(n-1-i)) & \text{pour } n \geq 2\\
C_{\max}(0) = C_{\max}(1) = d
\end{cases}
$$
</div>


Montrons par récurrence que $C_{\max}$ est croissante sur $[0 .. n]$ pour tout $n \geq 1$. C'est vrai pour $n = 1$ et $n = 2$ ($C_{\max}(2) = 2c + 2d \geq d$), et on suppose la propriété vraie pour $n \geq 2$. Pour tout $0 \leq i < n$, l'hypothèse de récurrence nous permet d'écrire :

<div>
$$
C_{\max}(i) + C_{\max}(n-1-i) \leq C_{\max}(i) + C_{\max}(n-i)
$$
</div>

Et donc : 

<div>
$$
\begin{array}{lcl}
C_{\max}(n+1) &=& c\cdot (n + 1) + \max_{0 \leq i < n+1}(C_{\max}(i) + C_{\max}(n-i))\\
&\geq&c\cdot (n + 1) + \max_{0 \leq i < n}(C_{\max}(i) + C_{\max}(n-i))\\
&\geq&c\cdot (n + 1) + \max_{0 \leq i < n}(C_{\max}(i) + C_{\max}(n-1-i))\\
&\geq&c + C_{\max}(n)\\
&\geq& C_{\max}(n)\\
\end{array}
$$
</div>


La preuve pour $C_{\min}$ est identique, en associant cette fois à chaque découpage de $n+1$ un découpage de $n$ moins coûteux, obtenu en retirant un élément d'un des deux côtés.

{% enddetails %}

### Complexité (maximale) du tri rapide

Le tri rapide est un algorithme de tri bien spécial puisqu'il ne fonctionne pas bien lorsque le tableau en entrée est déjà trié :

{% note "**Proposition**" %}
La complexité (maximale) du tri rapide est en $\Theta(n^2)$ avec $n$ la taille du tableau à trier.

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

<div>
$$
C_{\max}(n) = \Theta(n^2)
$$
</div>

{% enddetails %}
{% retenir %}
Comme on découpe des tableaux en deux, on a envie qu'ils soient de même taille pour diviser effectivement le travail à faire. Le pire qu'il puisse arriver est que notre découpage ne serve à rien.
{% endretenir %}
{% details "preuve formelle", "open" %}
Formellement, nous ne venons que de montrer que $C_{\max}(n) = \Omega(n^2)$ puisque l'on n'a pas prouvé que les tableaux triés étaient le cas le pire. Pour conclure la preuve, il nous reste à montrer que $C_{\max}(n) = \mathcal{O}(n^2)$.

Comme pour [la croissance](#croissance-rapide), notons $c \cdot n$ (avec $c$ une constante) le nombre d'opérations hors récursion pour $n \geq 2$ et $d$ le nombre d'opérations pour $n \leq 1$. Posons $K \coloneqq c + d$ et montrons par récurrence (forte) que $C_{\max}(n) \leq K \cdot n^2 + d$ pour tout $n\geq 0$.

Notre hypothèse de récurrence est trivialement vraie pour $n = 0$ et $n = 1$. Supposons-la vraie pour tout $m \leq n$ avec $n \geq 1$ et examinons le cas $n +1$ :

<div>
$$
\begin{array}{lcll}
C_{\max}(n+1) & = & c\cdot (n+1) + \max_{0 \leq i \leq n}(C_{\max}(i) + C_{\max}(n-i))&\\
& \leq & c\cdot (n+1) + \max_{0 \leq i \leq n}(K\cdot i^2 + K\cdot(n-i)^2) + 2d&\text{par hypothèse de récurrence}\\
& \leq & c\cdot (n+1) + \max_{0 \leq i \leq n}(K\cdot(i + n-i)^2) + 2d&\text{car } a^2+b^2 \leq (a+b)^2 \text{ pour des entiers positifs}\\
& \leq & c\cdot (n+1) + K\cdot n^2 + 2d&\\
& \leq & K\cdot (n+1)^2 + d + (c\cdot (n+1) + d - K(2n+1))&\\
& \leq & K\cdot (n+1)^2 + d & \text{car } K(2n+1) \geq K\cdot (n+1) = (c + d)\cdot (n+1) \geq c\cdot (n+1) + d\\
\end{array}
$$
</div>

Notre hypothèse est démontrée.

On a finalement $C_{\max}(n) = \Omega(n^2)$ et $C_{\max}(n) = \mathcal{O}(n^2)$, ce qui nous permet de conclure que la complexité (maximale) du tri rapide pour un tableau de taille $n$ est $\Theta(n^2)$.
{% enddetails %}

### Complexité minimale du tri rapide

{% note "**Proposition**" %}
La complexité minimale du tri rapide est en $\Theta(n\ln(n))$ avec $n$ la taille du tableau à trier.
{% endnote %}
{% details "preuve intuitive", "open" %}

Comme $C(n)$ est une [fonction croissante](#croissance-rapide) et que $C(n) = \Omega(n)$, la complexité de l'algorithme croît de façon linéaire ou plus. Si la forme de $C(n)$ est sans point d'inflexion, au moins asymptotiquement, la courbe de complexité sera au-dessus de sa tangente : c'est une fonction convexe.

![croissance convexe](tris-4.png)

On a alors $C_{\min}(\frac{n}{k}) + C_{\min}(\frac{(k-1)n}{k}) \geq 2\cdot C_{\min}(\frac{n}{2})$. Il sera donc **toujours** plus intéressant de couper notre tableau en 2 exactement. Dans ce cas-là, on a l'équation de récurrence : $C_\min(n) = \Theta(n) + 2 \cdot C_\min(\frac{n}{2})$ et [la preuve de l'algorithme fusion](../algorithme-fusion/#complexités-fusion) nous permet de conclure que :

<div>
$$
C_{\min}(n) = \Theta(n\ln(n))
$$
</div>

{% enddetails %}

{% retenir %}
De façon générale, les courbes de complexités sont **croissantes et sans point d'inflexion** (d'où viendraient-ils de toute façon ?). 

Les complexités plus grandes que $\Theta(n)$ sont donc (quasiment) toutes convexes.
{% endretenir %}
{% details "preuve formelle", "open" %}
Faisons la preuve de complexité rigoureusement.

Pour chaque exécution de l'algorithme, on crée (au maximum) deux tableaux à partir du tableau $T$ passé en paramètre. On peut ranger ces créations par *étage*, comme le montre la figure suivante :

![étages récursions](./étages-récursions.png)

On lance l'algorithme à l'étage 1 avec $T_1$ comme tableau originel. Ce tableau crée (au maximum) les tableaux $T_2$ et $T_3$ à l'étage 2 qui eux-mêmes vont créer d'autres tableaux qui formeront l'étage 3 et ainsi de suite.

Chaque tableau $T_i$ crée donc soit :

- 0 tableau
- 1 tableau nommé $T_{2\cdot i}$
- 2 tableaux nommés $T_{2\cdot i}$ et $T_{2\cdot i + 1}$

L'étage $k \geq 1$ est ainsi formé d'au plus $2^{k-1}$ tableaux, allant des indices $(\sum_{0\leq i \leq k - 2}2^i) +1$ à $(\sum_{0\leq i \leq k-1}2^i)$.

Comme chaque exécution de l'algorithme hors récursion est proportionnelle à la taille du tableau en entrée, la complexité totale de l'exécution de toutes les récursions de l'algorithme sera proportionnelle à la somme des tailles des tableaux qui la composent (le tableau de $T_i$ ayant $n_i$ éléments). C'est le même argument que celui déjà utilisé pour calculer [la complexité de l'algorithme `k_select`{.language-}](/cours/algorithmie/2-complexités/projet-recherche-élément/#k-select-somme-longueurs) :

<div>
$$
C = \Theta(\sum_{i} n_i)
$$
</div>

**La complexité minimale sera atteinte pour la plus petite somme de $n_i$**.

Chaque élément est compté 1 fois pour chaque tableau qui le contient. L'ensemble des tableaux ayant un élément $x$ donné forme un chemin allant de $T_1$ à un tableau $T_i$ pour lequel $x$ est choisi comme pivot. En notant $e(x)$ l'étage pour lequel l'élément $x$ de $T_1$ a été choisi comme pivot, la complexité $C$ de l'algorithme vaut alors également :

<div>
$$
C = \Theta(\sum_{x \in T_1}e(x))
$$
</div>

La complexité minimale va donc être atteinte pour des étages les plus remplis possibles puisqu'un élément $x$ choisi tard comme pivot aura un $e(x)$ plus important qu'un élément choisi plus tôt comme pivot. Comme chaque tableau de chaque étage produit 1 pivot on en conclut que :

**La complexité minimale est atteinte si chaque étage $k$ est constitué du nombre maximum de tableaux, c'est-à-dire $2^{k-1}$**.

Comme le nombre total de tableaux vaut $n$ on en déduit que, pour la complexité minimale avec $K$ étages pleins, on a :

<div>
$$
n = 1 + \sum_{2 \leq k \leq K}2^{k-1} = 2^K - 1
$$
</div>

Le nombre minimal d'étages est donc $K = \log_2(n + 1) \simeq \log_2(n)$, tous pleins. Cette configuration minimise effectivement $C = \Theta(\sum_{x \in T_1}e(x))$ puisque tous les étages les plus bas sont pris. On a alors :

<div>
$$
C_{\min}(n) = \Theta(\sum_{x \in T_1}e(x)) = \Theta(\sum_{1 \leq k \leq K}k\cdot 2^{k-1}) = \Theta((K-1)2^{K} + 1) = \Theta(n\log_2(n))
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

Si l'on coupe toujours au milieu on a alors la même équation que pour la complexité minimale : $C(n) = \Theta(n) + 2 \cdot C(\frac{n}{2})$, ce qui donne une complexité de $\Theta(n\ln(n))$.

{% enddetails %}
{% retenir %}
Si on utilise le modèle aléatoire, on fait (presque) toujours en moyenne la moitié du chemin maximum.
{% endretenir %}
{% details "preuve formelle", "open" %}
Il faut résoudre l'équation :

<div>
$$
C_{\text{\scriptsize moy}}(n) = \Theta(n) + \sum_{0 \leq i < n}p_i(C_{\text{\scriptsize moy}}(i) + C_{\text{\scriptsize moy}}(n-i-1))
$$
</div>

où $p_i$ est la probabilité que le pivot soit le $(i+1)$-ème plus petit élément du tableau. On suppose pour cela que notre tableau suit [le modèle aléatoire](../../../../2-complexités/complexité-moyenne/#définition-modèle-tableau-aléatoire) et donc que $p_i = \frac{1}{n}$ pour tout $i$ :

<div>
$$
C_{\text{\scriptsize moy}}(n) = \Theta(n) + \frac{1}{n}\sum_{0 \leq i < n}(C_{\text{\scriptsize moy}}(i) + C_{\text{\scriptsize moy}}(n-i-1))
$$
</div>

Pour éviter de nous trimballer des $\Theta(n)$ partout, on va faire comme pour les preuves précédentes et noter $c \cdot n$ (avec $c$ une constante) le nombre d'opérations hors récursion pour $n \geq 2$ et $d$ le nombre d'opérations pour $n \leq 1$. On peut alors écrire :

<div>
$$
C_{\text{\scriptsize moy}}(n) = c\cdot n + \frac{1}{n}\sum_{0 \leq i < n}(C_{\text{\scriptsize moy}}(i) + C_{\text{\scriptsize moy}}(n-i-1))
$$
</div>

On peut simplifier cette écriture en remarquant que :

- $\sum_{0 \leq i < n}C_{\text{\scriptsize moy}}(i) = \sum_{1 \leq i \leq n}C_{\text{\scriptsize moy}}(i-1)$
- $\sum_{0 \leq i < n}C_{\text{\scriptsize moy}}(n-i-1) = \sum_{1 \leq i \leq n}C_{\text{\scriptsize moy}}(i-1)$

On doit donc résoudre l'équation :

<div>
$$
C_{\text{\scriptsize moy}}(n) = c\cdot n + \frac{2}{n}\sum_{1 \leq i \leq n}C_{\text{\scriptsize moy}}(i-1)
$$
</div>

Il va maintenant y avoir 2 astuces coup sur coup. La première astuce est de considérer l'équation $n\cdot C_{\text{\scriptsize moy}}(n) - (n-1)\cdot C_{\text{\scriptsize moy}}(n-1)$ qui va nous permettre d'éliminer la somme :

<div>
$$
\begin{array}{lcl}
n\cdot C_{\text{\scriptsize moy}}(n) - (n-1)\cdot C_{\text{\scriptsize moy}}(n-1) & = & c\cdot n^2 +2\sum_{1 \leq i \leq n}C_{\text{\scriptsize moy}}(i-1)\\
&&- c\cdot (n-1)^2 - 2\sum_{1 \leq i \leq n-1}C_{\text{\scriptsize moy}}(i-1)\\
&=& c(n^2 - (n-1)^2) + 2\cdot C_{\text{\scriptsize moy}}(n-1)\\
&=& c(2n - 1) + 2\cdot C_{\text{\scriptsize moy}}(n-1)\\
\end{array}
$$
</div>

On en déduit :

<div>
$$
n\cdot C_{\text{\scriptsize moy}}(n) = c(2n - 1) + (n+1)\cdot C_{\text{\scriptsize moy}}(n-1)
$$
</div>

Et maintenant la seconde astuce : on divise l'équation ci-dessus par $n(n+1)$ pour obtenir un terme générique identique des deux côtés de l'équation :

<div>
$$
\frac{C_{\text{\scriptsize moy}}(n)}{n+1}=\frac{C_{\text{\scriptsize moy}}(n-1)}{n} + c\cdot\frac{2n - 1}{n(n+1)}
$$
</div>

On peut alors poser $A(n) \coloneqq \frac{1}{n+1} \cdot C_{\text{\scriptsize moy}}(n)$ et on doit maintenant résoudre, pour $n \geq 3$ (il faut que l'équation de récurrence soit valable pour $n$ et pour $n-1$) :

<div>
$$
A(n) = A(n-1) + c\cdot\frac{2n - 1}{n(n+1)}
$$
</div>

Ce qui donne :

<div>
$$
\begin{array}{lcl}
A(n) &=& A(n-1) + c\cdot\frac{2n - 1}{n(n+1)}\\
&=& A(n-2) + c\cdot\frac{2(n-1) - 1}{(n-1)(n)} +  c\cdot\frac{2n - 1}{n(n+1)}\\
&=& \dots \\
&=&c \sum_{i=3}^{n}\frac{2i-1}{i(i+1)} + A(2)\\
&=&c \sum_{i=3}^{n}\frac{2}{(i+1)} - c \sum_{i=3}^{n}\frac{1}{i(i+1)} + A(2)\\
\end{array}
$$
</div>

[On a démontré](../../../../intermède-1/sommes-classiques/#problème-Bâle) que $\sum_{i=1}^{n}\frac{1}{i(i+1)} = \frac{n}{n+1} = \mathcal{O}(1)$, donc $\sum_{i=3}^{n}\frac{1}{i(i+1)} = \mathcal{O}(1)$, et comme $A(2)$ est une constante :

<div>
$$
\begin{array}{lcl}
A(n) &=& 2\cdot c\sum_{i=3}^{n}\frac{1}{(i+1)} + \mathcal{O}(1)\\
&=& 2\cdot c\sum_{i=1}^{n}\frac{1}{i} - 2\cdot c \cdot (1 + \frac{1}{2} + \frac{1}{3} - \frac{1}{n+1}) + \mathcal{O}(1)\\
&=& 2\cdot c\sum_{i=1}^{n}\frac{1}{i} + \mathcal{O}(1)\\
&=& \Theta(\sum_{i=1}^{n}\frac{1}{i})\\
\end{array}
$$
</div>

La suite $A(n)$ se comporte comme un $\Theta(H(n))$ où $H(n) = \sum\limits_{i=1}^{n}\frac{1}{i}$.

On a déjà rencontré cette formule et [on a démontré](../../../../intermède-1/sommes-classiques/#Hn-équivalent) que $\Theta(H(n)) = \Theta(\ln(n))$, donc $A(n) = \Theta(\ln(n))$. En revenant à $C_{\text{\scriptsize moy}}(n) = (n+1)\cdot A(n)$, on obtient :

<div>
$$
C_{\text{\scriptsize moy}}(n) = \Theta(n\ln(n))
$$
</div>

ouf.


{% enddetails %}

## Optimisation

{% lien %}

- [Partition de Hoare](https://en.wikipedia.org/wiki/Quicksort#Hoare_partition_scheme)
- [Partition de Lomuto](https://en.wikipedia.org/wiki/Quicksort#Lomuto_partition_scheme)
- [Comparaison des deux partitions](https://www.geeksforgeeks.org/dsa/hoares-vs-lomuto-partition-scheme-quicksort/)

{% endlien %}

L'algorithme `rapide`{.language-} tel qu'on l'a écrit crée à chaque appel les nouveaux tableaux `T₁`{.language-}, `T₂`{.language-} et leur concaténation : il n'est pas in place. On peut cependant faire tout le travail directement dans le tableau `T`{.language-}, sans changer les complexités.

Séparer `T[1:]`{.language-} en deux parties, d'abord les valeurs plus petites ou égales au pivot `T[0]`{.language-}, puis celles strictement plus grandes, revient en effet à le trier selon la clé :

<div>
$$
\text{clé}(x) \coloneqq \begin{cases}
0 & \text{si } x \leq T[0]\\
1 & \text{sinon}
\end{cases}
$$
</div>

C'est exactement comme le paramètre `key`{.language-} de la méthode `sort`{.language-} de python [vu dans le projet des tris simples](../../tris-simples/projet/#tri-du-drapeau-hollandais) : on trie un tableau de 0 et de 1, où chaque valeur est remplacée par le résultat de sa comparaison au pivot. On a vu deux algorithmes in place qui font ce travail :

- le [schéma de partitionnement de Lomuto](../../tris-simples/projet/#partitionnement-lomuto), optimal en nombre de lectures,
- le [schéma de partitionnement de Hoare](../../tris-simples/projet/#partitionnement-hoare), optimal en nombre d'échanges, au prix d'une lecture de plus.

Comme un échange coûte plus cher qu'une lecture, on utilise le partitionnement de Hoare, proposé par Tony Hoare en 1961 avec le tri rapide lui-même. L'algorithme `partition(T: []int, début: int, fin: int) → int`{.language-} reprend l'algorithme `tri_01_hoare`{.language-} en remplaçant les tests `T[i₀] == 0`{.language-} et `T[i₁ - 1] == 1`{.language-} par des comparaisons au pivot, et en ne travaillant que sur la partie `T[début:fin]`{.language-} du tableau. À la fin de ce tri, `T[début + 1:i₀]`{.language-} ne contient que des valeurs plus petites ou égales au pivot et `T[i₀:fin]`{.language-} que des valeurs strictement plus grandes. On échange alors le pivot avec le dernier élément de la première partie : le pivot est à sa place définitive, en `i₀ - 1`{.language-}, et l'algorithme rend sa position.


Le tri rapide in place trie `T[début:fin]`{.language-} en partitionnant puis en triant récursivement les deux parties de chaque côté du pivot. Il n'y a plus rien à combiner puisque les deux parties sont déjà à leur place :

```pseudocode
algorithme rapide_en_place(T: []int, début: int, fin: int):  # trie T[début:fin]
    si fin - début > 1:
        ref p ← partition(T, début, fin)
        rapide_en_place(T, début, p)
        rapide_en_place(T, p + 1, fin)
```

{% code "python" %}

```python
def partition(T, début, fin):
    pivot = T[début]
    i0, i1 = début + 1, fin

    while i0 < i1:
        while i0 < i1 and T[i0] <= pivot:
            i0 += 1
        while i0 < i1 - 1 and T[i1 - 1] > pivot:
            i1 -= 1
        if i0 < i1 - 1:
            T[i0], T[i1 - 1] = T[i1 - 1], T[i0]
            i0 += 1
            i1 -= 1
        else:
            i1 = i0

    if début < i0 - 1:
        T[début], T[i0 - 1] = T[i0 - 1], T[début]
    return i0 - 1


def rapide_en_place(T, début=0, fin=None):
    if fin is None:
        fin = len(T)
    if fin - début > 1:
        p = partition(T, début, fin)
        rapide_en_place(T, début, p)
        rapide_en_place(T, p + 1, fin)
```

{% endcode %}

Pour trier tout le tableau, on appelle :

```pseudocode
rapide_en_place(T, 0, T.longueur)
```

Comme `partition(T, début, fin)`{.language-} lit chaque case de `T[début:fin]`{.language-} au plus une fois, elle est en $\Theta(n)$ avec $n \coloneqq$ `fin - début`{.language-}. On retrouve la même équation de récurrence que pour `rapide`{.language-}, donc les mêmes complexités. On a seulement gagné en mémoire, puisqu'on ne crée plus de tableaux. Attention cependant, la pile des appels récursifs peut toujours atteindre une profondeur de $n$ dans le pire des cas, par exemple pour un tableau déjà trié.

## Conclusion

Le tri rapide a :

- une complexité moyenne qui vaut sa complexité minimale et qui est $\Theta(n \ln(n))$, donc la meilleure possible
- un comportement très rapide pour les tableaux en désordre et très lent pour les tableaux déjà triés.

C'est donc _rigolo_ :

{% note "**Fun fact**"  %}
Commencer par mélanger un tableau avant de le trier avec `rapide`{.language-} garantit, **quel que soit** le tableau en entrée, une complexité en $\Theta(n\ln(n))$ en moyenne sur les mélanges possibles, alors que le trier directement peut coûter $\Theta(n^2)$, par exemple s'il est déjà trié.
{% endnote %}
