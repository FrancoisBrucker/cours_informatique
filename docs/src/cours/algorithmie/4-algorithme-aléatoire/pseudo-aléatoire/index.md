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

## PRNG

{% lien %}
[Intro, exemples et tests pour la validité de PRNG](https://www.mi.fu-berlin.de/inf/groups/ag-tech/teaching/2012_SS/L_19540_Modeling_and_Performance_Analysis_with_Simulation/06.pdf)
{% endlien %}

Les [PRNG](https://fr.wikipedia.org/wiki/G%C3%A9n%C3%A9rateur_de_nombres_pseudo-al%C3%A9atoires), ou générateur de no,bre pseudo-aléatoire regroupent une vaste gamme d'algorithmes, allant du plus simple (le modula qu'on va voir) au plus compliqué (le [Mersenne Twister](https://fr.wikipedia.org/wiki/Mersenne_Twister) utilisé par python).

Le but de ces modèles est toujours même :

{% retenir %}
Le but des modèles PRNG est donner l'"_impression_" que les nombres donnés sont uniformément réparti et aléatoires (ce qu'ils ne peuvent être puisque déterministe).
{% endretenir %}

On vérifie les propriétés attendus via des [tests statistiques](https://fr.wikipedia.org/wiki/Test_statistique) qui vont nous garantir que les suites de nombres obtenues ne peuvent être distinguées de suites aléatoires.

> TBD validité : <http://math.univ-lyon1.fr/~jberard/genunif-www.pdf>
> TBD test spectral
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


{% note "**Proposition**" %}
La suite $(x_i)$ telle que $x_{i+1} = a \cdot x_i + b \bmod m$ est périodique quelque soient $a$, $b$, $m$ et $x_0$. Sa période est au plus $m$.
{% endnote %}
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
