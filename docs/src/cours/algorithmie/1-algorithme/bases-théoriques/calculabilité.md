---
layout: layout/post.njk
title: Calculabilité

eleventyNavigation:
    prerequis:
        - "/cours/misc/fonctions-ensembles/"
        - "/cours/misc/récurrence/"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

On va s'intéresser ici à deux types de choses que peut (ou ne peut pas) calculer un algorithme : des fonctions et des nombres. Cette introduction à ce que l'on appelle [calculabilité](https://fr.wikipedia.org/wiki/Th%C3%A9orie_de_la_calculabilit%C3%A9) en informatique théorique doit vous permettre de comprendre qu'un algorithme ne peut pas tout faire.

{% lien %}

Vous pouvez [consulter ce lien](https://perso.ens-lyon.fr/pierre.lescanne/PUBLICATIONS/calculabilite.pdf) sur l'émergence en mathématiques de la notion de calculabilité.
{% endlien %}

## Algorithmes et nombres

{% definition "Réel calculable" %}
Un réel $x$ est **_calculable_** s'il existe un algorithme $A$ tel que :

- $A(0)$ rend la partie entière de $x$
- $A(i)$ rend la $i$-ème décimale de $x$, pour tout $i > 0$

{% enddefinition %}

### Nombres entiers et rationnels

On a donc immédiatement :

{% note "**Proposition**" %}
Tous les entiers sont calculables.
{% endnote %}
{% details "preuve", "open" %}
```text
Nom : Entier-e
Entrée :
    n : un entier
Programme :
    si n vaut 0:
        rendre e
    sinon:
        rendre 0
```

C'est bien un algorithme puisque :

- sa description est finie pour tout e
- son temps d'exécution est fini pour tout n

{% enddetails %}

Ce résultat s'étend trivialement :

{% note "**Proposition**" %}
Tous les rationnels sont calculables.
{% endnote %}
{% details "preuve", "open" %}

Il suffit d'utiliser [l'algorithme de la division de deux entiers décimaux](https://fr.wikipedia.org/wiki/Division#Algorithmes_de_la_division_de_nombres_d%C3%A9cimaux) appris en primaire.

{% enddetails %}

En revanche, ça s'arrête là. 

### Nombres réels

Tous les réels ne sont pas calculables. Ceci est dû au résultat suivant :

<span id="diagonale-cantor"></span>
{% note "**Théorème**" %}
Il existe strictement plus de nombres réels dans l'intervalle $[0, 1]$ que de nombres entiers strictement positifs.
{% endnote %}
{% details "preuve", "open" %}
On doit cette preuve magnifique au mathématicien allemand [Georg Cantor](https://fr.wikipedia.org/wiki/Georg_Cantor). Elle est basée sur l'argument s'appelant [diagonale de Cantor](https://fr.wikipedia.org/wiki/Argument_de_la_diagonale_de_Cantor#La_non-d%C3%A9nombrabilit%C3%A9_des_r%C3%A9els).

On commence en remarquant que l'on peut associer à tout entier $i > 0$ le réel $1/i$ de $[0, 1]$, ce qui démontre qu'il y a au moins autant de réels dans $[0, 1]$ que de nombres entiers.

On suppose ensuite qu'il existe une injection $f: [0, 1] \rightarrow \mathbb{N}$ entre les réels de l'intervalle $[0, 1]$ et les entiers. On peut alors classer tous les réels avec leurs valeurs selon $f$ :

- on appelle $r_1$ le 1er réel, c'est-à-dire celui tel que $f(r_1) \leq f(x)$, quel que soit $x \in [0, 1]$
- on appelle $r_2$ le second réel, c'est-à-dire celui tel que $f(r_2) \leq f(x)$ pour tout $x \in [0, 1] \backslash \\{ r_1 \\}$
- ...
- on appelle $r_i$ le $i$ème réel : $f(r_i) \leq f(x)$ pour tout $x \in [0, 1] \backslash \\{ r_1, \dots, r_{i-1} \\}$
- ...

Chaque réel pouvant s'écrire sous sa représentation décimale (par exemple $0.1034842$), on construit le nombre réel $r$ de $[0, 1]$ tel que son $i$ème chiffre après la virgule soit :

- $1$ si le $i$ème chiffre après la virgule de $r_i$ est différent de $1$
- $2$ si le $i$ème chiffre après la virgule de $r_i$ est $1$

Le nombre $r$ est bien dans $[0, 1]$ mais il ne peut pas être $r_i$ quel que soit $i$ ! Il y a une contradiction (comme notre nombre ne finit ni par 9 ni par 0 il a [un unique développement décimal](https://fr.wikipedia.org/wiki/D%C3%A9veloppement_d%C3%A9cimal#Cas_des_nombres_r%C3%A9els) et apparaît donc forcément dans notre liste). Notre hypothèse est fausse : il ne peut exister d'injection entre les réels de l'intervalle $[0, 1]$ et les entiers.

Il y a donc strictement plus de réels dans $[0, 1]$ que d'entiers.

{% enddetails %}

Qui permet de déduire immédiatement que :

{% note "**Proposition**" %}

Il existe des réels non calculables.

{% endnote %}
{% details "preuve", "open" %}
On a vu [qu'il existait au plus un nombre dénombrable de programmes](../définition/#proposition-nb-dénombrable-algorithmes), donc au plus autant de programmes que de nombres entiers. Il ne peut y avoir d'injection associant à chaque réel son algorithme.
{% enddetails %}



Le fait qu'il y ait des infinis plus ou moins gros est un résultat que l'on doit à Cantor et qui est très profond. On note communément $\aleph_0$ le nombre d'entiers qui est strictement plus petit que le nombre de réels, noté $2^{\aleph_0}$. Cantor s'est alors posé la question : y a-t-il un infini strictement entre $\aleph_0$ et $2^{\aleph_0}$ ? C'est l'[hypothèse du continu](https://fr.wikipedia.org/wiki/Hypoth%C3%A8se_du_continu) et la réponse est surprenante : Gödel (1938) puis Cohen (1963) ont montré qu'on ne peut ni la démontrer ni la réfuter avec les axiomes usuels des mathématiques.

{% info %}
Pour une introduction en douceur sur ces sujets, consulter [cette émission d'Arte](https://www.arte.tv/fr/videos/097454-005-A/voyages-au-pays-des-maths/), très bien faite.
{% endinfo %}

Trouver de tels nombres est compliqué, car pour y penser il faut le décrire et donc en proposer un algorithme... Mais... ils existent (nous en verrons un plus tard). Attention, ce n'est pas parce qu'un réel a un nombre infini de décimales qu'il n'est pas calculable. Par exemple tous les réels qui sont des limites de suites elles-mêmes calculables :

{% note "**Proposition**" %}
Soit $(u_n)_{n \geq 1}$ une suite réelle.

Si :

- $\lim_{n\rightarrow +\infty}u_n = x$
- il existe deux algorithmes $A$ et $B$ tels que :
  - $A(n)$ rende la partie entière de $u_n$
  - $B(n)$ rende les $n$ premières décimales de $u_n$
- il existe un algorithme $C$ tel que $C(i)$ rende un entier $N_i$ pour lequel $\mid x - u_n\mid < 10^{-i}$ pour tout $n > N_i$ (on connaît algorithmiquement la vitesse de convergence)

Alors le réel $x$ est calculable.

{% endnote %}
{% details "preuve", "open" %}

Pour tout $i> 0$, l'algorithme $C$ nous donne $N_i$ tel que $\mid x - u_n\mid < 10^{-i}$ pour tout $n > N_i$. Si l'on veut calculer la $i$-ème décimale de $x$, il suffit de calculer $u_{\max(i, N_{i}) + 1}$ avec $A$ et $B$ et de prendre sa $i$-ème décimale (au cas près où les décimales suivantes de $u_n$ sont toutes des 9 ou des 0 : il faut alors aller un peu plus loin dans la suite pour lever l'ambiguïté).

{% enddetails %}

La proposition ci-dessus permet de montrer que la plupart des réels connus sont calculables. Par exemple $\pi$ puisqu'il est la limite de [la série de Leibniz de $\pi$](https://fr.wikipedia.org/wiki/Formule_de_Leibniz#S%C3%A9rie_altern%C3%A9e) (au XVIIe siècle), dont on sait borner l'erreur : $\mid \pi - 4\sum_{k=0}^{n}\frac{(-1)^k}{2k+1} \mid \leq \frac{4}{2n+3}$.

{% info %}
On sait que $\pi$ est calculable depuis bien plus longtemps que ça. [Archimède](https://fr.wikipedia.org/wiki/Archim%C3%A8de) en donnait une méthode d'approximation au IIIe siècle avant notre ère et le mathématicien chinois [刘徽](https://fr.wikipedia.org/wiki/Liu_Hui) en [proposait un algorithme](https://fr.wikipedia.org/wiki/Algorithme_de_Liu_Hui_pour_%CF%80) au IIIe siècle.

{% endinfo %}

**Attention cependant**, il faut que **le même algorithme** soit utilisé pour chaque élément de la suite **et** que l'on sache calculer la vitesse de convergence (l'algorithme $C$). Sans cette dernière condition, le réel obtenu n'est pas forcément calculable, c'est le cas des [suites de Specker](https://fr.wikipedia.org/wiki/Suite_de_Specker) par exemple : ce sont des suites croissantes et bornées de rationnels calculables dont la limite n'est pas calculable.

{% lien %}

[Page Wikipédia sur les nombres réels calculables](https://fr.wikipedia.org/wiki/Nombre_r%C3%A9el_calculable).
{% endlien %}

En conclusion :

{% retenir %}
La quasi-totalité des nombres réels utilisés en mathématiques en tant que tels ($\pi$, $e$, etc.) ou comme résultat de fonctions sont calculables : il existe un algorithme prenant un entier $i$ en paramètre et qui rend sa $i$ème décimale.
{% endretenir %}
{% info %}
Attention cependant à ne pas confondre le réel en tant que tel (non utilisable dans un algorithme puisqu'il possède une infinité de décimales), son symbole utilisé en calcul formel et son approximation que l'on peut utiliser dans les calculs.
{% endinfo %}

## Algorithmes et fonctions

On a vu qu'un algorithme et tout ce qu'il manipulait pouvait être considéré comme une suite finie de 0 et de 1. On en déduit immédiatement la proposition suivante :

<span id="algorithme-fonction"></span>

{% note "**Proposition**" %}
Un algorithme est une fonction :

<div>
$$
f: \{0, 1\}^\star \rightarrow \{0, 1\}^\star
$$
</div>

Où $\\{0, 1\\}^\star$ est l'ensemble des suites finies de $0$ et de $1$.
{% endnote %}

Comme une suite finie de 0 et de 1 est une écriture binaire d'un entier positif on a aussi :

<span id="algorithme-fonction-N"></span>
{% note "**Proposition**" %}
Un algorithme est une fonction :

<div>
$$
f: \mathbb{N} \rightarrow \mathbb{N}
$$
</div>

{% endnote %}

Par exemple la fonction identité est un algorithme :

```text
Nom : identité
Entrées :
    n : un entier
Programme :
    rendre n
```

De même, je vous laisse reprendre vos cours de primaire pour le faire, les fonctions $f(n) = 42 \cdot n$ ou encore $f(n) = 2 \cdot n$ sont des algorithmes. On dit que ces fonctions sont **_calculables_** :

{% definition "Fonction calculable" %}
Une fonction $f: \mathbb{N} \rightarrow \mathbb{N}$ est **_calculable_** s'il existe un algorithme qui permet de la calculer.

{% enddefinition %}

Montrons tout de suite que cette notion a un sens, c'est-à-dire que l'ensemble des fonctions calculables est strictement inclus dans l'ensemble des fonctions de $\mathbb{N}$ dans $\mathbb{N}$ :

{% note "**Proposition**" %}
Il y a strictement plus de fonctions $f: \mathbb{N} \rightarrow \mathbb{N}$ que de nombres entiers.

{% endnote %}
{% details "preuve", "open" %}
La preuve est identique à celle du [Théorème montrant qu'il y a strictement plus de réels que d'entiers](./#diagonale-cantor).

Comme les fonctions $\widetilde{k}: \mathbb{N} \rightarrow \mathbb{N}$ définies telles que $\widetilde{k}(x) = k$ pour tout $x$ sont deux à deux différentes lorsque $k$ parcourt $\mathbb{N}$, on en déduit qu'il existe au moins autant de fonctions $f: \mathbb{N} \rightarrow \mathbb{N}$ que d'entiers.
On suppose alors qu'il y en a autant, donc qu'il existe une bijection entre les fonctions $f: \mathbb{N} \rightarrow \mathbb{N}$ et les nombres entiers.

On peut alors numéroter chaque fonction $f_0$, $f_1$, $\dots$, $f_n$, $\dots$ Cet ordre nous permet de construire la fonction $g: \mathbb{N} \rightarrow \mathbb{N}$ telle que $g(i) = f_i(i) + 1$ pour tout $i \in \mathbb{N}$. Mais ceci est impossible puisque $g \neq f_i$ pour tout $i$ ($g(i) \neq f_i(i)$ par définition de $g$) : il existe strictement plus de fonctions $f: \mathbb{N} \rightarrow \mathbb{N}$ que d'entiers.

{% enddetails %}

Comme il existe [autant d'algorithmes que de nombres entiers](../définition/#proposition-nb-dénombrable-algorithmes) :

{% retenir %}
Il existe des fonctions $f: \mathbb{N} \rightarrow \mathbb{N}$ intraduisibles par un algorithme.
{% endretenir %}

### Exemple de fonction calculable

La plupart des fonctions connues sont calculables. Prenons la plus connue d'entre elles, la fonction $\operatorname{pgcd}(a, b)$ d'Euclide qui rend le plus grand commun diviseur de deux entiers positifs $a$ et $b$.

<span id="algorithme-euclide"></span>

Euclide (environ -300) décrit son algorithme permettant de calculer le plus grand commun diviseur ($\operatorname{pgcd}$) de deux nombres ainsi :

```text
- le pgcd de deux entiers identiques est cet entier,
- le pgcd de deux entiers différents est inchangé si on remplace le plus grand d'entre eux par leur différence.
```

{% exercice %}
Montrez que l'algorithme d'Euclide trouve bien le $\operatorname{pgcd}$ de deux entiers.
{% endexercice %}
{% details "corrigé" %}
Soit $k$ le $\operatorname{pgcd}$ de $a$ et $b$ : $k$ est le plus grand entier tel que $a = k \cdot a'$ et $b = k \cdot b'$ avec $a'$ et $b'$ entiers.

Si $a = b$ on a bien $k = a = b$ et si $a > b$ on a :

<div>
$$
\begin{cases}
a - b = \operatorname{pgcd}(a, b) \cdot(a' - b') > 0\\
b = \operatorname{pgcd}(a, b) \cdot b' > 0\\
\end{cases}
$$
</div>

Ce qui prouve que $\operatorname{pgcd}(a, b) \leq \operatorname{pgcd}(a-b, b)$. Réciproquement :

<div>
$$
\begin{cases}
a = \operatorname{pgcd}(a-b, b) \cdot c + b = \operatorname{pgcd}(a-b, b) \cdot (c + b'')\\
b = \operatorname{pgcd}(a-b, b) \cdot b''\\
\end{cases}
$$
</div>

Donc $\operatorname{pgcd}(a-b, b) \leq \operatorname{pgcd}(a, b)$ ce qui conclut la preuve.

{% enddetails %}

{% exercice %}
Montrer que l'algorithme d'Euclide peut s'écrire sous la forme d'une équation récurrente ayant un nombre fini d'étapes.
{% endexercice %}
{% details "corrigé" %}

<div>
$$
\begin{equation}
  \operatorname{pgcd}(a, b) =
  \begin{cases}
    \max(a, b) & \text{si $\min(a, b) = 0$}\\
    \operatorname{pgcd}(\max(a, b) - \min(a, b), \min(a, b)) & \text{sinon}.
  \end{cases}
\end{equation}
$$
</div>

Si $a$ et $b$ sont deux entiers positifs et tels que $\min(a, b) > 0$ alors : $\max(\max(a, b) - \min(a, b), \min(a, b)) < \max(a, b)$. Le maximum des deux paramètres est un entier positif qui décroît strictement à chaque récursion : il arrivera donc forcément un moment où $\min(a, b) = 0$.

{% enddetails %}

Un cas d'usage classique est une fonction qui admet [un développement en séries entières](https://fr.wikipedia.org/wiki/Formulaire_de_d%C3%A9veloppements_en_s%C3%A9ries) comme quasi toutes les fonctions mathématiques usuelles (comme $x \mapsto \cos(x)$, $x \mapsto \sin(x)$, $x \mapsto \sqrt{x}$, etc.) :

{% retenir %}

Si vous pensez à une fonction il y a toutes les chances qu'elle soit calculable.

{% endretenir %}

### Cas limites

Il existe tout un tas de cas limites rigolos. Nous allons en voir deux.

#### Fonctions calculables sans algorithme connu

Il existe aussi des fonctions que l'on sait calculables mais dont on ne connaît pas l'algorithme pour les calculer. Par exemple :

```text
Nom : 5-consécutifs
Entrées :
    n : un entier
Programme :
    s'il existe n "5" consécutifs dans les décimales de π:
        rendre 1
    sinon:
        rendre 0
```

Le texte ci-dessus n'est **pas** un programme car le "il existe" n'est pas une opération élémentaire que je peux effectuer de tête. De plus, sans connaissance a priori, je suis obligé de tester toutes les décimales de $\pi$ pour répondre à la question du "il existe", ce qui fait que s'il n'existe pas n "5" successifs, le programme ne s'arrêtera pas.

Mais en vrai, le texte ci-dessus peut se réécrire de deux façons.

Soit il existe n "5" consécutifs dans les décimales de $\pi$ quel que soit $n$ (ce qui est par exemple le cas si $\pi$ est [un nombre univers](https://fr.wikipedia.org/wiki/Nombre_univers), c'est-à-dire si toute suite finie de chiffres apparaît dans ses décimales) et alors le programme devient l'algorithme ci-dessous :

```text
Nom : 5-consécutifs
Entrées :
    n : un entier
Programme :
    rendre 1
```

Soit il existe au plus N "5" consécutifs dans les décimales de $\pi$ (avec N maximum) et le programme devient :

```text
Nom : 5-consécutifs
Entrées :
    n : un entier
Programme :
    si n < N + 1:
        rendre 1
    sinon:
        rendre 0
```

Dans les deux cas, c'est un algorithme. Le problème est que l'on ne sait pas dans quel cas on est (on ne sait par exemple pas si $\pi$ est [un nombre univers](https://fr.wikipedia.org/wiki/Nombre_univers)) et, dans le second cas, on ne connaît pas N : on ne sait pas quel algorithme est le bon.

{% retenir %}
Savoir qu'on peut créer un algorithme pour calculer une fonction ne signifie pas que c'est facile de le faire. Il faut souvent avoir des connaissances annexes, hors algorithmie, sur le problème à résoudre pour le faire.
{% endretenir %}

#### Fonction écran de fumée

{% lien %}
[Textbook Examples of Recursion, D. Knuth](https://arxiv.org/pdf/cs/9301113)
{% endlien %}

<span id="fonction-Takeuchi"></span>

La [fonction de Takeuchi](https://fr.wikipedia.org/wiki/Fonction_de_Takeuchi) est surprenante, bien malin qui sait ce qu'elle fait juste en la regardant.

{% definition "Fonction de Takeuchi" %}

La [fonction de Takeuchi](https://fr.wikipedia.org/wiki/Fonction_de_Takeuchi) est définie pour tous entiers relatifs $x$, $y$ et $z$ tels que :

<div>
$$
\tau(x, y, z) = \left\{
    \begin{array}{ll}
         y & \mbox{si } x \leq y\\
        \tau(\tau(x-1, y, z), \tau(y-1, z, x), \tau(z-1, x, y)) & \mbox{sinon.}
    \end{array}
\right.
$$
</div>
{% enddefinition %}

Pour prouver que cette fonction est calculable il faut montrer deux choses :

1. la véracité de la définition
2. que le nombre de récursions n'est pas infini

La proposition suivante le montre. Sa démonstration n'est pas triviale mais est accessible si vous connaissez bien le principe de la [preuve par récurrence](/cours/misc/récurrence/). Outre la démonstration, elle montre que ses valeurs sont toutes évidentes, mais bien malin qui aurait pu le deviner !

{% note "**Proposition**" %}

La fonction $\tau(x, y, z)$ de Takeuchi est bien définie pour tous triplets d'entiers relatifs et sa valeur vaut :

<div>
$$
\tau(x, y, z) = \left\{
    \begin{array}{ll}
        y & \mbox{si } x \leq y\\
        z & \mbox{si } x > y \mbox{ et } y \leq z\\
        x & \mbox{si } x > y \mbox{ et } y > z\\
    \end{array}
\right.
$$
</div>
{% endnote %}
{% details "preuve", "open" %}

On ne peut pas faire ici une simple récurrence sur $x+y+z$ : les trois appels internes $\tau(x-1, y, z)$, $\tau(y-1, z, x)$ et $\tau(z-1, x, y)$ ont bien une somme de paramètres plus petite, mais pas forcément l'appel externe. Par exemple le calcul de $\tau(5, 1, 0)$ nécessite celui de $\tau(4, 0, 5)$, dont la somme des paramètres est plus grande.

Si $x\leq y$ l'algorithme renvoie $y$ en une seule étape sans appel récursif. On se concentre donc sur $x > y$. On associe au triplet $(x, y, z)$ le triplet d'entiers :

<div>
$$
\mu(x, y, z) = (\max(x, y, z) - \min(x, y, z), t, x - y) \text{ avec } t = 
\begin{cases}
1 & \text{si } y > z\\ 
0 & \text{sinon}
\end{cases}
$$
</div>

Que l'on peut ranger par [ordre lexicographique](/cours/misc/récurrence/#ordre-lexicographique). En effet, il n'existe qu'un nombre fini de triplets $\mu(x, y, z)$ ayant comme premier nombre $k$ puisque $t\in \\{0, 1\\}$ et $-k\leq x-y \leq k$ (il y a en revanche un nombre infini de triplets $(x, y, z)$ tels que $\mu(x, y, z)[0] = k$ mais ça on s'en fiche).

On montre alors par [récurrence sur l'ordre lexicographique](/cours/misc/récurrence/#récurrence-bien-fondée) des $\mu(x, y, z)$ que la fonction $\tau(x, y, z)$ a un nombre fini de récursions et vaut les valeurs annoncées.

Pour $\mu(x, y, z) = (0, 0, 0)$ on a $x = y$ et dans ce cas $\tau(x, y, z) = y$ sans récursion.

On suppose maintenant la propriété vraie pour tous les triplets $(x, y, z)$ tels que $\mu(x, y, z) \leq (a, b, c)$. Soit alors un triplet $(x, y, z)$ tel que $\mu(x, y, z)$ soit le successeur de $(a, b, c)$ dans l'ordre lexicographique. Ce successeur vaut :

- $(a, b, c + 1)$ si $c < a$. 
- $(a, 1, -a)$ si $c = a$ et $b=0$ : on a $x\leq y$ et $\tau(x, y, z) = y$ 
- $(a+1, 0, -(a+1))$ si $c = a$ et $b=1$ : on a $x\leq y$ et $\tau(x, y, z) = y$ 

Le seul cas d'intérêt est donc $(a, b, c + 1)$ et $0\leq c$ (si $c< 0$ $x\leq y$ et $\tau(x, y, z) = y$), qui se sépare encore en deux sous-cas selon la valeur de $b$:

1. $b = 0$, c'est-à-dire $y \leq z$  (et $x > y$ puisque $0\leq c$)
2. $b = 1$, c'est-à-dire $y > z$ (et $x > y$ puisque $0\leq c$)

On note $r_1 = \tau(x-1, y, z)$, $r_2 = \tau(y-1, z, x)$ et $r_3 = \tau(z-1, x, y)$ les trois appels internes. On a alors $\tau(x, y, z) = \tau(r_1, r_2, r_3)$.

Cas 1 ($y \leq z$ et $x > y$) :

- $r_2 = z$ sans récursion puisque $y - 1 < z$.
- si $x - 1 \leq y$, $r_1 = y$ sans récursion. Sinon $x-1 > y$ et $y \leq z$, et $\mu(x-1, y, z) = (\max(x-1, z) - y, 0, x - 1 - y)$ est strictement plus petit que $\mu(x, y, z) = (a, 0, x-y)$ : par hypothèse de récurrence, le calcul est fini et $r_1 = z$.
- si $z - 1 \leq x$, $r_3 = x$ sans récursion. Sinon $z - 1 > x > y$, donc $z$ est le maximum de $x$, $y$ et $z$ et l'écart de $(z-1, x, y)$ vaut $z - 1 - y < z - y = a$ : par hypothèse de récurrence, le calcul est fini (et $r_3 = z - 1$).
- comme $r_1 \leq z = r_2$, l'appel externe $\tau(r_1, r_2, r_3)$ vaut $z$ sans récursion.

Cas 2 ($x > y > z$) :

- $r_3 = x$ sans récursion puisque $z - 1 < x$.
- si $x - 1 = y$, $r_1 = y$ sans récursion. Sinon $x - 1 > y > z$ et l'écart de $(x-1, y, z)$ vaut $x - 1 - z < a$ : par hypothèse de récurrence, le calcul est fini et $r_1 = x - 1$.
- si $y - 1 = z$, $r_2 = z$ sans récursion. Sinon $y - 1 > z$ et $z \leq x$ : l'écart de $(y-1, z, x)$ vaut $x - z = a$ mais son $t$ vaut 0 : sa mesure est strictement plus petite. Par hypothèse de récurrence, le calcul est fini et $r_2 = x$.
- il reste l'appel externe $\tau(r_1, r_2, r_3)$, avec $r_3 = x$ :
  - $x-1 > y$ et $y-1>z$ : $\tau(x-1, x, x) = x$ sans récursion.
  - $x-1 = y$ et $y-1>z$ : $\tau(y, x, x) = x$ sans récursion puisque $y < x$.
  - $x-1 > y$ et $y-1=z$ : $\tau(x-1, z, x)$ avec $x - 1 > z$ et $z \leq x$. Son écart vaut $x - z = a$ et son $t$ vaut 0 : par hypothèse de récurrence, le calcul est fini et vaut $x$.
  - $x-1 = y$ et $y-1=z$ : $\tau(y, z, x)$ avec $y > z$ et $z \leq x$. Son écart vaut $x - z = a$ et son $t$ vaut 0 : par hypothèse de récurrence, le calcul est fini et vaut $x$.

Dans tous les cas, $\tau(x, y, z)$ se calcule en un nombre fini de récursions et vaut la valeur annoncée.

{% enddetails %}

Cette fonction montre, encore une fois, qu'il est très difficile de déterminer ce que fait un algorithme sans l'analyser finement (voyez-le comme un exemple du [théorème de Rice](../arrêt-rice/#théorème-rice) vu précédemment).

{% retenir %}
La fonction de Takeuchi montre que pour résoudre un problème simple il existe des solutions compliquées.

Lorsque vous essayez de résoudre un problème avec un algorithme, essayez toujours de trouver la solution la plus simple possible. Vous verrez que souvent, sans réfléchir on va produire la version compliquée plutôt que la version simple.
{% endretenir %}

Pour la bonne bouche, exécutez le code python ci-après qui calcule la fonction de Takeuchi et rend le nombre de récursions utilisé :

```python
def tak(x, y, z):
    if x <= y:
        return y
    return z if y <= z else x



def nb_appels_tak(x, y, z):
    if x <= y:
        return 1

    appels_internes = nb_appels_tak(x - 1, y, z) + nb_appels_tak(y - 1, z, x) + nb_appels_tak(z - 1, x, y)
    appel_externe = nb_appels_tak(tak(x - 1, y, z), tak(y - 1, z, x), tak(z - 1, x, y))
    return 1 + appels_internes + appel_externe


print(nb_appels_tak(11, 0, 12))  # 27091401

```

Notez que `tak(11, 0, 12)`{.language-} fait plus de 27 millions de récursions avant de rendre 12.

## <span id="non-calculable"></span>Non calculabilité

Trouver une fonction ou un nombre qu'on ne peut pas calculer est un exercice mental compliqué. En effet, si l'on pense à un nombre précis, on lui associe une définition et donc très souvent un moyen de le construire. Mais ces objets existent puisqu'il y a strictement plus de fonctions et de réels que d'algorithmes.

Nous allons donner un exemple de chaque ci-après.

### Un nombre non calculable : $\Omega$ de Chaitin

Nous allons montrer un nombre non calculable, dérivé du célèbre [nombre oméga de Chaitin](https://fr.wikipedia.org/wiki/Om%C3%A9ga_de_Chaitin), lui aussi non calculable.

Rangeons, comme on l'a fait pour montrer qu'il y a autant de programmes que d'entiers, tous les programmes sans paramètre par longueur croissante puis, à longueur égale, dans l'ordre lexicographique. Nommons les programmes selon cet ordre : $P_1$ le premier programme, $P_2$ le second, etc.

Le nombre $\Omega$ est un réel entre 0 et 1 tel que sa $i$-ème décimale soit :

- égale à 1 si le programme $P_i$ s'arrête
- égale à 0 si le programme $P_i$ ne s'arrête pas

Ce nombre existe mais n'est évidemment pas calculable car si on pouvait le faire, [le problème de l'arrêt](../arrêt-rice) serait décidable.


### <span id="complexité-Kolmogorov"></span> Une fonction non calculable : la complexité de Kolmogorov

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

{% note "**Proposition**" %}
La fonction $k(n)$ existe.
{% endnote %}
{% details "preuve", "open" %}
En rangeant tous les textes possibles par ordre lexicographique : d'abord les textes à 1 caractère, puis les textes à 2 caractères, etc. on va forcément trouver l'algorithme trivial qui donne une réponse. Parmi tous les textes plus petits ou égaux à l'algorithme trivial (le nôtre possède, on l'a vu $\log_{10}(n) + 42 + 2$ caractères), il y en a un nombre fini, on peut en extraire tous les programmes (facile, ce sont les textes qui veulent dire quelque chose algorithmiquement) et notre algorithme minimum est dedans.

{% enddetails %}

La difficulté réside bien sûr dans le fait de savoir si tel ou tel programme affiche $n$ ou pas (c'est encore une fois le [théorème de Rice](../arrêt-rice/#théorème-rice) qui entre en jeu).

On a maintenant assez de billes pour démontrer la non-calculabilité de la complexité de Kolmogorov :

{% note "**Théorème**" %}
La complexité de Kolmogorov n'est pas calculable.
{% endnote %}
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
