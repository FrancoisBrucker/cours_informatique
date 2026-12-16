---
layout: layout/post.njk

title: "Projet : tris optimaux"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Tout comme pour les tris simples, il existe de nombreux algorithmes de tri optimaux. Nous allons en voir trois, chacun avec leurs propres spécificités.

## Tim sort


[L'algorithme timsort](https://en.wikipedia.org/wiki/Timsort) est l'algorithme utilisé par python pour trier des listes :

```python
T = [1, 3, 2, 6, 4, 5]
T.sort()

print(T)
```

Ce tri modifie directement la liste (la méthode `sort`{.language-} ne rend rien) mais n'est pas **in place** au sens strict puisqu'il peut utiliser jusqu'à $n/2$ cases mémoire supplémentaires. C'est un mix entre le tri fusion et le tri par insertion. C'est un tri très efficace puisque :

{% note "**Complexités du timsort**" %}
Pour un tableau de taille $n$, [l'algorithme timsort](https://en.wikipedia.org/wiki/Timsort) a :

- une complexité de $\mathcal{O}(n\ln(n))$
- une complexité min de $\mathcal{O}(n)$ pour les tableaux (_presque_) triés
- une complexité en moyenne de $\mathcal{O}(n\ln(n))$

{% endnote %}

{% info %}
Ne perdez donc pas de temps à recoder un algorithme de tri : utilisez celui de python !
{% endinfo %}

Nous allons voir son fonctionnement en détail

### Tri par monotonie

### Tri par monotonie in place


### Algorithme final

<!-- TBD

 projet tri optimaux : tri par monotonie, voir comment on peut l'améliorer en in place  et finir sur tim sort 

-->

## Tri par patience

{% lien %}
[Tri par patience](https://en.wikipedia.org/wiki/Patience_sorting)
{% endlien %}

Si le tri par insertion est le tri du joueur de carte, le tri par patience est celui de ceux qui jouent trop au solitaire (dont moi, [et depuis très longtemps](https://www.semicolon.com/stdhistory.html)). Il fonctionne en deux temps :

1. **la distribution** : on pose les cartes une à une en plusieurs piles,
2. **le ramassage** : on reprend les cartes des piles dans l'ordre croissant.

Ce tri est optimal mais son intérêt principal est ailleurs : le nombre de piles construites lors de la distribution est exactement la longueur de la plus longue sous-suite croissante du tableau, problème que l'on a déjà résolu en $\mathcal{O}(n^2)$ [lors de l'étude des complexités](/cours/algorithmie/2-complexités/complexité-algorithmes/#plus-longue-sous-séquence).

### Principe

On lit le tableau $T$ de gauche à droite et chaque valeur, que l'on appellera _carte_, est posée sur une pile selon la règle suivante :

{% note "**Règle de distribution**" %}
La carte $x$ est posée sur la pile **la plus à gauche** dont le sommet est supérieur ou égal à $x$. Si aucune pile ne convient, on crée une nouvelle pile, à droite de toutes les autres, contenant uniquement $x$.
{% endnote %}

Une carte n'est donc jamais posée sur une carte plus petite qu'elle : de bas en haut, chaque pile est décroissante (au sens large). Une fois toutes les cartes distribuées, on les ramasse :

{% note "**Règle de ramassage**" %}
Tant qu'il reste des cartes, on prend la plus petite carte parmi les sommets des piles non vides.
{% endnote %}

Comme le sommet de chaque pile est sa plus petite carte, la carte prise est la plus petite carte restante : les cartes sont ramassées dans l'ordre croissant.

Prenons par exemple $T = [5, 2, 8, 6, 3, 6, 2, 9, 7]$. La distribution se déroule ainsi (les piles sont écrites de bas en haut) :

| cartes à distribuer       | pile 0      | pile 1      | pile 2 | pile 3   |
| ------------------------- | ----------- | ----------- | ------ | -------- |
| 5, 2, 8, 6, 3, 6, 2, 9, 7 | &nbsp;      |             |        |          |
| 2, 8, 6, 3, 6, 2, 9, 7    | **5**       |             |        |          |
| 8, 6, 3, 6, 2, 9, 7       | 5, **2**    |             |        |          |
| 6, 3, 6, 2, 9, 7          | 5, 2        | **8**       |        |          |
| 3, 6, 2, 9, 7             | 5, 2        | 8, **6**    |        |          |
| 6, 2, 9, 7                | 5, 2        | 8, 6, **3** |        |          |
| 2, 9, 7                   | 5, 2        | 8, 6, 3     | **6**  |          |
| 9, 7                      | 5, 2, **2** | 8, 6, 3     | 6      |          |
| 7                         | 5, 2, 2     | 8, 6, 3     | 6      | **9**    |
| &nbsp;                    | 5, 2, 2     | 8, 6, 3     | 6      | 9, **7** |

Le ramassage prend ensuite à chaque étape le plus petit des sommets (la carte qui va être ramassée est en gras) :

| pile 0      | pile 1      | pile 2 | pile 3   | cartes ramassées          |
| ----------- | ----------- | ------ | -------- | ------------------------- |
| 5, 2, **2** | 8, 6, 3     | 6      | 9, 7     | &nbsp;                    |
| 5, **2**    | 8, 6, 3     | 6      | 9, 7     | 2                         |
| 5           | 8, 6, **3** | 6      | 9, 7     | 2, 2                      |
| **5**       | 8, 6        | 6      | 9, 7     | 2, 2, 3                   |
|             | 8, **6**    | 6      | 9, 7     | 2, 2, 3, 5                |
|             | 8           | **6**  | 9, 7     | 2, 2, 3, 5, 6             |
|             | 8           |        | 9, **7** | 2, 2, 3, 5, 6, 6          |
|             | **8**       |        | 9        | 2, 2, 3, 5, 6, 6, 7       |
|             |             |        | **9**    | 2, 2, 3, 5, 6, 6, 7, 8    |
| &nbsp;      |             |        |          | 2, 2, 3, 5, 6, 6, 7, 8, 9 |

On obtient bien $[2, 2, 3, 5, 6, 6, 7, 8, 9]$. Ce tri fonctionne à cause de la propriété suivante :

{% exercice %}
Montrez qu'à tout moment de la distribution, les sommets des piles sont **strictement** croissants de la gauche vers la droite.
{% endexercice %}
{% details "corrigé" %}

On le montre par récurrence sur le nombre de cartes distribuées. C'est vrai lorsqu'il n'y a aucune ou une seule pile. Supposons la propriété vraie avant de poser la carte $x$ :

- si on crée une nouvelle pile, c'est que tous les sommets sont strictement plus petits que $x$ : la propriété reste vraie avec $x$ comme sommet le plus à droite.
- si on pose $x$ sur la pile $p$, alors :
  - les sommets des piles d'indices $p' < p$ sont strictement plus petits que $x$ (sinon $x$ aurait été posée sur l'une d'elles),
  - l'ancien sommet $s$ de la pile $p$ vérifie $s \geq x$ et le sommet $s'$ de la pile $p+1$ (si elle existe) vérifie $s' > s$ par hypothèse de récurrence, donc $s' > x$.

  Le nouveau sommet $x$ de la pile $p$ est donc strictement compris entre les sommets des piles $p-1$ et $p+1$ : la propriété reste vraie.

{% enddetails %}

### Pseudo-code

Plutôt que de manipuler des piles, on ne manipule que des indices du tableau $T$ (les cartes) à l'aide de deux tableaux de taille $n = T.\text{\small longueur}$ :

- `sommets[p]`{.language-} est l'indice dans $T$ de la carte au sommet de la pile `p`{.language-} (ou `∅`{.language-} si la pile est vide),
- `dessous[i]`{.language-} est l'indice dans $T$ de la carte située juste sous la carte `T[i]`{.language-} dans sa pile (ou `∅`{.language-} si `T[i]`{.language-} est en bas de sa pile).

{% exercice %}
Donnez les valeurs des tableaux `sommets`{.language-} et `dessous`{.language-} à la fin de la distribution de l'exemple $T = [5, 2, 8, 6, 3, 6, 2, 9, 7]$.
{% endexercice %}
{% details "corrigé" %}

Les indices des cartes de $T$ sont :

| indice | 0   | 1   | 2   | 3   | 4   | 5   | 6   | 7   | 8   |
| ------ | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| carte  | 5   | 2   | 8   | 6   | 3   | 6   | 2   | 9   | 7   |

En remplaçant les cartes par leurs indices, les piles (de bas en haut) sont :

- pile 0 : 0, 1, 6
- pile 1 : 2, 3, 4
- pile 2 : 5
- pile 3 : 7, 8

On a donc :

- `sommets = [6, 4, 5, 8, ∅, ∅, ∅, ∅, ∅]`{.language-} : seules les 4 premières cases sont utilisées puisqu'il y a 4 piles,
- `dessous = [∅, 0, ∅, 2, 3, ∅, 1, ∅, 7]`{.language-} : par exemple `dessous[6] = 1`{.language-} car le deuxième 2 (indice 6) est posé sur le premier 2 (indice 1), et `dessous[5] = ∅`{.language-} car le 6 d'indice 5 est seul sur la pile 2.

{% enddetails %}

{% exercice %}
Écrivez un algorithme de signature :

```pseudocode
algorithme choix_pile(T: []int, sommets: []int, nb_piles: int, x: int) → int
```

qui rend l'indice de la pile où poser la carte $x$ selon la règle de distribution, sachant que les piles d'indices `0`{.language-} à `nb_piles - 1`{.language-} sont non vides. Il rendra `nb_piles`{.language-} si aucune pile ne convient (il faut alors créer une nouvelle pile).
{% endexercice %}
{% details "corrigé" %}

```pseudocode
algorithme choix_pile(T: []int, sommets: []int, nb_piles: int, x: int) → int:
    pour chaque p de [0 .. nb_piles[:
        si T[sommets[p]] ≥ x:
            rendre p
    rendre nb_piles
```

{% enddetails %}

{% exercice %}
En utilisant l'algorithme `choix_pile`{.language-}, écrivez un algorithme de signature :

```pseudocode
algorithme distribution(T: []int, sommets: []int, dessous: []int) → int
```

qui distribue les cartes de $T$ en remplissant les tableaux `sommets`{.language-} et `dessous`{.language-} (tous deux de taille $T.\text{\small longueur}$) et qui rend le nombre de piles créées.
{% endexercice %}
{% details "corrigé" %}

```pseudocode
algorithme distribution(T: []int, sommets: []int, dessous: []int) → int:
    ref nb_piles ← 0
    ref p int
    pour chaque i de [0 .. T.longueur[:
        p ← choix_pile(T, sommets, nb_piles, T[i])
        si p == nb_piles:  # nouvelle pile
            dessous[i] ← ∅
            nb_piles ← nb_piles + 1
        sinon:
            dessous[i] ← sommets[p]
        sommets[p] ← i
    rendre nb_piles
```

{% enddetails %}

{% exercice %}
Écrivez un algorithme de signature :

```pseudocode
algorithme ramassage(T: []int, sommets: []int, dessous: []int, nb_piles: int) → []int
```

qui rend un nouveau tableau contenant les cartes de $T$ ramassées selon la règle de ramassage, à partir des tableaux `sommets`{.language-} et `dessous`{.language-} remplis par la distribution et du nombre de piles `nb_piles`{.language-}.

Lorsqu'une pile devient vide, on mettra son sommet à `∅`{.language-}.
{% endexercice %}
{% details "corrigé" %}

À chaque étape, on cherche la pile non vide de plus petit sommet, puis on retire ce sommet de sa pile :

```pseudocode
algorithme ramassage(T: []int, sommets: []int, dessous: []int, nb_piles: int) → []int:
    ref R ← [T.longueur]int
    ref m int
    pour chaque k de [0 .. T.longueur[:
        m ← ∅  # indice de la pile non vide de plus petit sommet
        pour chaque p de [0 .. nb_piles[:
            si sommets[p] ≠ ∅:
                si m == ∅:
                    m ← p
                sinon si T[sommets[p]] < T[sommets[m]]:
                    m ← p
        R[k] ← T[sommets[m]]
        sommets[m] ← dessous[sommets[m]]  # vaut ∅ si la pile m devient vide
    rendre R
```

Comme `dessous[i]`{.language-} vaut `∅`{.language-} pour une carte en bas de sa pile, retirer la dernière carte d'une pile met automatiquement son sommet à `∅`{.language-}.

{% enddetails %}

Le tri par patience est alors :

```pseudocode
algorithme patience(T: []int) → []int:
    ref sommets ← [T.longueur]int
    ref dessous ← [T.longueur]int
    ref nb_piles ← distribution(T, sommets, dessous)
    rendre ramassage(T, sommets, dessous, nb_piles)
```

{% code "python" %}

```python
def choix_pile(T, sommets, nb_piles, x):
    for p in range(nb_piles):
        if T[sommets[p]] >= x:
            return p
    return nb_piles


def distribution(T, sommets, dessous):
    nb_piles = 0
    for i in range(len(T)):
        p = choix_pile(T, sommets, nb_piles, T[i])
        if p == nb_piles:
            dessous[i] = None
            nb_piles += 1
        else:
            dessous[i] = sommets[p]
        sommets[p] = i
    return nb_piles


def ramassage(T, sommets, dessous, nb_piles):
    R = [None] * len(T)
    for k in range(len(T)):
        m = None
        for p in range(nb_piles):
            if sommets[p] is not None:
                if m is None:
                    m = p
                elif T[sommets[p]] < T[sommets[m]]:
                    m = p
        R[k] = T[sommets[m]]
        sommets[m] = dessous[sommets[m]]
    return R


def patience(T):
    sommets = [None] * len(T)
    dessous = [None] * len(T)
    nb_piles = distribution(T, sommets, dessous)
    return ramassage(T, sommets, dessous, nb_piles)


print(patience([5, 2, 8, 6, 3, 6, 2, 9, 7]))
```

{% endcode %}

{% exercice %}
Démontrez que l'algorithme `patience`{.language-} est un algorithme de tri.
{% endexercice %}
{% details "corrigé" %}

La distribution place chaque carte dans exactement une pile et, comme une carte n'est posée que sur une carte supérieure ou égale, chaque pile lue du sommet vers le bas est croissante.

Le ramassage montre l'invariant suivant : _à la fin de l'itération $k$, `R[:k+1]`{.language-} contient les $k+1$ plus petites cartes de $T$ triées et les piles contiennent exactement les autres cartes_. En effet, le sommet d'une pile est sa plus petite carte, donc le plus petit des sommets est la plus petite des cartes restantes : on l'ajoute à la fin de `R`{.language-} et on la retire de sa pile.

À la fin du ramassage, `R`{.language-} contient toutes les cartes de $T$ triées.

{% enddetails %}

{% exercice %}
Si $k$ est le nombre de piles créées, montrez que la complexité de l'algorithme `patience`{.language-} est en $\mathcal{O}(n \cdot k)$. En déduire ses complexités minimale et maximale et donnez des exemples de tableaux les réalisant.
{% endexercice %}
{% details "corrigé" %}

Chaque appel à `choix_pile`{.language-} est en $\mathcal{O}(k)$ et il y en a $n$ : la distribution est en $\mathcal{O}(n \cdot k)$. Chaque itération du ramassage parcourt toutes les piles, elle est en $\mathcal{O}(k)$ et il y a $n$ itérations : le ramassage est aussi en $\mathcal{O}(n \cdot k)$.

Comme $1 \leq k \leq n$ :

- si $T$ est décroissant, toutes les cartes vont sur la pile 0 : $k = 1$ et la complexité est en $\Theta(n)$, ce qui est la complexité minimale,
- si $T$ est strictement croissant, chaque carte crée une nouvelle pile : $k = n$ et la complexité est en $\Theta(n^2)$, ce qui est la complexité maximale.

{% enddetails %}

### Tri par patience optimal

Pour rendre le tri par patience optimal, il faut accélérer ses deux phases.

{% exercice %}
En utilisant le fait que les sommets des piles sont strictement croissants, proposez un algorithme `choix_pile`{.language-} en $\mathcal{O}(\log(k))$ et en déduire une distribution en $\mathcal{O}(n\log(k))$.
{% endexercice %}
{% details "corrigé" %}

On cherche la première pile dont le sommet est supérieur ou égal à $x$ dans une suite de sommets strictement croissante : c'est une [recherche dichotomique](/cours/algorithmie/2-complexités/complexité-algorithmes/#dichotomie).

```pseudocode
algorithme choix_pile(T: []int, sommets: []int, nb_piles: int, x: int) → int:
    si (nb_piles == 0) ou (T[sommets[nb_piles - 1]] < x):
        rendre nb_piles  # aucune pile ne convient

    ref début, fin ← 0, nb_piles - 1
    ref milieu int
    tant que début < fin:  # invariant : T[sommets[début - 1]] < x ≤ T[sommets[fin]]
        milieu ← (début + fin) // 2
        si T[sommets[milieu]] ≥ x:
            fin ← milieu
        sinon:
            début ← milieu + 1
    rendre fin
```

L'intervalle `[début .. fin]`{.language-} est divisé par deux à chaque itération : l'algorithme est en $\mathcal{O}(\log(k))$ et la distribution en $\mathcal{O}(n\log(k))$.

{% enddetails %}

{% exercice %}
Chaque pile, lue du sommet vers le bas, est triée. En utilisant l'algorithme [`combiner`{.language-}](../algorithme-fusion/#fonctionnement-colle) du tri fusion, proposez un ramassage en $\mathcal{O}(n\log(k))$.
{% endexercice %}
{% details "corrigé" %}

On commence par recopier chaque pile, du sommet vers le bas, dans un tableau : on obtient $k$ tableaux triés contenant $n$ cartes au total, en $\mathcal{O}(n)$ opérations.

On combine ensuite ces tableaux deux à deux : le premier avec le deuxième, le troisième avec le quatrième, etc. On obtient $\lceil k/2 \rceil$ tableaux triés, en $\mathcal{O}(n)$ opérations puisque `combiner`{.language-} est linéaire en la somme des tailles des deux tableaux et que chaque carte est dans un unique tableau. On recommence jusqu'à n'avoir plus qu'un tableau.

Le nombre de tableaux est divisé par deux à chaque étape, il y a donc $\lceil \log_2(k) \rceil$ étapes en $\mathcal{O}(n)$ : le ramassage est en $\mathcal{O}(n\log(k))$.

{% enddetails %}

{% note "**Complexités du tri par patience**" %}
Le tri par patience avec distribution par dichotomie et ramassage par combinaisons deux à deux est de complexité $\mathcal{O}(n\log(k))$ où $k$ est le nombre de piles. Il est donc de complexité maximale $\mathcal{O}(n\log(n))$, c'est un tri optimal, et de complexité minimale $\mathcal{O}(n)$ pour les tableaux décroissants.
{% endnote %}

### <span id="patience-sous-suite"></span>Plus longue sous-suite croissante

Revenons au problème de [la plus longue sous-suite strictement croissante](/cours/algorithmie/2-complexités/complexité-algorithmes/#plus-longue-sous-séquence) : trouver la longueur maximale d'une suite d'indices $i_1 < i_2 < \dots < i_\ell$ telle que $T[i_1] < T[i_2] < \dots < T[i_\ell]$. Pour $T = [5, 2, 8, 6, 3, 6, 2, 9, 7]$, cette longueur vaut 4 (par exemple avec la sous-suite $[2, 3, 6, 7]$)… et la distribution a créé 4 piles. Ce n'est pas un hasard :

{% note "**Théorème**" %}
Le nombre de piles créées par la distribution du tri par patience est égal à la longueur de la plus longue sous-suite strictement croissante de $T$.
{% endnote %}

Nous allons le démontrer en deux temps.

{% exercice %}
Montrez que deux cartes d'une même pile ne peuvent pas appartenir à une même sous-suite strictement croissante. En déduire que la longueur d'une plus longue sous-suite strictement croissante est inférieure ou égale au nombre de piles.
{% endexercice %}
{% details "corrigé" %}

Soient $i < j$ deux indices de cartes d'une même pile. La carte $T[j]$ a été distribuée après la carte $T[i]$, elle est donc au-dessus d'elle dans la pile. Comme une carte n'est posée que sur une carte supérieure ou égale, on a $T[j] \leq T[i]$ : les cartes $T[i]$ et $T[j]$ ne peuvent pas se suivre dans une sous-suite strictement croissante.

Une sous-suite strictement croissante contient donc au plus une carte de chaque pile : sa longueur est inférieure ou égale au nombre de piles.

{% enddetails %}

Pour la réciproque, on associe à chaque carte $T[i]$ posée sur une pile $p > 0$ la carte $\text{précédent}(T[i])$ qui est **au sommet de la pile $p-1$ au moment où l'on pose $T[i]$**.

{% exercice %}
Montrez que $\text{précédent}(T[i])$ est placée avant $T[i]$ dans $T$ et lui est strictement inférieure. En déduire qu'il existe une sous-suite strictement croissante dont la longueur est égale au nombre de piles.
{% endexercice %}
{% details "corrigé" %}

La carte $\text{précédent}(T[i])$ est déjà distribuée lorsque l'on pose $T[i]$ : elle est placée avant $T[i]$ dans $T$. Comme $T[i]$ n'a pas été posée sur la pile $p-1$, le sommet de cette pile est strictement plus petit que $T[i]$.

Partons d'une carte de la dernière pile (d'indice $k-1$) et remontons les précédents : on obtient une carte de la pile $k-2$, puis une carte de la pile $k-3$, ... jusqu'à une carte de la pile 0. On a ainsi $k$ cartes qui, lues dans l'ordre inverse, forment une sous-suite strictement croissante de $T$.

{% enddetails %}

Le théorème donne un algorithme en $\mathcal{O}(n\log(k))$ pour calculer la longueur de la plus longue sous-suite strictement croissante : il suffit de faire la distribution, en ne conservant que les sommets des piles, avec la recherche dichotomique. C'est bien mieux que l'algorithme en $\mathcal{O}(n^2)$ vu lors de l'étude des complexités !

{% exercice %}
Écrivez un algorithme en $\mathcal{O}(n\log(n))$ qui rend une plus longue sous-suite strictement croissante de $T$ (et pas seulement sa longueur).
{% endexercice %}
{% details "corrigé" %}

On remplace le tableau `dessous`{.language-} par un tableau `précédent`{.language-} qui stocke l'indice du précédent de chaque carte (ou `∅`{.language-} pour les cartes de la pile 0), et on utilise `choix_pile`{.language-} par dichotomie. On remonte ensuite les précédents depuis le sommet de la dernière pile :

```pseudocode
algorithme plus_longue_sous_suite(T: []int) → []int:
    si T.longueur == 0:
        rendre [0]int

    ref sommets ← [T.longueur]int
    ref précédent ← [T.longueur]int
    ref nb_piles ← 0
    ref p int
    pour chaque i de [0 .. T.longueur[:
        p ← choix_pile(T, sommets, nb_piles, T[i])
        si p == 0:
            précédent[i] ← ∅
        sinon:
            précédent[i] ← sommets[p - 1]
        si p == nb_piles:
            nb_piles ← nb_piles + 1
        sommets[p] ← i

    ref S ← [nb_piles]int
    ref k ← nb_piles - 1
    ref i ← sommets[nb_piles - 1]
    tant que k ≥ 0:
        S[k] ← T[i]
        i ← précédent[i]
        k ← k - 1
    rendre S
```

Pour $T = [5, 2, 8, 6, 3, 6, 2, 9, 7]$ on part du 7 (sommet de la pile 3), dont le précédent est le 6 d'indice 5, dont le précédent est le 3, dont le précédent est le 2 d'indice 1 : l'algorithme rend $[2, 3, 6, 7]$.

{% enddetails %}

{% exercice %}
Comment modifier la règle de distribution pour que le nombre de piles soit égal à la longueur de la plus longue sous-suite croissante **au sens large** ?
{% endexercice %}
{% details "corrigé" %}

Il suffit de poser la carte $x$ sur la pile la plus à gauche dont le sommet est **strictement** supérieur à $x$. Deux cartes égales ne sont alors jamais dans la même pile et toutes les preuves précédentes restent valables en échangeant les inégalités larges et strictes.

{% enddetails %}

## Cycle sort

<https://en.wikipedia.org/wiki/Cycle_sort>

> TBD opti en nb d'écriture <https://www.youtube.com/watch?v=jTN7vLqzigc>

