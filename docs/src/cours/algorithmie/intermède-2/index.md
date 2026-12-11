---
layout: layout/post.njk

title: "Intermède II"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

> TBD plan
> avec problème à résoudre classique.

> TBD projet aléatoire
> TBD projet permutation :
> 1. successeur sur [0 .. n[ puis refaire sur tableau = n n!
> 2. yates = n!  mais 2 * le nb de permutation
> 3. algo opti.

> TBD utilisation de tri dans la résolution de problèmes. Dire souvent utile.
> TBD bogus sort ici. Avec permutation de tableaux. 
> TBD : Plus grand nombre par concaténation. Avec [3, 30, 34, 5, 9], on obtient 9534330. On trie avec « a avant b si ab > ba ». Le cœur de l'exercice est de prouver que cette relation est transitive : on peut le faire en voyant ab > ba ⟺ a/(10^{|a|} − 1) > b/(10^{|b|} − 1).

> TBD bucket sort
> 
<!-- et 1 L1 25-26

## {2, 3}-SUM

> - **Utilité** : un classique des concours, sans aucune indications bien sur !
> - **Difficulté** : dur

{% aller %}
[{2, 3}-SUM](./2_3-SUM)
{% endaller %} -->

## Tris spéciaux

> - **Utilité** : tris pouvant être utile dans des cas particuliers et surtout à la base de nombreux pièges
> - **Difficulté** : moyen

Des tris utiles dans des cas spécifiques, et dont la complexité semble plus petite que $n\ln(n)$. Connaître pourquoi ce n'est (bien sur) pas le cas.

Les tris spéciaux ont des complexités inférieures à $\mathcal{O}(n\ln(n))$, ce qui n'est bien sur possible que si l'on se place dans des cas particuliers d'entrées.

### <span id="tri-paquets"></span>Tri par paquets (bucket sort)

{% lien %}
[Tri par paquets](https://fr.wikipedia.org/wiki/Tri_par_paquets)
{% endlien %}


On veut trier les $n$ objets d'un tableau $\mathcal{E}$ par rapport à leur valeur via **une injection** $f: \mathcal{E} \to [0, m[$ allant de $\mathcal{E}$ dans l'ensemble des entiers de 0 à $m-1$.

**_Le tri par paquets_** consiste à créer un tableau de taille $m$ et de ranger chaque élément $o$ de $\mathcal{E}$ dans ce tableau à l'indice $f(o)$. Il suffit ensuite de rendre la restriction de ce tableau aux éléments contenant les éléments de $\mathcal{E}$.

{% exercice %}
Écrire le pseudocode de cet algorithme. On supposera que l'on cherche à trier $n$ entiers.
{% endexercice %}
{% details "corrigé" %}
On peut utiliser l'algorithme suivant, qui modifie le tableau passé en paramètre :

<span id="algorithme-tri-paquet"></span>

```pseudocode
algorithme tri_paquet(E: []int, f:(int) → int):
    ref m ← max(f(x) | x de E)
    (T = []int) ← []int{longueur: m + 1}
    T[:] ← ∅  # ou m + 1 si on a pas accès à ∅ pour un tableau d'entiers

    pour chaque x de E:
        T[f(x)] ← x
    
    ref i ← 0
    pour chaque x de T:
        si x ≠ ∅:
            E[i] ← x
            i ← i + 1
```

Cet algorithme marche car $f$ est une injection, tout éléments de $E$ sera dans T à un indice différent des autres.

{% enddetails %}

{% exercice %}
Quelle est la complexité en temps et en mémoire de cet algorithme ?
{% endexercice %}
{% details "corrigé" %}
La complexité est en $\mathcal{O}(m)$ en temps **et** en mémoire.

{% enddetails %}

{% exercice %}
Utilisez cet algorithme pour trier :

1. $n$ entiers deux à deux différents.
2. comment modifier cet algorithme si les entiers peuvent être égaux ?
3. complexité de cet algorithme ?
{% endexercice %}
{% details "corrigé" %}

Si l'on veut trier $n$ entiers deux à deux différents, on utilise la fonction identité et la complexité est en $\mathcal{O}(\max(E))$.

Cet algorithme est utile si on doit trier des objets via une fonction $f: \mathcal{E} \to [0, m[$ où $m$ borné pas trop grand. C'est souvent le cas lorsque l'on utilise des données complexes, pensez à un tableau excel où nos données sont les lignes et l'index le numéro de la ligne (ou une colonne spécifique dont la valeur va de 1 au nombre de lignes).

Si l'on veut trier des entiers pouvant être égaux, on peut utiliser l'algorithme suivant qui compte dans $T[i]$ le nombre de fois où $i$ est présent dans $E$.

```pseudocode
algorithme tri_paquet(E: []int):
    m ← max(x | x de E)
    T ← un nouveau tableau d'entier de taille m + 1
    T[:] ← 0  # ou m + 1 si on a pas accès à ∅ pour un tableau d'entiers

    pour chaque x de E:
        T[x] ← T[x] + 1
    
    i ← 0
    pour x allant de 0 à m:
        tant que T[x] > 0:
            E[i] = x
            i ← i + 1
            T[x] ← T[x] - 1

```

{% enddetails %}

{% exercice %}
Quand utiliseriez vous cet algorithme pour trier $n$ objets ?
{% endexercice %}
{% details "corrigé" %}

Il n'y **aucune** relation entre $n$ et $\max(E)$. On peut par exemple tenter de trier le tableau $[1, 2^{10000000}]$, la complexité de notre algorithme sera de $2^{10000000}$ et non pas de 2.

Ce n'est donc **pas** un algorithme linéaire... Mais il est très efficace si les nombres ne sont pas trop grand devant $n$. Ce qui est souvent le cas en pratique.

{% enddetails %}

Rappelez-vous du tri par paquet, on s'en sert parfois dans des problèmes algorithmiques.

### <span id="tri-base"></span>Tri par base (radix sort)

{% lien %}
- [Tri par base](https://fr.wikipedia.org/wiki/Tri_par_base)
- [Vidéo de polylog (pour la base 10)](https://www.youtube.com/watch?v=Y95a-8oNqps)
{% endlien %}


Ce tri s'applique uniquement aux entiers positifs. Notre entrée est une liste $T$ d'entiers. On va supposer qu'ils sont tous strictement plus petit que $2^N$ ($N=64 + 1$ pour nos machines courantes).

Le principe de ce tri est très simple et est basé sur le fait que tout nombre peut s'écrire comme une somme de puissances de $2$ (comme pour le [compteur binaire](../compteur-binaire)). Par exemple :

<div>
$$
\begin{array}{lcl}
14 &=& 0 \cdot 2^0 + 1 \cdot 2^1 + 1 \cdot 2^2 + 1 \cdot 2^3\\
9 &=& 1 \cdot 2^0 + 0 \cdot 2^1 + 0 \cdot 2^2 + 1 \cdot 2^3\\
1 &=& 1 \cdot 2^0 + 0 \cdot 2^1 + 0 \cdot 2^2 + 0 \cdot 2^3\\
\end{array}
$$
</div>

Et on a la propriété :

<div>
$$
\begin{cases}
x = \sum\limits_{i=0}\limits^{N-1}a_i \cdot 2^i\\
a(x)_i = (x // 2^{i}) \bmod 2
\end{cases}
$$
</div>

Le principe de ce tri est très simple Supposons que l'on veuille trier un tableau $T$ de $n$ entiers strictement plus petit que $2^N$.

On effectue la procédure suivante :

Pour $i$ allant de 0 à $N-1$ :
  1. on crée deux tableaux d'entiers $T0$ et $T1$ de longueur $n$
  2. pour chaque $x$ de $T$ :
     1. les entiers $x$ de $T$ tels que $a_i(x)$ est pair sont ajoutés à la fin de $T0$ (le premier élément est ajouté à l'indice $0$, le second à l'indice $1$, etc)
     2. les entiers $x$ de $T$  tels que $x \bmod 2^{i}$ est impair sont ajoutés à $T1$ (le premier élément est ajouté à l'indice $0$, le second à l'indice $1$, etc)
  3. Si on a ajouté $i0$ dans $T0$ et $i1$ dans $T1$, on pose $T = T0[:i0] + T1[:i1]$

Pour notre exemple :

1. après premiere boucle : $T = [14, 9, 1]$ et $T0 = [14]$, $T1 = [9, 1]$
2. après deuxième boucle : $T = [9, 1, 14]$ et $T0 = [9, 1]$, $T1 = [14]$
3. après troisième boucle :$[9, 1, 14]$ et $T0 = [9, 1]$, $T1 = [14]$
4. après quatrième boucle : $[1, 9, 14]$ et $T0 = [1]$, $T1 = [9, 14]$

Questions :

{% exercice %}
Donnez le pseudo-code, la preuve et la complexité de cet algorithme (on supposera qu'effectuer l'opération $2^i$ est de complexité $\mathcal{O}(1)$, ce qui est le cas pour un processeur réel).
{% endexercice %}
{% details "corrigé" %}

L'algorithme suivant mime exactement le procédé décrit dans le sujet. Nos données étant des tableaux de bits, l'entrée de l'algorithme est un tableau de tableaux de bit. Cela s'écrit : `[][]bit`{.language-} :

<span id="algorithme-tri-base"></span>

```pseudocode
algorithme tri_base(T: []int,
                    N: int     # T[i] < 2^N pour tout i
                   ) → ∅
    ref T0 ← []int{longueur: T.longueur}
    ref i0 ← 0

    ref T1 ← []int{longueur: T.longueur}
    ref i1 ← 0

    pour i de [0 .. N[:
        pour chaque x de T:
            si x // 2^i est pair:  # (x // 2^i) mod 2 == 0
                T0[i0] ← x
                i0 ← i0 + 1
            sinon:
                T1[i1] ← x
                i1 ← i1 + 1
        pour j allant 0 à i0-1:
            T[j] ← T0[j]
        pour j allant 0 à i1-1:
            T[i0 + j] ← T1[j]
```

On prouve cet algorithme par invariant de boucle.

> **Invariant de boucle** : À la fin de la ième itération, $T$ est trié si on considère les éléments de $T$ modulo $2^i$

1. initialisation : à la fin de la première boucle il est clair que les élément $x$ de tels que $a(x)_0 = 0$ sont placés avant les éléments tels que $a(x)_0 = 1$.
2. récursion : si l'invariant de boucle est vrai à la fin de la i-1 ème itération, les éléments de $T0$ et de $T1$ seront triés si on considère uniquement les éléments modulo $2^i$. Comme $a(x)_i = 0$ pour tous les éléments $x$ de $T0$ et $a(x)_i = 1$ pour tous les éléments $x$ de $T1$ : les éléments de $T0$ sont inférieur aux éléments de T1 si on les considèrent modulo $2^i$.
3. à la fin des `T.longueur`{.language-} itérations, l'invariant de boucle montre que les éléments de $T$ sont bien triés.

En notant $n$ la taille du tableau en entrée et $2^N$ une borne maximum des entiers à trier, on a clairement une complexité de $\mathcal{O}(nN)$.

Si la taille des entiers est fixée, ce qui est le cas au niveau du processeur où tous les entiers sont codés sur 64bits, ce tri est le plus efficace possible : il est linéaire.

{% enddetails %}

Comme pour le tri par paquet, il n'y **aucune** relation entre $n$ et $N$. Si on trie des tableaux tels que $N=2^n$, la complexité de notre algorithme sera exponentielle dans la taille du tableau à trier !.

{% retenir %}

Le tri par base n'est **pas** un algorithme de tri linéaire dans la taille du tableau à trier.

{% endretenir %}


### Stooge sort 

> TBD  : on trie les 2/3 initiaux, puis les 2/3 finaux, puis de nouveau les 2/3 initiaux. On obtient T(n) = 3T(2n/3) + 1, soit Θ(n^(log₃⸝₂ 3)) ≈ n^2,71. C'est un tri récursif plus lent que le tri par insertion, très bien pour un exercice de fin de chapitre.