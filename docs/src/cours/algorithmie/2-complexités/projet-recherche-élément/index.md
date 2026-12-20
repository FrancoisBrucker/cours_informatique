---
layout: layout/post.njk

title: "Projet : Algorithmes classiques de recherche"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Les trois exercices sont des variations d'algorithme cherchant un élément particulier dans un tableau. Ils sont fondamentaux pour le calcul de complexités, en particulier la complexité en moyenne.

Apprenez-les car ils sont souvent utilisés comme briques d'algorithmes plus complexes. Apprenez également les méthodes utilisées pour leurs calculs de complexité : elles vous permettront de vous en sortir pour une grande majorité des calculs que vous aurez besoin de faire.

{% attention %}
Ces exercices sont plus durs que ceux précédemment vus et sont de difficulté croissante (le dernier est **très** dur mais c'est aussi le plus joli). Donc :

1. commencez par faire et intégrer les exercices précédents,
2. faites ces exercices, quitte à regarder les solutions, et comprenez les raisonnements faits,
3. ajoutez à votre besace de techniques et méthodes de calcul de complexité les différentes astuces et outils utilisés ici.
{% endattention %}

## Col de tableaux

Le but de cet exercice est d'étudier les **_cols_** d'un tableau.

{% definition "Col d'un tableau" %}
Un **_col_** d'un tableau d'entiers $T$ de taille $n > 1$ est un indice $0 \leq i < n$ tel que :

- soit $i = 0$ et $T[i] \leq T[1]$
- soit $i = n-1$ et $T[i] \leq T[n-2]$
- soit $0 < i < n-1$ et $T[i] \leq \min(T[i-1], T[i+1])$

{% enddefinition %}

### Existence

{% exercice %}
Montrer que tout tableau d'entiers $T$ de taille $n > 1$ contient au moins 1 col.
{% endexercice %}
{% details "corrigé" %}

On donne trois preuves possibles.

#### En reprenant la définition

Si la première condition ($i=0$) est vérifiée, le tableau contient un col. On la suppose donc non vérifiée : $T[0] > T[1]$. De même, si la seconde condition ($i=n-1$) est vérifiée, le tableau contient également un col. Supposons-la donc également non vérifiée : $T[n-2] < T[n-1]$.

Les deux conditions précédentes montrent qu'il existe $n-1 > i^\star > 0$ le plus petit indice tel que $T[i^\star] \leq T[i^\star +1]$. On a alors : $T[i^\star -1] > T[i^\star ] \leq T[i^\star +1]$ et $i^\star$ est un col.

#### On utilise une astuce

Un tableau d'entiers possède forcément un élément minimum. Il existe donc $i^\star$ tel que $T[i^\star] \leq T[i]$ pour tout $0 \leq i < n$. De là :

- soit $i^\star = 0$ et $T[i^\star] \leq T[1]$
- soit $i^\star = n-1$ et $T[i^\star] \leq T[n-2]$
- soit $0 < i^\star < n-1$ et $T[i^\star] \leq \min(T[i^\star-1], T[i^\star+1])$

Simple et efficace, non ?

#### Par récurrence

On montre par récurrence sur la taille $n$ du tableau qu'il existe toujours un col.

1. Initialisation. Si $n=2$ soit $T[0] \leq T[1]$ soit $T[0] \geq T[1]$ (ce qui est équivalent pour $n=2$ à $T[n-1] \leq T[n-2]$). Ces deux cas correspondent aux deux premières possibilités pour un col.
2. on suppose la propriété vraie pour $n \geq 2$. Et on se donne un tableau $T$ de taille $n+1$.
3. l'hypothèse de récurrence stipule que le tableau $T'$ constitué des $n$ premières cases de $T$ ($T'= T[:-1]$) possède un col, disons à l'indice $i^\star$. 3 cas sont possibles :
   1. $i^\star = 0$ et $T'[0] \leq T'[1]$ ce qui implique $T[0] \leq T[1]$ : $i^\star$ est aussi un col pour $T$
   2. $0 < i^\star < n-1$ et $T'[i^\star] \leq \min(T'[i^\star-1], T'[i^\star+1])$ ce qui implique $T[i^\star] \leq \min(T[i^\star-1], T[i^\star+1])$ : $i^\star$ est aussi un col pour $T$
   3. $i^\star = n-1$ et $T'[n-1] \leq T'[n-2]$ ce qui implique $T[n-1] \leq T[n-2]$. On conclut en remarquant que :
      1. soit $T[n] \geq T[n-1]$ et $T[i^\star] \leq \min(T[i^\star-1], T[i^\star+1])$ : $i^\star$ est aussi un col pour $T$
      2. soit $T[n] < T[n-1]$ et $n$ est un col pour $T$.

{% enddetails %}

### Découverte

{% exercice %}
Donnez un algorithme nommé `trouve(T)`{.language-} permettant de trouver un col d'un tableau d'entiers $T$ de taille $n > 1$ passé en paramètre en $\mathcal{O}(n)$ opérations.

Vous expliciterez :

- que la complexité de votre algorithme est bien celle demandée,
- qu'il trouve bien un col.

{% endexercice %}
{% details "corrigé" %}

La preuve de la 1re question montrant qu'il existe forcément un col, l'algorithme suivant qui mime directement la définition (lignes 2-3 : 1re condition, lignes 5-6 : 2e condition et lignes 8-10 : 3e condition) trouvera forcément un col :

```pseudocode/
algorithme trouve(T: []int) → int:  # T.longueur > 1
    si T[0] ≤ T[1]:
        rendre 0

    si T[-1] ≤ T[-2]:
        rendre T.longueur - 1

    pour chaque i de [1 .. T.longueur - 1[:
        si T[i] ≤ min(T[i-1], T[i + 1]):
            rendre i
```

Sa complexité dans le cas le pire a lieu pour les tableaux dont le premier et seul col se trouve à l'avant-dernier indice (comme pour le tableau $[5, 4, 3, 2, 1, 2]$ par exemple), forçant l'algorithme à :

- faire échouer le 1er test de la ligne 2 en $\mathcal{O}(1)$ opérations
- faire échouer le 2e test de la ligne 5 en $\mathcal{O}(1)$ opérations
- faire les $\mathcal{O}(n)$ itérations de la boucle `pour chaque`{.language-} en :
  - faisant échouer tous les tests sauf le dernier en $\mathcal{O}(1)$ opérations
  - réussissant le dernier test et en faisant un retour de fonction en $\mathcal{O}(1)$ opérations

La complexité totale maximale est alors :

<div>
$$
C(n) = \mathcal{O}(1) + \mathcal{O}(1) + \mathcal{O}(n) \cdot (\mathcal{O}(1) + \mathcal{O}(1)) = \mathcal{O}(n)
$$
</div>

On peut aussi utiliser la preuve précédente et _simplifier_ la boucle `pour chaque`{.language-} en gardant la même complexité :

```pseudocode
algorithme trouve(T: []int) → int:  # T.longueur > 1
    si T[0] ≤ T[1]:
        rendre 0

    si T[-1] ≤ T[-2]:
        rendre T.longueur - 1

    pour chaque i de [1 .. T.longueur - 1[:
        si T[i] ≤ T[i + 1]:
            rendre i

```

{% enddetails %}

### Rapidité

{% exercice %}
Donnez (et prouvez) un algorithme en $\mathcal{O}(\ln(n))$ pour résoudre le problème.
{% endexercice %}
{% info %}
Qui dit $\ln$ dans un tableau dit souvent dichotomie.
{% endinfo %}
{% details "corrigé" %}

L'algorithme suivant fonctionne :

```pseudocode
algorithme trouve_vite(T: []int) → int:    # T.longueur > 1
    si T[0] ≤ T[1]:
        rendre 0

    si T[-1] ≤ T[-2]:
        rendre T.longueur - 1

    ref début ← 0
    ref fin ← T.longueur - 1
    ref milieu int

    tant que Vrai:
        milieu ← (fin + début) // 2
        si T[milieu] ≤ min(T[milieu - 1], T[milieu + 1]):
            rendre milieu

        si T[milieu] > T[milieu - 1]:
            fin ← milieu
        sinon:
            début ← milieu
```

{% code "python" %}

```python/
def trouve_vite(T):
    if T[0] <= T[1]:
        return 0

    if T[-1] <= T[-2]:
        return len(T) - 1

    début = 0
    fin = len(T) - 1

    while True:
        milieu = (fin + début) // 2
        if T[milieu] <= min(T[milieu - 1], T[milieu + 1]):
            return milieu

        if T[milieu] > T[milieu - 1]:
            fin = milieu
        else:
            début = milieu

```

{% endcode %}

La preuve d'existence de la première question montre que pour tout $i + 1 < j$, si $T[i] > T[i+1]$ et $T[j] > T[j-1]$, alors il existe un indice $i < k < j$ tel que $k$ soit un col du tableau.

L'invariant de boucle de la boucle `tant que`{.language-} est alors :

> **Invariant de boucle :** À la fin de chaque itération de la boucle `tant que`{.language-}, soit :
>
> - `milieu`{.language-} est un col (et l'algorithme s'est arrêté)
> - `milieu`{.language-} n'est pas un col et :
>   - `début + 1 < fin`{.language-}
>   - `T[début] > T[début+1]`{.language-} et `T[fin] > T[fin-1]`{.language-}

Avant la première itération on a `T[début] > T[début+1]`{.language-} et `T[fin] > T[fin-1]`{.language-} (puisque `T[0] > T[1]`{.language-} et `T[-1] > T[-2]`{.language-}), et donc aussi `début + 1 < fin`{.language-} (sinon on aurait à la fois `T[début] > T[fin]`{.language-} et `T[fin] > T[début]`{.language-}). À la fin de la première itération, on a soit :

- `T[milieu] ≤ min(T[milieu - 1], T[milieu + 1])`{.language-} et `milieu`{.language-} est un col
- `fin' = milieu`{.language-} et `début' = début`{.language-} si `T[milieu] > T[milieu - 1]`{.language-}. On a bien `T[fin'] > T[fin'-1]`{.language-} et `T[début'] > T[début'+1]`{.language-}, ce qui implique comme précédemment `début' + 1 < fin'`{.language-} : l'invariant est vérifié.
- `fin' = fin`{.language-} et `début' = milieu`{.language-} si `T[milieu] ≤ T[milieu - 1]`{.language-} et (comme `milieu`{.language-} n'est pas un col) `T[milieu] > T[milieu + 1]`{.language-}. On a bien `T[début'] > T[début'+1]`{.language-} et `T[fin'] > T[fin'-1]`{.language-}, ce qui implique `début' + 1 < fin'`{.language-} : l'invariant est vérifié.

La même démonstration fonctionne à l'identique à la fin de l'itération $i+1$ si l'invariant est vrai à la fin de l'itération $i$.

Comme `fin - début`{.language-} est un entier toujours supérieur ou égal à 2 tant que `milieu`{.language-} n'est pas un col et qu'il diminue strictement à chaque itération de la boucle `tant que`{.language-}, il arrivera **forcément** un moment où `milieu`{.language-} sera un col.

La procédure de la boucle `tant que`{.language-} est identique à la recherche dichotomique puisque l'on se place toujours au milieu de l'espace de recherche. Le cours nous indiquant que la complexité de la recherche dichotomique est $\mathcal{O}(\log_2(n)) = \mathcal{O}(\ln(n))$, on en conclut que l'algorithme `trouve_vite(T)`{.language-} est également en $\mathcal{O}(\ln(n))$ opérations.

{% enddetails %}

{% exercice %}
Donnez un cas où cette complexité est atteinte.
{% endexercice %}
{% details "corrigé" %}

Attention, un tableau trié ne convient pas : son col est trouvé dès les premiers tests, en $\mathcal{O}(1)$ opérations.

On peut en revanche prendre un tableau strictement décroissant sauf pour son dernier élément, par exemple $T = [n-2, n-3, \dots, 1, 0, n]$. Les deux premiers tests échouent et l'unique col est à l'indice $n-2$ : à chaque itération `milieu`{.language-} n'est pas un col et `début`{.language-} prend la valeur `milieu`{.language-}, ce qui divise par 2 l'intervalle de recherche jusqu'à ce que `milieu`{.language-} vaille $n-2$. Il faut donc de l'ordre de $\log_2(n)$ itérations.

{% enddetails %}

## <span id="sous-mot"></span> Recherche de sous-mots

On va analyser un algorithme permettant de rechercher des sous-mots d'[un mot de $\mathcal{A}^\star$](../../1-algorithme/bases-théoriques/définition/#définition-mot). Si $m = m_0 \dots m_p$ est un mot de $\mathcal{A}^\star$, un mot $n = n_0\dots n_q$ est un sous-mot de $m$ s'il existe $0\leq i \leq p - q$ tel que $m_{i + k} = n_{k}$ pour tous $0\leq k \leq q$.

<div id="algorithme-sous-mot"></div>

```pseudocode/
algorithme sous_mot(m: str, n: str) → bool:
    ref j ← 0
    si n.longueur > m.longueur:
        rendre Faux
    pour chaque i de [0 .. m.longueur - n.longueur]:
        tant que (j < n.longueur) ET (m[i + j] == n[j]):
            j ← j + 1
        si j == n.longueur:
            rendre Vrai
        sinon:
            j ← 0
    rendre Faux
```

{% code "python" %}

```python
def sous_mot(m, n):
    j = 0
    if len(n) > len(m):
        return False
    for i in range(len(m) - len(n) + 1):
        while (j < len(n)) and (m[i + j] == n[j]):
            j = j + 1
        if j == len(n):
            return True
        else:
            j = 0
    return False
```

{% endcode %}

Notez que l'algorithme `sous_mot(m: str, n: str) → bool`{.language-} ne plantera jamais grâce à l'utilisation de l'instruction `(j < n.longueur) ET ...`{.language-} ligne 6. En effet, si ce test est faux (donc $j \geq n.\texttt{\small longueur}$) le pseudo-code n'évaluera jamais la partie droite de l'instruction `ET`{.language-} et l'expression vaudra directement `Faux`{.language-} (une instruction `ET`{.language-} n'est vraie que si sa partie gauche et sa partie droite le sont). De là on garantit que les lectures `m[i + j]`{.language-} et `n[j]`{.language-} seront correctes puisque $m.\texttt{\small longueur} \geq n.\texttt{\small longueur}$, $0 \leq j < n.\texttt{\small longueur}$ et $0 \leq i \leq m.\texttt{\small longueur} - n.\texttt{\small longueur}$.

{% retenir %}
Le garde-fou de la ligne 6 s'appelle une **_sentinelle_**. C'est une technique utile à connaître pour simplifier le pseudo-code.
{% endretenir %}

La remarque précédente nous assurant que le pseudo-code du programme `sous_mot(m: str, n: str) → bool`{.language-} est correct, à vous de montrer qu'il fait bien ce qu'il est censé faire :

{% exercice %}
Montrez que l'algorithme `sous_mot(m: str, n: str) → bool`{.language-} rend `Vrai`{.language-} si et seulement si `n`{.language-} est un sous-mot de `m`{.language-}.
{% endexercice %}
{% details "corrigé" %}

Pour démontrer la finitude, il suffit de démontrer que la boucle `tant que`{.language-} se termine puisque la boucle `pour chaque`{.language-} est forcément finie. Ceci est clair car `j`{.language-} est un entier qui vaut toujours 0 au début de la boucle, qui croît strictement à chaque itération et qui ne peut dépasser `n.longueur`{.language-}.

Il est clair que la boucle `tant que`{.language-} vérifie l'invariant de boucle *à la fin de chaque boucle $m[i +k] = n[k]$ pour tout $0 \leq k < j$*. Comme on n'est sorti de la boucle que si :

- soit $j < n.\texttt{\small longueur}$ et $m[i + j] \neq n[j]$. Donc $m[i:i+j+1] \neq n[:j+1]$
- soit $j = n.\texttt{\small longueur}$. Donc $m[i:i+j] = n$

Comme $i$ parcourt tous les débuts possibles de $n$ dans $m$ on en conclut que l'algorithme répond `Vrai`{.language-} si et seulement si $n$ est un sous-mot de $m$.

{% enddetails %}

On peut maintenant déterminer les complexités de notre algorithme.

{% exercice %}

- Donnez la complexité min et max de l'algorithme `sous_mot(m: str, n: str) → bool`{.language-} à partir de paramètres que vous définirez.
- Donnez des exemples pour lesquels les complexités min et max sont atteintes.

{% endexercice %}
{% details "corrigé" %}

Si $n.\texttt{\small longueur} > m.\texttt{\small longueur}$, l'algorithme s'arrête en $\mathcal{O}(1)$ opérations. On suppose donc dans la suite que $n.\texttt{\small longueur} \leq m.\texttt{\small longueur}$. Il y a alors deux façons de sortir de l'algorithme :

- en répondant `Vrai`{.language-} : il faut que `j == n.longueur`{.language-}. Comme `j`{.language-} part de 0 et est incrémenté de 1, il faut au moins $n.\texttt{\small longueur}$ itérations de la boucle `tant que`{.language-}. Ce minimum est atteint pour les entrées telles que $m$ débute par $n$ : la complexité minimale dans ce cas est en $\mathcal{O}(n.\texttt{\small longueur})$.
- en répondant `Faux`{.language-} : il faut avoir effectué toutes les $m.\texttt{\small longueur} - n.\texttt{\small longueur} + 1$ itérations de la boucle `pour chaque`{.language-}. Ce minimum est atteint si la boucle `tant que`{.language-} n'est jamais exécutée, c'est-à-dire si $m[i] \neq n[0]$ pour tout $0 \leq i \leq m.\texttt{\small longueur} - n.\texttt{\small longueur}$ : la complexité minimale dans ce cas est en $\mathcal{O}(m.\texttt{\small longueur} - n.\texttt{\small longueur} + 1)$.

La complexité minimale de l'algorithme est donc en $\mathcal{O}(\min(n.\texttt{\small longueur}, m.\texttt{\small longueur} - n.\texttt{\small longueur} + 1))$. Elle peut valoir $\mathcal{O}(1)$, par exemple si $m$ et $n$ ont la même longueur et des premières lettres différentes.

La complexité maximale est atteinte si on fait de l'ordre de $n.\texttt{\small longueur}$ itérations pour chaque $i$ et vaut $\mathcal{O}(m.\texttt{\small longueur} \cdot n.\texttt{\small longueur})$. La complexité maximale est atteinte par exemple pour des mots $m$ valant tout le temps le même caractère, disons `0` et des mots $n$ constitués eux aussi de `0` sauf le dernier de leurs caractères qui vaut `1`.

{% enddetails %}

Les complexités maximale et minimale sont très différentes ! Quelle est alors la complexité en moyenne ? On va utiliser comme d'habitude un modèle uniforme où chaque lettre a la probabilité $p = \frac{1}{\vert \mathcal{A}\vert}$ d'apparaître à chaque position. 

{% exercice %}

Montrez que la complexité en moyenne de l'algorithme `sous_mot(m: str, n: str) → bool`{.language-} vaut :

<div>
$$
\begin{array}{c}
\mathcal{O}(m.\texttt{\small longueur} \cdot (\sum\limits_{j=0}^{n.\texttt{\small longueur}}p^j))
\end{array}
$$
</div>

{% endexercice %}
{% info %}
Vous pourrez utiliser le fait que $\mathbb{E}[Y] = \sum\limits_{k \geq 1} P(Y \geq k)$ pour toute variable aléatoire $Y$ à valeurs entières positives.
{% endinfo %}
{% details "corrigé" %}
Pour calculer la complexité en moyenne de l'algorithme il faut estimer le nombre moyen d'itérations de la boucle `tant que`{.language-} pour un $i$ donné. Notre modèle étant uniforme cela ne dépendra pas de $i$ puisque $P(m[i+j] = n[j]) = p$ quels que soient $i$ et $j$. On en conclut que la probabilité que la boucle `tant que`{.language-} soit exécutée au moins $j$ fois vaut : $p^j$.

De là, si $X$ est la variable aléatoire qui rend le nombre d'itérations de la boucle `tant que`{.language-} pour un $i$ donné (on a $X \leq n.\texttt{\small longueur}$), on a :

<div>
$$
\begin{array}{lcl}
\mathbb{E}[X] &=& \sum\limits_{j=1}^{n.\texttt{\small longueur}}P(X \geq j)\\
&=& \sum\limits_{j=1}^{n.\texttt{\small longueur}} p^j
\end{array}
$$
</div>

Le coût d'une itération de la boucle `pour chaque`{.language-} est en $\mathcal{O}(1 + X)$, donc en moyenne en $\mathcal{O}(1 + \sum_{j=1}^{n.\texttt{\small longueur}} p^j) = \mathcal{O}(\sum_{j=0}^{n.\texttt{\small longueur}} p^j)$. Comme il y a au plus $m.\texttt{\small longueur} - n.\texttt{\small longueur} + 1 \leq m.\texttt{\small longueur}$ itérations de la boucle `pour chaque`{.language-}, on arrive bien à la quantité demandée.

{% enddetails %}

On peut maintenant utiliser le résultat suivant :

<div id="série-géométrique"></div>

{% proposition %}

Pour tout réel $\alpha \neq 1$ on a :

<div>
$$
\sum_{i=0}^{k}\alpha^i = \frac{1-\alpha^{k+1}}{1-\alpha}
$$
</div>

{% endproposition %}
{% details "preuve", "open" %}
Par une récurrence triviale sur $k$. On a bien $\sum_{i=0}^{0}\alpha^i = 1 = \frac{1-\alpha^{0+1}}{1-\alpha}$ et si la proposition est vraie à $k$, on a pour $k+1$ :

<div>
$$
\sum_{i=0}^{k+1}\alpha^i = \sum_{i=0}^{k}\alpha^i + \alpha^{k+1} = \frac{1-\alpha^{k+1}} {1-\alpha} + \alpha^{k+1} = \frac{1-\alpha^{k+2}}{1-\alpha}
$$
</div>

{% enddetails %}

<div id="série-géométrique-limite"></div>

{% proposition "", "Corollaire" %}

Si $0 \leq \alpha < 1$ alors pour tout $k$ :

<div>
$$
\sum_{i=0}^{k}\alpha^i \leq \lim_{k \to +\infty}\sum_{i=0}^{k}\alpha^i = \frac{1}{1-\alpha}
$$
</div>

{% endproposition %}

Pour démontrer le résultat principal de cette partie :

{% exercice %}

Montrez que la complexité en moyenne de l'algorithme `sous_mot(m: str, n: str) → bool`{.language-} vaut : $\mathcal{O}(m.\texttt{\small longueur})$

{% endexercice %}
{% details "corrigé" %}

La somme $\sum_{j=0}^{n.\texttt{\small longueur}}p^j$ de l'équation est bornée par $\frac{1}{1-p}$ (on a $p < 1$ dès que l'alphabet contient au moins deux lettres) qui est une constante dépendant uniquement de l'alphabet et pas des entrées : on peut donc la sortir du $\mathcal{O}$.
{% enddetails %}

Ce résultat est remarquable puisque :

- la complexité minimale vaut $\mathcal{O}(\min(n.\texttt{\small longueur}, m.\texttt{\small longueur} - n.\texttt{\small longueur} + 1))$
- la complexité moyenne vaut $\mathcal{O}(m.\texttt{\small longueur})$
- la complexité maximale vaut $\mathcal{O}(m.\texttt{\small longueur} \cdot n.\texttt{\small longueur})$

La complexité maximale est donc très éloignée de la complexité en moyenne !

{% retenir %}
L'argument utilisé dans le dernier exercice est fondamental à retenir. Il sert (assez) souvent pour des calculs fins de complexité.
{% endretenir %}

## <span id="k-select"></span>$k$-ème plus petit élément

On connaît un algorithme pour trouver le plus petit élément d'un tableau. On s'intéresse ici au moyen de trouver un $k$-ème plus petit élément.

Un $k$-ème plus petit élément $T[i]$ d'un tableau d'entiers $T$ de longueur $n$ est tel que l'on peut séparer les $n-1$ autres éléments de $T$ en deux ensembles : l'un de $k-1$ éléments plus petits ou égaux à $T[i]$ et l'autre de $n-k$ éléments plus grands ou égaux à $T[i]$.

```pseudocode
algorithme k_select(T: []int, k: int) → int:  # 1 ≤ k ≤ T.longueur
    ref inf ← 0
    pour chaque x de T[1:]:
        si x < T[0]:
            inf ← inf + 1
    
    ref T' []int
    si inf ≥ k: 
        T' ← [x pour chaque x de T[1:] si x < T[0]]
        rendre k_select(T', k)
    sinon si k-inf-1 > 0:
        T' ← [x pour chaque x de T[1:] si x ≥ T[0]]
        rendre k_select(T', k-inf-1)
    sinon:
        rendre T[0]
```

{% code "python" %}

```python
def k_select(T, k):
    inf = 0
    for x in T[1:]:
        if x < T[0]:
            inf = inf + 1

    if inf >= k:
        T2 = [x for x in T[1:] if x < T[0]]
        return k_select(T2, k)
    elif k - inf - 1 > 0:
        T2 = [x for x in T[1:] if x >= T[0]]
        return k_select(T2, k - inf - 1)
    else:
        return T[0]
```

{% endcode %}

{% exercice %}

Démontrez que l'algorithme `k_select(T: []int, k: int) → int`{.language-} rend bien un $k$-ème plus petit élément de $T$.

{% endexercice %}
{% details "corrigé" %}
Par récurrence sur la longueur $n$ du tableau. Si $n=1$, on ne peut avoir que $k=1$ et dans ce cas `inf = 0`{.language-}, `k-inf-1 = 0`{.language-} et on rend bien `T[0]`{.language-}.

On suppose la propriété vraie pour toutes les longueurs inférieures ou égales à $n$ et on considère un tableau de longueur $n+1$. On a alors 3 cas :

- soit `inf ≥ k`{.language-} et il y a au moins $k$ éléments strictement plus petits que `T[0]`{.language-}, un $k$-ème plus petit élément de `[x pour chaque x de T[1:] si x < T[0]]`{.language-} est un $k$-ème plus petit élément de `T`{.language-}. Il est trouvé par la récursion par hypothèse de récurrence,
- soit `inf < k`{.language-} et `k-inf-1 > 0`{.language-}. `T[0]`{.language-} est alors un `inf + 1`{.language-}-ème plus petit élément de $T$ et un `k-inf-1`{.language-}-ème plus petit élément de `[x pour chaque x de T[1:] si x ≥ T[0]]`{.language-} est un $k$-ème plus petit élément de `T`{.language-}. Il est trouvé par la récursion par hypothèse de récurrence,
- soit `k = inf + 1`{.language-} et `T[0]`{.language-} est un $k$-ème plus petit élément de `T`{.language-}.

{% enddetails %}

On peut maintenant s'atteler au calcul des complexités min, max et en moyenne de l'algorithme. Pour cela on note $X^n_k(T)$ le nombre d'opérations élémentaires effectuées par l'exécution de `k_select(T, k)`{.language-} pour un tableau $T$ de longueur $n$. 

{% exercice %}
Montrez que pour un tableau $T$ et un entier $k$, s'il y a une récursion on a :

<div>
$$
X^n_k(T) = \Theta(T.\texttt{\small longueur}) + X^{n'}_{k'}(T')
$$
</div>

Avec $T'$ un tableau tel que $n' = T'.\texttt{\small longueur} < T.\texttt{\small longueur} = n$ et $k' \leq k$.

{% endexercice %}
{% details "corrigé" %}
La boucle affectant la variable `inf`{.language-} ainsi que la création du tableau `T'`{.language-} est en $\Theta(T.\texttt{\small longueur})$ quels que soient `T`{.language-} et `k`{.language-}. 

Puis on effectue une récursion sur :

- un tableau de longueur strictement plus petite que celle de $T$ puisque $T[0]$ n'y est pas
- un entier plus petit ou égal à $k$.

{% enddetails %}

<span id="k-select-somme-longueurs"></span>

Cette équation montre que le nombre d'opérations effectuées pour un tableau $T$ donné sera proportionnel à la somme des longueurs des différents tableaux appelés récursivement. Ceci va nous permettre de calculer les complexités minimale et maximale de l'algorithme en estimant ces différentes longueurs :

{% exercice %}
Montrez que la complexité minimale de l'algorithme `k_select(T: []int, k: int) → int`{.language-} pour des tableaux de longueur $n$ est en $\Theta(n)$ et donnez un exemple pour lequel elle est réalisée pour un $k$ donné.
{% endexercice %}
{% details "corrigé" %}
Comme $X^n_k(T) \geq 0$ pour tous $k$ et $T$, l'exercice précédent montre que $X^n_k(T) \geq \Theta(n)$ pour tout $T$ et donc la complexité min est en $\Omega(n)$.

Enfin, si le tableau `T`{.language-} contient exactement $k-1$ éléments strictement plus petits que `T[0]`{.language-} il n'y a pas de récursion, c'est bien la complexité minimale. Un exemple simple pour lequel cette complexité arrive est lorsque $T[1:] = [2, 4, ... , 2p]$ et que $T[0] = 2k -1$.

{% enddetails %}

{% exercice %}
Montrez que la complexité maximale de l'algorithme `k_select(T: []int, k: int) → int`{.language-} est en $\Theta(n^2)$ et donnez un exemple pour lequel elle est réalisée pour un $k$ donné.
{% endexercice %}
{% info %}
Vous pourrez remarquer qu'à chaque récursion la longueur du tableau diminue strictement et conclure en développant la formule de $X^n_k(T)$.
{% endinfo %}
{% details "corrigé" %}
Comme noté, la formule récursive de $X^n_k(T)$ montre que pour un tableau $T$ de longueur $n$ donné, $X^n_k(T)$ sera de l'ordre de la somme des longueurs des différents tableaux appelés récursivement. Comme cette longueur diminue strictement à chaque appel cette somme est inférieure à $\sum_{i = 1}^{n}\Theta(i) = \Theta(n^2)$.

Un exemple simple pour lequel cette complexité arrive est lorsque $T[:-1] = [2p, 2(p-1), ... , 2]$ et que $T[-1] = 2k -1$.

{% enddetails %}

Les complexités maximale et minimale ne dépendent que de la longueur $n$ du tableau, pas de $k$. On va montrer que ceci est aussi vrai lorsque l'on cherche la complexité en moyenne de l'algorithme. Pour les calculs en moyenne, on supposera que $T$ est une permutation aléatoire de $[1 .. n]$ : chacune des $n!$ permutations a la même probabilité d'être le tableau $T$.

{% exercice %}
Lorsque $T$ est une permutation aléatoire, montrez que la moyenne de la longueur $n'$ du tableau de la récursion vaut :

<div>
$$
\mathbb{E}[n'] = \frac{n-1}{2} + \frac{(k-1)(n-k)}{n}
$$
</div>
{% endexercice %}
{% details "corrigé" %}

La longueur $n'$ va dépendre de la valeur de `T[0]`{.language-} :

- si `T[0] < k`{.language-} alors `n' = n - T[0]`{.language-}
- si `T[0] = k`{.language-} il n'y a pas de récursion
- si `T[0] > k`{.language-} alors `n' = T[0] - 1`{.language-}

Comme $P(T[0] = i) = 1/n$ pour tout $i$ on a :

<div>
$$
\begin{array}{lcl}
\mathbb{E}[n'] 
&=& \sum\limits_{1\leq i < k}\frac{1}{n}\cdot (n - i) + \sum\limits_{k < i \leq n}\frac{1}{n}\cdot (i -1)\\
&=& \frac{1}{n}\cdot((k -1)\cdot n - \frac{k(k-1)}{2}) + \frac{1}{n}\cdot(\frac{n(n-1)}{2} -\frac{k(k-1)}{2})\\
&=&\frac{n-1}{2} + \frac{(k-1)(n-k)}{n}
\end{array}
$$
</div>

{% enddetails %}

On déduit de l'exercice précédent que $\mathbb{E}[n']$ est maximal pour $k \simeq n/2$, c'est-à-dire lorsque l'on recherche la médiane, et vaut alors environ $\frac{3n}{4}$. Ceci nous donne une idée pour calculer la complexité en moyenne de notre algorithme. À $k$ fixé et pour notre modèle probabiliste, on pose :

<div>
$$
C(n, k) \coloneqq \mathbb{E}[X^n_k]
$$
</div>

comme étant la complexité en moyenne à $k$ fixé pour une permutation de $[1 .. n]$. La remarque précédente nous incite à penser :

- que $C(n, k)$ va être maximal pour $k \simeq n/2$,
- qu'en moyenne la récursion va conserver un tableau de longueur $3n/4$.

Commençons par établir une équation de récurrence vérifiée par $C(n, k)$ :

{% exercice %}
Montrez que pour tout $1 \leq k \leq n$ on a :

<div>
$$
C(n, k) = \Theta(n) + \frac{1}{n}(\sum_{i=1}^{k-1}C(n-i, k-i) + \sum_{i=k+1}^{n}C(i-1, k))
$$
</div>
{% endexercice %}
{% info %}
Vous pourrez distinguer les cas selon la valeur de $T[0]$ et utiliser la linéarité de l'espérance.
{% endinfo %}
{% details "corrigé" %}
Comme $P(T[0] = i) = \frac{1}{n}$ pour tout $i$ si $T$ est une permutation aléatoire de $[1 .. n]$, on a que :

- si $i < k$ on fait une récursion avec les $n - i$ éléments plus grands que $i$ et $k' = k - i$,
- si $i = k$ il n'y a pas de récursion,
- si $i > k$ on fait une récursion avec les $i - 1$ éléments plus petits que $i$ et $k' = k$.

Dans les deux cas de récursion, le tableau $T'$ est une permutation aléatoire de ses éléments. Comme l'algorithme ne fait que comparer les éléments entre eux, son nombre d'opérations ne dépend que de leur ordre relatif : tout se passe comme si $T'$ était une permutation aléatoire de $[1 .. n']$. Donc : 

<div>
$$
\begin{array}{lclr}
 C(n, k) &=&\mathbb{E}[X^{n}_k]\\
&=& \Theta(n) + \frac{1}{n}\sum_{i=1}^{k-1}\mathbb{E}[X^{n-i}_{k-i}] + \frac{1}{n}\sum_{i=k+1}^{n}\mathbb{E}[X^{i-1}_k]\\
&=&\Theta(n) + \frac{1}{n}\sum_{i=1}^{k-1}C(n-i, k-i) + \frac{1}{n}\sum_{i=k+1}^{n}C(i-1, k)
\end{array}
$$
</div>
{% enddetails %}

Supprimons le paramètre $k$ de l'équation en prenant le max. Posons :

<div>
$$
C(n) \coloneqq \max_{1 \leq k \leq n}(C(n, k))
$$
</div>

On peut maintenant montrer l'inégalité suivante :

{% exercice %}
Montrez que pour tout $1\leq k \leq n$ :

<div>
$$
\begin{array}{lcl}
C(n, k)  &\leq& \Theta(n) + \frac{1}{n}(\sum\limits_{i = 1}^{k-1}C(n-i) + \sum\limits_{i = k}^{n}C(i))\\
\end{array}
$$
</div>

{% endexercice %}
{% details "corrigé" %}

En posant $j = i - 1$ dans la seconde somme de l'exercice précédent, on obtient :

<div>
$$
\begin{array}{lcl}
C(n, k) &=& \Theta(n) + \frac{1}{n}(\sum_{i = 1}^{k-1}C(n-i, k-i) + \sum_{j = k}^{n-1}C(j, k))\\
&\leq& \Theta(n) + \frac{1}{n}(\sum_{i = 1}^{k-1}C(n-i) + \sum_{j = k}^{n-1}C(j))\\
&\leq& \Theta(n) + \frac{1}{n}(\sum_{i = 1}^{k-1}C(n-i) + \sum_{j = k}^{n}C(j))\\
\end{array}
$$
</div>

La première inégalité vient de la définition de $C(m) = \max_{k'} C(m, k')$ et la seconde du fait que $C(n) \geq 0$.
{% enddetails %}

Pour résoudre cette inéquation on va avoir besoin du fait que $C(n)$ est une fonction croissante pour majorer les deux sommes. Cela semble intuitivement clair : plus le tableau est grand, plus l'algorithme doit travailler. Pour le démontrer proprement, on va comparer l'exécution de l'algorithme sur un tableau et sur ce même tableau privé de son maximum.

Pour un tableau $T$ d'entiers deux à deux distincts, on note $T^-$ le tableau obtenu en supprimant de $T$ son maximum, les autres éléments restant dans le même ordre. Par exemple si $T = [3, 5, 1, 4, 2]$ alors $T^- = [3, 1, 4, 2]$.

{% exercice %}
Montrez que pour tout tableau $T$ d'entiers deux à deux distincts de longueur $n+1$ et tout $1 \leq k \leq n$ on a :

<div>
$$
X^{n+1}_k(T) \geq X^{n}_k(T^-)
$$
</div>

{% endexercice %}
{% info %}
Vous pourrez procéder par récurrence sur $n$ et distinguer le cas où $T[0]$ est le maximum de $T$ du cas où il ne l'est pas. On supposera que le coût d'un appel sans compter la récursion (la boucle et la création de `T'`{.language-}) croît avec la longueur du tableau.
{% endinfo %}
{% details "corrigé" %}

Par récurrence sur $n$. Pour $n = 1$ on a $k = 1$ et $T^-$ est de longueur 1 : l'exécution sur $T^-$ ne fait pas de récursion et coûte donc moins cher que l'appel sur $T$, qui est plus long. On suppose la propriété vraie pour toutes les longueurs strictement plus petites que $n+1$ et on considère un tableau $T$ de longueur $n+1$ et $1 \leq k \leq n$. On a deux cas à distinguer :

Si $T[0] = \max(T)$ : tous les autres éléments sont strictement plus petits que `T[0]`{.language-}, donc la récursion se fait sur $T^-$ puisque l'ordre des éléments est conservé. On a alors $X^{n+1}_k(T) = \Theta(n+1) + X^{n}_k(T^-) \geq X^{n}_k(T^-)$.

Si $T[0] < \max(T)$ : le premier élément de $T$ et de $T^-$ est le même et, comme $\max(T) > T[0]$, les éléments strictement plus petits que $T[0]$ sont les mêmes dans $T$ et dans $T^-$. La récursion se fera donc de la même manière pour $T$ et $T^-$ et on a plusieurs cas :

- si $T[0]$ est l'élément recherché pour $T$ il l'est aussi pour $T^-$ et aucune des deux exécutions ne fait de récursion,
- sinon $X_k^{n+1}(T) = \Theta(n+1) + X^{n'}_{k'}(T')$ et on distingue deux cas selon que $\max(T)$ soit dans $T'$ ou pas :
  - si $\max(T)$ n'est pas une valeur de $T'$ alors $T$ et $T^-$ feront la même récursion sur $T'$ : le terme $X^{n'}_{k'}(T')$ est le même pour $T$ et $T^-$,
  - si $\max(T)$ est une valeur de $T'$, la récursion sur $T^-$ se fait avec le même $k'$ sur le tableau $T'^-$. La longueur de $T'$ est strictement plus petite que $n+1$ et on a $1 \leq k' \leq n'-1$ puisque $T'^-$, de longueur $n'-1$, est le tableau de la récursion sur $T^-$ avec le paramètre $k'$ (l'algorithme ne fait d'appel récursif que si le tableau contient au moins $k'$ éléments). La récurrence s'applique donc : $X_{k'}^{n'}(T') \geq X_{k'}^{n'-1}(T'^-)$.

Dans les trois cas, le coût de la récursion pour $T$ est supérieur ou égal à celui pour $T^-$, et le coût de l'appel courant est plus grand pour $T$ puisqu'il est plus long : on a bien $X^{n+1}_k(T) \geq X^{n}_k(T^-)$.

{% enddetails %}

L'exercice précédent compare les exécutions tableau par tableau. Il reste à passer aux moyennes :

{% exercice %}
Montrez que $C(n+1, k) \geq C(n, k)$ pour tout $1 \leq k \leq n$, puis en déduire que $C(n)$ est une fonction croissante.
{% endexercice %}
{% info %}
Vous pourrez remarquer que si $T$ est une permutation aléatoire de $[1 .. n+1]$ alors $T^-$ est une permutation aléatoire de $[1 .. n]$.
{% endinfo %}
{% details "corrigé" %}
Si $T$ est une permutation de $[1 .. n+1]$, alors $T^-$ est une permutation de $[1 .. n]$. Réciproquement, chaque permutation de $[1 .. n]$ est obtenue exactement $n+1$ fois, une fois pour chaque position possible de $n+1$ dans $T$. Si $T$ est une permutation aléatoire de $[1 .. n+1]$, $T^-$ est donc une permutation aléatoire de $[1 .. n]$ et l'exercice précédent donne :

<div>
$$
C(n+1, k) = \mathbb{E}[X^{n+1}_k(T)] \geq \mathbb{E}[X^{n}_k(T^-)] = C(n, k)
$$
</div>

Comme $C(n) = \max_k C(n, k)$, il existe $k^\star$ tel que $C(n)= C(n, k^\star)$ ce qui permet de conclure puisque : 

<div>
$$
C(n)= C(n, k^\star) \leq C(n+1, k^\star) \leq C(n+1)
$$
</div>

{% enddetails %}

L'argument est élégant : plutôt que de comparer des moyennes par le calcul, on a comparé les exécutions une à une. On peut maintenant chercher une équation vérifiée par $C(n)$ pour pouvoir l'estimer. La preuve va nécessiter une dernière (méga) astuce. On y utilise $\lfloor \frac{3n}{4} \rfloor$ plutôt que $\frac{3n}{4}$ pour compter précisément :

{% exercice %}
Montrez que pour tout $1\leq k \leq n$ :

<div>
$$
\vert \{ 1 \leq i \leq k - 1 \mid n - i \leq \lfloor \frac{3n}{4} \rfloor \} \vert + \vert \{ k \leq i \leq n \mid i \leq \lfloor \frac{3n}{4} \rfloor \} \vert \geq \lfloor \frac{n}{2} \rfloor
$$
</div>

{% endexercice %}
{% info %}
Vous pourrez remarquer que $n - \lfloor \frac{3n}{4} \rfloor = \lceil \frac{n}{4} \rceil$.
{% endinfo %}
{% details "corrigé" %}

Tout entier $i$ tel que $\lceil \frac{n}{4} \rceil \leq i \leq \lfloor \frac{3n}{4} \rfloor$ est compté dans l'un des deux ensembles :

- si $i \leq k-1$, on a $n - i \leq n - \lceil \frac{n}{4} \rceil = \lfloor \frac{3n}{4} \rfloor$ et $i$ est dans le premier ensemble,
- si $i \geq k$, on a $i \leq \lfloor \frac{3n}{4} \rfloor$ et $i$ est dans le second ensemble.

La somme des deux cardinaux est donc au moins égale au nombre de ces entiers :

<div>
$$
\lfloor \frac{3n}{4} \rfloor - \lceil \frac{n}{4} \rceil + 1 = 2\lfloor \frac{3n}{4} \rfloor - n + 1 \geq 2(\frac{3n}{4} - \frac{3}{4}) - n + 1 = \frac{n-1}{2}
$$
</div>

Comme la somme des deux cardinaux est un entier supérieur ou égal à $\frac{n-1}{2}$, elle est supérieure ou égale à $\lfloor \frac{n}{2} \rfloor$.

{% enddetails %}

{% exercice %}
Déduire de l'exercice précédent et de la croissance de $C(n)$ que pour tout $1 \leq k \leq n$ :

<div>
$$
\sum_{i = 1}^{k-1}C(n-i) + \sum_{i = k}^{n}C(i) \leq \frac{n-1}{2}\cdot C(\frac{3n}{4}) + \frac{n+1}{2}\cdot C(n)
$$
</div>

{% endexercice %}
{% details "corrigé" %}

La croissance de $C$ et l'exercice précédent (avec $\lfloor \frac{3n}{4} \rfloor \leq \frac{3n}{4}$) montrent que parmi les $n$ valeurs $C(n-i)$ et $C(i)$ de la partie gauche de l'inégalité :

- on choisit $\lfloor \frac{n}{2} \rfloor$ d'entre elles inférieures à $C(\frac{3n}{4})$,
- les $\lceil \frac{n}{2} \rceil$ autres sont inférieures à $C(n)$.

Comme $\lfloor \frac{n}{2} \rfloor \geq \frac{n-1}{2}$, $\lceil \frac{n}{2} \rceil \leq \frac{n+1}{2}$ et $C(\frac{3n}{4}) \leq C(n)$, on en déduit l'inégalité demandée.

{% enddetails %}

On a donc l'inéquation de récurrence suivante :

{% proposition %}
Pour tout $n \geq 2$, on a l'inéquation :

<div>
$$
C(n) \leq \Theta(n) + C(\frac{3n}{4})
$$
</div>

{% endproposition %}
{% details "preuve", "open" %}

Soit $k^\star$ tel que $C(n) = C(n, k^\star)$. Les deux exercices précédents donnent :

<div>
$$
\begin{array}{lcl}
C(n) = C(n, k^\star) &\leq& \Theta(n) + \frac{1}{n}(\sum\limits_{i = 1}^{k^\star-1}C(n-i) + \sum\limits_{i = k^\star}^{n}C(i))\\
&\leq& \Theta(n) + \frac{n-1}{2n}\cdot C(\frac{3n}{4}) + \frac{n+1}{2n}\cdot C(n)\\
\end{array}
$$
</div>

Donc :

<div>
$$
\begin{array}{lcl}
 C(n) &\leq& \frac{2n}{n-1} \cdot \Theta(n) + C(\frac{3n}{4})\\
\end{array}
$$
</div>

Ce qui donne l'inégalité demandée puisque $\frac{2n}{n-1} \cdot \Theta(n) =\Theta(n)$.

{% enddetails %}

Et je vous laisse conclure ce (magnifique) exercice :

{% exercice %}
Déduire de la proposition précédente que :

<div>
$$
C(n) = \Theta(n)
$$
</div>

{% endexercice %}
{% details "corrigé" %}

Il suffit de réappliquer l'inégalité :

<div>
$$
\begin{array}{lcl}
C(n) &\leq& \Theta(n) + C(\frac{3n}{4})\\
&\leq& \Theta(n) + \Theta(\frac{3n}{4}) + C(n\cdot (\frac{3}{4})^2)\\
&\leq& \Theta(n) + \dots +\Theta(n\cdot (\frac{3}{4})^i) + \dots + \Theta(n\cdot (\frac{3}{4})^{\log_{4/3}(n)}) + C(1)\\
&\leq& \Theta(n\sum\limits_{i = 0}^{\log_{4/3}(n)} (3/4)^i) \\
\end{array}
$$
</div>

On peut maintenant utiliser [le résultat précédent](./#série-géométrique-limite) qui permet de borner par 4 la somme $\sum_{i = 0}^{\log_{4/3}(n)} (3/4)^i$ pour avoir : $C(n) = \mathcal{O}(n)$. Comme de plus la complexité minimale est en $\Theta(n)$, on a $C(n) = \Omega(n)$ et donc bien l'égalité demandée.

C'est un cas particulier de [l'équation $C(n) = \mathcal{O}(n) + C(\alpha \cdot n)$](/cours/algorithmie/intermède-1/équations-classiques/#équation-C(αn)+O(n)) avec $\alpha = \frac{3}{4}$.

{% enddetails %}

La complexité en moyenne de l'algorithme `k_select(T: []int, k: int) → int`{.language-} est donc linéaire en la longueur du tableau ! C'est optimal.

{% info %}
C'est une autre histoire que l'on verra ensemble bien plus tard mais il est totalement possible de choisir judicieusement un élément du tableau pour garantir que même la complexité maximale soit linéaire en la taille du tableau.
{% endinfo %}

L'astuce de la preuve de la proposition précédente est magnifique car elle permet de se ramener à une somme que l'on sait calculer.

{% retenir %}
La solution d'une équation de la forme suivante (avec $0 < \alpha < 1$) :

<div>
$$
C(n) = \Theta(n) + C(\alpha \cdot n)
$$
</div>

est :

<div>
$$
C(n) = \Theta(n)
$$
</div>

Les algorithmes récursifs pour lesquels on peut garantir cette relation pour leur complexité maximale ou en moyenne sont donc très performants !
{% endretenir %}
