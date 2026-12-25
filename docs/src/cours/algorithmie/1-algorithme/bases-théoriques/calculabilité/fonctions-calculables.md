---
layout: layout/post.njk
title: Fonctions calculables

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---


{% prerequis %}

On aura besoin ici de savoir ce qu'est un raisonnement par récurrence. Je sais que vous croyez savoir ce que c'est mais lisez tout de même [le cours sur la récurrence](/cours/misc/mathématiques/récurrence/), vous pourriez y apprendre deux ou trois trucs.

{% endprerequis %}

On a vu qu'un algorithme et tout ce qu'il manipulait pouvait être considéré comme un mot binaire. On en déduit immédiatement la proposition suivante :

<span id="algorithme-fonction"></span>

{% proposition %}
Un algorithme est une [fonction](/cours/misc/mathématiques/ensembles-fonctions/fonctions/) :

<div>
$$
f: \{0, 1\}^\star \rightarrow \{0, 1\}^\star
$$
</div>

Où $\\{0, 1\\}^\star$ est l'ensemble des mots binaires.
{% endproposition %}

Par exemple la fonction identité est un algorithme :

```text
Nom : identité
Entrées :
    w : un mot binaire
Programme :
    rendre w
```

De même la fonction $w \mapsto w0$ qui ajoute un `0` à la fin d'un mot ou encore celle qui retourne un mot (le mot `0111` devient `1110`) sont des algorithmes. On dit que ces fonctions sont **_calculables_** :

<span id="fonction-calculable"></span>

{% definition "Fonction calculable" %}
Une fonction $f: \\{0, 1\\}^\star \rightarrow \\{0, 1\\}^\star$ est **_calculable_** s'il existe un algorithme qui permet de la calculer.

{% enddefinition %}

Cette définition couvre toutes les fonctions que l'on veut calculer, quels que soient leurs paramètres. Un entier, positif ou relatif, [s'encode par un mot binaire](../../définition/#paramètres-binaires) et [plusieurs paramètres peuvent être fusionnés en un seul mot](../../définition/#proposition-cartésien). Une fonction de plusieurs paramètres entiers, comme l'addition, est donc calculable si la fonction de $\\{0, 1\\}^\star$ dans $\\{0, 1\\}^\star$ obtenue en encodant ses paramètres et son résultat l'est.

{% info %}
On s'autorisera l'abus de notation consistant à définir des fonctions à plusieurs paramètres, voire utilisant des entiers, sans passer par un encodage de ceux-ci en mots binaires.
{% endinfo %}

L'inclusion est cependant stricte, tout comme il existe des réels non calculables il existe des fonctions non calculables :

{% proposition %}
Il y a strictement plus de fonctions $f: \\{0, 1\\}^\star \rightarrow \\{0, 1\\}$ que de nombres entiers.

{% endproposition %}
{% details "preuve", "open" %}


Le [théorème de Cantor](/cours/misc/mathématiques/ensembles-fonctions/cardinaux/#théorème-cantor) montre que $|\\{0, 1\\}^\star| < |\mathcal{P}(\\{0, 1\\}^\star)|$ et comme $|\mathbb{N}| = |\\{0, 1\\}^\star|$ : il y a strictement plus de [parties](/cours/misc/mathématiques/ensembles-fonctions/ensembles/#parties) de $\\{0, 1\\}^\star$ que d'entier. Pour conclure la preuve il nous reste à montrer qu'il y a autant de fonctions de $\\{0, 1\\}^\star$ dans $\\{0, 1\\}$ que de parties de $\\{0, 1\\}^\star$,  donc que son cardinal vaut $|\mathcal{P}(\\{0, 1\\}^\star)|$. 

Ceci se fait en remarquant qu'à partie $A$ $\\{0, 1\\}^\star$ on peut lui associer une fonction $\chi\_A: \\{0, 1\\}^\star \rightarrow \\{0, 1\\}$ définie telle que $\chi\_A(w) \coloneqq 1$ si $w \in A$ et $\chi\_A(w) \coloneqq 0$ sinon (c'est sa [fonction caractéristique](/cours/misc/mathématiques/ensembles-fonctions/fonctions/#fonction-caractéristique)). [Cette association est bijective](/cours/misc/mathématiques/ensembles-fonctions/fonctions/#exercice-caractéristique-bijection) donc le cardinal de l'ensemble des parties des $\\{0, 1\\}^\star$ ($\mathcal{P}(\\{0, 1\\}^\star)$) est le même que celui de l'ensemble des fonctions de $\\{0, 1\\}^\star$ dans $\\{0, 1\\}$.

{% enddetails %}

En voyant $0$ et $1$ comme des mots d'une lettre, on a $\\{0, 1\\} \subseteq \\{0, 1\\}^\star$ : toute fonction de $\\{0, 1\\}^\star$ dans $\\{0, 1\\}$ est aussi une fonction de $\\{0, 1\\}^\star$ dans $\\{0, 1\\}^\star$. Il y a donc aussi strictement plus de fonctions $f: \\{0, 1\\}^\star \rightarrow \\{0, 1\\}^\star$ que d'entiers.

{% info %}
On peut être plus précis : comme $\\{0, 1\\}^\star$ est en bijection avec $\mathbb{N}$, il y a [autant de fonctions de $\\{0, 1\\}^\star$ dans $\\{0, 1\\}^\star$ que de réels](/cours/misc/mathématiques/ensembles-fonctions/cardinaux/#cardinal-fonctions-N).
{% endinfo %}

Un algorithme étant lui-même un mot binaire, il existe [autant d'algorithmes que de nombres entiers](../../programmes-données/#proposition-nb-dénombrable-algorithmes) :

{% retenir %}
Il existe des fonctions $f: \\{0, 1\\}^\star \rightarrow \\{0, 1\\}^\star$ intraduisibles par un algorithme.
{% endretenir %}

## <span id="fonction-partielle"></span>Programmes et fonctions partielles

Une fonction associe une image à **chaque** élément de son ensemble de départ. Un programme qui ne s'arrête pas pour certaines entrées ne calcule donc pas une fonction au sens usuel. On utilise pour cela la notion de fonction partielle :

{% definition "Fonction partielle" %}
Une **_fonction partielle_** $f$ de $E$ dans $F$ est une fonction $f: D \rightarrow F$ où $D \subseteq E$. L'ensemble $D$ est le **_domaine de définition_** de $f$. Pour $x \in E \backslash D$, on dit que $f(x)$ n'est **_pas définie_**.

Une fonction partielle dont le domaine de définition est $E$ tout entier est dite **_totale_** : c'est une fonction au sens usuel.
{% enddefinition %}

Par exemple $x \mapsto 1/x$ est une fonction partielle de $\mathbb{R}$ dans $\mathbb{R}$, de domaine de définition $\mathbb{R} \backslash \\{0\\}$.

Les fonctions partielles apparaissent naturellement avec les programmes. Considérons le programme suivant :

```text
Nom : moitié
Entrée :
    n : un entier
Programme :
    m = 0
    tant que 2 * m est différent de n:
        m = m + 1
    rendre m
```

Pour un entier $n \in \mathbb{N}$ pair, il s'arrête et rend $n / 2$. Pour $n$ impair, la boucle ne s'arrête jamais et le programme ne rend rien. En lisant les mots binaires comme des entiers écrits en base 2, ce programme calcule donc la fonction partielle de $\\{0, 1\\}^\star$ dans $\\{0, 1\\}^\star$ définie sur les mots se terminant par `0`, qui sont les entiers pairs, par $w0 \mapsto w$ (c'est $n \mapsto n / 2$).

{% retenir %}

- un **programme** calcule une fonction **partielle** : elle n'est pas définie pour les entrées sur lesquelles il ne s'arrête pas,
- un **algorithme** s'arrête pour toute entrée : il calcule une fonction **totale**.

{% endretenir %}

## <span id="fonctions-et-algorithmes"></span>Une fonction, une infinité d'algorithmes

Le mot fonction a deux sens en informatique :

- la **fonction mathématique**, qui associe une sortie à une entrée,
- la **fonction informatique** (ou méthode, procédure, algorithme), qui est une suite d'instructions.

Un algorithme **calcule** une fonction mathématique, mais ce ne sont pas les mêmes objets : deux algorithmes différents peuvent calculer la même fonction. Par exemple, l'addition peut se calculer en n'ajoutant que des $1$, en posant $a + 0 \coloneqq a$ et $a + (b + 1) \coloneqq (a + b) + 1$ : on ajoute $b$ fois $1$, ce qui fait un nombre d'opérations de l'ordre de $2^k$ pour des entiers de $k$ bits (puisque $b$ peut valoir jusqu'à $2^k - 1$). L'addition posée de l'école, bit à bit avec retenue, en fait de l'ordre de $k$. Ce sont deux algorithmes différents qui calculent la même fonction, l'un étant bien plus rapide que l'autre.

On a même vu qu'il existait [une infinité d'algorithmes différents](../../programmes-données/#infinité-programmes) faisant la même chose : chaque fonction calculable est calculée par une infinité d'algorithmes différents.

Enfin, enchaîner deux algorithmes, en donnant la sortie du premier en entrée du second, revient à calculer la [composée](/cours/misc/mathématiques/ensembles-fonctions/fonctions/#image-réciproque) des deux fonctions qu'ils calculent.

## Exemple de fonction calculable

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

## Cas limites

Il existe tout un tas de cas limites rigolos. Nous allons en voir deux.

### Fonctions calculables sans algorithme connu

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

### Fonction écran de fumée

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

La proposition suivante le montre. Sa démonstration n'est pas triviale mais est accessible si vous connaissez bien le principe de la preuve par récurrence. Outre la démonstration, elle montre que ses valeurs sont toutes évidentes, mais bien malin qui aurait pu le deviner !

{% proposition %}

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
{% endproposition %}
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

Que l'on peut ranger par [ordre lexicographique](/cours/misc/mathématiques/récurrence/#ordre-lexicographique). En effet, il n'existe qu'un nombre fini de triplets $\mu(x, y, z)$ ayant comme premier nombre $k$ puisque $t\in \\{0, 1\\}$ et $-k\leq x-y \leq k$ (il y a en revanche un nombre infini de triplets $(x, y, z)$ tels que $\mu(x, y, z)[0] = k$ mais ça on s'en fiche).

On montre alors par [récurrence sur l'ordre lexicographique](/cours/misc/mathématiques/récurrence/#récurrence-bien-fondée) des $\mu(x, y, z)$ que la fonction $\tau(x, y, z)$ a un nombre fini de récursions et vaut les valeurs annoncées.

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

Cette fonction montre, encore une fois, qu'il est très difficile de déterminer ce que fait un algorithme sans l'analyser finement (voyez-le comme un exemple du [théorème de Rice](../../arrêt-rice/#théorème-rice) vu précédemment).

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
