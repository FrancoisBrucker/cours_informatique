---
layout: layout/post.njk

title: "Nombres pseudo-aléatoires"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

La plupart des algorithme générant des nombre "_aléatoires_" en informatique sont en fait seulement [pseudo-aléatoire](https://fr.wikipedia.org/wiki/Pseudo-al%C3%A9atoire) :

{% definition "Séquence pseudo-aléatoire" %}
Une séquence finie $(x_i)_{0 \leq i < n}$ de $n$ entiers positifs inférieur strictement à $m$ d'entiers est **_pseudo-aléatoire_** si elle :

- est générée par un algorithme `pseudo_random(x: int) → int`{.language-} de complexité polynomiale à un paramètre telle que :
  - $x_0$ est donné. On l'appelle la **_graine_** (**_seed_** en anglais)
  - $x_{i+1} = \mathtt{PRNG}(x_i)$ pour tout $i\geq 0$.
- elle ne peut être distinguée d'une suite aléatoire via un ensemble de [tests statistiques](https://fr.wikipedia.org/wiki/Test_statistique).
{% enddefinition %}
{% info %}
On laisse à dessein le soin à l'utilisateur de déterminer quels tests doit satisfaire les suites, ils seront différents selon les applications souhaitées.
{% endinfo %}

Seule la graine est réellement aléatoire, tous les autres éléments de la suite sont déterministes et calculé la plupart du temps par des algorithmes de complexité $\mathcal{O}(\log_2(x))$, c'est à dire linéaire dans le nombre de bits nécessaire pour encoder le paramètre. Ceci garanti la rapidité de la génération.

Enfin, comme on ne dépend que d'une seule graine aléatoire on peut répéter tout le processus si on sauvegarde la graine. C'est ce principe qui est utilisé dans les jeux vidéo pour sauvegarder toute une carte via un unique nombre ou sauvegarder une partie sans retenir tout ce qui s'est passé.

{% info %}
Si vous chercher à déboguer un programme aléatoire utilisez tout le temps la même seed pour qu'il soit déterministe.
{% endinfo %}

Selon l'usage que l'on veut faire on utilisera un algorithme ou l'autre. On va distinguer deux usages principaux des générateurs de nombres aléatoires :

- simulation physique : on s'attachera à l'uniformité des résultats selon de nombreux critères testables. Correspond à la grande majorité des générateurs utilisés
- cryptographie : on s'attachera à rendre non prédictible le résultat. Ce sont des générateurs spécialisés.

N'utilisez pas de générateurs non prévus pour l'usage que vous en ferez : si vous faites de la cryptographie utilisez des générateurs fait pour ça.

{% retenir %}
On essaie de minimiser au maximum la génération de nombres purement aléatoires car ils résultent d'un processus physique lent par rapport aux opérations réalisables par un processeur.
{% endretenir %}


## PRNG

{% lien %}
[Intro, exemples et tests pour la validité de PRNG](https://www.mi.fu-berlin.de/inf/groups/ag-tech/teaching/2012_SS/L_19540_Modeling_and_Performance_Analysis_with_Simulation/06.pdf)
{% endlien %}

Les [PRNG](https://fr.wikipedia.org/wiki/G%C3%A9n%C3%A9rateur_de_nombres_pseudo-al%C3%A9atoires), ou générateur de nombre pseudo-aléatoire regroupent une vaste gamme d'algorithmes, allant du plus simple (le modula qu'on va voir) au plus compliqué (le [Mersenne Twister](https://fr.wikipedia.org/wiki/Mersenne_Twister) utilisé par python).

Le but de ces modèles est toujours même :

{% retenir %}
Le but des modèles PRNG est donner l'"_impression_" que les nombres donnés sont uniformément réparti et aléatoires (ce qu'ils ne peuvent être puisque déterministe).
{% endretenir %}

On vérifie les propriétés attendus via des [tests statistiques](https://fr.wikipedia.org/wiki/Test_statistique) qui vont nous garantir que les suites de nombres obtenues ne peuvent être distinguées de suites aléatoires.

> TBD validité : <http://math.univ-lyon1.fr/~jberard/genunif-www.pdf>
> TBD suite aléatoire = grosse complexité de kolmogorov = peu compressable. 
> 
### LCG

Les [Linear Congruential Generator](https://en.wikipedia.org/wiki/Linear_congruential_generator) sont la façon la plus simple de générer des nombres pseudo-aléatoires :

<div>
$$
\begin{cases}
x_0&\text{graine}\\
x_{i+1} = a \cdot x_i + b \bmod m
\end{cases}
$$
</div>


{% proposition %}
La suite $(x_i)$ telle que $x_{i+1} = a \cdot x_i + b \bmod m$ est périodique quelque soient $a$, $b$, $m$ et $x_0$. Sa période est au plus $m$.
{% endproposition %}
{% details "preuve", "open" %}
La valeur $x_{i+1}$ ne dépend que de $x_i$ et comme il y a au plus $m$ valeurs différentes la suite est bien périodique de période au plus $m$.
{% enddetails %}


 > TBD longueur période garantie l'impression d'aléatoire modulo

- théoriques :
  - choix de a,c , m pour une longue séquence
  - pr(xi > xi+1)

Ne pas faire n'importe quoi. A écrit dans the art of computer programming (vol 2.) :

> Random numbers should not be generated with a method chosen at random.

- propriétés théoriques :
  - une longue séquence
  - pr(xi > xi+1)
- pratiques :
  - chi 2 : proba et indépendance séquences.

> TBD uniforme pas suffisant : 0000000111111111 est bien uniforme
> TBD xi > x(i+1) : théorique
> TBD permutation. On rend soit un réel entre 0 et 1, soit le bit de poids fort 1/2 de valoir 0 ou 1.
> TBD uniforme, thm de Dobell


### Test spectral

Les [tests statistiques](/cours/misc/mathématiques/aléatoire/tests-statistiques/) examinent une suite produite par un générateur. Le [test spectral](https://en.wikipedia.org/wiki/Spectral_test) n'est pas à proprement parler un test statistique : c'est un test théorique dédié aux LCG, qui n'examine pas une suite produite par le générateur mais ses paramètres $a$ et $m$, et qui ne contient donc aucun aléatoire.

#### Les points tombent sur des hyperplans

Si les $x_i$ étaient aléatoires uniformes, les $t$-uplets de valeurs consécutives $P_i = (x_i, x_{i+1}, \dots, x_{i+t-1})$ rempliraient uniformément le cube $[0 .. m[^t$. Pour un LCG, ce n'est jamais le cas : comme l'a remarqué [George Marsaglia](https://en.wikipedia.org/wiki/George_Marsaglia) en 1968, _random numbers fall mainly in the planes_.

{% proposition %}
Soit $s = (s_1, \dots, s_t) \in \mathbb{Z}^t$ tel que :

<div>
$$
s_1 + s_2 \cdot a + s_3 \cdot a^2 + \dots + s_t \cdot a^{t-1} \equiv 0 \pmod m
$$
</div>

Il existe un entier $C$ tel que pour tout $i \geq 0$, $s_1 x_i + s_2 x_{i+1} + \dots + s_t x_{i+t-1} \equiv C \pmod m$.
{% endproposition %}
{% details "preuve", "open" %}

Par récurrence sur $j$, on a $x_{i+j} \equiv a^j \cdot x_i + b_j \pmod m$ avec $b_0 \coloneqq 0$ et $b_{j+1} \coloneqq a \cdot b_j + b$, qui ne dépend pas de $i$. On en déduit :

<div>
$$
\sum_{j=0}^{t-1} s_{j+1} \cdot x_{i+j} \equiv x_i \cdot \sum_{j=0}^{t-1} s_{j+1} \cdot a^j + \sum_{j=0}^{t-1} s_{j+1} \cdot b_j \equiv \sum_{j=0}^{t-1} s_{j+1} \cdot b_j \pmod m
$$
</div>

et $C \coloneqq \sum_{j=0}^{t-1} s_{j+1} \cdot b_j$ convient.

{% enddetails %}

Pour un tel $s$ non nul, tous les points $P_i$ sont donc sur les hyperplans parallèles d'équations $s_1 y_1 + \dots + s_t y_t = C + k \cdot m$ pour $k \in \mathbb{Z}$. Deux hyperplans consécutifs sont à distance $\frac{m}{\Vert s \Vert}$ l'un de l'autre, où $\Vert s \Vert = \sqrt{s_1^2 + \dots + s_t^2}$, et comme $s_1 y_1 + \dots + s_t y_t$ varie dans un intervalle de longueur au plus $m \cdot (|s_1| + \dots + |s_t|)$ lorsque $(y_1, \dots, y_t)$ parcourt le cube $[0, m[^t$, au plus $|s_1| + \dots + |s_t| + 1$ de ces hyperplans contiennent des points.

Plus $\Vert s \Vert$ est petit, plus les hyperplans sont espacés et peu nombreux, et plus les $t$-uplets sont mal répartis dans le cube. Par exemple, pour $m = 256$ et $b = 1$, la figure suivante montre les 256 couples $(x_i, x_{i+1})$ de deux LCG :

{% typst %}
#import "@preview/cetz:0.4.1"
#let nuage(a, b, m) = cetz.canvas({
  import cetz.draw: *
  let L = 5
  rect((0, 0), (L, L), stroke: 0.5pt)
  let x = 0
  for i in range(m) {
    let y = calc.rem(a * x + b, m)
    circle((L * x / m, L * y / m), radius: 0.03, fill: blue, stroke: none)
    x = y
  }
  content((L / 2, -0.4), [$x_i$])
  content((-0.5, L / 2), [$x_(i+1)$])
  content((L / 2, L + 0.4), [$a = #a$])
})
#grid(columns: 2, column-gutter: 1.5cm, nuage(5, 1, 256), nuage(137, 1, 256))
{% endtypst %}

- pour $a = 5$, le vecteur $s = (-5, 1)$ convient et $\Vert s \Vert = \sqrt{26} \simeq 5.1$ : les points sont sur 5 droites,
- pour $a = 137$, le plus petit vecteur qui convient est $s = (7, -15)$, de norme $\sqrt{274} \simeq 16.6$ : les points sont bien mieux répartis.

#### Le test

Le test spectral mesure l'espacement maximal entre hyperplans, c'est-à-dire le plus petit vecteur $s$ possible :

{% definition "Test spectral" %}
Pour un LCG de multiplicateur $a$ et de module $m$, et pour $t \geq 2$, on définit :

<div>
$$
\nu_t \coloneqq \min \left\{ \Vert s \Vert \,:\, s \in \mathbb{Z}^t \setminus \{0\} \text{ et } s_1 + s_2 \cdot a + \dots + s_t \cdot a^{t-1} \equiv 0 \pmod m \right\}
$$
</div>

Les $t$-uplets consécutifs du générateur sont alors sur des hyperplans parallèles espacés de $\frac{m}{\nu_t}$, soit $\frac{1}{\nu_t}$ si l'on ramène les valeurs dans $[0, 1[$ en les divisant par $m$.
{% enddefinition %}

Un bon générateur doit avoir un $\nu_t$ grand pour toutes les petites dimensions $t$ (en pratique, on vérifie $2 \leq t \leq 6$). Mais $\nu_t$ ne peut pas être arbitrairement grand :

{% proposition %}
Pour tout LCG de module $m$ et tout $t \geq 2$ : $\nu_t \leq \sqrt{t} \cdot m^{\frac{1}{t}}$.
{% endproposition %}
{% details "preuve", "open" %}

Soit $B \coloneqq \lfloor m^{\frac{1}{t}} \rfloor$. Il y a $(B+1)^t > m$ vecteurs $u \in [0 .. B]^t$, et seulement $m$ valeurs possibles pour $(u_1 + u_2 \cdot a + \dots + u_t \cdot a^{t-1}) \bmod m$. D'après le principe des tiroirs, il existe donc deux vecteurs $u \neq u'$ ayant la même valeur. Leur différence $s \coloneqq u - u'$ est non nulle, vérifie $s_1 + s_2 \cdot a + \dots + s_t \cdot a^{t-1} \equiv 0 \pmod m$ et $|s_j| \leq B \leq m^{\frac{1}{t}}$ pour tout $j$, donc $\Vert s \Vert \leq \sqrt{t} \cdot m^{\frac{1}{t}}$.

{% enddetails %}

Quels que soient ses paramètres, un LCG range donc ses $t$-uplets sur des hyperplans espacés d'au moins $\frac{m^{1 - \frac{1}{t}}}{\sqrt{t}}$. C'est inévitable, et le test spectral vérifie que $\nu_t$ n'est pas beaucoup plus petit que cette borne.

La preuve montre aussi que les coordonnées du vecteur minimal sont au plus $\sqrt{t} \cdot m^{\frac{1}{t}}$ en valeur absolue, ce qui permet de calculer $\nu_t$ par recherche exhaustive en dimension $t$ petite : on parcourt $s_2, \dots, s_t$ et on choisit $s_1 \equiv -(s_2 \cdot a + \dots + s_t \cdot a^{t-1}) \pmod m$ de valeur absolue minimale. Pour les dimensions plus grandes, on utilise des algorithmes de réduction de réseaux, comme l'[algorithme LLL](https://fr.wikipedia.org/wiki/Algorithme_LLL).

{% code "python" %}

```python
import itertools
import math


def nu_carre(a, m, t):
    """Carré de nu_t pour le LCG de multiplicateur a et de module m."""

    B = int(math.sqrt(t) * m ** (1 / t)) + 1
    meilleur = None
    for reste in itertools.product(range(-B, B + 1), repeat=t - 1):
        v = sum(s * pow(a, j + 1, m) for j, s in enumerate(reste)) % m
        s1 = (-v) % m
        if s1 > m // 2:
            s1 -= m
        s = (s1,) + reste
        if any(s):
            n2 = sum(x * x for x in s)
            if meilleur is None or n2 < meilleur:
                meilleur = n2
    return meilleur
```

{% endcode %}

#### Exemple : RANDU

Le générateur [RANDU](https://en.wikipedia.org/wiki/RANDU), utilisé sur les ordinateurs IBM à partir des années 1960, est le LCG :

<div>
$$
x_{i+1} = 65539 \cdot x_i \bmod 2^{31}
$$
</div>

En dimension 2, il est excellent : $\nu_2 \simeq 46338$, quasiment la borne $\sqrt{m} \simeq 46341$. En dimension 3 en revanche, comme $a = 2^{16} + 3$ :

<div>
$$
a^2 = 2^{32} + 6 \cdot 2^{16} + 9 \equiv 6 \cdot (2^{16} + 3) - 9 = 6a - 9 \pmod{2^{31}}
$$
</div>

Le vecteur $s = (9, -6, 1)$ vérifie donc $9 - 6a + a^2 \equiv 0 \pmod{2^{31}}$, c'est-à-dire que $x_{i+2} = 6 x_{i+1} - 9 x_i \pmod{2^{31}}$ pour tout $i$. On a ainsi $\nu_3 = \sqrt{118} \simeq 10.9$, à comparer à la borne $\sqrt{3} \cdot 2^{31/3} \simeq 2235$ : tous les triplets consécutifs de RANDU tombent sur seulement 15 plans parallèles du cube !

Une simulation en dimension 3 utilisant RANDU donne donc des résultats faux, alors que ses valeurs prises une à une ou deux à deux passent sans problème les tests statistiques. [Donald Knuth](https://fr.wikipedia.org/wiki/Donald_Knuth) le qualifie de _truly horrible_.

{% faire %}
Vérifiez avec la fonction `nu_carre`{.language-} que $\nu_2^2 = 2147221514$ et $\nu_3^2 = 118$ pour RANDU, puis représentez les triplets consécutifs de RANDU en 3D (avec [matplotlib](https://matplotlib.org/) par exemple) : en tournant la figure, les 15 plans apparaissent.
{% endfaire %}

### En python

Le générateur aléatoire de python est un [Mersenne twister](https://fr.wikipedia.org/wiki/Mersenne_Twister) qui est une amélioration d'une autre méthode classique de génération de nombres aléatoires : [les registres à décalage](https://fr.wikipedia.org/wiki/Registre_%C3%A0_d%C3%A9calage).


La fonction `random.random()`{.language-} génère un nombre pseudo-aléatoire. Si vous exécutez deux fois cette fonction, elle doit donner deux réels différents avec une énorme probabilité :

```python
>>> import random
>>> print(random.random())
0.8719264772330397
>>> print(random.random())
0.3672889676696106
>>>
```

La graine du générateur de nombres pseudo-aléatoire est déterminée lors de l'import. Chaque appel à la fonction random rend le nombre suivant de la suite de nombres générée par cette graine.

On peut la réinitialiser avec la fonction [`random.seed`{.language-}](https://docs.python.org/fr/3/library/random.html#random.seed).

Le code suivant doit donner deux fois le même rel :

```python
>>> random.seed(0)
>>> print(random.random())
0.8444218515250481
>>> print(random.random())
0.7579544029403025
>>> random.seed(0)
>>> print(random.random())
0.8444218515250481
>>> print(random.random())
0.7579544029403025
```

Par défaut, la graine est initialisée avec l'heure courante, ce qui fait que lorsque vous relancer le programme, les résultats vont être différents. Lorsque l'on veut corriger un programme utilisant de l'aléatoire il peut être intéressant d'utiliser une graine donnée pour obtenir le mêe résultats à chaque lancement :

1. lorsque l'on relancera le programme on aura les même valeurs
2. au cours du programme les valeurs ont l'air aléatoires

## CPRNG

> TBD [CPRNG](https://en.wikipedia.org/wiki/Cryptographically_secure_pseudorandom_number_generator)

> TBD crypto. On cherche la non-prédictabilité > et c'est un problème en crypto. On ne veut pas que ce soit uniforme on veut que ce soit non prédictible.


> TBD soucis c'est que c'est uniforme mais prévisible : le montrer avec le modulo et du gauss. Et ça, même si on ne prend que quelques bit.

### Blum-blum Shum

> TBD : pour ça pas linéaire. Ex du blum-blum sum.
> Lui aussi Pas utilisé en pratique car lent. On fait du chacha20 plutôt.

### En python

Python utilise deux générateurs de nombres différents selon que l'on veuille faire une simulation physique (usage courant) ou de la cryptographie.

> TBD module [secrets](https://docs.python.org/fr/3/library/secrets.html#module-secrets)

## Approche mixte

> Avec entropie

> TBD 2 sortes selon ce que l'on veut.
> genre /dev/random sous unix qui prend des paramètre extérieur pour générer de l'entropie.
