---
layout: layout/post.njk 
title: "Bornes théoriques de la complexité du problème du tri"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Nous allons nous intéresser à la complexité du problème du tri, indépendamment de la connaissance des algorithmes.

Commençons par une remarque d'importance :

{% retenir %}
Si les éléments du tableau à trier sont tous différents, les permutations de celui-ci sont toutes différentes et une seule est la solution au problème "tri".
{% endretenir %}

Par exemple, pour un tableau à trois éléments :

1. $[1, 2, 3]$
2. $[1, 3, 2]$
3. $[2, 1, 3]$
4. $[2, 3, 1]$
5. $[3, 1, 2]$
6. $[3, 2, 1]$

Quelle que soit la forme de l'entrée (de 1 à 6), l'algorithme de tri doit rendre la forme 1 : un algorithme de tri doit pouvoir distinguer parmi toutes les permutations d'un tableau où toutes ses valeurs sont deux à deux différentes.

{% note "**Proposition**" %}

Tout algorithme de tri doit pouvoir distinguer parmi $n!$ choix.

{% endnote %}
{% details "preuve", "open" %}

Il y a $n!$  permutations différentes pour un tableau de taille $n$ dont les éléments sont deux à deux différents et une seule de ces permutations est triée.

{% enddetails %}

## Borne maximum

Classiquement, pour trouver une borne maximum à un problème algorithmique dont on connaît un algorithme de vérification efficace (c'est notre cas avec [l'algorithme `est_trie`{.language-}](../reconnaissance/#algorithme-est-trie) qui est de complexité linéaire) on parcourt toutes les possibilités jusqu'à en trouver une qui vérifie l'algorithme de vérification.

Mettons en œuvre cette stratégie en utilisant notre [algorithme `successeur`{.language-}](../../../intermède-1/algorithmes-classiques/#algorithme-successeur)

```pseudocode
algorithme successeur(T: []int) → ∅:
    ref i ← T.longueur - 2
    tant que (i ≥ 0) ET (T[i] > T[i + 1]):
        i ← i - 1

    ref i₁ ← i
    ref i* ← i + 1

    i ← i*
    ref j ← T.longueur - 1
    tant que (i < j):
        T[i], T[j] ← T[j], T[i]
        i ← i + 1
        j ← j - 1

    
    pour chaque i₂ de [i* .. T.longueur[:
        si T[i₂] > T[i₁]:
            T[i₂], T[i₁] ← T[i₁], T[i₂]
            rendre ∅

algorithme tri(T: []int) → []int:
    ref n ← T.longueur
    ref S ← [0 .. n[

    ref T' ← [n]int
    
    pour chaque _ de [1 .. n!]:
        pour chaque i de [0 .. n[:
            T'[i] ← T[S[i]]
            si est_trié(T'):
                rendre T'

        successeur(S)
```


> TBD ici


Une première borne simple consiste à créer un algorithme qui calcule toutes les $n!$ permutations d'un tableau et vérifie (avec [notre algorithme `est_trie`{.language-}](../reconnaissance/#algorithme-est-trie)) pour chacune d'elles si elle est triée. 

### Permutations

Commençons par trouver toutes les permutations en utilisant l'algorithme suivant :

```pseudocode/
algorithme permutations_rec(T: []int, i: int) → ∅:
    si i ≥ T.longueur - 1:
        affiche T
        rendre ∅
    pour chaque j de [i .. T.longueur-1]:
        T[i], T[j] ← T[j], T[i]
        permutations_rec(T, i + 1)
        T[i], T[j] ← T[j], T[i]

algorithme permutations(T: []int) → ∅:
    permutations_rec(T, 0)
```
{% details "code python" %}

```python
def permutation_rec(T, i):
    if i >= len(T) - 1:
        print(T)
        return
    for j in range(i, len(T)):
        T[i], T[j] = T[j], T[i]
        permutation_rec(T, i + 1)
        T[i], T[j] = T[j], T[i]


def permutations(T):
    permutation_rec(T, 0)

```
{% enddetails %}

Si j'exécute le code python de l'algorithme avec le tableau `[0, 1, 2, 3]`{.language-} en paramètre avec l'instruction `permutations(list(range(4)))`{.language-} j'obtiens :

```text
[0, 1, 2, 3]
[0, 1, 3, 2]
[0, 2, 1, 3]
[0, 2, 3, 1]
[0, 3, 2, 1]
[0, 3, 1, 2]
[1, 0, 2, 3]
[1, 0, 3, 2]
[1, 2, 0, 3]
[1, 2, 3, 0]
[1, 3, 2, 0]
[1, 3, 0, 2]
[2, 1, 0, 3]
[2, 1, 3, 0]
[2, 0, 1, 3]
[2, 0, 3, 1]
[2, 3, 0, 1]
[2, 3, 1, 0]
[3, 1, 2, 0]
[3, 1, 0, 2]
[3, 2, 1, 0]
[3, 2, 0, 1]
[3, 0, 2, 1]
[3, 0, 1, 2]
```

Qui correspond bien à toutes les permutations du tableau en entrée. Maintenant que nous sommes convaincus que l'algorithme fonctionne, essayons de le prouver.

> TBD à écrire plus précisément

1. on prouve que le tableau est inchangé.
2. il ne modifie pas T[:i]
3. qu'il affiche toutes les permutations de T[i:]


On peut maintenant ajouter notre :

```pseudocode
algorithme permutations_rec(T: []int, i: int):
    si i ≥ T.longueur - 1:
        si est_trié(T):
            rendre T
    pour chaque j de [i .. T.longueur-1]:
        T[i], T[j] ← T[j], T[i]
        permutations_rec(T, i + 1)
        T[i], T[j] ← T[j], T[i]

algorithme permutations(T: []int):
    permutations_rec(T, 0)
```
{% details "code python" %}

```python
def tri_rec(T, i):
    if i >= len(T) - 1:
        print(T)
        return
    for j in range(i, len(T)):
        T[i], T[j] = T[j], T[i]
        permutation_rec(T, i + 1)
        T[i], T[j] = T[j], T[i]


def tri(T):
    return tri_rec(T, 0)

```
{% enddetails %}

### Tri maximum
En ne tenant pas compte de l'algorithme permettant de trouver toutes les permutations d'un tableau, il faudrait déjà $\mathcal{O}(n! \cdot n)$ opérations pour toutes les tester (ce qui est trop).

{% note "**Proposition**" %}
Une borne maximum de la complexité du problème du tri d'un tableau à $n$ éléments est $\mathcal{O}(n! \cdot n)$.
{% endnote %}



Il existe des algorithmes simples de tri que vous avez sûrement déjà vus au cours de votre vie, comme par exemple [le tri par sélection](../algorithme-sélection/) (que l'on analysera plus tard) dont la complexité est en $\mathcal{O}(n^2)$ opérations avec $n$ la taille du tableau à trier. On en conclut qu'une meilleure borne maximum de la complexité du problème du tri est $\mathcal{O}(n^2)$.

## Borne minimum

En utilisant la propriété [du nombre de cas à distinguer](../../définitions/#n-test-2n), on en déduit que comme tout algorithme de tri d'un tableau à $n$ éléments doit distinguer parmi $n!$ cas :

{% note "**Proposition**" %}
Une borne minimum de la complexité du problème du tri d'un tableau à $n$ éléments est $\Omega(\ln(n!))$.
{% endnote %}

> TBD rappeler l'intermède I
Pour expliciter ce qu'est $\ln(n!)$, utilisons la propriété suivante :

{% note "**Proposition**" %}
On a :

<div>
$$
\ln(n!) = \Theta(n\ln(n))
$$
</div>

{% endnote %}
{% details "preuve", "open" %}

On a :
<div>
$$
\begin{array}{rcccl}
n \cdot (n-1) \cdot \ ...\ \cdot \frac{n}{2} & \leq & n \cdot (n-1) \ ... \ \cdot 1 &\leq& n \cdot \ ...\  \cdot n \\
\frac{n}{2} \cdot \frac{n}{2} \cdot \ ...\ \cdot \frac{n}{2} & \leq & n \cdot (n-1) \ ... \ \cdot 1 &\leq& n \cdot \ ...\  \cdot n \\
\end{array}
$$
</div>

Ce qui nous donne l'encadrement :

<div>
$$
\begin{array}{rcccl}
 (\frac{n}{2})^{\frac{n}{2}} & \leq & n! &\leq& (n)^{n} \\
\end{array}
$$
</div>

Qui devient en passant au $\ln$ :

<div>
$$
\begin{array}{rcccl}
\ln((\frac{n}{2})^{\frac{n}{2}}) & \leq & \ln(n!) &\leq& \ln(n^n) \\
\frac{n}{2}\ln(\frac{n}{2}) &\leq& \ln(n!) &\leq& n\ln(n)
\end{array}
$$
</div>

Poursuivons en remarquant que $\ln(n/2) = \ln(n) - \ln(2) \geq \ln(n)/2$ dès que $\ln(n) \geq 2\ln(2)$, c'est-à-dire pour $n \geq 4$. On combine cette inégalité à notre encadrement précédent pour trouver (pour $n \geq 4$) :

$$
\frac{n}{2}(\frac{1}{2}(\ln(n))) \leq \ln(n!) \leq n\ln(n)
$$

Ce qui se dérive directement, pour $n \geq 4$, en :

$$\frac{1}{4} \leq \frac{\ln(n!)}{n\ln(n)} \leq 1$$

Enfin, on peut montrer les équivalences de $\mathcal{O}$ :

- si $g(n)$ est en $\mathcal{O}(\ln(n!))$ il existe $N_0$ et $C$ tels que : $g(n) < C \cdot \ln(n!)$ pour n > $N_0$. On a donc $g(n) < C \cdot \ln(n!) < C \cdot n\ln(n)$ : $g(n)$ est en $\mathcal{O}(n\ln(n))$.
- si $g(n)$ est en $\mathcal{O}(n\ln(n))$ il existe $N_0$ et $C$ tels que : $g(n) < C \cdot n\ln(n)$ pour n > $N_0$. Pour $n > N_1 = \max(N_0, 4)$ on a donc $g(n) < C \cdot n\ln(n) \leq 4 \cdot C \cdot \ln(n!)$ : $g(n)$ est en $\mathcal{O}(\ln(n!))$.

{% enddetails %}

Cette équivalence nous donne finalement la borne minimum courante :

{% note "**Proposition**" %}
Tout algorithme de tri d'une liste à $n$ éléments est en $\Omega(n\ln(n))$ opérations.
{% endnote %}

Une borne min du problème du *"tri"* est donc $\Omega(n\ln(n))$ où $n$ est la taille du tableau en entrée. La partie suivante montrera qu'il existe des algorithmes de tri de complexité $\mathcal{O}(n\ln(n))$ ([le tri fusion par exemple](../algorithme-fusion/)), on en conclut donc un peu en avance que :

<div id="complexité-problème"></div>
{% note "**Proposition**" %}
La complexité du problème du tri est en $\Theta(n\ln(n))$ opérations.
{% endnote %}
