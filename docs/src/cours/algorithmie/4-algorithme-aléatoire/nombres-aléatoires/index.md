---
layout: layout/post.njk

title: "Algorithmie et aléatoire"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

En informatique la seule quantité que l'on peut manipuler est le bit. Commençons donc par voir comment créer un générateur de bit uniforme `random() → bit`

## Bit aléatoire

{% prerequis %}
[Circuits électroniques](/cours/misc/électronique/)
{% endprerequis %}

On doit utiliser les effet aléatoire du monde extérieur (_ie_. le bruit de phénomènes physiques) comme source d'entropie afin de pouvoir générer soit de 0 soit des 1. Pour cela on utilise les variation aléatoire des régimes transitoires des transistors formant les circuits. Le plus simple de ces montage et celui utilisé dans les processeur intel utilise des inverseurs (des [porte NOT](/cours/misc/électronique/circuits/#NOT)) :

![inverseurs](./inverseurs.png)

Si l'on monte deux inverseurs en parallèle et tête-bêche on possède deux états stables opposés :

![random base](./random-circuit-1.png)

Si à $t<0$ les interrupteurs de la figure ci-dessous sont fermés, les tensions en $A$ et en $B$ valent 0. En $t=0$ on ouvre les interrupteurs ce qui permet aux inverseurs de fonctionner puisqu'on ne fixe plus la tension, le tension en sortie va au bout d'un régime transitoire valoir soit 0 soit 1 :

![instable vers stable](./random-circuit-2.png)

La valeur finale de la sortie dépend des bruits thermiques dans le circuit que l'on considère aléatoires. Si les deux inverseurs sont identique on a donc une probabilité identique d'avoir 0 ou 1 à la fin de ce régime. Dans le schéma précédent $\tau$ vaut de l'ordre de la dizaine de picosecondes. 

Si on veut contrôler ce générateur via une horloge, on peur utiliser ce schéma :

![horloge](./random-horloge.png)

Il ne fonctionne que si le temps de transition est inférieur à l'horloge ce qui est en fait un processus assez lent pour générer un unique bit mais on a pas de processus plus rapide.

## Nombres aléatoires

On suppose donc ici que l'on possède une fonction `random() → bit`{.language-} qui rend 0 ou 1 avec une probabilité 1/2. On considérera pas la suite que cette instruction est élémentaire.  

Utiliser directement le flux de bit aléatoire sortant de notre générateur est malaisé car en pratique on va toujours manipuler les manipuler par paquet de multiple de 8 bits (1 Byte, qui correspond à un emplacement mémoire), le plus souvent 64b (8 bytes) qui est la taille des [registres du processeur](https://fr.wikipedia.org/wiki/Registre_de_processeur). Le problème revient alors à utiliser `random() → bit`{.language-} pour générer des entiers tenant sur un no,bre fixé de bits.

### Puissance de 2

On peut coder $2^p$ entiers sur un tableau $T$ de $p$ bits, de 0 (que des 0) à $2^p-1$ (que des 1) en utilisant la notation binaire (l'entier $\sum_iT[i]\cdot 2^i$ est associé bijectivement à un tableau $T$ de bits). Générer des entiers sur $p$ bits revient donc à créer des entiers positifs plus petit qu'une puissance de 2 donnée et ce, de manière uniforme. C'est ce que permet l'algorithme suivant :

```pseudocode
algorithme uniforme_2p(p: int) → int:
    ref x ← 0
    pour chaque _ de [0 .. p[:   
        x ← 2 * x + random()               # random() → bit : générateur uniforme
    rendre x
```

Il crée clairement un entier de  $[0 .. 2^p[$ en $\Theta(p)$ opérations. En utilisant la notation binaire, on voit que cet entier s'écrit : $\sum\limits_i 2^i * \mathtt{random}()$ et correspond donc à l'utilisation de `random() → bit`{.language-} pour chaque position de son encodage sous la forme d'un `[]bit`{.language-}. La proposition suivante assure ainsi que la sortie est bien un entier uniforme de $[0 .. 2^p[$.

{% note %}
Si $X$ est une variable aléatoire uniforme sur $\\{0, 1\\}$ alors $Y = X_1\times \dots \times X_p$ avec $X_i = X$ est une variable aléatoire uniforme sur $\\{0, 1\\}^p$
{% endnote %}
{% details "preuve", "open" %}

Les $X_i$ étant indépendants, on a :

<div>
$$
\Pr[ Y = x_1\dots x_p] = \prod\limits_i\Pr[X_i = x_i] = \frac{1}{2^p}
$$
</div>

{% enddetails %}

Ces méthodes sont implémentées directement sur le processeur (pour les [x64 d'intel](https://www.intel.com/content/www/us/en/docs/intrinsics-guide/index.html#ig_expand=5627&cats=Random) et pour [les processeurs ARM](https://support.arm.com/documentation/107997/0001/Random-number-generator-support-)) puis utilisées via le [système d'exploitation](https://en.wikipedia.org/wiki//dev/random).

### Entier quelconque

{% lien %}
<https://www.random.org/>
{% endlien %}


L'algorithme précédent se généralise pour trouver un entier dans $[0 .. n[$. L'idée est simple, si l'entier généré est supérieur ou égal à $n$, on recommence :

```pseudocode
algorithme uniforme(n: int) → int:
    ref x ← n
    ref p ← ⌈log_2(n)⌉                         # partie entière supérieure 
    tant que x ≥ n:
        x ← 0
        pour chaque _ de [0 .. p[:   
            x ← 2 * x + random()               # random() → bit : générateur uniforme
    rendre x
```

Prouver qu'il fonctionne, c'est à dire :

1. qu'il va s'arrêter,
2. qu'il produit bien des entiers de $[0 .. n[$ de manière uniforme.
 
va être un peu plus compliqué. Commençons par montrer que la probabilité que l'algorithme s'arrête est 1.

{% note "Proposition" %}
Soit $K_n$ la variable aléatoire qui associe à une exécution de l'algorithme `uniforme(n)`{.language-} le nombre d'entiers générés jusqu'à en générer un strictement inférieur à $n$ (celui-ci compris). On a :

<div>
$$
\Pr[K_n > k] \leq \frac{1}{2^k}
$$
</div>
{% endnote %}
{% details "preuve", "open" %}

À chaque itération de la boucle `tant que`{.language-} on génère, indépendamment des itérations précédentes, un entier $x$ tiré uniformément dans $[0 .. 2^p[$ avec $2^p \geq n$. Il est strictement inférieur à $n$ avec probabilité $\alpha \coloneqq \frac{n}{2^p}$ : $K_n$ est le rang du premier succès d'une suite d'épreuves de Bernoulli de paramètre $\alpha$ mutuellement indépendantes, il suit donc une [loi géométrique](/cours/misc/mathématiques/aléatoire/lois-classiques/#géométrique) $\mathcal{G}(\alpha)$ et :

<div>
$$
\Pr[K_n > k] = (1 - \alpha)^k
$$
</div>

On conclut en remarquant que comme $p = \lceil \log_2(n) \rceil < \log_2(n) + 1$ on a $2^p < 2^{\log_2(n) + 1} = 2n$ et donc $1 - \alpha = 1 - \frac{n}{2^p} \leq \frac{1}{2}$.

{% enddetails  %}

Le résultat précédent s'explique bien puisque si $n = 2^m+1$, on a $p=m+1$ et prêt de la moitié des entiers généré seront strictement plus grand que $n$. Mais la principale conséquence de cet algorithme est que :
 
{% retenir %}
L'algorithme `uniforme(n: int) → int`{.language-} s'arrête presque sûrement (avec une probabilité de 1)
 quelque soit l'entrée $n$ puisque $\lim\limits_{k\to +\infty}\Pr[K_n > k] = 0$.
{% endretenir %}

On peut maintenant démontrer sa véracité :

{% note "Proposition" %}
Si `random() → int`{.language-} est un générateur uniforme de bit, alors l'algorithme `uniforme(n: int) → int`{.language-} rend un entier uniforme entre 0 et $n-1$

{% endnote %}
{% details "preuve", "open" %}

Toutes les sorties sont resté un nombre fini de fois dans la boucle `tant que`{.language-} de l'algorithme. On en déduit que la probabilité $\Pr[\mathtt{uniforme}(n) = m]$ que le nombre final soit égale à $0\leq m < n$ vaut :

<div>
$$
\begin{array}{lclr}
Pr[\mathtt{uniforme}(n) = m] &=& \lim\limits_{k\to +\infty} \Pr[K_n \leq k]\cdot \Pr[(x = m) \mid (x < n)]\\
&=&  \lim\limits_{k\to +\infty} \Pr[K_n \leq k]\cdot \frac{\Pr[x = m, x < n]}{\Pr[x < n]}\\
&=& \lim\limits_{k\to +\infty} (\frac{1}{n} \cdot (1-\beta^k)) \\
&=& \frac{1}{n}& \text{puisque }\beta <1\\
\end{array}
$$
</div>

{% enddetails %}


Mais s'arrêter tout le temps (en probabilité) ne veut pas dire borné. En effet, la complexité de l'algorithme est clairement en $\Theta(k \cdot \log_2(n))$ avec $k$ le nombre d'itération dans la boucle `tant que`{.language-} et si $n$ n'est pas une puissance de 2 alors si `random()`{.language-} rend 1 pour les $K$ premiers appels (la probabilité qu'une suite commence par $K$ 1 vaut $1/2^K$) l'algorithme sera en $\Omega(K)$. Comme $K$ peut être aussi grand que l'on veut, sa complexité n'est bornée que lorsque $n$ vaut une puissance de 2. 

En revanche on peut calculer sa complexité en moyenne et elle est faible :

{% note "Proposition" %}
Le nombre moyen d'itérations de la boucle `tant que`{.language-} dans l'algorithme `uniforme(n)`{.language-} vérifie :

<div>
$$
\mathbb{E}[K_n] \leq 2
$$
</div>
{% endnote %}
{% details "preuve", "open" %}
L'espérance d'une [loi géométrique](/cours/misc/mathématiques/aléatoire/lois-classiques/#géométrique) $\mathcal{G}(\alpha)$ vaut $\frac{1}{\alpha}$, donc $\mathbb{E}[K_n] = \frac{2^p}{n} \leq 2$ puisque $2^p < 2n$.
{% enddetails %}

Ce qui donne :

{% note "Proposition" %}
Le complexité en moyenne de l'algorithme `uniforme(n)`{.language-} vaut :

<div>
$$
C(n) = \Theta(\log_2(n))
$$
</div>
{% endnote %}
{% details "preuve", "open" %}

On a $C(n) = \theta(\mathbb{E}[K_n] \log_2(n))$ et $\mathbb{E}[K_n] < 2$.

{% enddetails  %}

Pour obtenir un algorithme borné, on peut se contenter d'une approximation (mais cela ne va pas aller sans mal).

## Approximation bornée

La façon la plus simple de trouver un entier entre $[0 .. n[$ à partir d'un entier dans $[0 .. 2^p[$ avec $n < 2^p$ est d'utiliser le modulo :

```pseudocode
algorithme uniforme_approché(n: int, p: int) → int:
    ref x ← uniforme_2p(p)
    rendre x mod n
```

Il est clair que la complexité de l'algorithme `uniforme_2p(p: int) → int`{.language-} est $\Theta(p)$ et il rend clairement des entiers $x$ avec comme probabilité :

- $\frac{(2^p \operatorname{/\\!/} n) + 1}{2^p}$ pour $x \leq 2^p \bmod n$
- $\frac{2^p \operatorname{/\\!/} n}{2^p}$ pour $x > 2^p \bmod n$

{% retenir %}
Si $X_{n, p}$ est la variable aléatoire associée aux retours de l'algorithme `uniforme_approché(n: int, p: int) → int`{.language-}, alors :
<div>
$$
\vert \Pr[X_{n, p} = a] - \Pr[X_{n, p} = b] \vert \leq \frac{1}{2^p}
$$
</div>

{% endretenir %}

Il est donc d'autant plus précis que $p$ est grand devant $\log_2(n)$. Pour des valeurs de $n$ et de $\log_2(n)$ proches, la différence entre les 2 probabilité va être grande en proportion jusqu'à un facteur 2. Par exemple si $p = \lceil \log_2(n)\rceil$ et $2^p \bmod n = n/2$, alors $\Pr[X \leq\frac{n}{2}] = \frac{2}{3}$ et $\Pr[X >\frac{n}{2}] = \frac{1}{3}$. Pour que notre algorithme soit utilisable il est ainsi important que $n$ soit petit devant $2^p$, ce qui augmente d'autant sa complexité puisqu'il faut générer $p$ bits aléatoires.

Cette complexité en $\Theta(p)$ est donc plus grande que la complexité en moyenne $\Theta(\ln(n))$ de l'algorithme exact... Cela ne vaut donc presque jamais le coup de l'utiliser puisque les cas où le nombre d'opération de l'algorithme exact va être supérieure à notre algorithme est de probabilité tres faible.

Enfin, ce qui prend du temps c'est la génération aléatoire des bits car elle dépend de phénomènes physique dont les constantes de temps sont souvent supérieures à l'horloge interne de l'ordinateur. Donc utiliser notre méthode, qu'elle soit exacte ou approchée à chaque fois que l'on veut un nombre aléatoire serait bien trop coûteuse, il faut ruser et ne générer que très peu d'entiers réellement aléatoires.

## Complexité et aléatoire

Terminons cette partie en démontrant proprement ce que l'on a vu avec l'algorithme `uniforme(n: int) → int`{.language-} : un algorithme utilisant des bits aléatoires pour générer des entiers uniformément répartis ne peut être borné que dans le cas particulier des puissances de 2.

On considère dans toute cette partie un algorithme $A()$ sans paramètre dont la seule source d'aléatoire est `random() → bit`{.language-}. Son exécution ne dépend que de la suite des bits rendus par les appels successifs à `random()`{.language-}.

{% proposition %}
Si un algorithme $A()$ utilise toujours au plus $k$ fois `random() → bit`{.language-} et renvoie une valeur uniforme sur $[0 .. n[$ alors $n$ est une puissance de 2.
{% endproposition %}
{% details "preuve", "open" %}

On peut toujours compléter jusqu'à exactement $k$ appels : les appels surnuméraires ne sont pas lus et ne changent pas la sortie. Tout se passe alors comme si on avait un algorithme $A'(x_1, \dots, x_k)$ déterministe prenant en paramètre les $k$ bits rendus par les appels successifs à `random()`{.language-}, et $A() = A'(X_1, \dots, X_k)$ avec $X_1, \dots, X_k$ des variables aléatoires indépendantes et uniformes sur $\\{0, 1\\}$. Chacune des $2^k$ suites de $k$ bits étant de probabilité $\frac{1}{2^k}$, on a pour tout $0 \leq x < n$ :

<div>
$$
\frac{1}{n} = \Pr[A() = x] = \Pr[A'(X_1, \dots, X_k) = x] = \frac{|A'^{-1}(x)|}{2^k}
$$
</div>

où $A'^{-1}(x)$ est l'ensemble des suites de $k$ bits pour lesquelles $A'$ rend $x$. On a donc $2^k = n \cdot |A'^{-1}(x)|$ : l'entier $n$ divise $2^k$, c'est une puissance de 2.

{% enddetails %}

Si $n$ n'est pas une puissance de 2, un algorithme rendant un entier uniforme de $[0 .. n[$ ne peut donc pas être borné : pour tout entier $k$, il existe des exécutions, de probabilité non nulle, qui appellent `random()`{.language-} plus de $k$ fois. Cela ne l'empêche pas de s'arrêter presque sûrement, comme `uniforme(n: int) → int`{.language-}. En revanche, il existe forcément une suite de bits pour laquelle il ne s'arrête jamais. Ceci se démontre :

{% proposition %}
Un algorithme $A()$ dont la seule source d'aléatoire est `random() → bit`{.language-} est de complexité bornée si et seulement s'il s'arrête pour toute suite infinie $(b\_i)\_{i \geq 1}$ de bits, le $i$-ème appel à `random()`{.language-} rendant $b\_i$.
{% endproposition %}
{% details "preuve", "open" %}

Si $A()$ effectue toujours au plus $K$ instructions, il s'arrête pour toute suite de bits.

Réciproquement, supposons que $A()$ s'arrête pour toute suite infinie de bits. Disons qu'une suite finie de bits $\omega_1 \dots \omega_m$ est **_ouverte_** si l'exécution de $A()$ dont les $m$ premiers appels à `random()`{.language-} rendent $\omega_1, \dots, \omega_m$ effectue au moins $m+1$ appels à `random()`{.language-}. Tout préfixe d'une suite ouverte est ouvert.

Supposons par l'absurde qu'il existe des suites ouvertes de toutes les longueurs : il y en a alors une infinité. On construit par récurrence des bits $b\_1, b\_2, \dots$ tels que, pour tout $m \geq 0$, une infinité de suites ouvertes commencent par $b\_1 \dots b\_m$ :

- c'est vrai pour $m = 0$,
- si une infinité de suites ouvertes commencent par $b\_1 \dots b\_m$, toutes sauf peut-être $b\_1 \dots b\_m$ elle-même commencent par $b\_1 \dots b\_m 0$ ou par $b\_1 \dots b\_m 1$ : l'un des deux préfixes est commun à une infinité d'entre elles et on choisit $b\_{m+1}$ en conséquence.

Chaque $b\_1 \dots b\_m$ est préfixe d'une suite ouverte, donc ouvert : pour la suite infinie $(b\_i)\_{i \geq 1}$, l'algorithme appelle `random()`{.language-} une infinité de fois et ne s'arrête pas, ce qui est impossible.

Il existe donc une longueur $m$ sans suite ouverte : toutes les exécutions de $A()$ appellent au plus $m$ fois `random()`{.language-}. Une exécution ne dépend alors que des $m$ premiers bits et il y a au plus $2^m$ exécutions différentes, chacune finie puisque $A()$ s'arrête pour toute suite de bits : le nombre d'instructions effectuées est borné par le maximum de leurs longueurs.

{% enddetails %}

Par exemple si $n$ n'est pas une puissance de 2, l'algorithme `uniforme(n: int) → int`{.language-} ne s'arrête pas pour la suite ne contenant que des 1 : chaque entier généré vaut $2^p - 1 \geq n$. Cette suite est de probabilité nulle, ce qui ne contredit pas le fait qu'il s'arrête presque sûrement.

{% retenir %}
Si $n$ n'est pas une puissance de 2, tout algorithme rendant un entier uniforme de $[0 .. n[$ à partir de `random() → bit`{.language-} est de complexité non bornée : il existe des suites de bits aléatoires pour lesquelles il ne s'arrête pas.
{% endretenir %}
