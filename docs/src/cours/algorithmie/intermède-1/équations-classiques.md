---
layout: layout/post.njk
title: "Calcul d'équations classiques"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Lors de calculs récursifs de complexité, on va de nombreuses fois avoir les mêmes équations à résoudre. Cette série d'exercices va vous montrer les plus classiques et leur usage dans les calculs de complexité. Quelques équations de récurrence sont à connaître car elles donnent des complexités très différentes.

{% exercice %}
Que vaut $C(n)$ si :

<div>
$$
\begin{cases}
C(n) = \mathcal{O}(1) + C(n - K)\\
C(1) = \mathcal{O}(1)
\end{cases}
$$
</div>

{% endexercice %}
{% details "corrigé" %}

On réitère l'équation de récursion jusqu'à trouver une suite générale avec un paramètre décroissant pour le terme de droite :
<div>
$$
\begin{array}{lcl}
C(n) &=& \mathcal{O}(1) + C(n - K)\\
     &=& \mathcal{O}(1) + \mathcal{O}(1) + C(n - 2\cdot K)\\
     &=& \mathcal{O}(1) + \mathcal{O}(1) + (\mathcal{O}(1) + C(n - 2\cdot K - K))\\
     &=& 3\cdot \mathcal{O}(1) + C(n - 3\cdot K)\\
     &=& \dots\\
     &=& p\cdot \mathcal{O}(1) + C(n - p\cdot K)\\
     &=& \mathcal{O}(p) + C(n - p\cdot K)\\
\end{array}
$$
</div>

La formule ci-dessus est vraie **quel que soit** $p$. On peut donc prendre la valeur qui nous arrange. Comme on connaît $C(1)$, si on prend $p$ tel que $n - p\cdot K = 1$, c'est-à-dire $p = \frac{n-1}{K}$, on n'a plus d'inconnue à droite de l'égalité :

<div>
$$
\begin{array}{lcl}
C(n) &=& \mathcal{O}(\frac{n-1}{K}) + C(1)\\
     &=& \mathcal{O}(n)
\end{array}
$$
</div>

{% enddetails %}
{% exercice %}
Que vaut $C(n)$ si :

<div>
$$
\begin{cases}
C(n) = \mathcal{O}(n) + C(n - K)\\
C(1) = \mathcal{O}(1)
\end{cases}
$$
</div>

{% endexercice %}
{% details "corrigé" %}

On fait de même que pour l'exercice précédent, on cherche une suite générale avec un paramètre décroissant pour le terme de droite :

<div>
$$
\begin{array}{lcl}
C(n) &=& \mathcal{O}(n) + C(n - K)\\
     &=& \mathcal{O}(n) + \mathcal{O}(n - K) + C(n - 2\cdot K)\\
     &=& \mathcal{O}(n) + \mathcal{O}(n - K) + (\mathcal{O}(n - 2\cdot K) + C(n - 2\cdot K - K))\\
     &=& \mathcal{O}(n) + \mathcal{O}(n - K) + \mathcal{O}(n - 2\cdot K) + C(n - 3\cdot K)\\
     &=& \dots\\
     &=& \sum\limits_{i=0}^{p-1} \mathcal{O}(n - iK) + C(n - p\cdot K)\\
     &=& \mathcal{O}(n\cdot p- K\sum\limits_{i=0}^{p-1} i) + C(n - p\cdot K)\\
     &=& \mathcal{O}(n\cdot p- K\frac{p(p-1)}{2}) + C(n - p\cdot K)\\
     &=& \mathcal{O}(n\cdot p) +\mathcal{O}(p^{2}) + C(n - p\cdot K)\\
\end{array}
$$
</div>

Comme on connaît $C(1)$, on prend $p$ tel que $n - p\cdot K = 1$, c'est-à-dire : $p = \frac{n-1}{K}$ :

<div>
$$
\begin{array}{lcl}
C(n) &=& \mathcal{O}(n\cdot \frac{n-1}{K}) +\mathcal{O}((\frac{n-1}{K})^{2}) + C(1)\\
     &=& \mathcal{O}(n^2)
\end{array}
$$
</div>

{% enddetails %}

{% exercice %}
Que vaut $C(n)$ si :

<div>
$$
\begin{cases}
C(n) = \mathcal{O}(1) + C(\frac{n}{2})\\
C(1) = \mathcal{O}(1)
\end{cases}
$$
</div>

{% endexercice %}
{% details "corrigé" %}

<div>
$$
\begin{array}{lcl}
C(n) &=& \mathcal{O}(1) + C(\frac{n}{2})\\
     &=& \mathcal{O}(1) + \mathcal{O}(1) + C(\frac{n}{4})\\
     &=& \dots\\
     &=& p\cdot \mathcal{O}(1) + C(\frac{n}{2^p})\\
     &=& \mathcal{O}(p) + C(\frac{n}{2^p})\\
\end{array}
$$
</div>

Si $p=\log_2(n)$, on a $\frac{n}{2^p} = \frac{n}{2^{\log_2(n)}} = \frac{n}{n} =1$, donc :

<div>
$$
\begin{array}{lcl}
C(n) &=& \mathcal{O}(\log_2(n)) + C(1)\\
     &=& \mathcal{O}(\ln(n))
\end{array}
$$
</div>

{% enddetails %}
{% exercice %}
Que vaut $C(n)$ si :

<div>
$$
\begin{cases}
C(n) = \mathcal{O}(n) + C(\frac{n}{2})\\
C(1) = \mathcal{O}(1)
\end{cases}
$$
</div>

{% endexercice %}
{% details "corrigé" %}

<div>
$$
\begin{array}{lcl}
C(n) &=& \mathcal{O}(n) + C(\frac{n}{2})\\
     &=& \mathcal{O}(n) + \mathcal{O}(\frac{n}{2}) + C(\frac{n}{4})\\
     &=& \dots\\
     &=& \sum\limits_{0\leq i < p} \mathcal{O}(\frac{n}{2^i}) + C(\frac{n}{2^p})\\
     &=& \mathcal{O}(n\sum\limits_{0\leq i < p}\frac{1}{2^i}) + C(\frac{n}{2^p})\\
\end{array}
$$
</div>

[On a vu précédemment](../sommes-classiques/#problème-1/2^i) que la série $\sum\limits_{0\leq i < p}\frac{1}{2^i}$ était plus petite que 2, donc : $\mathcal{O}(n\sum\limits_{0\leq i < p}\frac{1}{2^i}) = \mathcal{O}(n)$, ce qui simplifie beaucoup notre équation :

<div>
$$
\begin{array}{lcl}
C(n) &=& \mathcal{O}(n\sum\limits_{0\leq i < p}\frac{1}{2^i}) + C(\frac{n}{2^p})\\
     &=& \mathcal{O}(n) + C(\frac{n}{2^p})\\
\end{array}
$$
</div>

On peut ici tranquillement prendre $p=\log_2(n)$ pour obtenir :

<div>
$$
\begin{array}{lcl}
C(n) &=& \mathcal{O}(n)
\end{array}
$$
</div>

{% enddetails %}

{% exercice %}
Que vaut $C(n)$ si :

<div>
$$
\begin{cases}
C(n) = \mathcal{O}(1) + 2\cdot C(\frac{n}{2})\\
C(1) = \mathcal{O}(1)
\end{cases}
$$
</div>

{% endexercice %}
{% details "corrigé" %}

<div>
$$
\begin{array}{lcl}
C(n) &=& \mathcal{O}(1) + 2\cdot C(\frac{n}{2})\\
     &=& \mathcal{O}(1) + 2\cdot \mathcal{O}(1) + 4\cdot C(\frac{n}{4})\\
     &=& \dots\\
     &=& \sum\limits_{0\leq i < p} (2^i \cdot \mathcal{O}(1)) + 2^p \cdot C(\frac{n}{2^p})\\
     &=& \mathcal{O}(\sum\limits_{0\leq i < p}2^i) + 2^p \cdot C(\frac{n}{2^p})\\
     &=& \mathcal{O}(2^{p}-1) + 2^p \cdot C(\frac{n}{2^p})\\
     &=& \mathcal{O}(2^{\log_2(n)}-1) + 2^{\log_2(n)} \cdot C(1)\\
     &=& \mathcal{O}(n) + n \cdot C(1)\\
     &=& \mathcal{O}(n) + n \cdot \mathcal{O}(1)\\
     &=& \mathcal{O}(n)
\end{array}
$$
</div>

{% enddetails %}




<span id="équation-2C(n/2)+O(n)"></span>

{% exercice %}
Que vaut $C(n)$ si :

<div>
$$
\begin{cases}
C(n) = \mathcal{O}(n) + 2\cdot C(\frac{n}{2})\\
C(1) = \mathcal{O}(1)
\end{cases}
$$
</div>

{% endexercice %}
{% details "corrigé" %}

<div>
$$
\begin{array}{lcl}
C(n) &=& \mathcal{O}(n) + 2\cdot C(\frac{n}{2})\\
     &=& \mathcal{O}(n) + 2\cdot \mathcal{O}(\frac{n}{2}) + 4\cdot C(\frac{n}{4})\\
     &=& \mathcal{O}(n) + \mathcal{O}(n) + 4\cdot C(\frac{n}{4})\\
     &=& 2 \mathcal{O}(n) + 2^2\cdot C(\frac{n}{2^2})\\
     &=& \dots\\
     &=& p\cdot \mathcal{O}(n) + 2^p \cdot C(\frac{n}{2^p})\\
     &=& \mathcal{O}(p\cdot n) + 2^p \cdot C(\frac{n}{2^p})\\
     &=& \mathcal{O}(\log_2(n)\cdot n) + 2^{\log_2(n)} \cdot C(1)\\
     &=& \mathcal{O}(n\ln(n)) + n \cdot C(1)\\
     &=& \mathcal{O}(n\ln(n)) + n \cdot \mathcal{O}(1)\\
     &=& \mathcal{O}(n\ln(n))
\end{array}
$$
</div>

{% enddetails %}

<span id="équation-C(αn)+O(n)"></span>

{% exercice %}
Que vaut $C(n)$ si ($0 <\alpha < 1$) :

<div>
$$
\begin{cases}
C(n) = \mathcal{O}(n) + C(\alpha \cdot n)\\
C(1) = \mathcal{O}(1)
\end{cases}
$$
</div>

{% endexercice %}
{% details "corrigé" %}
C'est une généralisation de l'équation $C(n) = \mathcal{O}(n) + C(\frac{n}{2})$, qui correspond à $\alpha = \frac{1}{2}$, et on la résout de la même manière :

<div>
$$
\begin{array}{lcl}
C(n) &=& \mathcal{O}(n) + C(\alpha \cdot n)\\
     &=& \mathcal{O}(n) + \mathcal{O}(\alpha \cdot n) + C(\alpha^2 \cdot n)\\
     &=& \dots\\
     &=& \sum\limits_{0\leq i < p} \mathcal{O}(\alpha^i \cdot n) + C(\alpha^p \cdot n)\\
     &=& \mathcal{O}(n\sum\limits_{0\leq i < p}\alpha^i) + C(\alpha^p \cdot n)\\
\end{array}
$$
</div>

[On a vu précédemment](../sommes-classiques/#problème-r^i) que puisque $0 < \alpha < 1$ :

<div>
$$
\sum\limits_{0\leq i < p}\alpha^i = \frac{1-\alpha^{p}}{1-\alpha} \leq \frac{1}{1-\alpha}
$$
</div>

Cette borne est une constante qui ne dépend pas de $p$, donc $\mathcal{O}(n\sum\limits_{0\leq i < p}\alpha^i) = \mathcal{O}(n)$ et :

<div>
$$
C(n) = \mathcal{O}(n) + C(\alpha^p \cdot n)
$$
</div>

On prend $p = \log_{1/\alpha}(n)$ pour avoir $\alpha^p \cdot n = 1$ et obtenir :

<div>
$$
\begin{array}{lcl}
C(n) &=& \mathcal{O}(n) + C(1)\\
     &=& \mathcal{O}(n) + \mathcal{O}(1)\\
     &=& \mathcal{O}(n)
\end{array}
$$
</div>

{% enddetails %}


Les équations précédentes diminuent la taille du problème d'une quantité constante ou le divisent par une constante. Lorsque l'on fait **plusieurs** appels récursifs en ne diminuant la taille que d'une constante, la complexité explose :

<span id="équation-2C(n-1)"></span>

{% exercice %}
Que vaut $C(n)$ si :

<div>
$$
\begin{cases}
C(n) = \mathcal{O}(1) + 2\cdot C(n - 1)\\
C(1) = \mathcal{O}(1)
\end{cases}
$$
</div>

{% endexercice %}
{% details "corrigé" %}

<div>
$$
\begin{array}{lcl}
C(n) &=& \mathcal{O}(1) + 2\cdot C(n - 1)\\
     &=& \mathcal{O}(1) + 2\cdot \mathcal{O}(1) + 4\cdot C(n - 2)\\
     &=& \dots\\
     &=& \sum\limits_{0\leq i < p} (2^i \cdot \mathcal{O}(1)) + 2^p \cdot C(n - p)\\
     &=& \mathcal{O}(2^{p}-1) + 2^p \cdot C(n - p)\\
\end{array}
$$
</div>

En prenant $p = n - 1$ on obtient $C(n) = \mathcal{O}(2^{n-1} - 1) + 2^{n-1}\cdot C(1) = \mathcal{O}(2^n)$. Comme on a aussi $C(n) \geq 2^{n-1}\cdot C(1)$, on a même $C(n) = \Theta(2^n)$.

C'est l'équation de complexité des [tours de Hanoï](../../2-complexités/complexité-algorithmes/#tours-Hanoï).

{% enddetails %}

Si le second appel récursif se fait sur un problème légèrement plus petit, la complexité reste exponentielle. On va donner une formule générale qui s'avère parfois très pratique :

<span id="équation-fibonacci"></span>

{% note "**Proposition**" %}
Soient $a$ et $b$ deux réels positifs tels que $a + b > 1$. Si :

<div>
$$
\begin{cases}
C(n) = \mathcal{O}(1) + a\cdot C(n - 1) + b \cdot C(n - 2)\\
C(1) = C(2) = \mathcal{O}(1)
\end{cases}
$$
</div>
  
Alors $C(n) = \Theta(\varphi^n)$ avec $\varphi$ la plus grande racine du polynôme $P(x) = x^2 - ax -b$
{% endnote %}
{% details "preuve", "open" %}

Commençons par supprimer le $\mathcal{O}(1)$ de nos équations pour se ramener à un cas bien défini. Notons $c > 0$ la constante du $\mathcal{O}(1)$ de la formule de récurrence (_n.b._ si ce nombre varie entre un min $c_1$ et un max $c_2$ on peut faire un encadrement en prenant $c = c_1$ puis $c=c_2$ ce qui ne changera pas le résultat en $\Theta$). On a alors $C(n) = c + a\cdot C(n - 1) + b\cdot C(n - 2)$ pour $n > 2$. On pose alors $\gamma = \frac{c}{a + b - 1}$ ($\gamma > 0$ car $a + b > 1$) et $D(n) = C(n) + \gamma$, ce qui donne pour $n > 2$ :

<div>
$$
\begin{array}{lcl}
D(n) &=& c + a\cdot (D(n - 1) - \gamma) + b\cdot (D(n - 2) - \gamma) + \gamma\\
     &=& a\cdot D(n - 1) + b\cdot D(n - 2) + c - \gamma\cdot (a + b - 1)\\
     &=& a\cdot D(n - 1) + b\cdot D(n - 2)
\end{array}
$$
</div>

On va montrer l'encadrement suivant par récurrence :

<div>
$$
\min(\frac{D(1)}{\varphi}, \frac{D(2)}{\varphi^2})\cdot\varphi^n \leq D(n) \leq \max(\frac{D(1)}{\varphi}, \frac{D(2)}{\varphi^2})\cdot\varphi^n
$$
</div>

C'est vrai pour $n = 1$ et $n = 2$. Notez de plus que $\varphi > 1$ : comme $P(1) = 1 - a - b < 0$ et que $P(x)$ tend vers $+\infty$ lorsque $x$ tend vers $+\infty$, $P$ a une racine strictement plus grande que 1.

On suppose l'encadrement vrai pour $n - 1$ et $n - 2$. Pour $n$, comme $a$ et $b$ sont positifs :

<div>
$$
\begin{array}{lclr}
D(n) &=& a\cdot D(n - 1) + b\cdot D(n - 2)\\
& \leq& \max(\frac{D(1)}{\varphi}, \frac{D(2)}{\varphi^2})\cdot (a\cdot\varphi^{n-1} + b\cdot\varphi^{n-2})\\
&& \max(\frac{D(1)}{\varphi}, \frac{D(2)}{\varphi^2})\cdot\varphi^{n-2}\cdot(a\cdot\varphi + b)\\
&& \max(\frac{D(1)}{\varphi}, \frac{D(2)}{\varphi^2})\cdot\varphi^{n-2}\cdot\varphi^2&\text{comme }P(\varphi) = 0\text{ on a } \varphi^2 = a\cdot\varphi + b\\
&& \max(\frac{D(1)}{\varphi}, \frac{D(2)}{\varphi^2})\cdot\varphi^n
\end{array}
$$
</div>

On procède de même pour montrer que $D(n) \geq \min(\frac{D(1)}{\varphi}, \frac{D(2)}{\varphi^2})\cdot\varphi^n$.

Cet encadrement montre que $D(n) = \Theta(\varphi^n)$ et on conclut en remarquant que $C(n) = \Theta(D(n))$.

{% enddetails %}

On retrouve :

- pour $a = 2$ et $b = 0$ : $\varphi = 2$, c'est [l'équation précédente](./#équation-2C(n-1)) (tours de Hanoï),
- pour $a = b = 1$ : $\varphi = \frac{1+\sqrt{5}}{2}$ [le nombre d'or](https://fr.wikipedia.org/wiki/Nombre_d%27or), c'est la complexité de [l'algorithme récursif naïf de Fibonacci](../algorithmes-classiques/#algorithme-fibonacci-rec).



{% info %}
L'hypothèse $a + b > 1$ est nécessaire : si $a + b = 1$ on a $\varphi = 1$ alors que $C(n) = \Theta(n)$ (par exemple $C(n) = \mathcal{O}(1) + C(n - 1)$ du premier exercice).
{% endinfo %}

Terminons cette partie avec un piège classique dans lequel tombent (pratiquement tous) les débutants :

{% exercice %}

Quelle équation de complexité $C(n)$ vérifie l'algorithme suivant ?

```pseudocode
algorithme f(n: int) → int:
    si n < 2:
        rendre 1
    rendre f(n // 2) * f(n // 4)
```
{% endexercice %}
{% details "corrigé" %}

Le piège se trouve dans la dernière ligne de l'algorithme. Elle consiste en :

- le calcul de $f(n//2)$
- le calcul de $f(n//4)$
- la multiplication des deux valeurs obtenues

Cette ligne est donc de complexité $C(n//2) + C(n//4) + \mathcal{O}(1)$.

On a donc l'équation suivante à résoudre :

<div>
$$
\begin{cases}
C(n) = \mathcal{O}(1) + C(\frac{n}{2}) + C(\frac{n}{4})\\
C(1) = \mathcal{O}(1)
\end{cases}
$$
</div>

{% enddetails %}

{% exercice %}

En déduire que l'on a l'encadrement suivant :

<div>
$$
\Omega(\sqrt{n}) = C(n) = \mathcal{O}(n)
$$
</div>

{% endexercice %}
{% details "corrigé" %}

La complexité est croissante, on peut donc écrire :

<div>
$$
\begin{array}{lcl}
\Theta(1) + 2C(\frac{n}{4}) &\leq C(n) \leq& \Theta(1) + 2C(\frac{n}{2})
\end{array}
$$
</div>

L'équation de droite a été résolue précédemment et donne $C(n) = \mathcal{O}(n)$. L'équation de gauche se résout de la même manière en prenant $p = \log_4(n)$ : on obtient $\Theta(2^{\log_4(n)}) = \Theta(\sqrt{n})$. On a donc bien l'encadrement demandé.


En cherchant une solution de la forme $C(n) = \Theta(n^\alpha)$, comme $C(n) = \mathcal{O}(1) + C(\frac{n}{2}) + C(\frac{n}{4})$, on doit avoir $n^\alpha = (\frac{n}{2})^\alpha + (\frac{n}{4})^\alpha$. Donc $\alpha$ doit vérifier $\frac{1}{2^\alpha} + \frac{1}{4^\alpha} = 1$, ce qui implique que $2^{-\alpha}$ doit être une racine de $P(x) = x^2 + x -1$. On en conclut que $2^{-\alpha} = \frac{\sqrt{5}-1}{2}$ (seule racine positive). Or $\frac{\sqrt{5}-1}{2} = \frac{1}{\varphi}$ avec $\varphi = \frac{1+\sqrt{5}}{2}$ [le nombre d'or](https://fr.wikipedia.org/wiki/Nombre_d%27or). On a donc $2^\alpha = \varphi$ et la complexité $C(n)$ est en $\Theta(n^{\log_2(\varphi)})$, soit environ $\Theta(n^{0.69})$.

{% enddetails %}