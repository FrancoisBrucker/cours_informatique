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

Le tri fusion découpe le tableau en deux moitiés sans regarder ce qu'il contient : il fait autant d'opérations pour un tableau déjà trié que pour n'importe quel autre tableau. Le tri par monotonie, à la base du timsort, profite au contraire des parties du tableau qui sont déjà triées.

{% definition "**Monotonie**" %}
Une **_monotonie_** (_run_ en anglais) d'un tableau $T$ est un sous-tableau $T[a:b]$ non vide, croissant (au sens large) et maximal : on ne peut l'agrandir ni à gauche ni à droite en restant croissant.
{% enddefinition %}

Un tableau non vide se découpe de façon unique en monotonies consécutives : une nouvelle monotonie commence à l'indice $0$ et à chaque indice $i > 0$ tel que $T[i-1] > T[i]$. Le tri par monotonie fonctionne alors en deux temps :

1. **le découpage** : on découpe le tableau en monotonies,
2. **les fusions** : on fusionne les monotonies deux à deux, comme on a combiné les piles deux à deux lors du ramassage du tri par patience, jusqu'à n'en avoir plus qu'une.

Prenons par exemple $T = [5, 2, 8, 6, 3, 6, 2, 9, 7]$. Il est formé de 6 monotonies et les fusions se déroulent ainsi :

| étape      | monotonies                                   |
| ---------- | -------------------------------------------- |
| découpage  | [5], [2, 8], [6], [3, 6], [2, 9], [7]        |
| fusion 1   | [2, 5, 8], [3, 6, 6], [2, 7, 9]              |
| fusion 2   | [2, 3, 5, 6, 6, 8], [2, 7, 9]                |
| fusion 3   | [2, 2, 3, 5, 6, 6, 7, 8, 9]                  |

Les fusions ne créent pas de nouveaux tableaux de monotonies : elles se font directement dans $T$, dont chaque monotonie est une tranche. On représente donc le découpage de $T$ en $r$ monotonies par un tableau `débuts`{.language-} de longueur $r + 1$ :

- `débuts[j]`{.language-} est l'indice dans $T$ du premier élément de la monotonie `j`{.language-}, pour $0 \leq j < r$,
- `débuts[r]`{.language-} vaut $T.\text{\small longueur}$.

La monotonie `j`{.language-} est ainsi la tranche `T[débuts[j]:débuts[j + 1]]`{.language-}. Pour l'exemple, on a `débuts = [0, 1, 3, 4, 6, 8, 9]`{.language-}.

#### Découpage

{% exercice %}
Écrivez un algorithme de signature :

```pseudocode
algorithme monotonies(T: []int) → []int
```

qui rend le tableau `débuts`{.language-} associé au découpage de $T$ en monotonies. Sa complexité doit être en $\mathcal{O}(n)$, où $n = T.\text{\small longueur}$.
{% endexercice %}
{% details "corrigé" %}

Le nombre $r$ de monotonies n'est pas connu à l'avance, mais il vaut au plus $n$. On remplit donc un tableau de longueur $n + 1$ dont on ne rend que les $r + 1$ premières cases :

```pseudocode
algorithme monotonies(T: []int) → []int:
    ref débuts ← [T.longueur + 1]int
    ref r ← 0
    pour chaque i de [0 .. T.longueur[:
        si (i == 0) ou (T[i - 1] > T[i]):  # T[i] commence une nouvelle monotonie
            débuts[r] ← i
            r ← r + 1
    débuts[r] ← T.longueur
    rendre débuts[:r + 1]
```

La boucle fait $n$ itérations en $\mathcal{O}(1)$ et la copie de la tranche finale est en $\mathcal{O}(r) = \mathcal{O}(n)$ : l'algorithme est en $\mathcal{O}(n)$ opérations. Si $T$ est vide, il rend `[0]`{.language-} : aucune monotonie.

{% enddetails %}

#### Fusions

Deux monotonies consécutives `T[a:b]`{.language-} et `T[b:c]`{.language-} sont triées : on peut les fusionner en une seule tranche triée `T[a:c]`{.language-} avec l'algorithme [`combiner`{.language-}](../algorithme-fusion/#fonctionnement-colle) du tri fusion :

```pseudocode
T[a:c] ← combiner(T[a:b], T[b:c])
```

Cette instruction est en $\mathcal{O}(c - a)$ opérations : copie des deux tranches, combinaison, puis recopie du résultat dans $T$.

{% exercice %}
Écrivez un algorithme de signature :

```pseudocode
algorithme diviser_monotonies(T: []int, débuts: []int) → []int
```

qui fusionne les monotonies deux à deux (la `0`{.language-} avec la `1`{.language-}, la `2`{.language-} avec la `3`{.language-}, etc.) et rend le tableau `débuts`{.language-} associé au nouveau découpage de $T$. Le nombre de tranches triées doit donc être divisé par deux (arrondi supérieur).

Sa complexité doit être en $\mathcal{O}(n)$.
{% endexercice %}
{% details "corrigé" %}

```pseudocode
algorithme diviser_monotonies(T: []int, débuts: []int) → []int:
    ref r ← débuts.longueur - 1  # nombre de tranches triées
    ref nouveaux ← [(r + 1) // 2 + 1]int
    ref a, b, c ← 0, 0, 0

    pour chaque j de [0 .. r // 2[:
        a, b, c ← débuts[2 * j], débuts[2 * j + 1], débuts[2 * j + 2]
        T[a:c] ← combiner(T[a:b], T[b:c])
        nouveaux[j] ← a
    si r mod 2 == 1:  # la dernière tranche n'a pas été fusionnée
        nouveaux[r // 2] ← débuts[r - 1]
    nouveaux[(r + 1) // 2] ← débuts[r]
    rendre nouveaux
```

Chaque élément de $T$ appartient à une unique tranche et donc à au plus une fusion. Chaque fusion étant linéaire en le nombre d'éléments des deux tranches fusionnées, l'algorithme est en $\mathcal{O}(n + r) = \mathcal{O}(n)$ opérations.

{% enddetails %}

Attention, après une fusion les tranches décrites par `débuts`{.language-} ne sont plus des monotonies : deux tranches triées consécutives peuvent former une tranche croissante, comme $[2, 5, 8]$ et $[9]$. Ce n'est pas un problème, l'algorithme `diviser_monotonies`{.language-} n'utilisant que le fait que chaque tranche est triée.

#### Algorithme complet

{% exercice %}
Utilisez les algorithmes précédents pour écrire l'algorithme de signature :

```pseudocode
algorithme tri_monotonie(T: []int)
```

qui trie le tableau $T$. Montrez que sa complexité est en $\mathcal{O}(n + n\ln(r))$, où $r$ est le nombre de monotonies de $T$.
{% endexercice %}
{% details "corrigé" %}

On divise le nombre de tranches triées par deux jusqu'à n'en avoir plus qu'une (ou aucune si $T$ est vide), c'est-à-dire jusqu'à ce que `débuts`{.language-} soit de longueur au plus 2 :

```pseudocode
algorithme tri_monotonie(T: []int):
    ref débuts ← monotonies(T)
    tant que débuts.longueur > 2:
        débuts ← diviser_monotonies(T, débuts)
```

Le découpage est en $\mathcal{O}(n)$. Le nombre de tranches triées est divisé par deux (arrondi supérieur) à chaque itération de la boucle `tant que`{.language-} : il y a $\lceil \log_2(r) \rceil$ itérations, chacune en $\mathcal{O}(n)$ opérations. Le tri est donc en $\mathcal{O}(n + n\ln(r))$ opérations.

{% enddetails %}

{% code "python" %}

```python
def combiner(T1, T2):
    i1, i2 = 0, 0
    T = [None] * (len(T1) + len(T2))
    for i in range(len(T)):
        if i2 == len(T2):
            T[i] = T1[i1]
            i1 += 1
        elif i1 == len(T1):
            T[i] = T2[i2]
            i2 += 1
        elif T1[i1] <= T2[i2]:
            T[i] = T1[i1]
            i1 += 1
        else:
            T[i] = T2[i2]
            i2 += 1
    return T


def monotonies(T):
    débuts = [None] * (len(T) + 1)
    r = 0
    for i in range(len(T)):
        if i == 0 or T[i - 1] > T[i]:
            débuts[r] = i
            r += 1
    débuts[r] = len(T)
    return débuts[:r + 1]


def diviser_monotonies(T, débuts):
    r = len(débuts) - 1
    nouveaux = [None] * ((r + 1) // 2 + 1)
    for j in range(r // 2):
        a, b, c = débuts[2 * j], débuts[2 * j + 1], débuts[2 * j + 2]
        T[a:c] = combiner(T[a:b], T[b:c])
        nouveaux[j] = a
    if r % 2 == 1:
        nouveaux[r // 2] = débuts[r - 1]
    nouveaux[(r + 1) // 2] = débuts[r]
    return nouveaux


def tri_monotonie(T):
    débuts = monotonies(T)
    while len(débuts) > 2:
        débuts = diviser_monotonies(T, débuts)


T = [5, 2, 8, 6, 3, 6, 2, 9, 7]
tri_monotonie(T)
print(T)
```

{% endcode %}

{% exercice %}
Donnez les complexités minimale et maximale de l'algorithme `tri_monotonie`{.language-} et des exemples de tableaux les réalisant.
{% endexercice %}
{% details "corrigé" %}

On a $1 \leq r \leq n$ pour $n \geq 1$ :

- **complexité minimale** : il faut au moins lire les $n$ éléments, la complexité minimale est donc en $\Omega(n)$. Elle est atteinte si $T$ est trié : il est formé d'une unique monotonie, $r = 1$, et seul le découpage est effectué. La complexité est en $\Theta(n)$,
- **complexité maximale** : comme $r \leq n$, la complexité est en $\mathcal{O}(n\ln(n))$. Elle est atteinte si $T$ est strictement décroissant : chaque élément forme une monotonie, $r = n$, et il faut $\lceil \log_2(n) \rceil$ itérations en $\Theta(n)$ pour fusionner les $n$ monotonies d'un seul élément. La complexité est en $\Theta(n\ln(n))$.

{% enddetails %}

C'est exactement le comportement inverse du tri par patience : les tableaux triés sont triés en temps linéaire et ce sont les tableaux strictement décroissants qui sont les plus coûteux. Plus généralement, le tri par monotonie est d'autant plus rapide que le tableau est formé de peu de longues parties déjà triées, ce qui arrive fréquemment pour des données réelles.

{% exercice %}
L'algorithme `combiner`{.language-} du tri fusion choisit l'élément de `T₂`{.language-} en cas d'égalité. Montrez qu'avec cet algorithme le tri par monotonie n'est pas [stable](/cours/algorithmie/3-problèmes-algorithmiques/tris/tris-simples/projet/#tri-stable), puis modifiez `combiner`{.language-} pour qu'il le devienne.
{% endexercice %}
{% details "corrigé" %}

Avec le tableau $T = [1, 2_a, 0, 2_b]$, formé des monotonies $[1, 2_a]$ et $[0, 2_b]$, l'algorithme `combiner`{.language-} compare $2_a$ et $2_b$ après avoir placé 0 et 1. Comme $2_a < 2_b$ est faux, il place $2_b$ avant $2_a$ : le tableau trié est $[0, 1, 2_b, 2_a]$ et le tri n'est pas stable.

Il suffit de remplacer le test `T₁[i₁] < T₂[i₂]`{.language-} par `T₁[i₁] ≤ T₂[i₂]`{.language-} dans `combiner`{.language-} pour prendre l'élément de `T₁`{.language-} en cas d'égalité (c'est ce que fait le code python précédent). Montrons qu'alors le tri est stable :

- la tranche `T[a:b]`{.language-} étant toujours située avant la tranche `T[b:c]`{.language-} dans $T$, la fusion place les éléments égaux de la première tranche avant ceux de la seconde, et garde l'ordre relatif des éléments égaux de chaque tranche,
- on ne fusionne que des tranches consécutives : par récurrence sur le nombre de fusions, chaque tranche triée contient des éléments égaux dans leur ordre relatif initial, et deux éléments égaux de deux tranches différentes sont dans le même ordre que leurs tranches.

{% enddetails %}

### Tri par monotonie in place


### Algorithme final

<!-- TBD

 projet tri optimaux : tri par monotonie, voir comment on peut l'améliorer en in place  et finir sur tim sort 

-->

## Tri par patience

{% lien %}
[Tri par patience](https://en.wikipedia.org/wiki/Patience_sorting)
{% endlien %}

Si le tri par insertion est le tri du joueur de cartes, le tri par patience est celui de ceux qui jouent trop au solitaire (dont moi, [et depuis très longtemps](https://www.semicolon.com/stdhistory.html)). Il fonctionne en deux temps :

1. **la distribution** : on pose les cartes une à une en plusieurs piles,
2. **le ramassage** : on reprend les cartes des piles dans l'ordre croissant.

Ce tri peut être rendu optimal mais son intérêt principal est ailleurs : le nombre de piles construites lors de la distribution est exactement la longueur de la plus longue sous-suite strictement croissante du tableau, problème que l'on a déjà résolu en $\mathcal{O}(n^2)$ [lors de l'étude des complexités](/cours/algorithmie/2-complexités/complexité-algorithmes/#plus-longue-sous-séquence).

### Principe

On lit le tableau $T$ de gauche à droite et chaque valeur, que l'on appellera _carte_, est posée sur une pile selon la règle suivante :

{% note "**Règle de distribution**" %}
La carte $x$ est posée sur la pile **la plus à gauche** dont le sommet est supérieur ou égal à $x$. Si aucune pile ne convient, on crée une nouvelle pile, à droite de toutes les autres, contenant uniquement $x$.
{% endnote %}

Une carte n'est donc jamais posée sur une carte plus petite qu'elle : de bas en haut, chaque pile est décroissante (au sens large). Une fois toutes les cartes distribuées, on les ramasse :

{% note "**Règle de ramassage**" %}
Tant qu'il reste des cartes, on prend la plus petite carte parmi les sommets des piles non vides.
{% endnote %}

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

On obtient bien le tableau trié $[2, 2, 3, 5, 6, 6, 7, 8, 9]$. Montrons que c'est toujours le cas :

{% exercice %}
Montrez que les cartes sont toujours ramassées dans l'ordre croissant : le tableau obtenu à l'issue du ramassage est trié.
{% endexercice %}
{% details "corrigé" %}

Une carte n'étant jamais posée sur une carte plus petite qu'elle, chaque pile est décroissante (au sens large) de bas en haut, et le reste pendant le ramassage puisqu'on ne fait qu'en retirer le sommet. Le sommet d'une pile est donc sa plus petite carte.

La plus petite des cartes restantes est dans une pile, dont elle est alors la plus petite carte : c'est son sommet. Le plus petit des sommets est donc la plus petite des cartes restantes. Chaque carte ramassée est ainsi inférieure ou égale à toutes les cartes ramassées après elle : les cartes sont ramassées dans l'ordre croissant.

{% enddetails %}

Bien implémentées, la distribution et le ramassage permettent d'obtenir un tri optimal, en $\mathcal{O}(n\ln(n))$.

### Pseudo-code

Plutôt que de manipuler des piles, on ne manipule que des indices du tableau $T$ (les cartes) à l'aide de deux tableaux de taille $n = T.\text{\small longueur}$ :

- `sommets[p]`{.language-} est l'indice dans $T$ de la carte au sommet de la pile `p`{.language-} (ou `∅`{.language-} si la pile est vide),
- `dessous[i]`{.language-} est l'indice dans $T$ de la carte située juste sous la carte `T[i]`{.language-} dans sa pile (ou `∅`{.language-} si `T[i]`{.language-} est en bas de sa pile).

{% exercice %}
Donnez les valeurs des tableaux `sommets`{.language-} et `dessous`{.language-} à la fin de la distribution de l'exemple $T = [5, 2, 8, 6, 3, 6, 2, 9, 7]$.
{% endexercice %}
{% details "corrigé" %}

Les indices des cartes de $T$ sont :

| indice |  0  |  1  |  2  |  3  |  4  |  5  | 6   | 7   | 8   |
| ------ | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| carte  |  5  |  2  |  8  |  6  |  3  |  6  | 2   | 9   | 7   |

En remplaçant les cartes par leurs indices, les piles (de bas en haut) sont :

- pile 0 : 0, 1, 6
- pile 1 : 2, 3, 4
- pile 2 : 5
- pile 3 : 7, 8

On a donc :

- `sommets = [6, 4, 5, 8, ∅, ∅, ∅, ∅, ∅]`{.language-} : seules les 4 premières cases sont utilisées puisqu'il y a 4 piles,
- `dessous = [∅, 0, ∅, 2, 3, ∅, 1, ∅, 7]`{.language-} : par exemple `dessous[6] = 1`{.language-} car le deuxième 2 (indice 6) est posé sur le premier 2 (indice 1), et `dessous[5] = ∅`{.language-} car le 6 d'indice 5 est seul sur la pile 2.

{% enddetails %}

### Distribution

{% exercice %}
Écrivez un algorithme **simple** de signature :

```pseudocode
algorithme choix_pile(T: []int, sommets: []int, nb_piles: int, x: int) → int
```

qui rend l'indice de la pile où poser la carte $x$ selon la règle de distribution, sachant que les piles d'indices `0`{.language-} à `nb_piles - 1`{.language-} sont non vides. Il rendra `nb_piles`{.language-} si aucune pile ne convient (il faut alors créer une nouvelle pile). Sa complexité doit être en $\mathcal{O}(k)$, où $k$ est le nombre de piles (`nb_piles`{.language-}).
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

Cet algorithme de choix parcourt les piles une à une pour chaque carte. On peut faire mieux, car les sommets des piles sont rangés dans un ordre bien particulier :

{% exercice %}
Montrez qu'à tout moment de la distribution, les sommets des piles sont **strictement** croissants de la gauche vers la droite.
{% endexercice %}
{% details "corrigé" %}

On le montre par récurrence sur le nombre de cartes distribuées. C'est vrai lorsqu'il n'y a aucune ou une seule pile. Supposons la propriété vraie avant de poser la carte $x$ :

- si on crée une nouvelle pile, c'est que tous les sommets sont strictement plus petits que $x$ : la propriété reste vraie avec $x$ comme sommet le plus à droite.
- si on pose $x$ sur la pile $p$, seul le sommet de cette pile change et :
  - les sommets des piles d'indices $p' < p$ sont strictement plus petits que $x$ (sinon $x$ aurait été posée sur l'une d'elles),
  - l'ancien sommet $s$ de la pile $p$ vérifie $s \geq x$ et le sommet $s'$ de la pile $p+1$ (si elle existe) vérifie $s' > s$ par hypothèse de récurrence, donc $s' > x$.

  Le nouveau sommet $x$ de la pile $p$ est donc strictement compris entre les sommets des piles $p-1$ et $p+1$ : la propriété reste vraie.

{% enddetails %}

{% exercice %}
Utilisez la propriété précédente pour modifier l'algorithme `choix_pile`{.language-} afin que sa complexité soit $\mathcal{O}(1 + \ln(k))$.
{% endexercice %}
{% details "corrigé" %}

Les sommets des piles étant triés, on peut chercher la pile sur laquelle poser la carte par [dichotomie](/cours/algorithmie/2-complexités/complexité-algorithmes/#dichotomie) : c'est la pile d'indice le plus petit dont le sommet est supérieur ou égal à $x$.

```pseudocode
algorithme choix_pile(T: []int, sommets: []int, nb_piles: int, x: int) → int:
    si (nb_piles == 0) ou (T[sommets[nb_piles - 1]] < x):
        rendre nb_piles  # aucune pile ne convient
    sinon si T[sommets[0]] ≥ x:
        rendre 0

    ref début, fin ← 0, nb_piles - 1
    ref milieu int

    tant que fin - début > 1:
        milieu ← (début + fin) // 2
        si T[sommets[milieu]] ≥ x:
            fin ← milieu
        sinon:
            début ← milieu
    rendre fin
```

> INVARIANT : au **début** de chaque itération `T[sommets[début]] < x ≤ T[sommets[fin]]`{.language-}

Les tests précédant la boucle garantissent que l'invariant est vrai au début de la première itération, et les modifications de `début`{.language-} ou de `fin`{.language-} effectuées pendant une itération le conservent pour la suivante.

L'intervalle `[début .. fin]`{.language-} est divisé par deux à chaque itération : l'algorithme se termine en $\mathcal{O}(1 + \ln(k))$ opérations.

Enfin, en sortie de boucle on a `fin = début + 1`{.language-} et l'invariant donne `T[sommets[fin - 1]] < x ≤ T[sommets[fin]]`{.language-} : les sommets des piles étant strictement croissants, `fin`{.language-} est bien l'indice le plus petit d'une pile dont le sommet est supérieur ou égal à $x$.

{% enddetails %}

On peut maintenant utiliser cet algorithme de complexité logarithmique pour faire l'étape de distribution de l'algorithme :

{% exercice %}
Utilisez l'algorithme `choix_pile`{.language-} pour créer la phase de distribution du tri. Cette phase devra être de signature :

```pseudocode
algorithme distribution(T: []int, sommets: []int, dessous: []int) → int
```

et devra, à partir d'un tableau $T$ de longueur $n$, remplir les tableaux `sommets`{.language-} et `dessous`{.language-} tous deux initialement vides et de taille $n$. Sa sortie sera égale au nombre $k$ de piles créées.

Enfin, sa complexité doit être en $\mathcal{O}(n + n\ln(k))$.
{% endexercice %}
{% info %}
On se trouve devant un algorithme qui modifie ses entrées **et** rend une sortie. Ils sont peu courants mais parfois utiles.
{% endinfo %}
{% details "corrigé" %}

```pseudocode
algorithme distribution(T: []int,
                        sommets: []int, dessous: []int  # de longueurs T.longueur et valant ∅ sur chaque case
                        ) → int:
    ref nb_piles ← 0
    ref p int
    pour chaque i de [0 .. T.longueur[:
        p ← choix_pile(T, sommets, nb_piles, T[i])
        si p == nb_piles:  # nouvelle pile
            nb_piles ← nb_piles + 1
        sinon:
            dessous[i] ← sommets[p]
        sommets[p] ← i
    rendre nb_piles
```

Chaque carte demande un appel à `choix_pile`{.language-} en $\mathcal{O}(1 + \ln(k))$ et un nombre constant d'autres opérations : la distribution est en $\mathcal{O}(n + n\ln(k))$.

{% enddetails %}

### Ramassage

{% exercice %}
Écrivez un algorithme **itératif simple** de signature :

```pseudocode
algorithme ramassage(T: []int, sommets: []int, dessous: []int, nb_piles: int) → []int
```

qui rend un nouveau tableau contenant les $n$ cartes de $T$ ramassées selon la règle de ramassage, à partir des tableaux `sommets`{.language-} et `dessous`{.language-} remplis par la distribution et du nombre $k$ de piles `nb_piles`{.language-}.

Sa complexité doit être en $\mathcal{O}(n \cdot k)$, où $n = T.\text{\small longueur}$.
{% endexercice %}
{% details "corrigé" %}

À chaque étape, on cherche la pile non vide de plus petit sommet, puis on retire ce sommet de sa pile :

```pseudocode
algorithme ramassage(T: []int, sommets: []int, dessous: []int, nb_piles: int) → []int:
    ref T' ← [T.longueur]int
    ref p int
    pour chaque i de [0 .. T.longueur[:
        p ← ∅
        pour chaque j de [0 .. nb_piles[:
            si sommets[j] ≠ ∅:
                si p == ∅:
                    p ← j
                sinon si T[sommets[j]] < T[sommets[p]]:
                    p ← j
        T'[i] ← T[sommets[p]]
        sommets[p] ← dessous[sommets[p]]  # vaut ∅ si la pile p devient vide
    rendre T'
```

Comme `dessous[i]`{.language-} vaut `∅`{.language-} pour une carte en bas de sa pile, retirer la dernière carte d'une pile met automatiquement son sommet à `∅`{.language-}.

{% enddetails %}

À la fin de la distribution, les sommets des piles sont strictement croissants. Pour accélérer l'algorithme, on pourrait donc penser à chercher le plus petit sommet par dichotomie, comme pour la distribution. Ce n'est malheureusement pas possible car le ramassage ne conserve pas cette propriété : retirer le sommet d'une pile fait apparaître la carte située en dessous, qui peut être plus grande que les sommets des piles suivantes. C'est le cas dans l'exemple : après le ramassage des deux 2, le sommet de la pile 0 vaut 5, qui est plus grand que le sommet 3 de la pile 1.

On peut cependant faire mieux que parcourir toutes les piles à chaque carte ramassée, en remarquant que chaque pile, lue du sommet vers le bas, est triée. Or on connaît un moyen efficace de combiner deux suites triées en une seule suite triée : l'algorithme [`combiner`{.language-}](../algorithme-fusion/#fonctionnement-colle) du tri fusion.

{% exercice %}
Proposez un algorithme permettant de combiner deux piles de cartes en une seule en temps linéaire.
{% endexercice %}
{% details "corrigé" %}

Une pile est décrite par l'indice de sa carte du sommet, et on la parcourt du sommet vers le bas grâce au tableau `dessous`{.language-} : lue du sommet vers le bas, elle est triée par ordre croissant. On peut donc reprendre le principe de `combiner`{.language-} : on compare les sommets des deux piles et on prend le plus petit.

Ce principe s'écrit naturellement de façon récursive : la plus petite des deux cartes au sommet est le sommet de la nouvelle pile, et on place sous elle la combinaison de ce qui reste des deux piles.

L'algorithme suivant combine les piles de sommets d'indices `s1`{.language-} et `s2`{.language-} et rend l'indice du sommet de la pile obtenue :

```pseudocode
algorithme combiner_piles(T: []int, dessous: []int, s1: int, s2: int) → int:
    si s1 == ∅:
        rendre s2
    si s2 == ∅:
        rendre s1

    si T[s1] ≤ T[s2]:
        dessous[s1] ← combiner_piles(T, dessous, dessous[s1], s2)
        rendre s1
    sinon:
        dessous[s2] ← combiner_piles(T, dessous, s1, dessous[s2])
        rendre s2
```

L'algorithme est correct par récurrence sur le nombre total de cartes des deux piles : si l'une des piles est vide, l'autre est le résultat. Sinon, en supposant que `T[s1] ≤ T[s2]`{.language-}, la carte `T[s1]`{.language-} est la plus petite des deux piles et, par hypothèse de récurrence, l'appel récursif rend le sommet d'une pile triée contenant toutes les autres cartes : poser `T[s1]`{.language-} dessus donne bien une pile triée. Le cas `T[s1] > T[s2]`{.language-} est identique.

Chaque appel récursif retire une carte de l'une des deux piles et effectue un nombre constant d'autres opérations : il y a au plus $n_1 + n_2$ appels et l'algorithme est en $\mathcal{O}(n_1 + n_2)$ opérations, où $n_1$ et $n_2$ sont les nombres de cartes des deux piles.

On remarque qu'on n'utilise aucun tableau supplémentaire : seul le tableau `dessous`{.language-} est modifié.

{% enddetails %}

On ne peut cependant pas itérer naïvement ce processus. Faire grossir une unique pile en combinant la pile 0 avec la pile 1, puis le résultat avec la pile 2, et ainsi de suite jusqu'à n'avoir plus qu'une seule pile, ne fait rien gagner. En effet, si les piles contiennent $n_0, n_1, \dots, n_{k-1}$ cartes, la $i$-ème combinaison est linéaire en le nombre de cartes des deux piles combinées, c'est-à-dire en $n_0 + \dots + n_i$, et le ramassage est alors de complexité $\mathcal{O}\left(\sum_{i=1}^{k-1} (n_0 + \dots + n_i)\right) = \mathcal{O}(k\cdot n)$, comme le ramassage simple. Cette borne est atteinte pour un tableau strictement croissant : il y a $k = n$ piles d'une seule carte et le ramassage est en $\Theta(n^2)$.

Il faut ruser pour ne pas déplacer trop de fois les mêmes cartes.

{% exercice %}
Proposez un algorithme linéaire en nombre de cartes permettant de diviser par deux (arrondi supérieur) le nombre de piles.
{% endexercice %}
{% details "corrigé" %}

On combine les piles deux à deux : la pile 0 avec la pile 1, la pile 2 avec la pile 3, etc. Le résultat de la combinaison des piles `2 * j`{.language-} et `2 * j + 1`{.language-} devient la pile `j`{.language-}. Si le nombre de piles est impair, la dernière pile n'est combinée avec aucune autre et est simplement déplacée.

L'algorithme suivant modifie les tableaux `sommets`{.language-} et `dessous`{.language-} et rend le nouveau nombre de piles :

```pseudocode
algorithme diviser_piles(T: []int, sommets: []int, dessous: []int, nb_piles: int) → int:
    pour chaque j de [0 .. nb_piles // 2[:
        sommets[j] ← combiner_piles(T, dessous, sommets[2 * j], sommets[2 * j + 1])
    si nb_piles mod 2 == 1:  # la dernière pile n'a pas été combinée
        sommets[nb_piles // 2] ← sommets[nb_piles - 1]
    rendre (nb_piles + 1) // 2
```

Le calcul de `sommets[j]`{.language-} n'utilise que les sommets des piles `2 * j`{.language-} et `2 * j + 1`{.language-}, d'indices supérieurs ou égaux à `j`{.language-}, qui n'ont pas encore été écrasés : on peut ranger les nouvelles piles dans le tableau `sommets`{.language-} lui-même.

Chaque carte appartient à une unique pile et donc à au plus une combinaison. Comme `combiner_piles`{.language-} est linéaire en le nombre de cartes des deux piles combinées, l'algorithme est en $\mathcal{O}(n + k) = \mathcal{O}(n)$ opérations puisque $k \leq n$.

{% enddetails %}

{% exercice %}
Utilisez l'algorithme précédent pour améliorer l'algorithme de ramassage afin qu'il soit de complexité $\mathcal{O}(n + n\ln(k))$.
{% endexercice %}
{% details "corrigé" %}

On divise le nombre de piles par deux jusqu'à n'avoir plus qu'une seule pile, triée du sommet vers le bas, que l'on recopie dans un tableau :

```pseudocode
algorithme ramassage(T: []int, sommets: []int, dessous: []int, nb_piles: int) → []int:
    ref T' ← [T.longueur]int
    si nb_piles == 0:  # T est vide
        rendre T'

    tant que nb_piles > 1:
        nb_piles ← diviser_piles(T, sommets, dessous, nb_piles)

    ref i ← sommets[0]
    pour chaque j de [0 .. T.longueur[:
        T'[j] ← T[i]
        i ← dessous[i]
    rendre T'
```

Le nombre de piles est divisé par deux (arrondi supérieur) à chaque itération de la boucle `tant que`{.language-} : il y a $\lceil \log_2(k) \rceil$ itérations, chacune en $\mathcal{O}(n)$ opérations. La recopie finale est en $\mathcal{O}(n)$ : le ramassage est en $\mathcal{O}(n + n\ln(k))$ opérations.

Chaque carte change de pile au plus une fois par itération : elle est déplacée $\mathcal{O}(\ln(k))$ fois en tout, et non $\mathcal{O}(k)$ fois comme dans la combinaison itérative d'une pile de plus en plus grande.

{% enddetails %}

### Algorithme complet

Le tri par patience utilise les versions optimisées de la distribution (par dichotomie) et du ramassage (par combinaisons deux à deux) :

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
    if nb_piles == 0 or T[sommets[nb_piles - 1]] < x:
        return nb_piles
    elif T[sommets[0]] >= x:
        return 0

    début, fin = 0, nb_piles - 1
    while fin - début > 1:
        milieu = (début + fin) // 2
        if T[sommets[milieu]] >= x:
            fin = milieu
        else:
            début = milieu
    return fin


def distribution(T, sommets, dessous):
    nb_piles = 0
    for i in range(len(T)):
        p = choix_pile(T, sommets, nb_piles, T[i])
        if p == nb_piles:
            nb_piles += 1
        else:
            dessous[i] = sommets[p]
        sommets[p] = i
    return nb_piles


def combiner_piles(T, dessous, s1, s2):
    if s1 is None:
        return s2
    if s2 is None:
        return s1

    if T[s1] <= T[s2]:
        dessous[s1] = combiner_piles(T, dessous, dessous[s1], s2)
        return s1
    else:
        dessous[s2] = combiner_piles(T, dessous, s1, dessous[s2])
        return s2


def diviser_piles(T, sommets, dessous, nb_piles):
    for j in range(nb_piles // 2):
        sommets[j] = combiner_piles(T, dessous, sommets[2 * j], sommets[2 * j + 1])
    if nb_piles % 2 == 1:
        sommets[nb_piles // 2] = sommets[nb_piles - 1]
    return (nb_piles + 1) // 2


def ramassage(T, sommets, dessous, nb_piles):
    T2 = [None] * len(T)
    if nb_piles == 0:
        return T2

    while nb_piles > 1:
        nb_piles = diviser_piles(T, sommets, dessous, nb_piles)

    i = sommets[0]
    for j in range(len(T)):
        T2[j] = T[i]
        i = dessous[i]
    return T2


def patience(T):
    sommets = [None] * len(T)
    dessous = [None] * len(T)
    nb_piles = distribution(T, sommets, dessous)
    return ramassage(T, sommets, dessous, nb_piles)


print(patience([5, 2, 8, 6, 3, 6, 2, 9, 7]))
```

La profondeur de récursion de `combiner_piles`{.language-} peut atteindre le nombre total de cartes des deux piles combinées, alors que python limite par défaut le nombre d'appels récursifs imbriqués à 1000 (valeur donnée par `sys.getrecursionlimit()`{.language-}). Le code précédent produit donc une erreur `RecursionError`{.language-} dès que l'on combine deux piles contenant ensemble plus de 1000 cartes, ce qui arrive pour des tableaux de quelques milliers d'éléments.

Pour trier de grands tableaux, il faut [augmenter cette limite](/cours/algorithmie/2-complexités/projet-complexité-code/#complexite-d-un-algorithme-recursif) au début du programme.

{% endcode %}

{% exercice %}
Donnez les complexités minimale et maximale de l'algorithme `patience`{.language-} et des exemples de tableaux les réalisant.
{% endexercice %}
{% details "corrigé" %}

Notons $k$ le nombre de piles créées, avec $1 \leq k \leq n$ (pour $n \geq 1$).

- la distribution fait $n$ appels à `choix_pile`{.language-}, chacun en $\mathcal{O}(1 + \ln(k))$ : elle est en $\mathcal{O}(n + n\ln(k))$,
- le ramassage fait $\lceil \log_2(k) \rceil$ divisions par deux du nombre de piles en $\mathcal{O}(n)$ chacune puis recopie l'unique pile restante en $\mathcal{O}(n)$ : il est en $\mathcal{O}(n + n\ln(k))$.

L'algorithme `patience`{.language-} est donc en $\mathcal{O}(n + n\ln(k))$ :

- **complexité minimale** : il faut au moins lire les $n$ cartes, la complexité minimale est donc en $\Omega(n)$. Elle est atteinte si $T$ est décroissant : toutes les cartes vont sur la pile 0, $k = 1$ et la complexité est en $\Theta(n)$,
- **complexité maximale** : comme $k \leq n$, la complexité est en $\mathcal{O}(n\ln(n))$. Elle est atteinte si $T$ est strictement croissant : chaque carte crée une nouvelle pile et $k = n$. La distribution est alors en $\Theta(n)$ (chaque appel à `choix_pile`{.language-} s'arrête au premier test), mais le ramassage doit combiner $n$ piles d'une seule carte, ce qui prend $\lceil \log_2(n) \rceil$ étapes en $\Theta(n)$ : la complexité est en $\Theta(n\ln(n))$.

{% enddetails %}

Finalement, ce tri qui semblait n'être qu'un jeu est un tri optimal, avec une propriété remarquable :

- il est de complexité maximale $\Theta(n\ln(n))$ pour les tableaux strictement croissants,
- il est de complexité minimale $\Theta(n)$ pour les tableaux décroissants.

Contrairement au tri par insertion, qui est linéaire pour les tableaux déjà triés, ce sont ici les tableaux triés qui sont les plus coûteux à trier.

### <span id="patience-sous-suite"></span>Nombre de piles créées

Terminons cette partie en examinant le nombre de piles créées pour un tableau donné. On va montrer la proposition suivante :

{% note "**Proposition**" %}
Le nombre de piles créées par la distribution du tri par patience est égal à la longueur de [la plus longue sous-suite strictement croissante](/cours/algorithmie/2-complexités/complexité-algorithmes/#plus-longue-sous-séquence) de $T$.
{% endnote %}

Elle va nous permettre de calculer cette longueur bien plus rapidement !

Pour prouver l'égalité, on va prouver les deux inégalités. Commençons par montrer que la longueur d'une plus longue sous-suite strictement croissante est inférieure ou égale au nombre de piles :

{% exercice %}
Montrez que deux cartes d'une même pile ne peuvent pas appartenir à une même sous-suite strictement croissante. En déduire que la longueur d'une plus longue sous-suite strictement croissante est inférieure ou égale au nombre de piles.
{% endexercice %}
{% details "corrigé" %}

Soient $i < j$ deux indices de cartes d'une même pile. La carte $T[j]$ a été distribuée après la carte $T[i]$, elle est donc au-dessus d'elle dans la pile. Comme une carte n'est posée que sur une carte supérieure ou égale, on a $T[j] \leq T[i]$ : les cartes $T[i]$ et $T[j]$ ne peuvent pas se suivre dans une sous-suite strictement croissante.

Une sous-suite strictement croissante contient donc au plus une carte de chaque pile : sa longueur est inférieure ou égale au nombre de piles.

{% enddetails %}

Pour l'inégalité inverse, il suffit d'exhiber une sous-suite strictement croissante dont la longueur est égale au nombre de piles :

{% exercice %}
Montrez par récurrence sur le nombre de cartes distribuées l'invariant suivant :

> **INVARIANT :** toute carte posée sur la pile $p$ termine une sous-suite strictement croissante de $T$ de longueur $p + 1$.

En déduire qu'il existe une sous-suite strictement croissante dont la longueur est égale au nombre de piles.
{% endexercice %}
{% details "corrigé" %}

L'invariant est vrai lorsqu'aucune carte n'est distribuée. Supposons-le vrai avant de poser la carte $x$ sur la pile $p$ :

- si $p = 0$, la sous-suite réduite à $x$ est de longueur $1 = p + 1$,
- si $p > 0$, notons $y$ le sommet de la pile $p - 1$ au moment où l'on pose $x$. La carte $y$ est déjà distribuée : elle est placée avant $x$ dans $T$. Comme $x$ n'a pas été posée sur la pile $p - 1$, on a $y < x$. Par hypothèse de récurrence, $y$ termine une sous-suite strictement croissante de longueur $p$ : en lui ajoutant $x$, on obtient une sous-suite strictement croissante de longueur $p + 1$ terminée par $x$.

À la fin de la distribution, une carte de la dernière pile, d'indice $k - 1$, termine donc une sous-suite strictement croissante de longueur $k$.

{% enddetails %}

La proposition donne un algorithme en $\mathcal{O}(n + n\ln(k))$ pour calculer la longueur de la plus longue sous-suite strictement croissante : c'est la sortie de l'algorithme `distribution`{.language-}. C'est bien mieux que l'algorithme en $\mathcal{O}(n^2)$ vu lors de l'étude des complexités !

On peut maintenant utiliser l'invariant de la question précédente pour trouver une plus longue sous-suite strictement croissante. Pour une carte $T[i]$ de la pile $p + 1$, la carte qui la précède dans la sous-suite est le sommet de la pile $p$ au moment où l'on a posé $T[i]$. Il faut donc savoir trouver, dans chaque pile, la carte qui était à son sommet à un moment donné de la distribution.

Il n'est pas nécessaire de stocker ces cartes pendant la distribution : on peut les retrouver à la fin de celle-ci grâce aux tableaux `sommets`{.language-} et `dessous`{.language-}.

{% exercice %}
Montrez que dans chaque pile, les indices dans $T$ des cartes sont décroissants du sommet vers le bas. En déduire un algorithme de signature :

```pseudocode
algorithme sommet_avant(sommets: []int, dessous: []int, p: int, i: int) → int
```

qui rend l'indice de la carte qui était au sommet de la pile $p$ au moment où l'on a posé la carte $T[i]$, si la pile $p$ était non vide à ce moment. Sa complexité doit être en $\mathcal{O}(n_p)$, où $n_p$ est le nombre de cartes de la pile $p$.
{% endexercice %}
{% details "corrigé" %}

Les cartes sont distribuées dans l'ordre de leurs indices et chaque carte est posée au sommet d'une pile : plus une carte est haute dans sa pile, plus elle a été posée tard et plus son indice est grand.

Le sommet de la pile $p$ au moment où l'on a posé $T[i]$ est donc la carte de la pile $p$ de plus grand indice inférieur à $i$ : les cartes posées sur la pile $p$ après $T[i]$ sont exactement celles d'indices supérieurs à $i$. On la trouve en descendant la pile $p$ depuis son sommet tant que les indices sont supérieurs à $i$ :

```pseudocode
algorithme sommet_avant(sommets: []int, dessous: []int, p: int, i: int) → int:
    ref j ← sommets[p]
    tant que j > i:  # carte posée sur la pile p après T[i]
        j ← dessous[j]
    rendre j
```

La pile $p$ étant non vide lorsque l'on a posé $T[i]$, elle contient une carte d'indice inférieur à $i$ : la boucle s'arrête avant d'atteindre le bas de la pile. Chaque itération descend d'une carte dans la pile $p$ : l'algorithme est en $\mathcal{O}(n_p)$.

{% enddetails %}

On peut maintenant reconstruire une plus longue sous-suite strictement croissante :

{% exercice %}
Écrivez un algorithme en $\mathcal{O}(n + n\ln(k))$, où $k$ est la longueur d'une plus longue sous-suite strictement croissante de $T$, qui rend une telle sous-suite.
{% endexercice %}
{% details "corrigé" %}

On fait la distribution, puis on remonte les piles depuis le sommet de la dernière pile en utilisant `sommet_avant`{.language-} :

```pseudocode
algorithme plus_longue_sous_suite(T: []int) → []int:
    ref sommets ← [T.longueur]int
    ref dessous ← [T.longueur]int
    ref k ← distribution(T, sommets, dessous)

    ref S ← [k]int
    si k == 0:
        rendre S

    ref i ← sommets[k - 1]
    S[k - 1] ← T[i]
    ref p ← k - 2
    tant que p ≥ 0:
        i ← sommet_avant(sommets, dessous, p, i)
        S[p] ← T[i]
        p ← p - 1
    rendre S
```

La pile $p$ existait déjà lorsque l'on a posé $T[i]$ sur la pile $p + 1$ : l'appel à `sommet_avant`{.language-} est correct. Comme dans la preuve de l'invariant, la carte rendue est placée avant $T[i]$ dans $T$ et lui est strictement inférieure. Le tableau $S$ est donc une sous-suite strictement croissante de $T$ de longueur $k$, c'est-à-dire de longueur maximale.

La distribution est en $\mathcal{O}(n + n\ln(k))$. On appelle ensuite `sommet_avant`{.language-} une fois par pile, en $\mathcal{O}(n_p)$ pour la pile $p$ : la remontée est en $\mathcal{O}(\sum_p n_p) = \mathcal{O}(n)$ et l'algorithme en $\mathcal{O}(n + n\ln(k))$.

Pour $T = [5, 2, 8, 6, 3, 6, 2, 9, 7]$, on part du 7 d'indice 8, sommet de la pile 3. Le sommet de la pile 2 est le 6 d'indice 5 < 8. Dans la pile 1, on part du 3 d'indice 4 < 5. Dans la pile 0, on part du 2 d'indice 6 > 4 puis on descend au 2 d'indice 1 < 4. L'algorithme rend $[2, 3, 6, 7]$.

{% enddetails %}

Comme $k \leq n$, c'est mieux que $\mathcal{O}(n\ln(n))$.

## Cycle sort

<https://en.wikipedia.org/wiki/Cycle_sort>

> TBD opti en nb d'écriture <https://www.youtube.com/watch?v=jTN7vLqzigc>

