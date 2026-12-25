---
layout: layout/post.njk
title: Nombres calculables

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---


Un nombre peut avoir une infinité de chiffres après la virgule, ce qu'un algorithme ne pourra jamais rendre en une fois. On demande donc à l'algorithme de rendre la partie entière du nombre, puis **n'importe lequel** de ses chiffres après la virgule en base 2. Comme un algorithme prend un mot binaire en paramètre et rend un mot binaire, le paramètre est soit le mot $0$, soit l'écriture binaire $\operatorname{bin}(i)$ de l'indice $i$ du chiffre voulu :

<span id="nombre-calculable"></span>
<span id="réel-calculable"></span>

{% definition "Nombre calculable" %}
Un réel $x \geq 0$ est **_calculable_** s'il existe un algorithme $A$ tel que :

- $A(0)$ rend $\operatorname{bin}(\lfloor x \rfloor)$, l'[écriture binaire](#bin) de la partie entière de $x$,
- $A(\operatorname{bin}(i))$ rend le $i$-ème bit après la virgule de l'écriture binaire de $x$, pour tout $i > 0$.

Un réel $x < 0$ est **_calculable_** si $-x$ est calculable.
{% enddefinition %}
{% info %}
On aurait pu utiliser les décimales de $x$ plutôt que ses bits : un réel est calculable en base 2 si et seulement s'il l'est en base 10 (ou dans n'importe quelle base). On utilise la base 2 car c'est celle des ordinateurs.
{% endinfo %}

Pour que cette définition ait un sens, il faut que l'écriture binaire d'un nombre existe et soit unique. C'est ce que démontre la partie suivante, qui définit aussi la [fonction](/cours/misc/mathématiques/ensembles-fonctions/fonctions/) $\operatorname{bin}$.

## Écriture binaire

Un programme ne manipule que des [mots binaires](../../définition/#manipuler-01). On va ici expliciter la correspondance classique entre les nombres et les mots binaires.

### <span id="entiers-binaires"></span> Entiers

Commençons par les entiers. On note $(b_k \dots b_1 b_0)\_2$ l'entier écrit en base 2 avec les bits $b\_k, \dots, b\_0$ :

<div>
$$
(b_k \dots b_1 b_0)_2 \coloneqq \sum_{i = 0}^{k} b_i \cdot 2^i
$$
</div>

Par exemple $(101010)\_2 = 32 + 8 + 2 = 42$.

{% proposition %}
- L'entier $0$ s'écrit $(0)\_2$ de façon unique,
- tout entier $n \geq 1$ s'écrit de façon unique sous la forme $n = (b_k \dots b_0)\_2$ avec $b\_k = 1$.

{% endproposition %}
{% details "preuve", "open" %}

L'existence et l'unicité de l'écriture de $0$ sont claires.

Commençons par montrer l'unicité de l'écriture d'un entier $n\geq 1$. Soient $(b_k \dots b_0)\_2$ et $(c_l \dots c_0)\_2$ deux de ses écritures différentes avec $b\_k = c\_l = 1$. Quitte à compléter la plus courte par des $0$ en tête, on peut supposer qu'elles ont la même longueur. Notons $j$ le plus grand indice où elles diffèrent. On peut supposer sans perte de généralité que $b\_j = 1$ et $c\_j = 0$. Les bits d'indice supérieur à $j$ étant égaux, il suffit de comparer les bits d'indice inférieur ou égal à $j$ :

<div>
$$
\sum_{i \leq j} c_i 2^i = \sum_{i < j} c_i 2^i \leq \sum_{i < j} 2^i = 2^j - 1 < 2^j \leq \sum_{i \leq j} b_i 2^i
$$
</div>

Les deux écritures représentent donc deux entiers différents : un entier a au plus une écriture binaire.

L'existence se fait en remarquant qu'il y a, pour $k \geq 0$, $2^k$ écritures différentes de $(1 b_{k-1} \dots b_0)\_2$ puisque l'on choisit librement les $k$ bits $b\_{k-1}, \dots, b\_0$. La preuve précédente montre qu'elles représentent toutes des entiers de $I\_k \coloneqq [2^k, 2^{k+1} - 1]$ différents. Comme $I\_k$ contient lui-même exactement $2^k$ entiers, ils sont tous atteints.

{% enddetails %}

Pour calculer l'écriture binaire d'un entier $n \geq 1$, on remarque que $n = 2 \cdot (b_k \dots b_1)\_2 + b\_0$ : son dernier bit $b\_0$ est le reste de la [division euclidienne](#division-euclidienne) de $n$ par 2 et les autres bits sont ceux du quotient, que l'on traite de la même façon.

<span id="bin"></span>

{% definition "Écriture binaire d'un entier" %}
Pour tout entier $n \geq 0$, on note $\operatorname{bin}(n)$ le mot binaire qui écrit $n$ en base 2 :

- $\operatorname{bin}(0) \coloneqq 0$
- $\operatorname{bin}(n) \coloneqq b\_k \dots b\_0$ pour $n \geq 1$, où $n = (b_k \dots b_0)\_2$ avec $b\_k = 1$.

{% enddefinition %}

Par exemple $\operatorname{bin}(42) = 101010$. D'après la proposition précédente, $\operatorname{bin}$ est bien définie et deux entiers différents ont des écritures différentes.

La remarque précédente sur la division par 2 donne un algorithme pour calculer $\operatorname{bin}(n)$ : on obtient les bits de droite à gauche comme restes de divisions successives par 2.

```text
Nom : bin
Entrée :
    n : un entier positif (écrit par exemple en base 10)
Programme :
    si n vaut 0:
        rendre le mot 0
    m = le mot vide
    tant que n > 0:
        r = le reste de la division euclidienne de n par 2
        n = le quotient de la division euclidienne de n par 2
        ajouter le bit r au début de m
    rendre m
```

{% code "python" %}

```python
def bin(n):
    if n == 0:
        return "0"
    m = ""
    while n > 0:
        r = n % 2
        n = n // 2
        m = str(r) + m
    return m


print(bin(42))  # 101010
```

{% endcode %}

Par exemple pour $n = 42$, les restes successifs valent $0, 1, 0, 1, 0, 1$ et les quotients $21, 10, 5, 2, 1, 0$ : l'algorithme rend $101010$. C'est bien un algorithme puisque le quotient de $n \geq 1$ par 2 est strictement plus petit que $n$ : la boucle s'arrête après au plus $n$ itérations (en fait $k + 1$ itérations si $n = (b_k \dots b_0)\_2$ avec $b\_k = 1$).

### <span id="réels-binaires"></span> Réels de $[0, 1[$

Si les entiers s'écrivent en base 2 avec des suites **finies** de bits, les réels nécessitent des suites **infinies** de bits. On note, pour une [suite](/cours/misc/mathématiques/ensembles-fonctions/ensembles/#suites) de bits $(b\_i)\_{i \geq 1}$ :

<div>
$$
(0.b_1 b_2 b_3 \dots)_2 \coloneqq \sum_{i = 1}^{+\infty} \frac{b_i}{2^i}
$$
</div>

Cette série converge puisque ses termes sont positifs et majorés par ceux de [la série géométrique convergente $\sum\_{i \geq 1} 2^{-i} = 1$](https://fr.wikipedia.org/wiki/1/2_+_1/4_+_1/8_+_1/16_+_%E2%8B%AF). Comme en base 10 où $0.999\dots = 1$, certains réels ont deux écritures : $(0.0111\dots)\_2 = (0.1000\dots)\_2 = \frac{1}{2}$. On interdit donc les suites finissant par une infinité de $1$ :

<span id="développement-binaire"></span>

{% proposition %}
Tout réel $x \in [0, 1[$ s'écrit de façon unique sous la forme $x = (0.b_1 b_2 \dots)\_2$ où $(b\_i)\_{i \geq 1}$ est une suite de bits ne finissant pas par une infinité de $1$.

Cette suite est appelée **_développement binaire_** de $x$.
{% endproposition %}
{% details "preuve", "open" %}

**Unicité.** Soient $(b\_i)\_{i \geq 1}$ et $(c\_i)\_{i \geq 1}$ deux suites différentes ne finissant pas par une infinité de $1$. On procède comme pour [les entiers](#entiers-binaires), mais avec le plus **petit** indice où elles diffèrent : notons-le $k$ et supposons, quitte à les échanger, que $b\_k = 0$ et $c\_k = 1$. Comme $(b\_i)$ ne finit pas par une infinité de $1$, il existe $i > k$ tel que $b\_i = 0$ et donc :

<div>
$$
\sum_{i > k} \frac{b_i}{2^i} < \sum_{i > k} \frac{1}{2^i} = \frac{1}{2^k} \leq \sum_{i \geq k} \frac{c_i}{2^i}
$$
</div>

Les deux suites ayant les mêmes bits avant $k$ et $b\_k = 0$, on en déduit $(0.b_1 b_2 \dots)\_2 < (0.c_1 c_2 \dots)\_2$ : deux suites différentes donnent deux réels différents.

**Existence.** On pose $x\_0 \coloneqq x$ et, pour $i \geq 1$ :

- $b\_i \coloneqq \lfloor 2 x\_{i-1} \rfloor$, qui vaut $0$ ou $1$ puisque $2 x\_{i-1} \in [0, 2[$,
- $x\_i \coloneqq 2 x\_{i-1} - b\_i \in [0, 1[$.

C'est la multiplication par 2 de la partie après la virgule : on multiplie par 2 et le bit est la partie entière du résultat. Une [récurrence](/cours/misc/mathématiques/récurrence/#récurrence-simple) immédiate donne, pour tout $n \geq 0$ et tout $m \geq 0$ :

<div>
$$
x_m = \sum_{i = 1}^{n} \frac{b_{m+i}}{2^i} + \frac{x_{m+n}}{2^n}
$$
</div>

Comme $0 \leq x\_{m+n} < 1$, le dernier terme tend vers 0 quand $n$ tend vers l'infini et donc $x\_m = (0.b\_{m+1} b\_{m+2} \dots)\_2$ pour tout $m$. En particulier pour $m = 0$ on a $x = (0.b_1 b_2 \dots)\_2$. Enfin, si on avait $b\_i = 1$ pour tout $i > m$, on aurait $x\_m = \sum\_{i \geq 1} 2^{-i} = 1$, ce qui est impossible puisque $x\_m < 1$ : la suite ne finit pas par une infinité de $1$.

{% enddetails %}

Un réel quelconque $x$ s'écrit de façon unique comme la somme d'un entier relatif $\lfloor x \rfloor$, sa **_partie entière_**, et d'un réel $x - \lfloor x \rfloor \in [0, 1[$, sa **_partie fractionnaire_** : il est entièrement décrit par l'écriture binaire de sa partie entière et le développement binaire de sa partie fractionnaire.

### Conclusion

{% retenir %}

- un **entier** s'écrit avec une suite **finie** de bits,
- un **réel** de $[0, 1[$ s'écrit avec une suite **infinie** de bits ne finissant pas par une infinité de $1$.

{% endretenir %}

La [définition d'un nombre calculable](#nombre-calculable) a donc bien un sens : le $i$-ème bit après la virgule de $x$ est le $i$-ème bit du [développement binaire](#développement-binaire) de sa partie fractionnaire $x - \lfloor x \rfloor$.

Pour alléger les notations, on identifiera cependant dans la suite un entier et son écriture binaire : on écrira $A(i)$ plutôt que $A(\operatorname{bin}(i))$, et on dira qu'un algorithme rend l'entier $n$ lorsqu'il rend $\operatorname{bin}(n)$.

## Entiers

Pour un entier $e \geq 0$, la partie entière vaut $e$ et tous les bits après la virgule sont nuls : il est calculable s'il existe un algorithme $A$ tel que $A(0)$ rend $\operatorname{bin}(e)$ et $A(\operatorname{bin}(i))$ rend $0$ pour tout $i > 0$. On a alors :

{% proposition %}
Tous les entiers sont calculables.
{% endproposition %}
{% details "preuve", "open" %}
Soit $e \geq 0$ un entier. On considère l'algorithme :

```text
Nom : entier-e
Entrée :
    m : un mot binaire
Programme :
    si m vaut le mot 0:
        rendre bin(e)
    sinon:
        rendre 0
```

Le mot $\operatorname{bin}(e)$ est fixé : il est écrit tel quel dans le programme. C'est bien un algorithme puisque :

- sa description est finie pour tout $e$, le mot $\operatorname{bin}(e)$ étant fini,
- son temps d'exécution est fini pour toute entrée $m$.

Enfin, si $e < 0$, l'entier $-e \geq 0$ est calculable et donc $e$ aussi.

{% enddetails %}

## Rationnels

Un rationnel $\frac{p}{q}$ est entièrement décrit par deux entiers : un algorithme pourrait se contenter de rendre $p$ et $q$ [concaténés en un seul mot](../../définition/#proposition-cartésien). Pour bien comprendre la différence avec les réels, on va cependant utiliser [la définition des réels calculables](#réel-calculable) et calculer un à un les chiffres après la virgule de son développement binaire. Cela montrera aussi qu'un nombre peut être calculable même s'il a une infinité de chiffres après la virgule, comme $\frac{1}{3} = (0.010101\dots)\_2$.

Pour calculer la partie entière de $\frac{p}{q}$, puis ses chiffres après la virgule, on s'appuie sur la **_division euclidienne_**, souvent présentée comme le premier algorithme connu.

### Division euclidienne

{% info %}
La division est une des plus anciennes opérations décrites par un procédé de calcul :

- le [papyrus Rhind](https://fr.wikipedia.org/wiki/Papyrus_Rhind), recopié par le scribe Ahmès vers 1650 avant notre ère, montre comment les Égyptiens divisaient par duplications successives du diviseur : pour diviser $1495$ par $65$ on calcule $65, 130, 260, 520, 1040$ ($65$ multiplié par $1, 2, 4, 8, 16$) et on cherche lesquels additionner. C'est, avant l'heure, une division en base 2 !
- vers 300 avant notre ère, [Euclide](https://fr.wikipedia.org/wiki/Euclide) utilise dans le livre VII de ses [Éléments](https://fr.wikipedia.org/wiki/%C3%89l%C3%A9ments_d%27Euclide) des **soustractions successives** pour calculer le plus grand diviseur commun de deux nombres : c'est exactement l'algorithme ci-dessous, et la raison pour laquelle on parle aujourd'hui de division *euclidienne*.

{% endinfo %}

<div id="proposition-division-euclidienne"></div>

{% proposition "Division Euclidienne" %}
Pour tout entier $a \geq 0$ et tout entier $b > 0$, il existe un unique couple $(q, r)$ d'entiers positifs tels que :

<div>
$$
\begin{cases}
r < b\\
a = q \cdot b + r
\end{cases}
$$
</div>

- Le **_reste_** $r$ de la division euclidienne est noté $a \bmod b$.
- Le **_quotient_** $q$ de la division euclidienne est noté $a \operatorname{/\\!/} b$.
{% endproposition %}
{% details "preuve", "open" %}

Commençons par montrer l'existence de $q$ et $r$. On a deux cas :

- si $a < b$ alors $q, r = 0, a$,
- si $a \geq b$, l'ensemble des entiers $m \geq 0$ tels que $a - m\cdot b \geq 0$ est non vide (il contient 0) et fini : il contient un entier maximal que l'on nomme $q$. Comme $q$ est maximal on a $a - (q + 1)\cdot b < 0$ et donc $0 \leq r = a - q\cdot b < b$.

S'il existait un autre couple $(q', r')$ on aurait forcément $q \neq q'$ (sinon $r = a - q \cdot b = r'$). On peut alors supposer sans perte de généralité que $q' = q + \alpha$, avec $\alpha> 0$, mais dans ce cas $a = (q +\alpha)\cdot b + r' = q\cdot b + (r'+\alpha \cdot b)$ et donc $r = r'+\alpha \cdot b \geq b$ ce qui est impossible.
{% enddetails %}

Diviser un entier $a \geq 0$ par un entier $b > 0$ consiste à trouver ce quotient $q$ et ce reste $r$. La preuve précédente ne dit pas comment les trouver, mais on peut le faire uniquement avec des soustractions, des additions et des comparaisons :

```text
Nom : division-euclidienne
Entrées :
    a : un entier positif
    b : un entier strictement positif
Programme :
    q = 0
    r = a
    tant que r ≥ b :
        r = r - b
        q = q + 1
    rendre q et r
```

{% code "python" %}

```python
def division_euclidienne(a, b):
    q = 0
    r = a
    while r >= b:
        r = r - b
        q = q + 1
    return q, r


print(division_euclidienne(1495, 65))  # (23, 0)
```

{% endcode %}

Ce programme s'arrête toujours puisque $r$ diminue strictement à chaque itération tout en restant positif. De plus, l'égalité $a = q \cdot b + r$ est vraie au départ et reste vraie après chaque itération : à la fin, on a donc bien $a = q \cdot b + r$ avec $0 \leq r < b$. Le quotient et le reste sont donc calculables.

La partie entière d'un rationnel $\frac{p}{q}$ positif est le quotient de la division euclidienne de $p$ par $q$. Pour sa partie fractionnaire, on va devoir poser la division. Mais pas de panique : en base 2, c'est tout simple.

### <span id="division-posée"></span>Division posée en base 2

Pour calculer les chiffres après la virgule d'un rationnel, on utilise la [division posée](https://fr.wikipedia.org/wiki/Division_pos%C3%A9e) apprise à l'école primaire, mais en base 2. À chaque étape, on « abaisse un 0 » à droite du reste, ce qui revient à le multiplier par 2, et on regarde combien de fois le diviseur tient dans ce nouveau nombre. Comme le reste est strictement plus petit que le diviseur, le nouveau nombre est strictement plus petit que deux fois le diviseur : le diviseur y tient $0$ ou $1$ fois. Il n'y a donc pas de table de multiplication à connaître, une simple comparaison suffit.

Par exemple pour $\frac{3}{5} = \frac{(11)\_2}{(101)\_2}$, avec les 0 abaissés en rouge :

{% typst %}
#import "@preview/cetz:0.4.1"
#cetz.canvas({
  import cetz.draw: *
  content((-0.45, 0.00), text(fill: black)[`1`])
  content((0.00, 0.00), text(fill: black)[`1`])
  content((0.45, 0.00), text(fill: red)[`0`])
  content((-0.90, -0.60), [`-`])
  content((-0.45, -0.60), text(fill: black)[`1`])
  content((0.00, -0.60), text(fill: black)[`0`])
  content((0.45, -0.60), text(fill: black)[`1`])
  line((-0.68, -0.90), (0.68, -0.90), stroke: 0.6pt)
  content((0.45, -1.20), text(fill: black)[`1`])
  content((0.90, -1.20), text(fill: red)[`0`])
  content((1.35, -1.20), text(fill: red)[`0`])
  content((1.80, -1.20), text(fill: red)[`0`])
  content((0.45, -1.80), [`-`])
  content((0.90, -1.80), text(fill: black)[`1`])
  content((1.35, -1.80), text(fill: black)[`0`])
  content((1.80, -1.80), text(fill: black)[`1`])
  line((0.23, -2.10), (2.02, -2.10), stroke: 0.6pt)
  content((1.35, -2.40), text(fill: black)[`1`])
  content((1.80, -2.40), text(fill: black)[`1`])
  line((2.34, 0.30), (2.34, -2.70), stroke: 1pt)
  content((2.70, 0), [`1`])
  content((3.15, 0), [`0`])
  content((3.60, 0), [`1`])
  line((2.34, -0.30), (5.62, -0.30), stroke: 1pt)
  content((2.70, -0.60), [`0`])
  content((3.15, -0.60), [`,`])
  content((3.60, -0.60), [`1`])
  content((4.05, -0.60), [`0`])
  content((4.50, -0.60), [`0`])
  content((4.95, -0.60), [`1`])
  content((5.40, -0.60), […])
})
{% endtypst %}

- $(110)\_2 \geq (101)\_2$ : le premier bit vaut $1$ et le reste vaut $(110)\_2 - (101)\_2 = (1)\_2$,
- $(10)\_2 < (101)\_2$ : le deuxième bit vaut $0$, on abaisse un nouveau 0,
- $(100)\_2 < (101)\_2$ : le troisième bit vaut $0$, on abaisse un nouveau 0,
- $(1000)\_2 \geq (101)\_2$ : le quatrième bit vaut $1$ et le reste vaut $(11)\_2$.

On retombe sur le dividende de départ $(11)\_2$ : les bits se répètent et $\frac{3}{5} = (0.10011001\dots)\_2$.

Cette méthode s'écrit sous la forme de l'algorithme suivant :

```text
Nom : division-posée-binaire
Entrées :
    p : un entier positif
    q : un entier strictement plus grand que p
    n : un entier positif
Programme :
    r = p
    m = le mot vide
    répéter n fois :
        r = 2 * r
        si r ≥ q :
            ajouter le bit 1 à la fin de m
            r = r - q
        sinon :
            ajouter le bit 0 à la fin de m
    rendre m
```

{% code "python" %}

```python
def division_posée_binaire(p, q, n):
    r = p
    m = ""
    for _ in range(n):
        r = 2 * r
        if r >= q:
            m = m + "1"
            r = r - q
        else:
            m = m + "0"
    return m


print(division_posée_binaire(3, 5, 8))  # 10011001
print(division_posée_binaire(1, 3, 8))  # 01010101
```

{% endcode %}

La ligne `r = 2 * r`{.language-} correspond au 0 que l'on abaisse et le test `r ≥ q`{.language-} au nombre de fois où le diviseur tient dans le nouveau nombre. Le reste $r$ est toujours strictement plus petit que $q$ au début de chaque itération : il n'y a jamais besoin de soustraire $q$ plus d'une fois.

Par exemple, pour $\frac{1}{3}$ les restes successifs valent $1, 2, 1, 2, \dots$ et les bits $0, 1, 0, 1, \dots$ : on a $\frac{1}{3} = (0.010101\dots)\_2$. Le développement se répète : la suite de ses bits est [ultimement périodique](/cours/misc/mathématiques/ensembles-fonctions/ensembles/#suites-périodiques), c'est-à-dire qu'à partir d'un certain rang, le même motif de bits se répète indéfiniment.

### Calculabilité des rationnels

On peut finalement utiliser les deux algorithmes précédents pour exhiber un algorithme qui calcule un rationnel $x = \frac{p}{q}$ donné, avec $p \geq 0$ et $q > 0$ :

```text
Nom : rationnel-p-q
Entrée :
    m : un mot binaire
Programme :
    k = le quotient de la division euclidienne de p par q
    r = le reste de la division euclidienne de p par q
    si m vaut le mot 0:
        rendre bin(k)
    i = l'entier dont m est l'écriture binaire
    w = division-posée-binaire(r, q, i)
    rendre le dernier bit de w
```

{% code "python" %}

```python
# utilise bin, division_euclidienne et division_posée_binaire
P = 11  # p et q sont fixés : un rationnel, un algorithme
Q = 6


def rationnel_p_q(m):
    k, r = division_euclidienne(P, Q)
    if m == "0":
        return bin(k)
    i = 0
    for bit in m:  # l'entier dont m est l'écriture binaire
        i = 2 * i + int(bit)
    w = division_posée_binaire(r, Q, i)
    return w[-1]


print(rationnel_p_q("0"))  # 1, la partie entière de 11/6
print([rationnel_p_q(bin(i)) for i in range(1, 9)])  # ['1', '1', '0', '1', '0', '1', '0', '1']
```

{% endcode %}

Les entiers $p$ et $q$ étant fixés, ce programme a une description finie et il s'arrête pour toute entrée puisque `division-euclidienne`{.language-} et `division-posée-binaire`{.language-} s'arrêtent toujours. Il rend $\operatorname{bin}(\lfloor x \rfloor)$ pour l'entrée $0$ et le $i$-ème bit après la virgule de $x$ pour l'entrée $\operatorname{bin}(i)$ : $x$ est calculable. Un rationnel négatif $x$ est calculable puisque $-x$ l'est. On en conclut :

<span id="rationnels-calculables"></span>

{% proposition %}
Tous les rationnels sont calculables.
{% endproposition %}

## Nombres réels

On a vu avec $\frac{1}{3}$ que le développement binaire d'un rationnel peut se répéter : il est alors ultimement périodique. Les réels dont le développement ne se répète jamais sont dits irrationnels :

<span id="irrationnel"></span>

{% definition "Irrationnel" %}
Un réel est **_irrationnel_** si la partie fractionnaire de son développement binaire n'est pas ultimement périodique.
{% enddefinition %}

On montrera plus loin que les irrationnels sont exactement les réels qui ne s'écrivent pas $\frac{p}{q}$ avec $p$ et $q$ entiers, ce qui est la définition [usuelle](https://fr.wikipedia.org/wiki/Nombre_irrationnel).

Pour calculer un rationnel, il suffit de connaître les deux entiers $p$ et $q$. Ce n'est plus le cas pour un irrationnel : son développement binaire n'a pas de motif qui se répète et contient une infinité d'informations. Comme un algorithme est un texte fini, on pourrait avoir l'impression qu'aucun irrationnel n'est calculable.

Ce n'est pas vrai : un algorithme n'a pas besoin de **stocker** le développement d'un réel, il lui suffit de savoir en **calculer** n'importe quel bit.

### Des irrationnels calculables

C'est le cas de tous les réels limites de suites que l'on sait calculer, si l'on sait aussi calculer la vitesse de convergence :

{% proposition %}
Soit $(u_n)_{n \geq 1}$ une suite réelle.

Si :

- $\lim_{n\rightarrow +\infty}u_n = x$
- il existe deux algorithmes $A$ et $B$ tels que :
  - $A(n)$ rende la partie entière de $u_n$
  - $B(n)$ rende les $n$ premiers bits de la partie fractionnaire de $u_n$
- il existe un algorithme $C$ tel que $C(i)$ rende un entier $N_i$ pour lequel $\mid x - u_n\mid < 2^{-i}$ pour tout $n > N_i$ (on connaît algorithmiquement la vitesse de convergence)

Alors le réel $x$ est calculable.

{% endproposition %}
{% details "preuve", "open" %}

Pour tout $i> 0$, l'algorithme $C$ nous donne $N_i$ tel que $\mid x - u_n\mid < 2^{-i}$ pour tout $n > N_i$. Si l'on veut calculer le $i$-ème bit de $x$, il suffit de calculer $u_{\max(i, N_{i}) + 1}$ avec $A$ et $B$ et de prendre son $i$-ème bit (au cas près où les bits suivants de $u_n$ sont tous des 1 ou des 0 : il faut alors aller un peu plus loin dans la suite pour lever l'ambiguïté).

{% enddetails %}

Prenons l'exemple de $\pi$. Il est irrationnel, comme l'a démontré [Lambert](https://fr.wikipedia.org/wiki/Johann_Heinrich_Lambert) en 1761 : son développement binaire $(11.001001000011111101101010100010\dots)\_2$ n'a pas de motif. Il est pourtant calculable puisqu'il est la limite de [la série de Leibniz](https://fr.wikipedia.org/wiki/Formule_de_Leibniz#S%C3%A9rie_altern%C3%A9e) (XVIIe siècle), dont on sait borner l'erreur : $\mid \pi - 4\sum_{k=0}^{n}\frac{(-1)^k}{2k+1} \mid \leq \frac{4}{2n+3}$.

{% info %}
On sait calculer $\pi$ depuis bien plus longtemps que ça : [Archimède](https://fr.wikipedia.org/wiki/Archim%C3%A8de) en donnait une méthode d'approximation au IIIe siècle avant notre ère et le mathématicien chinois [刘徽](https://fr.wikipedia.org/wiki/Liu_Hui) en [proposait un algorithme](https://fr.wikipedia.org/wiki/Algorithme_de_Liu_Hui_pour_%CF%80) au IIIe siècle. Plus récemment, la [formule BBP](https://fr.wikipedia.org/wiki/Formule_BBP), découverte en 1995 par Bailey, Borwein et Plouffe, permet même de calculer directement le $i$-ème chiffre de $\pi$ en base 16, donc ses bits, sans calculer les précédents.
{% endinfo %}

**Attention cependant**, il faut que **le même algorithme** soit utilisé pour chaque élément de la suite **et** que l'on sache calculer la vitesse de convergence (l'algorithme $C$). Sans cette dernière condition, le réel obtenu n'est pas forcément calculable, c'est le cas des [suites de Specker](https://fr.wikipedia.org/wiki/Suite_de_Specker) par exemple : ce sont des suites croissantes et bornées de rationnels calculables dont la limite n'est pas calculable.

{% lien %}

[Page Wikipédia sur les nombres réels calculables](https://fr.wikipedia.org/wiki/Nombre_r%C3%A9el_calculable).
{% endlien %}

{% retenir %}
Un texte fini peut décrire un objet contenant une infinité d'informations : la quasi-totalité des nombres réels utilisés en mathématiques en tant que tels ($\pi$, $e$, etc.) ou comme résultat de fonctions sont calculables. Il existe un algorithme prenant un entier $i$ en paramètre et qui rend son $i$-ème bit.
{% endretenir %}

### Des réels non calculables

Tous les réels ne sont cependant pas calculables. Ceci est dû au résultat suivant :

<span id="diagonale-cantor"></span>
{% proposition "", "Théorème" %}
Il existe strictement plus de nombres réels dans l'intervalle $]0, 1[$ que de nombres entiers.
{% endproposition %}
{% details "preuve", "open" %}
C'est le [théorème de Cantor sur les réels](/cours/misc/mathématiques/ensembles-fonctions/cardinaux/#diagonale-réels), démontré avec l'argument de la diagonale.
{% enddetails %}

On en déduit immédiatement :

{% proposition %}

Il existe des réels non calculables.

{% endproposition %}
{% details "preuve", "open" %}
On a vu que [l'ensemble des programmes](../../programmes-données/#proposition-nb-dénombrable-algorithmes) est [dénombrable](/cours/misc/mathématiques/ensembles-fonctions/cardinaux/#dénombrable) : il y a au plus autant de programmes que de nombres entiers. Il ne peut y avoir d'[injection](/cours/misc/mathématiques/ensembles-fonctions/fonctions/#injection) associant à chaque réel son algorithme.
{% enddetails %}

Le fait qu'il y ait des infinis plus ou moins gros est un résultat que l'on doit à Cantor et qui est très profond.

{% info %}
Pour une introduction en douceur sur ces sujets, consulter [cette émission d'Arte](https://www.arte.tv/fr/videos/097454-005-A/voyages-au-pays-des-maths/), très bien faite. Et si vous en voulez plus, lisez [le cours sur les ensembles](/cours/misc/mathématiques/ensembles-fonctions/) dont nous avons déjà pioché quelques résultats.
{% endinfo %}

Trouver de tels nombres est compliqué, car pour y penser il faut le décrire et donc en proposer un algorithme... Mais ils existent : nous en verrons un exemple plus tard.

## Calculer avec des nombres

Un programme peut calculer de façon exacte avec des entiers et des rationnels sous la forme d'un couple $(p, q)$ puisqu'ils se décrivent avec un nombre fini de bits.

{% info %}
C'est ce que font par exemple les entiers de python, dont la taille n'est pas limitée, ou le module [`fractions`](https://docs.python.org/fr/3/library/fractions.html).
{% endinfo %}

Si l'on veut traiter des nombres bit à bit, ce qui est le cas de presque tous les calculs, on devra cependant faire une approximation en ne gardant qu'un nombre fixe de bits du développement binaire. Pour un réel $x \geq 0$ de développement binaire $(b\_i)\_{i \geq 1}$, ne garder que les $n$ premiers bits revient à remplacer $x$ par :

<div>
$$
x_n \coloneqq \lfloor x \rfloor + (0.b_1 \dots b_n)_2 = \lfloor x \rfloor + \sum_{i = 1}^{n} \frac{b_i}{2^i}
$$
</div>

qui est un rationnel de dénominateur $2^n$. Les bits suivants valent au total au moins $0$ et strictement moins que $\sum\_{i > n} \frac{1}{2^i} = \frac{1}{2^{n}} \cdot \sum\_{i > 0} \frac{1}{2^i} = \frac{1}{2^{n}}$, puisque le développement ne finit pas par une infinité de $1$. On a donc l'<span id="encadrement-réels"></span>encadrement :

<div>
$$
x_n \leq x < x_n + \frac{1}{2^n}
$$
</div>

Connaître les $n$ premiers bits de $x$ revient à connaître $x$ à $2^{-n}$ près, par défaut.

### Approximation rationnelle

Certains développements binaires infinis, ceux qui se répètent, s'écrivent exactement avec des rationnels.

<span id="suite-périodique"></span>

{% proposition %}
Soit $(b\_i)\_{i \geq 1}$ une suite de bits périodique de période $p \geq 1$, c'est-à-dire telle que $b\_{i + p} = b\_i$ pour tout $i \geq 1$, et soit $m \coloneqq (b\_1 \dots b\_p)\_2$ l'entier écrit par son **motif**. Alors :

<div>
$$
(0.b_1 b_2 b_3 \dots)_2 = \frac{m}{2^p - 1}
$$
</div>
{% endproposition %}
{% details "preuve", "open" %}
On regroupe les bits par blocs de $p$ : la $j$-ème répétition du motif ($j \geq 0$) occupe les bits d'indices $jp + 1$ à $(j+1)p$ et vaut $\sum\_{i = 1}^{p} \frac{b\_i}{2^{jp + i}} = \frac{m}{2^{(j+1)p}}$. On a donc, en sommant la [série géométrique](https://fr.wikipedia.org/wiki/S%C3%A9rie_g%C3%A9om%C3%A9trique) de raison $2^{-p} < 1$ :

<div>
$$
(0.b_1 b_2 \dots)_2 = \sum_{j \geq 0} \sum_{i = 1}^{p} \frac{b_i}{2^{jp + i}} = \sum_{j \geq 0} \frac{m}{2^{(j+1)p}} = \frac{m}{2^p} \cdot \frac{1}{1 - 2^{-p}} = \frac{m}{2^p - 1}
$$
</div>
{% enddetails %}

Par exemple $(0.010101\dots)\_2 = \frac{(01)\_2}{2^2 - 1} = \frac{1}{3}$ et $(0.011011\dots)\_2 = \frac{(011)\_2}{2^3 - 1} = \frac{3}{7}$.

Si la suite ne se répète qu'à partir d'un certain rang, on note $b\_1 \dots b\_{n\_0}$ son **début** et $b\_{n\_0 + 1} \dots b\_{n\_0 + p}$ son motif, $a \coloneqq (b\_1 \dots b\_{n\_0})\_2$ et $m \coloneqq (b\_{n\_0 + 1} \dots b\_{n\_0 + p})\_2$ les entiers qu'ils écrivent en base 2. Le début vaut $\sum\_{i = 1}^{n\_0} \frac{b\_i}{2^i} = \frac{a}{2^{n\_0}}$ et la suite périodique qui le suit est décalée de $n\_0$ bits, ce qui divise sa valeur par $2^{n\_0}$. Un réel positif $x$ dont la partie fractionnaire a un tel développement s'écrit donc :

<div>
$$
x = \underbrace{\lfloor x \rfloor}_{\text{partie entière}} + \underbrace{\frac{a}{2^{n_0}}}_{\text{fraction qui s'arrête}} + \underbrace{\frac{m}{2^{n_0}(2^p - 1)}}_{\text{fraction périodique}}
$$
</div>

C'est un rationnel. La réciproque est également vraie, tout rationnel s'écrit de cette façon :

<span id="rationnel-périodique"></span>

{% proposition %}
Un réel $x \in [0, 1[$ est rationnel si et seulement si son développement binaire est ultimement périodique.
{% endproposition %}
{% details "preuve", "open" %}
On vient de voir qu'un développement ultimement périodique donne un rationnel.

Réciproquement, si $x = \frac{r_0}{q}$ avec $0 \leq r_0 < q$, notons $b\_i$ le bit ajouté et $r\_i$ la valeur de `r`{.language-} à la fin de la $i$-ème itération de [`division-posée-binaire`](#division-posée) appelé avec $r\_0$ et $q$. Le bit $b\_i$ et le reste $r\_i$ ne dépendent que du reste précédent $r\_{i-1}$, qui ne peut prendre que $q$ valeurs : d'après le [principe des tiroirs](/cours/misc/mathématiques/ensembles-fonctions/cardinaux/#principe-tiroirs), il existe donc deux indices $n\_0 < n\_0 + p$ tels que $r\_{n\_0} = r\_{n\_0 + p}$ et, à partir de là, les bits et les restes se répètent avec une période $p$.
{% enddetails %}
{% retenir %}
Les rationnels sont exactement les réels dont le développement binaire de la partie fractionnaire est ultimement périodique. Les irrationnels sont donc bien les réels qui ne s'écrivent pas $\frac{p}{q}$ avec $p$ et $q$ entiers.
{% endretenir %}

Tout rationnel positif $x$ est donc la somme de sa partie entière, d'une fraction qui s'arrête (de dénominateur une puissance de 2) et d'une fraction périodique. On peut ainsi le décrire par un nombre fini de mots binaires plutôt que par sa fraction :

- l'écriture binaire $\operatorname{bin}(\lfloor x \rfloor)$ de sa **partie entière**,
- les $n\_0$ premiers bits $b\_1 \dots b\_{n\_0}$ de sa partie fractionnaire, qui forment le **début** du développement (ce mot peut être vide),
- le **motif** qui se répète ensuite indéfiniment.

Par exemple $\frac{11}{6} = (1.11010101\dots)\_2$ est décrit par la partie entière $1$, le début $1$ et le motif $10$ (de période 2) : on a bien $1 + \frac{1}{2} + \frac{2}{2 \cdot 3} = \frac{11}{6}$.

{% exercice %}
Donnez le développement binaire de $\frac{1}{5}$ et de $\frac{2}{7}$.
{% endexercice %}
{% details "corrigé" %}
Pour $\frac{1}{5}$, les restes successifs sont $1, 2, 4, 3, 1, \dots$ et les bits $0, 0, 1, 1$, d'où $\frac{1}{5} = (0.00110011\dots)\_2$, de période 4.

Pour $\frac{2}{7}$, les restes successifs sont $2, 4, 1, 2, \dots$ et les bits $0, 1, 0$, d'où $\frac{2}{7} = (0.010010\dots)\_2$, de période 3.
{% enddetails %}

{% exercice %}
Quel est le rationnel dont le développement binaire est $(0.1\\,011\\,011\\,011\dots)\_2$ ?
{% endexercice %}
{% details "corrigé" %}
Le début est $1$ et le motif $011$ : $n\_0 = 1$, $a = (1)\_2 = 1$, $p = 3$ et $m = (011)\_2 = 3$. On a donc $x = \frac{1}{2} + \frac{3}{2 \cdot 7} = \frac{5}{7}$.
{% enddetails %}

Deux rationnels différents ont des développements différents et donc des descriptions différentes : on obtient une injection des rationnels positifs dans l'ensemble des triplets de mots binaires. Comme [un triplet de mots peut être encodé par un unique mot](../../définition/#proposition-cartésien) et que [l'ensemble des mots binaires est dénombrable](/cours/misc/mathématiques/ensembles-fonctions/cardinaux/#exercice-mots-dénombrable), on retrouve le fait que les rationnels forment un ensemble [dénombrable](/cours/misc/mathématiques/ensembles-fonctions/cardinaux/#exercice-rationnels).

En revanche, ça s'arrête là : un réel quelconque a un développement binaire qui n'est pas forcément ultimement périodique, et ne peut pas toujours se décrire par un nombre fini de bits.

### Approximations réelles

Ne garder que $n$ bits d'un réel $x$ revient à l'approximer par le rationnel $x\_n$ de partie entière $\lfloor x \rfloor$, de début $b\_1 \dots b\_n$ et de motif $0$.

On peut faire mieux en lui ajoutant un motif ! Si l'on prend pour motif les $p$ bits suivants $b\_{n+1} \dots b\_{n+p}$, le rationnel $x\_{n, p} \coloneqq \lfloor x \rfloor + \frac{(b\_1 \dots b\_n)\_2}{2^n} + \frac{(b\_{n+1} \dots b\_{n+p})\_2}{2^n(2^p - 1)}$ a les mêmes $n + p$ premiers bits que $x$. D'après l'[encadrement](#encadrement-réels), $x$ et $x\_{n, p}$ sont alors tous les deux dans l'intervalle $[x\_{n+p}, x\_{n+p} + 2^{-(n+p)}]$ et on a $|x - x\_{n, p}| \leq 2^{-(n+p)}$ : l'erreur passe de $2^{-n}$ à $2^{-(n+p)}$, mais l'approximation n'est plus forcément par défaut.

Cette méthode permet de traiter de la même façon les rationnels et les réels du point de vue du calcul, selon le nombre de bits que l'on veut garder.

### Notation scientifique et norme IEEE 754

Lorsque les nombres deviennent très grands ou très petits, garder un nombre fixe de bits après la virgule n'est plus adapté : il vaut mieux garder un nombre fixe de bits **significatifs**, ceux qui suivent le premier bit non nul. On utilise alors des approximations écrites en [notation scientifique](https://fr.wikipedia.org/wiki/Notation_scientifique) en base 2. C'est la norme [IEEE 754](https://fr.wikipedia.org/wiki/IEEE_754) des nombres flottants : un réel $x$ non nul s'écrit $x = \pm (1.b\_1 b\_2 \dots)\_2 \cdot 2^e$ avec $e \in \mathbb{Z}$, et un flottant sur 64 bits stocke le signe ($1$ bit), l'exposant $e$ ($11$ bits) et les $52$ premiers bits $b\_1 \dots b\_{52}$ (la **_mantisse_**).

L'[encadrement précédent](#encadrement-réels) donne la précision de cette approximation. En ne gardant que les $52$ premiers bits de $(1.b\_1 b\_2 \dots)\_2$, on obtient un rationnel $y$ tel que $y \leq (1.b\_1 b\_2 \dots)\_2 < y + 2^{-52}$. En multipliant par $2^e$, l'erreur commise sur $|x|$ est strictement inférieure à $2^{e - 52}$ et, comme $|x| \geq 2^e$, l'erreur **relative** est strictement inférieure à $2^{-52} \approx 2.2 \cdot 10^{-16}$ : un flottant donne environ $16$ chiffres significatifs en base 10, quelle que soit la taille du nombre. La norme arrondit en fait au flottant le plus proche plutôt que de tronquer, ce qui divise encore cette erreur par 2.

{% info %}
Par exemple $0.1 = \frac{1}{10}$, dont le développement binaire $(0.000110011\dots)\_2$ est infini, n'est pas un `float`{.language-} : il est arrondi au `float`{.language-} le plus proche, ce qui explique que `0.1 + 0.2 == 0.3`{.language-python} vaut `False`{.language-python} en python.
{% endinfo %}

{% attention %}
Il ne faut pas confondre un réel (non utilisable dans un algorithme puisqu'il possède une infinité de bits), son symbole utilisé en calcul formel et son approximation que l'on utilise dans les calculs. Même pour des réels calculables, les opérations ne se calculent pas bit à bit : pour connaître le premier bit de $(0.0101\dots)\_2 + (0.1010\dots)\_2$, il faut savoir si une retenue finira par arriver de la droite, et tant que les bits lus donnent une somme $(0.11\dots1)\_2$ on ne peut pas conclure.
{% endattention %}
