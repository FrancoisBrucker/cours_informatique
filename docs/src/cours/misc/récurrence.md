---
layout: layout/post.njk
title: Raisonnement par récurrence
authors:
  - François Brucker
resume: "Les différentes formes de raisonnement par récurrence utilisées en algorithmie : simple, forte et sur un ordre bien fondé."

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

{% lien %}
[Raisonnement par récurrence](https://fr.wikipedia.org/wiki/Raisonnement_par_r%C3%A9currence)
{% endlien %}

Le raisonnement par récurrence est l'outil de base pour démontrer des propriétés d'algorithmes : un algorithme récursif s'arrête, une boucle conserve un invariant, une équation de complexité admet telle solution, _etc_. On présente ici les différentes formes de récurrence dont on aura besoin, de la plus simple à la plus générale.

Dans toute la suite, $P$ est une propriété dépendant d'un paramètre ($P(n)$ est soit vraie soit fausse).

## <span id="récurrence-simple"></span>Récurrence simple

{% definition "**Récurrence simple**" %}
Soit $n_0$ un entier et $P(n)$ une propriété dépendant d'un entier $n \geq n_0$. Si :

- **initialisation** : $P(n_0)$ est vraie,
- **hérédité** : pour tout $n \geq n_0$, si $P(n)$ est vraie alors $P(n+1)$ est vraie,

alors $P(n)$ est vraie pour tout $n \geq n_0$.
{% enddefinition %}

<span id="fondement"></span>

Les entiers sont donnés, on peut donc démontrer que ce raisonnement permet bien de prouver que $P(n)$ est vraie :

{% note "**Proposition**" %}
Le raisonnement par récurrence simple est valide : si une propriété $P$ vérifie l'initialisation et l'hérédité, alors pour tout entier $n \geq n_0$ on peut démontrer que $P(n)$ est vraie.
{% endnote %}
{% details "preuve", "open" %}
Soit $P$ vérifiant l'initialisation et l'hérédité et soit $n \geq n_0$ un entier. L'initialisation donne $P(n_0)$, puis l'hérédité appliquée successivement à $n_0, n_0 + 1, \dots, n - 1$ donne la chaîne d'implications :

<div>
$$
P(n_0) \Rightarrow P(n_0 + 1) \Rightarrow \dots \Rightarrow P(n - 1) \Rightarrow P(n)
$$
</div>

Cette chaîne est finie puisqu'elle contient $n - n_0$ implications : $P(n)$ est donc vraie. Comme $n$ est quelconque, $P(n)$ est vraie pour tout $n \geq n_0$.
{% enddetails %}

La récurrence n'est donc qu'une façon de condenser en un seul raisonnement une infinité de preuves finies : une pour chaque entier $n$.

{% info %}
On peut aussi faire l'inverse et se baser sur la récurrence pour construire les entiers, et donc les mathématiques : c'est l'un des [axiomes de Peano](#axiomes-peano).
{% endinfo %}

Par exemple, montrons que $\sum_{i=1}^n i = \frac{n(n+1)}{2}$ pour tout $n \geq 1$ :

- **initialisation** : pour $n = 1$, on a $\sum_{i=1}^1 i = 1 = \frac{1 \cdot 2}{2}$,
- **hérédité** : si $\sum_{i=1}^n i = \frac{n(n+1)}{2}$ alors $\sum_{i=1}^{n+1} i = \frac{n(n+1)}{2} + (n + 1) = \frac{(n+1)(n+2)}{2}$.

## <span id="récurrence-forte"></span>Récurrence forte

Il arrive souvent que $P(n)$ ne se déduise pas de $P(n-1)$ mais d'une (ou plusieurs) des propriétés $P(m)$ avec $m < n$. C'est par exemple le cas des algorithmes _diviser pour régner_ où un problème de taille $n$ se ramène à des problèmes de taille $\frac{n}{2}$. On utilise alors une hypothèse de récurrence plus forte :

{% definition "**Récurrence forte**" %}
Soit $n_0$ un entier et $P(n)$ une propriété dépendant d'un entier $n \geq n_0$. Si :

- **initialisation** : $P(n_0)$ est vraie,
- **hérédité** : pour tout $n > n_0$, si $P(m)$ est vraie pour tout $n_0 \leq m < n$ alors $P(n)$ est vraie,

alors $P(n)$ est vraie pour tout $n \geq n_0$.
{% enddefinition %}

{% info %}
Il est fréquent que l'hérédité ne fonctionne qu'à partir d'un certain rang : on vérifie alors à la main plusieurs cas d'initialisation $P(n_0), P(n_0 + 1), \dots, P(n_1)$ et on démontre l'hérédité pour $n > n_1$.
{% endinfo %}

Malgré son nom, la récurrence forte n'est pas plus puissante que la récurrence simple :

{% note "**Proposition**" %}
La récurrence forte se démontre à partir de la récurrence simple.
{% endnote %}
{% details "preuve", "open" %}
On suppose que $P$ vérifie les hypothèses de la récurrence forte et on considère la propriété $Q(n)$ : « $P(m)$ est vraie pour tout $n_0 \leq m \leq n$ ». Montrons $Q$ par récurrence simple :

- **initialisation** : $Q(n_0)$ équivaut à $P(n_0)$, qui est vraie,
- **hérédité** : si $Q(n)$ est vraie, alors $P(m)$ est vraie pour tout $n_0 \leq m < n + 1$ et donc $P(n+1)$ est vraie par l'hérédité de la récurrence forte. On en déduit que $Q(n+1)$ est vraie.

$Q(n)$ est donc vraie pour tout $n \geq n_0$, et $P(n)$ aussi puisque $Q(n)$ implique $P(n)$.
{% enddetails %}

Par exemple, montrons que tout entier $n \geq 2$ a un diviseur premier :

- **initialisation** : $2$ est premier, c'est donc un diviseur premier de lui-même,
- **hérédité** : soit $n > 2$ tel que tout entier $2 \leq m < n$ a un diviseur premier. Si $n$ est premier, c'est un diviseur premier de lui-même. Sinon $n = a \cdot b$ avec $2 \leq a < n$ et, par hypothèse de récurrence, $a$ a un diviseur premier qui divise aussi $n$.

La récurrence simple ne permettrait pas de conclure : savoir que $n - 1$ a un diviseur premier ne dit rien sur $n$.

## <span id="récurrence-bien-fondée"></span>Récurrence sur un ordre bien fondé

La récurrence forte utilise uniquement le fait que l'on ne peut pas descendre indéfiniment dans les entiers. On peut alors généraliser le raisonnement par récurrence à tout ensemble muni d'un ordre ayant cette propriété.

{% definition "**Ordre bien fondé**" %}
Un ordre strict $\prec$ sur un ensemble $E$ est **_bien fondé_** s'il n'existe pas de suite infinie strictement décroissante $x_0 \succ x_1 \succ x_2 \succ \dots$ d'éléments de $E$.
{% enddefinition %}

L'ordre $<$ est bien fondé sur $\mathbb{N}$ mais pas sur $\mathbb{Z}$ (la suite $0 > -1 > -2 > \dots$ est infinie) ni sur les rationnels positifs (la suite $1 > \frac{1}{2} > \frac{1}{4} > \dots$ est infinie).

{% note "**Proposition (récurrence bien fondée)**" %}
Soit $\prec$ un ordre bien fondé sur $E$ et $P(x)$ une propriété dépendant d'un élément $x \in E$. Si :

- **hérédité** : pour tout $x \in E$, si $P(y)$ est vraie pour tout $y \prec x$ alors $P(x)$ est vraie,

alors $P(x)$ est vraie pour tout $x \in E$.
{% endnote %}
{% details "preuve", "open" %}
Supposons qu'il existe $x_0 \in E$ tel que $P(x_0)$ soit fausse. Par hérédité, il existe forcément $x_1 \prec x_0$ tel que $P(x_1)$ soit fausse, puis $x_2 \prec x_1$ tel que $P(x_2)$ soit fausse, et ainsi de suite. On construit ainsi une suite infinie strictement décroissante, ce qui est impossible puisque l'ordre est bien fondé.
{% enddetails %}

Il n'y a pas d'initialisation explicite : pour un élément minimal $x$ (il n'existe aucun $y \prec x$), l'hypothèse de l'hérédité est vide et il faut donc démontrer $P(x)$ directement. Les éléments minimaux jouent le rôle des cas d'initialisation.

La récurrence forte est le cas particulier $E = \\{n \mid n \geq n_0\\}$ muni de l'ordre $<$. Mais il existe des ordres bien fondés plus compliqués, qui permettent de démontrer des choses que l'on ne sait pas facilement démontrer avec une récurrence sur un entier.

### <span id="ordre-lexicographique"></span>Ordre lexicographique

On définit l'ordre lexicographique sur $\mathbb{N}^2$ par $(m', n') \prec (m, n)$ si $m' < m$, ou si $m' = m$ et $n' < n$. C'est l'ordre du dictionnaire : on compare la première coordonnée, puis la seconde en cas d'égalité.

{% note "**Proposition**" %}
L'ordre lexicographique sur $\mathbb{N}^2$ est bien fondé.
{% endnote %}
{% details "preuve", "open" %}
Soit $(m_0, n_0) \succ (m_1, n_1) \succ \dots$ une suite strictement décroissante. La suite des $m_k$ est décroissante (au sens large) dans $\mathbb{N}$, elle est donc constante à partir d'un certain rang $K$. À partir de ce rang, la suite des $n_k$ est strictement décroissante dans $\mathbb{N}$ : elle ne peut pas être infinie.
{% enddetails %}

Cet ordre n'est pas réductible à une récurrence sur un entier : il y a une infinité d'éléments plus petits que $(1, 0)$ (tous les $(0, n)$).

{% attention %}
Être bien fondé ne veut pas dire que chaque élément n'a qu'un nombre fini d'éléments plus petits que lui. Cela veut dire que toute suite strictement décroissante est finie, même si sa longueur n'est pas bornée à l'avance.
{% endattention %}

La [fonction d'Ackermann](/cours/algorithmie/ackermann/) est l'exemple typique : $\text{Ack}(m+1, n+1) = \text{Ack}(m, \text{Ack}(m+1, n))$ fait des appels récursifs avec des paramètres $(m+1, n)$ et $(m, \text{Ack}(m+1, n))$ tous deux plus petits que $(m+1, n+1)$ pour l'ordre lexicographique, alors que le second paramètre $\text{Ack}(m+1, n)$ peut être immense. La double récurrence (sur $m$, puis sur $n$) utilisée pour montrer que son calcul s'arrête est exactement une récurrence sur l'ordre lexicographique.

L'ordre lexicographique se généralise à $\mathbb{N}^k$ pour tout $k$, et il reste bien fondé (même preuve, par récurrence sur $k$).

### <span id="récurrence-structurelle"></span>Récurrence structurelle

Pour des objets construits récursivement (listes, arbres, expressions, _etc_), on peut utiliser l'ordre « est une sous-structure stricte de », qui est bien fondé puisqu'un objet fini n'a qu'un nombre fini de sous-structures. Par exemple, pour démontrer une propriété sur les arbres binaires, il suffit de :

- la démontrer pour l'arbre vide (l'élément minimal),
- la démontrer pour un arbre en supposant qu'elle est vraie pour ses deux sous-arbres.

On peut aussi se ramener à une récurrence forte sur la taille des objets, ce qui revient souvent au même.

### Terminaison des algorithmes récursifs

C'est sous cette forme que la récurrence est la plus utile en algorithmie :

{% retenir %}
Un algorithme récursif s'arrête si, pour un ordre bien fondé, chaque appel récursif se fait avec des paramètres strictement plus petits que ceux de l'appel courant et si les cas minimaux s'arrêtent sans récursion.
{% endretenir %}

Le plus souvent l'ordre utilisé est l'ordre sur les entiers appliqué à la taille d'un paramètre, comme pour la [preuve du tri rapide](/cours/algorithmie/3-problèmes-algorithmiques/tris/tris-optimaux/algorithme-rapide/#preuve-rapide) où les tableaux des appels récursifs sont strictement plus petits que le tableau initial.

## <span id="axiomes-peano"></span>Axiomes de Peano

{% lien %}
[Axiomes de Peano](https://fr.wikipedia.org/wiki/Axiomes_de_Peano)
{% endlien %}

Jusqu'ici on a supposé que les entiers étaient donnés et on a démontré que la récurrence fonctionnait. On peut faire l'inverse : poser la récurrence comme axiome et s'en servir pour construire les entiers, puis tout le reste de l'arithmétique. C'est ce que fait Giuseppe Peano en 1889.

{% definition "**Axiomes de Peano**" %}
Il existe un ensemble $\mathbb{N}$, un élément $0 \in \mathbb{N}$ et une fonction successeur $s: \mathbb{N} \to \mathbb{N}$ tels que :

1. $0$ n'est le successeur d'aucun entier : $s(n) \neq 0$ pour tout $n \in \mathbb{N}$,
2. deux entiers ayant le même successeur sont égaux : si $s(n) = s(m)$ alors $n = m$,
3. **axiome de récurrence** : si $A \subseteq \mathbb{N}$ contient $0$ et contient $s(n)$ pour tout $n \in A$, alors $A = \mathbb{N}$.

{% enddefinition %}

Les entiers sont alors $0$, $1 \coloneqq s(0)$, $2 \coloneqq s(1)$, et ainsi de suite. Les deux premiers axiomes garantissent que cette suite ne boucle jamais, le troisième qu'il n'y a pas d'autres entiers que ceux obtenus à partir de $0$ en appliquant le successeur.

L'axiome de récurrence est exactement la récurrence simple : pour une propriété $P$ vérifiant l'initialisation et l'hérédité, on l'applique à l'ensemble $A \coloneqq \\{n \in \mathbb{N} \mid P(n) \text{ est vraie}\\}$.

{% info %}
C'est une définition récursive d'un type de données : un entier est soit $0$, soit le successeur d'un entier. Les listes ou les arbres se définissent de la même façon, et la [récurrence structurelle](#récurrence-structurelle) est la généralisation de l'axiome de récurrence à ces structures.
{% endinfo %}

### Tout se construit par récursion

Il n'y a ni addition, ni multiplication, ni ordre dans les axiomes : tout se définit récursivement à partir du successeur. L'axiome de récurrence garantit qu'une telle définition associe bien une unique valeur à chaque entier.

{% definition "**Opérations sur les entiers**" %}
Pour tous entiers $a$ et $b$ :

- **addition** : $a + 0 \coloneqq a$ et $a + s(b) \coloneqq s(a + b)$,
- **multiplication** : $a \cdot 0 \coloneqq 0$ et $a \cdot s(b) \coloneqq a \cdot b + a$,
- **ordre** : $a \leq b$ s'il existe un entier $c$ tel que $b = a + c$.

{% enddefinition %}

On retrouve en particulier que $a + 1 = a + s(0) = s(a + 0) = s(a)$ : le successeur de $a$ est bien $a + 1$.

Les propriétés usuelles des opérations se démontrent alors toutes par récurrence. Par exemple, montrons que $0 + a = a$ pour tout entier $a$ (ce n'est pas la définition, qui donne $a + 0 = a$) :

- **initialisation** : $0 + 0 = 0$ par définition de l'addition,
- **hérédité** : si $0 + a = a$ alors $0 + s(a) = s(0 + a) = s(a)$.

{% exercice %}
Montrez que l'addition est commutative : $a + b = b + a$ pour tous entiers $a$ et $b$.
{% endexercice %}
{% details "corrigé" %}
Commençons par montrer que $s(a) + b = s(a + b)$, par récurrence sur $b$ :

- **initialisation** : $s(a) + 0 = s(a) = s(a + 0)$,
- **hérédité** : si $s(a) + b = s(a + b)$ alors $s(a) + s(b) = s(s(a) + b) = s(s(a + b)) = s(a + s(b))$.

Montrons alors que $a + b = b + a$ par récurrence sur $b$ :

- **initialisation** : $a + 0 = a = 0 + a$ d'après ce qui précède,
- **hérédité** : si $a + b = b + a$ alors $a + s(b) = s(a + b) = s(b + a) = s(b) + a$, la dernière égalité venant du résultat intermédiaire.

{% enddetails %}

On démontre de la même manière l'associativité, la distributivité, que $\leq$ est un ordre total, _etc_. Une fois les entiers construits, on construit les entiers relatifs $\mathbb{Z}$, puis les rationnels $\mathbb{Q}$ et enfin (avec un peu de théorie des ensembles) les réels $\mathbb{R}$ : les mathématiques usuelles se construisent ainsi à partir des entiers.

### Récurrence et entiers

On a finalement montré les deux sens :

- **si on a les entiers, on a la récurrence** : c'est la [preuve de la récurrence simple](#fondement), qui construit pour chaque entier une chaîne finie d'implications,
- **si on a la récurrence, on a les entiers** : ce sont les axiomes de Peano, où la récurrence suffit, avec $0$ et le successeur, à construire les entiers et leurs opérations.

{% retenir %}
La récurrence et les entiers sont les deux faces d'une même notion : les entiers sont exactement ce que l'on atteint depuis $0$ en appliquant le successeur un nombre fini de fois, et la récurrence est exactement le moyen de démontrer une propriété pour tout ce que l'on atteint ainsi.
{% endretenir %}
