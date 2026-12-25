---
layout: layout/post.njk
title: "Algorithme du tri par insertion"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Le tri par insertion est un exemple d'algorithme dont les complexités minimum et maximum sont très différentes. Il est alors nécessaire de calculer la complexité en moyenne pour avoir une idée de la complexité attendue pour un tableau aléatoire (_ie_ inconnu).

Cet algorithme est une extension de [l'algorithme `est_trie`{.language-}](../../reconnaissance/#algorithme-est-trie). Plutôt que de rendre `Faux`{.language-} il répare. L'algorithme `est_trie`{.language-} répond `Faux`{.language-} au plus petit `i`{.language-} tel que `T[i] < T[i-1]`{.language-}. On est alors dans le cas où :

- `T[:i]`{.language-} est trié
- et `T[i] < T[i-1]`{.language-}

Pour que l'on puisse continuer, il faut s'arranger pour que `T[:i+1]`{.language-} soit trié. Pour cela, on peut utiliser le fait que `T[:i+1]`{.language-} est trié si et seulement si :

- `T[1] ≥ T[0]`{.language-}
- `T[2] ≥ T[1]`{.language-}
- ...
- `T[i] ≥ T[i-1]`{.language-}

Dans notre cas, toutes les conditions sont vérifiées sauf la dernière. Si l'on échange `T[i]`{.language-} et `T[i-1]`{.language-} toutes les conditions seront vérifiées sauf peut-être l'avant-dernière. Si elle n'est pas vérifiée on peut échanger `T[i-1]`{.language-} et `T[i-2]`{.language-} et alors toutes les conditions seront vérifiées sauf peut-être l'avant-avant-dernière, que l'on peut à nouveau échanger, et ainsi de suite jusqu'à ce que toutes les conditions soient vérifiées.

Cette analyse (ce n'est pas encore une preuve formelle) nous permet de dégager le principe suivant :

On vérifie itérativement que `T[i] ≥ T[i-1]`{.language-} et si ce n'est pas le cas on fait _remonter_ `T[i]`{.language-} par échanges successifs à la première place où il sera plus grand que le précédent.

Ce qui se traduit en pseudo-code :

<span id="algorithme-tri-insertion"></span>

```pseudocode/
algorithme insertion(T: []int):
    ref i, j int
    pour chaque i de [1 .. T.longueur[:  # boucle principale
        j ← i
        tant que (j > 0) ET (T[j] < T[j - 1]):  # boucle intérieure
            T[j], T[j - 1] ← T[j - 1], T[j]
            j ← j - 1
```

{% code "python" %}

```python
def insertion(T):
    for i in range(1, len(T)):
        j = i
        while (j > 0) and (T[j] < T[j - 1]):
            T[j], T[j - 1] = T[j - 1], T[j]
            j -= 1
```

{% endcode %}

L'algorithme `insertion`{.language-}, comme l'algorithme `sélection`{.language-}, **modifie** le tableau passé en paramètre : c'est [un tri in place](../algorithme-sélection/#définition-in-place).

Pour garantir que `T[j - 1]`{.language-} soit toujours valide (il faut que $j-1 \geq 0$), on place en tête de la condition `(T[j] < T[j - 1])`{.language-} de la ligne 5 [la sentinelle](https://en.wikipedia.org/wiki/Sentinel_value) `(j > 0)`{.language-}. Les deux conditions étant liées par un `ET`{.language-}, le pseudo-code (comme python et la plupart des langages de programmation) n'évaluera la seconde condition **que si la première est vérifiée** (un `ET`{.language-} ne peut être vrai que si les deux conditions sont vraies. Si la première condition est fausse, il est impossible que le `ET`{.language-} soit vrai : il est donc inutile de vérifier la seconde condition).

{% retenir %}
La technique [des sentinelles](https://en.wikipedia.org/wiki/Sentinel_value) est très pratique, cela vaut le coup de la connaître.
{% endretenir %}

## <span id="fonctionnement-insertion"></span> Fonctionnement

Tout comme pour l'algorithme de tri par sélection :

{% faire %}
Vérifiez que l'algorithme fonctionne pour :

- un petit tableau trié : `[1, 2, 3]`{.language-}
- un petit tableau non trié où le plus petit est en dernière place : `[3, 2, 1]`{.language-}
{% endfaire %}

## <span id="preuve-insertion"></span> Preuve

Le principe de programmation du tri par insertion est correct puisque `est_trie`{.language-} est prouvé. Mais il faut vérifier qu'il est bien mis en œuvre dans l'algorithme.

On a ici deux boucles imbriquées (boucle principale et intérieure), il nous faut donc a priori deux invariants de boucles, le second (du `tant que`{.language-}) nous servant à prouver le premier (du `pour chaque`{.language-}).

Comme l'algorithme du tri par insertion mime l'algorithme de reconnaissance, le premier invariant, celui de la boucle principale `pour chaque`{.language-} va être le même :

> **Invariant de boucle :** À la fin d'une itération de la boucle principale `pour chaque`{.language-}, les $i + 1$ premiers éléments du tableau sont triés.

Pour prouver cet invariant, il nous faut comprendre ce que fait la boucle `tant que`{.language-} de la boucle intérieure, c'est-à-dire lui trouver un invariant. Chaque itération de cette boucle va échanger les éléments placés en $j-1$ et $j$ et décrémenter $j$ jusqu'à ce que soit $j=0$ soit $T[j-1] \leq T[j]$. On a donc clairement l'invariant :

> **Invariant de boucle :** À la fin de chaque itération de la boucle `tant que`{.language-} $T[j] \leq T[j+1]$ si $j <i$

On peut donc démontrer l'invariant de la boucle principale `pour chaque`{.language-}.

On a $i = 1$ pour la première itération donc à l'issue de la boucle tant que :

- soit $j=i=1$ et $T[0] \leq T[1]$ (car la boucle s'est arrêtée)
- soit $j=0$ et $T[0] \leq T[1]$ (invariant de boucle)

Dans les 2 cas, les 2 premiers éléments de $T$ sont triés. L'initialisation de l'invariant est OK.

On suppose l'invariant vrai à la fin de la $(i-1)$ème itération et on regarde à la fin de la $i$ème itération.

La $i$ème itération de la boucle `pour chaque`{.language-} (ligne 3) a fonctionné ainsi :

- ligne 4 : on a : `T[:i+1] = T[:i] + [T[j]]`{.language-} ($j = i$)
- à la sortie de la boucle `tant que`{.language-}, en notant `T`{.language-} le tableau avant la boucle `tant que`{.language-} et `T'`{.language-} le tableau en fin de `tant que`{.language-}, on a :
  1. `T'[:i+1] = T[:j] + [T[i]] + T[j:i]`{.language-}
  2. `T[:j]`{.language-} trié (invariant de la boucle `pour chaque`{.language-}) et, si $j > 0$, `T[i] ≥ T[j-1]`{.language-} (car on est sorti de la boucle `tant que`{.language-})
  3. `T[j:i]`{.language-} trié (invariant de la boucle `pour chaque`{.language-}) et, si $j < i$, `T[i] < T[j]`{.language-} (invariant de la boucle `tant que`{.language-})

Les constatations précédentes nous montrent que $T'[:i+1]$ est trié, ce qui termine la preuve de l'invariant de la boucle `pour chaque`{.language-}.

On conclut la preuve de l'algorithme insertion en constatant que l'invariant de la boucle `pour chaque`{.language-} est vrai en sortie de boucle où $i=n-1$ : les $n$ premiers éléments de $T$ sont triés.

## <span id="complexités-insertion"></span> Complexités

Ligne à ligne :

1. appel de fonction : $\mathcal{O}(1)$
2. création de deux variables : $\mathcal{O}(1)$
3. $n-1$ itérations, avec $n$ la taille du tableau
4. affectation d'une variable : $\mathcal{O}(1)$
5. $K_i$ itérations ($K_i$ inconnu pour chaque $i$) et deux tests en $\mathcal{O}(1)$ pour chaque itération
6. échange de deux éléments d'un tableau : $\mathcal{O}(1)$
7. une soustraction et une affectation : $\mathcal{O}(1)$

En synthétisant tout ça on arrive à une complexité valant :

<div>
$$
C(n) = \mathcal{O}(1) + \sum_{i=1}^{n-1}(\mathcal{O}(1) + K_i \cdot \mathcal{O}(1)) = \mathcal{O}(n) + \sum_{i=1}^{n-1}\mathcal{O}(K_i)
$$
</div>

Comme $K_i$ n'est pas constant pour chaque itération de la boucle principale `pour chaque`{.language-} il faut regarder les valeurs extrêmes que peut prendre $K$ :

- si le tableau est déjà trié : on ne rentre jamais dans la boucle secondaire `tant que`{.language-} : $K = 0$ pour chaque itération.
- si le tableau est trié à l'envers : pour la $i$-ème itération de la boucle principale `pour chaque`{.language-}, on aura $K=i$. C'est de plus le maximum théorique possible ($j=i$ initialement et $j$ décroît de 1 à chaque itération de la boucle secondaire `tant que`{.language-}).

On a donc 2 cas extrêmes pour le calcul :

1. $K_i = 0$ à chaque itération et on peut considérer que $K_i = K=0$ pour tout $i$ dans le cas le plus favorable
2. $K_i$ croît de $1$ à $n-1$ à chaque itération : [la règle de croissance](../../../../2-complexités/complexité-algorithmes/#règle-croissance) nous indique qu'on peut considérer que $K_i = K=\mathcal{O}(n)$ pour tout $i$ dans le cas le moins favorable

Ce qui donne une complexité de :

{% note %}
La complexité de l'algorithme `insertion`{.language-} est ($n$ est la taille du tableau passé en entrée) :

- la **complexité min** est atteinte lorsque le tableau est déjà trié et vaut $\Theta(n)$
- la **complexité (max)** est atteinte lorsque le tableau est trié par ordre décroissant et vaut $\Theta(n^2)$

{% endnote %}

La complexité min est différente de la complexité maximale. On va donc calculer la complexité en moyenne pour connaître la complexité pour des données _standard_.

On va prendre [le modèle aléatoire](../../../../2-complexités/complexité-moyenne/#définition-modèle-tableau-aléatoire) qu'on a déjà beaucoup utilisé pour nos calculs.

Sous ce modèle, l'intuition (forgée par tous les exemples que l'on a déjà vus) nous murmure que si les valeurs du tableau sont au départ uniformément réparties on va remonter de la moitié des $i$ cases possibles à chaque itération puisque $T[i]$ a autant de chances d'être plus petit que plus grand que chacun des éléments de $T[:i]$.

Montrons-le précisément :

{% proposition %}
Le nombre moyen d'itérations $K_i$ de la boucle `tant que`{.language-} lors de la $i$ème itération de la boucle principale est égal à :

<div>
$$
\mathbb{E}[K_i] = \frac{i}{2}
$$
</div>
{% endproposition %}
{% details "preuve", "open" %}

Comme $K_i$ prend ses valeurs dans $\mathbb{N}$, [on a](/cours/misc/mathématiques/aléatoire/probabilités/#espérance-N) :

<div>
$$
\mathbb{E}[K_i] = \sum_{k\geq 0}(k\cdot\Pr[K_i = k])
$$
</div>

Comme $K_i$ dépend uniquement de la valeur de $T[i]$ par rapport aux éléments de $T[:i]$ originels, l'algorithme fait :

- $i$ remontées si $T[i]$ est le plus petit élément de $T[:i+1]$
- ...
- $0$ remontée si $T[i]$ est le plus grand élément de $T[:i+1]$

La probabilité de faire $k$ remontées est donc égale à la probabilité que $T[i]$ soit le $(i-k+1)$ème plus petit élément de $T[:i+1]$. [Cette probabilité est toujours la même](../../../../2-complexités/complexité-moyenne/#proba-k-tableau-aléatoire) et vaut $\frac{1}{i+1}$ puisque tout se passe comme si on avait une permutation d'un tableau de taille $i+1$ ($T[:i+1]$). Donc :

<div>
$$
\begin{array}{lcl}
\mathbb{E}[K_i] &=& \sum_{k=0}^{i}(k \cdot \frac{1}{i+1})\\
 &=& \frac{1}{i+1} \cdot \sum_{k=0}^{i}k\\
&=& \frac{1}{i+1}\cdot \frac{(i+1)\cdot i}{2}\\
&=& \frac{i}{2}\\
\end{array}
$$
</div>
{% enddetails %}

Le nombre moyen d'itérations de la boucle `tant que`{.language-} croît donc de $0$ à $\frac{n-1}{2}$. Par linéarité de l'espérance, le nombre moyen total d'itérations de la boucle `tant que`{.language-} vaut :

<div>
$$
\sum_{i=1}^{n-1}\mathbb{E}[K_i] = \sum_{i=1}^{n-1}\frac{i}{2} = \frac{n(n-1)}{4}
$$
</div>

C'est la moitié des $\sum_{i=1}^{n-1}i = \frac{n(n-1)}{2}$ itérations du cas le pire, où $K_i = i$. En reprenant le calcul ligne à ligne, la complexité en moyenne du tri par insertion vaut alors :

<div>
$$
C_\text{moyenne}(n) = \Theta(n) + \Theta\left(\frac{n(n-1)}{4}\right) = \Theta(n^2)
$$
</div>

{% proposition %}
La **complexité en moyenne** de l'algorithme `insertion`{.language-} est $\Theta(n^2)$ où $n$ est la taille du tableau passé en entrée.
{% endproposition %}

La complexité en moyenne est égale à la complexité maximale : le cas le meilleur arrive très rarement par rapport au cas le pire (parmi les $n!$ ordres possibles, il y en a très peu qui sont presque triés).

Cependant, **si l'on change le modèle de données** et que l'on considère des tableaux _presque triés_, la complexité en moyenne va être de l'ordre de la complexité minimale, à savoir : $\mathcal{O}(n)$

{% retenir %}
On utilise le tri par insertion lorsque nos données seront presque toujours soit déjà triées soit très peu en désordre.
{% endretenir %}

En algorithmie tout est toujours affaire de contexte, et même un algorithme mauvais dans le cas général peut se révéler très utile dans des cas spécifiques :

{% retenir %}
Choisissez toujours vos algorithmes selon la valeur de leurs paramètres.
{% endretenir %}

## Optimisation

Une implémentation courante du tri par insertion est la suivante :

```pseudocode
algorithme insertion(T: []int):
    ref i, j, courant int
    
    pour chaque i de [1 .. T.longueur[:
        courant ← T[i]
        j ← i
        tant que (j > 0) ET (courant < T[j - 1]):
            T[j] ← T[j - 1]
            j ← j - 1
        T[j] ← courant
```

{% code "python" %}

```python
def insertion(T):
    for i in range(1, len(T)):
        courant = T[i]
        j = i
        while (j > 0) and (courant < T[j - 1]):
            T[j] = T[j - 1]
            j -= 1
        T[j] = courant
```

{% endcode %}

Remarquez qu'elle ne fait pas d'échange à chaque fois. Elle se contente de faire de la place pour l'élément que l'on va insérer en décalant uniquement les valeurs du tableau. Une fois la place trouvée, il suffit de placer l'élément une fois. Finaud, non ?
