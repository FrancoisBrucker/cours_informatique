---
layout: layout/post.njk
title: "Étude : exponentiation"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

On va étudier deux algorithmes permettant de calculer $x^n$ à partir de deux entiers $x$ et $n$. Pour chaque algorithme on étudiera son fonctionnement selon 3 axes :

- fonctionnement
- preuve
- complexité

## <span id="algo-naif"></span> Algorithme naïf

Le calcul _naïf_ de l'exponentielle est basé sur sa définition mathématique, qui peut être décrite, pour deux entiers **strictement positifs** $x$ et $n \geq 1$, par l'équation suivante :

<div>
$$
x^n = \left\{
    \begin{array}{ll}
        x \cdot x^{n-1} & \mbox{si } n > 1 \\
        x & \mbox{si } n = 1 \\
    \end{array}
\right.
$$
</div>

Bien que non nécessaire, la contrainte de positivité stricte pour $x$ et $n$ nous permet d'éviter tout cas particulier qui pourrait (tôt ou tard) advenir dans les preuves lorsque $x$ ou $n$ vaut 0.

L'algorithme suivant, dérivant directement de la définition (donc correct) permet de calculer la puissance de deux nombres :

```pseudocode
algorithme puissance(x: int, n: int) → int:
    si n == 1:
        rendre x
    rendre x * puissance(x, n - 1)
```

Pour cette étude, nous allons uniquement utiliser des algorithmes itératifs. Commençons donc par transformer l'algorithme récursif en un algorithme itératif. Pour cela utilisons [la récursion terminale](../../../1-algorithme/pseudo-code/récursifs-itératifs/#récursion-terminale). Commençons par l'écrire (comme on l'a fait pour la factorielle) sous la forme d'un algorithme récursif terminal, à l'aide d'un accumulateur (le paramètre `r`{.language-}) :

```pseudocode
fonction puissance_terminale(x: int, n: int, r: int) → int:
    si n == 1:
        rendre r
    rendre puissance_terminale(x, n - 1, x * r)

algorithme puissance(x: int, n: int) → int:
    rendre puissance_terminale(x, n, x)
```

{% exercice %}
Montrez que l'algorithme précédent est correct.
{% endexercice %}
{% details "corrigé" %}
On commence par démontrer par récurrence que $\texttt{puissance\\_terminale}(x, n, r) = r \cdot x^{n-1}$.

- initialisation : Pour $n = 1$, on a $\texttt{puissance\\_terminale}(x, 1, r) = r = r \cdot x^{1-1}$. OK
- on suppose la propriété vraie pour $n-1 \geq 1$ et on considère $n$. On a $\texttt{puissance\\_terminale}(x, n, r) = \texttt{puissance\\_terminale}(x, n-1, r\cdot x) = (r\cdot x) \cdot x^{n-2}$ par hypothèse de récurrence ce qui donne bien $\texttt{puissance\\_terminale}(x, n, r) = r \cdot x^{n-1}$ et conclut la preuve.

Et on conclut aisément puisque $\texttt{puissance}(x, n) = \texttt{puissance\\_terminale}(x, n, x) = x \cdot x^{n-1} = x^{n}$

{% enddetails %}

Cela permet d'écrire la version itérative par un simple jeu de réécriture :

<span id="algorithme-puissance-naif"></span>

```pseudocode/
algorithme puissance(x: int, n: int) → int:
    ref r ← x
    tant que n > 1:
        r ← r * x
        n ← n - 1
    rendre r
```

Comme l'algorithme est issu d'une réécriture d'un algorithme récursif correct, il l'est forcément. Il ne nous reste donc plus qu'à calculer sa complexité.

Ligne à ligne :

1. affectation des paramètres : $\mathcal{O}(1)$
2. une création et une affectation : $\mathcal{O}(1)$
3. une boucle de $\mathcal{O}(n)$ itérations (`n`{.language-} est décrémenté de $1$ à chaque itération jusqu'à valoir 1)
4. une multiplication et une affectation : $\mathcal{O}(1)$
5. une soustraction et une affectation : $\mathcal{O}(1)$
6. retour de la fonction : $\mathcal{O}(1)$

Ce qui donne une complexité de :

<div>
$$
\begin{array}{lcl}
C & = & \mathcal{O}(1) + \\
& & \mathcal{O}(1) + \\
& & \mathcal{O}(n) \cdot ( \\
& & \mathcal{O}(1) + \\
& & \mathcal{O}(1)) + \\
& & \mathcal{O}(1)\\
& = & 2 \cdot \mathcal{O}(1) + \mathcal{O}(n) \cdot (2 \cdot \mathcal{O}(1)) + \mathcal{O}(1)\\
&=& 3 \cdot \mathcal{O}(1) + 2 \cdot \mathcal{O}(1) \cdot \mathcal{O}(n)\\
&=& \mathcal{O}(3 \cdot 1) + \mathcal{O}(2\cdot 1 \cdot n)\\
&=& \mathcal{O}(3) + \mathcal{O}(2n)\\
&=& \mathcal{O}(1) + \mathcal{O}(n)\\
&=& \mathcal{O}(1 + n)\\
C&=& \mathcal{O}(n)\\
\end{array}
$$
</div>

## <span id="algo-rapide"></span> Exponentiation indienne

Aussi appelée [exponentiation rapide](https://fr.wikipedia.org/wiki/Exponentiation_rapide), cette façon de calculer l'exponentielle est basée sur l'équation suivante, pour deux entiers strictement positifs $x$ et $n$ :

<div>
$$
x^n = \left\{
    \begin{array}{ll}
        x & \mbox{si } n = 1 \\
        x \cdot x^{n-1}  &\mbox{si } n > 1 \mbox{ est impair}\\
        (x^2)^{(n/2)}  &\mbox{si } n  \mbox{ est pair}\\
    \end{array}
\right.
$$
</div>

On propose l'algorithme itératif suivant pour résoudre le problème :

<span id="algorithme-puissance-indienne"></span>

```pseudocode/
algorithme puissance(x: int, n: int) → int:
    ref r ← x
    ref c ← n - 1

    tant que c > 0:
        si c mod 2 == 1:
            r ← r * x
            c ← c - 1
        sinon:
            x ← x * x
            c ← c // 2

    rendre r
```

### <span id="marche-rapide"></span> Est-ce que ça marche ?

Commençons par vérifier que l'algorithme fonctionne sur des cas simples :

- `n`{.language-} vaut 1 ou 2
- `x`{.language-} vaut 2 ou 3 (un peu plus que les cas triviaux)

Enfin, comme l'algorithme vérifie si `c`{.language-} est pair ou impair, on peut essayer un exposant un peu plus grand, par exemple :

- `n = 7`{.language-}
- `x = 2`{.language-} (pas trop grand pour pouvoir calculer facilement les résultats de tête)

{% faire %}
Vérifiez que l'algorithme donne bien les bons résultats sur les exemples ci-dessus.
{% endfaire %}

### <span id="finitude-rapide"></span> Preuve de finitude

La variable `c`{.language-} diminue strictement à chaque boucle (soit elle diminue de 1, soit elle est divisée par 2). Si `n`{.language-} est un entier strictement positif en entrée, `c`{.language-} reste entier après chaque boucle (on ne le divise par 2 que s'il est pair) et est strictement plus petit : l'algorithme va s'arrêter à un moment.

### <span id="preuve-rapide"></span> Preuve de l’algorithme

On va montrer que l'invariant de boucle suivant fonctionne. En notant `X`{.language-} la valeur initiale de `x`{.language-} en entrée de l'algorithme, on a le très élégant invariant suivant :

> **Invariant de boucle :** $r \cdot x^c = X^n$

Juste avant la première itération de la boucle, $r = x$, $x = X$ et $c = n-1$ : notre invariant est donc vérifié au départ de l'algorithme. On suppose l'invariant vrai au début de la boucle d'itération $i$. Regardons comment les variables ont été modifiées lors de cette itération :

- si `c`{.language-} est impair on a :
  - $c' = c - 1$
  - $r' = r \cdot x$
  - $x' = x$
  - l'invariant vaut alors en fin d'itération : $r \cdot x^c = (r \cdot x) \cdot x^{c - 1} = r' \cdot (x')^{c'}$
- si `c`{.language-} est pair on a :
  - $c' = c / 2$
  - $r' = r$
  - $x' = x \cdot x$
  - l'invariant vaut alors en fin d'itération : $r \cdot x^c = r \cdot (x \cdot x)^{c/2}  = r' \cdot (x')^{c'}$

Dans tous les cas, l'invariant est toujours vérifié puisqu'en début de boucle notre invariant vaut $r \cdot x^c = X^n$

Notre invariant est vrai avant et après chaque itération, il est donc également vrai à la fin de l'algorithme, lorsque $c = 0$, et là : $r \cdot x^c = r = X^n$

### <span id="complexité-rapide"></span> Complexité de l'exponentiation indienne

Pourquoi s'embêter avec la parité de `c`{.language-} ? Parce que ça permet d'aller vachement plus vite !

On va le démontrer petit à petit, mais commençons par analyser ligne à ligne la complexité.

En notant $K$ le nombre de fois où l'on est rentré dans la boucle `tant que`{.language-} de la ligne 5 on a une complexité ligne à ligne de :

1. affectation des paramètres : $\mathcal{O}(1)$
2. une création puis une affectation : $\mathcal{O}(1)$
3. une création puis une affectation : $\mathcal{O}(1)$
4. —
5. une comparaison en $\mathcal{O}(1)$ et $K$ itérations de boucle
6. une opération modulo et un test : $\mathcal{O}(1)$
7. une opération et une affectation : $\mathcal{O}(1)$
8. une opération et une affectation : $\mathcal{O}(1)$
9. —
10. une opération et une affectation : $\mathcal{O}(1)$
11. une opération et une affectation : $\mathcal{O}(1)$
12. —
13. un retour de fonction : $\mathcal{O}(1)$

Ce qui donne une complexité de :

<div>
$$
\begin{array}{lcll}
C & = & \mathcal{O}(1) + &\\
&  & \mathcal{O}(1) + &\\
&  & K \cdot (\mathcal{O}(1) + &\\
& & \mathcal{O}(1) + &\\
& & \mathcal{O}(1) + &\mbox{(ligne 7 ou ligne 10)}\\
& & \mathcal{O}(1)) + & \mbox{(ligne 8 ou ligne 11)}\\
& & \mathcal{O}(1)&\\
&=& 2 \cdot \mathcal{O}(1) + K \cdot (4\cdot \mathcal{O}(1)) + \mathcal{O}(1)&\\
&=& \mathcal{O}(1) + \mathcal{O}(K) &\\
C&=&\mathcal{O}(K)&\text{(si } K \geq 1\text{)}\\
\end{array}
$$
</div>

La complexité est de l'ordre du nombre de fois où l'on rentre dans la boucle `tant que`{.language-} : c'est-à-dire le nombre de fois où `c`{.language-} a été modifié sans être égal à 0.

#### Nombre de fois où `c` est impair

Si à l'itération numéro $i$ `c`{.language-} est impair, il sera pair à l'itération $i + 1$ car `c' = c - 1`{.language-} dans ce cas-là.

On a donc que : **le nombre d'itérations où `c`{.language-} est impair est au pire égal au nombre de fois où il est pair (plus 1)**

#### Nombre de fois où `c` est pair

À chaque fois que `c`{.language-} est pair, on le divise par 2. En reprenant [la proposition vue lors de l'étude de la recherche dichotomique](../../../2-complexités/complexité-algorithmes/#proposition-log) : **le nombre d'itérations où `c`{.language-} est pair est au pire égal à $\log_2(n)$**

#### Nombre de fois où l'on rentre dans la boucle

Le nombre de fois où l'on rentre dans la boucle est égal au nombre de fois où `c`{.language-} est pair plus le nombre de fois où `c`{.language-} est impair, c'est donc au pire égal à deux fois le nombre de fois où `c`{.language-} est pair plus 1, c'est-à-dire $2 \cdot \log_2(c) + 1$ pour la valeur initiale de `c`{.language-}.

Comme `c`{.language-} vaut initialement `n - 1`{.language-}, le nombre de fois où l'on rentre dans la boucle est de l'ordre de $\mathcal{O}(\log_2(n))$ donc en $\mathcal{O}(\ln(n))$ (puisque $\log_2(n) = \ln(n)/\ln(2)$).

Comme les autres lignes sont en $\mathcal{O}(1)$ on a une complexité de l'algorithme en $\mathcal{O}(\ln(n))$.

[Cette complexité est très faible !](../../../2-complexités/complexité-algorithmes/#importance-log)

{% info %}
L'exposant $n$ s'écrit avec $m = \lceil\log_2(n+1)\rceil$ bits. En fonction de [la taille de l'entrée](../../../2-complexités/définitions-et-mesure/définitions/#valeur-ou-taille) (et en considérant toujours qu'une multiplication est en $\mathcal{O}(1)$) :

- l'exponentiation indienne est en $\mathcal{O}(m)$ : linéaire en la taille de l'exposant,
- l'algorithme naïf est en $\mathcal{O}(n) = \mathcal{O}(2^m)$ : exponentiel en la taille de l'exposant.
{% endinfo %}

## Complexité du problème

{% lien %}
Cet exemple est traité dans le volume 2, partie 4.6.3, de _The Art of Computer Programming_ de Knuth.
{% endlien %}

Peut-on faire mieux que l'exponentiation indienne pour calculer $x^n$ ? Remarquez que la complexité des algorithmes vus (itératif naïf et exponentiation indienne) dépend exclusivement du nombre de multiplications utilisées :

- $n-1$ multiplications pour l'algorithme naïf itératif
- $\mathcal{O}(\log_2(n))$ multiplications pour l'algorithme de l'exponentiation indienne

On peut alors chercher à minimiser le nombre de multiplications de l'algorithme d'exponentiation :

{% note "**Question ?**" %}
Quel est le nombre minimum de multiplications nécessaires pour calculer $x^n = x \cdot \ldots \cdot x \cdot \ldots \cdot x$ à partir de $x$ ?
{% endnote %}

Par exemple si $n=4$, on a besoin de 2 multiplications :

1. $x_1 = x \cdot x = x^2$
2. $x_2 = x_1 \cdot x_1 = x^4$

Et on a besoin de 4 multiplications si $n=10$ (on le prouve en vérifiant qu'il est impossible d'aller plus loin que $x^8$ en 3 multiplications) :

1. $x_1 = x \cdot x = x^2$
2. $x_2 = x_1 \cdot x_1 = x^4$
3. $x_3 = x_2 \cdot x_2 = x^8$
4. $x_4 = x_3 \cdot x_1 = x^{10}$

Avant de voir le cas général, allons un peu plus loin en comptant le nombre de multiplications utilisées par nos 2 algorithmes.

{% exercice %}
Combien de multiplications sont nécessaires pour calculer $x^{15}$ si on utilisait l'exponentiation naïve ?
{% endexercice %}
{% details "solution" %}

On a besoin de 14 multiplications. Pour calculer $x^n$ ($n > 0$), on rentre $n-1 \geq 0$ fois dans la boucle.

1. $x_0 = x$
2. $x_1 = x \cdot x = x^2$
3. $x_2 = x_1 \cdot x = x^3$
4. ...
5. $x_i = x_{i-1} \cdot x = x^{i+1}$
6. ...
7. $x_{14} = x_{13} \cdot x = x^{15}$

{% enddetails %}

Le nombre de multiplications effectuées en utilisant l'exponentiation indienne est bien inférieur :

{% exercice %}
Montrez que 6 multiplications sont nécessaires si on utilisait l'exponentiation indienne pour calculer $x^{15}$.
{% endexercice %}
{% details "solution" %}

L'algorithme de l'exponentiation indienne multiplie alternativement $r$ ou $x$ selon la parité de $c$. Pour calculer $x^{15}$ il procède ainsi :

1. $c = 15-1 = 14$ : une multiplication de $x$
2. $c = 14 / 2 = 7$ : une multiplication de $r$
3. $c = 7 - 1 = 6$ : une multiplication de $x$
4. $c = 6 / 2 = 3$ : une multiplication de $r$
5. $c = 3 - 1 = 2$ : une multiplication de $x$
6. $c = 2 /2 = 1$ : une multiplication de $r$
7. $c = 1 - 1 = 0$ : on ne fait plus de multiplications

On a eu besoin de 6 multiplications.

{% enddetails %}

Ce n'est pourtant pas le nombre minimum :

{% exercice %}
Montrez que l'on peut calculer $x^{15}$ en uniquement 5 multiplications.
{% endexercice %}
{% details "solution" %}

1. $x_1 = x \cdot x = x^2$
2. $x_2 = x_1 \cdot x = x^3$
3. $x_3 = x_2 \cdot x_2 = x^6$
4. $x_4 = x_3 \cdot x_3 = x^{12}$
5. $x_5 = x_4 \cdot x_2 = x^{15}$

{% enddetails %}

L'exponentiation indienne n'a donc pas exactement le nombre minimum de multiplications possible !

Sous l'angle du nombre de multiplications, le calcul d'une exponentielle $x^n$ peut s'écrire comme :

<span id="suite-multiplicative"></span>
{% definition "Suite multiplicative" %}

Une **_suite multiplicative pour $x^n$_** est une suite finie $(a_i)_{0\leq i \leq r}$ telle que :

- $a_0 = x$
- $a_r = x^n$
- pour tout $i>0$, il existe $j$ et $k$ tels que $a_i = a_j \cdot a_k$ avec $0 \leq j \leq k < i$

{% enddefinition %}

Commençons par montrer que nos deux algorithmes peuvent s'écrire sous ce formalisme :

<span id="multiplicatif-naif"></span>
{% exercice %}
Écrivez la forme de la suite multiplicative pour $x^n$ $(a_i)_{0\leq i \leq r}$ correspondant à l'algorithme d'exponentiation naïf.
{% endexercice %}
{% details "solution" %}

- $a_0 = x$
- $a_i = a_{i-1} \cdot a_0$ pour $0 < i \leq n-1$

Cette définition donne : $a_i = x^{i+1}$ et donc : $a_{n-1} = x^n$
{% enddetails %}

<span id="multiplicatif-indienne"></span>
{% exercice %}
Montrez que, pour $n \geq 2$, l'algorithme de l'exponentiation indienne peut s'écrire sous forme d'une suite multiplicative pour $x^n$ $(a_i)_{0\leq i \leq r}$ dont les premiers termes sont $a_i = x^{(2^i)}$ pour $0 \leq i \leq \lfloor\log_2(n-1)\rfloor$.
{% endexercice %}
{% details "solution" %}

L'algorithme fait deux types de multiplications :

- lorsque le compteur $c$ est pair : $x \leftarrow x \cdot x$,
- lorsque le compteur $c$ est impair : $r \leftarrow r \cdot x$.

Pour être conforme à la définition (chaque élément de la suite est le produit de deux éléments précédents), il faut avoir à sa disposition les différentes valeurs de $x$ calculées par l'algorithme. Comme $c$ vaut initialement $n-1$ et est divisé par 2 lorsqu'il est pair, $x$ est élevé au carré $p \coloneqq \lfloor\log_2(n-1)\rfloor$ fois (partie entière inférieure) et prend les valeurs $x^{2^i}$ pour $0 \leq i \leq p$. On commence donc la suite par :

- $a_0 = x$
- $a_i = a_{i-1} \cdot a_{i-1} = x^{2^i}$ pour $1 \leq i \leq p$

On ajoute ensuite les valeurs successives de $r$. Lorsque le compteur est impair alors que $x$ vaut $x^{2^i}$, l'algorithme multiplie $r$ par $x^{2^i} = a_i$. Si $i_1 < i_2 < \dots < i_q$ sont les indices des multiplications de $r$ (on verra plus bas que ce sont les positions des bits à 1 de $n-1$), comme $r$ vaut $x = a_0$ au départ, cela donne la suite :

- $a_0 = x$
- $a_1 = a_0 \cdot a_0$
- ...
- $a_p = a_{p-1} \cdot a_{p-1}$
- $a_{p+1} = a_0 \cdot a_{i_1}$ (premier impair)
- $a_{p+2} = a_{p+1} \cdot a_{i_2}$
- ...
- $a_{p+q} = a_{p+q-1} \cdot a_{i_q} = x^n$

Les valeurs de $r$ ne sont pas calculées dans le même ordre que dans l'algorithme (où les deux types de multiplications s'entremêlent) mais chaque élément est bien le produit de deux éléments précédents : c'est une suite multiplicative pour $x^n$, avec autant de multiplications que l'algorithme.

{% enddetails %}

{% exercice %}
Que donne cette suite pour $n=15$ ? et pour $n=10$ ?
{% endexercice %}
{% details "solution" %}
Pour $n=15$, le compteur vaut successivement $14, 7, 6, 3, 2, 1, 0$ : $x$ est élevé au carré 3 fois et $r$ est multiplié par $x^2$, $x^4$ puis $x^8$ :

- $a_0 = x$
- $a_1 = a_0 \cdot a_0 = x^2$
- $a_2 = a_1 \cdot a_1 = x^4$
- $a_3 = a_2 \cdot a_2 = x^8$
- $a_4 = a_0 \cdot a_1 = x^3$ (premier impair)
- $a_5 = a_4 \cdot a_2 = x^7$
- $a_6 = a_5 \cdot a_3 = x^{15}$

Pour $n=10$, le compteur vaut successivement $9, 8, 4, 2, 1, 0$ : $r$ est multiplié par $x$ (compteur valant 9) puis par $x^8$ (compteur valant 1) :

- $a_0 = x$
- $a_1 = a_0 \cdot a_0 = x^2$
- $a_2 = a_1 \cdot a_1 = x^4$
- $a_3 = a_2 \cdot a_2 = x^8$
- $a_4 = a_0 \cdot a_0 = x^2$ (premier impair)
- $a_5 = a_4 \cdot a_3 = x^{10}$

On remarque que $a_4 = a_1$ : on peut le supprimer et remplacer $a_5$ par $a_1 \cdot a_3$ pour obtenir une suite plus courte que celle de l'algorithme.

{% enddetails %}

On peut maintenant montrer que toute suite multiplicative pour $x^n$ possède au moins $\log_2(n)$ éléments. On commence par remarquer et prouver par récurrence le résultat suivant :

{% exercice %}
Pour toute suite multiplicative $(a_i)_{0\leq i \leq r}$ pour $x^n$, on a toujours : $a_i \leq x^{2^i}$ (avec $2^0 = 1$)
{% endexercice %}
{% details "solution" %}
On le montre par récurrence.

C'est vrai pour $i=0$ puisque $a_0 = x =x^{2^0}$. On suppose la propriété vraie pour tout $j \leq i$ et on considère $i+1$. On a $a_{i+1} = a_j \cdot a_k$. Comme $j \leq k \leq i$, l'hypothèse de récurrence est satisfaite pour $a_j$ et $a_k$, donc : $a_{i+1} = a_j \cdot a_k \leq x^{2^j} \cdot x^{2^k} \leq x^{2^{i}} \cdot x^{2^{i}} = x^{2^{i+1}}$. Ce qui conclut la récurrence.

{% enddetails %}

Ceci permet de montrer que :

{% proposition %}
Toute suite multiplicative pour $x^n$ $(a_i)_{0\leq i \leq r}$ est telle que :

<div>
$$
\log_2(n) \leq r
$$
</div>
{% endproposition %}
{% details "preuve", "open" %}

Comme $a_r = x^n$, on a $n \leq 2^r$ ce qui donne, en passant au log : $\log_2(n) \leq r$.
{% enddetails %}

Ceci permet de dire que :

{% proposition %}
Tout algorithme calculant l'exponentielle $x^n$ est en $\Omega(\ln(n))$
{% endproposition %}
{% details "preuve", "open" %}

Il faut toujours au moins $\log_2(n)$ multiplications donc la complexité est forcément supérieure à ce nombre.
{% enddetails %}

L'exponentiation indienne n'a donc certes pas le nombre minimum de multiplications, mais son ordre de grandeur est optimal !

Ceci nous permet d'écrire :

{% proposition %}
La complexité du problème de l'exponentiation est en $\Theta(\ln(n))$.
{% endproposition %}
{% details "preuve", "open" %}
Comme la complexité de l'algorithme de l'exponentiation indienne est en $\mathcal{O}(\ln(n))$, la proposition précédente permet de conclure.
{% enddetails %}

Terminons cette partie en montrant que la longueur minimale d'une suite multiplicative pour $x^n$ est **toujours** en $\mathcal{O}(\ln(n))$.

{% exercice %}
En remarquant que si $b = b_0\dots b_k$ est la représentation binaire d'un nombre (avec $b_0$ le [bit de poids faible](../../../intermède-1/algorithmes-classiques/#bits-poids)) alors la représentation binaire de $b // 2$ est $b_1\dots b_k$, déduire que le nombre de fois où le compteur est impair dans l'algorithme de l'exponentiation indienne est égal au nombre de 1 de la représentation binaire de $n-1$, noté $b(n-1)$.
{% endexercice %}
{% details "solution" %}
Un nombre est impair si le premier bit de sa représentation binaire vaut 1. Le nombre $b // 2^i$ est impair si $b_i = 1$.

On conclut la preuve en remarquant que tout au long de l'algorithme, le compteur `c`{.language-} vaut soit :

- $b // 2^i$ si ce nombre est pair
- $b // 2^i - 1$ sinon

{% enddetails %}

{% exercice %}
En déduire que, pour $n \geq 2$, la longueur de la suite pour l'exponentiation indienne est :

<div>
$$
\lfloor\log_2(n-1)\rfloor + b(n-1) + 1
$$
</div>

Avec $\lfloor x\rfloor$ la partie entière inférieure de $x$ et $b(x)$ le nombre de bits à 1 de la représentation binaire de $x$.
{% endexercice %}
{% details "solution" %}
Les premiers éléments de la suite sont au nombre de $\lfloor\log_2(n-1)\rfloor + 1$ (les $a_i = x^{2^i}$ pour $0 \leq i \leq \lfloor\log_2(n-1)\rfloor$), les derniers éléments, au nombre de $b(n-1)$, étant ajoutés à chaque fois que le compteur est impair.
{% enddetails %}

En notant $l(n)$ la taille minimale d'une suite calculant $x^n$, on a alors :

<div>
$$
\log_2(n) \leq l(n) \leq \lfloor\log_2(n-1)\rfloor + b(n-1) + 1
$$
</div>

Et donc, puisque $b(n-1) \leq \lfloor\log_2(n-1)\rfloor + 1$ et $\log_2(n-1) \leq \log_2(n)$ :

<div>
$$
\log_2(n) \leq l(n) \leq 2 \log_2(n) + 2
$$
</div>

L'encadrement ci-dessus est déjà très bon, il n'y a qu'un facteur 2 entre le minorant et le majorant. On peut même aller plus loin et montrer que $l(n) \sim \log_2 (n)$, nous ne ferons cependant pas la preuve ici (elle est longue et pas évidente du tout).

## Conclusions

- la procédure utilisée pour l'étude de ces deux algorithmes est générale, vous pouvez (et devez) l'appliquer à l'étude de tout nouvel algorithme
- il ne faut jamais penser que l'on ne peut pas faire mieux pour un algorithme. Si vous ne connaissiez pas l'exponentiation indienne, il vous aurait été difficile de penser que l'on peut faire mieux que l'algorithme naïf pour calculer une exponentielle
- un informaticien ferait beaucoup de sacrifices pour obtenir une complexité en $\mathcal{O}(\ln(n))$ tellement c'est efficace
- on peut chercher la complexité minimale pour résoudre un problème et la comparer à des algorithmes connus.
