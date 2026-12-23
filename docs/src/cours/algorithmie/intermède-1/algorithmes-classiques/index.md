---
layout: layout/post.njk

title: Algorithmes classiques

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Algorithmes classiques dont l'intérêt est à la fois esthétique (ce sont de jolis algorithmes), pratiques (ils mettent en œuvre des techniques facilement réutilisables) et didactiques (trouver et prouver leur fonctionnement vous fera progresser).

## Tours de Hanoï à piquets alignés

> - **Utilité** : à connaître car :
>   - une variation d'un problème connu
>   - il permet de vérifier que vous avez compris le problème originel
> - **Difficulté** : facile

Le problème à résoudre est le même que celui [des tours de Hanoï](../../2-complexités/complexité-algorithmes/#tours-Hanoï) **mais** on ne peut déplacer de disque que vers une tour adjacente (`A`{.language-} et `B`{.language-} ou `B`{.language-} et `C`{.language-}).

{% exercice %}
Adaptez l'algorithme du cours pour résoudre ce nouveau problème.
{% endexercice %}
{% details "corrigé" %}
On adapte l'algorithme connu en gardant le nom des piquets. On doit prendre en compte uniquement les déplacements :

```pseudocode/
fonction déplace(départ: []int, arrivée: []int):
    ref disque ← départ[départ[0]]
    départ[0] ← départ[0] - 1
    arrivée[0] ← arrivée[0] + 1
    arrivée[arrivée[0]] ← disque

algorithme Hanoï(nombre: int, départ: []int, arrivée: []int, intermédiaire: []int):
    si nombre > 0:
        Hanoï(nombre - 1, départ, arrivée, intermédiaire)  # déplace n-1 à arrivée
        déplace(départ, intermédiaire)                     # place le plus grand disque au milieu
        affiche A, B, C                                    # affichage après chaque déplacement
        Hanoï(nombre - 1, arrivée, départ, intermédiaire)  # déplace n-1 au départ
        déplace(intermédiaire, arrivée)                    # place le plus grand disque à l'arrivée
        affiche A, B, C                                    # affichage après chaque déplacement
        Hanoï(nombre - 1, départ, arrivée, intermédiaire)  # déplace n-1 à arrivée

ref n ← donne int

ref A ← [n] + [n-i pour chaque i de [0 .. n[]
ref B ← [0] + [0 pour chaque _ de [1 .. n]]
ref C ← [0] + [0 pour chaque _ de [1 .. n]]

affiche A, B, C
Hanoï(n, A, C, B)
```

{% code "python" %}

On n'a pas besoin d'utiliser le premier indice comme longueur de tableau, on utilise directement la fonction `len`{.language-}

```python
def déplace(départ, arrivée):
    disque = départ.pop()
    arrivée.append(disque)

def Hanoi(n, départ, arrivée, intermédiaire):
    if n == 0:
        return
    Hanoi(n-1, départ, arrivée, intermédiaire)
    déplace(départ, intermédiaire)
    print(A, B, C)
    Hanoi(n-1, arrivée, départ, intermédiaire)
    déplace(intermédiaire, arrivée)
    print(A, B, C)
    Hanoi(n-1, départ, arrivée, intermédiaire)


n = int(input("Taille de la tour : "))

A = list(range(n, 0, -1))
B = []
C = []

print(A, B, C)
Hanoi(len(A), A, C, B)
```
{% endcode %}
{% enddetails %}
{% exercice %}
Quelle est sa complexité ?
{% endexercice %}
{% info %}
Vous devez trouver une complexité de $\Theta(3^n)$. Si ce n'est pas le cas c'est que votre algorithme n'est pas le bon...
{% endinfo %}
{% details "corrigé" %}

L'équation de récurrence donne :
<div>
$$
N(n) = 
\begin{cases}
2 + 3 \cdot N(n-1) & \text{si } n > 0\\
0 & \text{sinon}
\end{cases}
$$
</div>

Ce qui donne une complexité de $N(n) = 3^n-1$.

{% enddetails %}
{% exercice %}
Est-ce optimal ?
{% endexercice %}
{% details "corrigé" %}
Le même raisonnement que pour le cours montre que c'est optimal : pour déplacer le disque de diamètre maximal de `A`{.language-} vers `C`{.language-} il faut :

- le déplacer de `A`{.language-} vers `B`{.language-} puis de `B`{.language-} vers `C`{.language-}
- pour le 1er déplacement, il est nécessaire que les $n-1$ autres soient en `C`{.language-},
- pour le 2nd déplacement, il est nécessaire que les $n-1$ autres soient en `A`{.language-}.
{% enddetails %}

## <span id="fibonacci"></span>Fibonacci

> - **Utilité** : à connaître car :
>   - exemple de transformation d'un algorithme de complexité exponentielle à linéaire.
>   - un algorithme dont la complexité vaut sa valeur dans le cas récursif simple
> - **Difficulté** : facile pour la création et la complexité de base


[La suite de Fibonacci](https://fr.wikipedia.org/wiki/Suite_de_Fibonacci) est définie par l'équation de récurrence :

<div>
$$
F(n) =
\begin{cases}
F(1) = F(2) = 1\\
F(n-1) + F(n-2) \text{ si }n> 2\\
\end{cases}
$$
</div>

Nous allons utiliser cette suite pour donner des techniques utiles pour l'étude d'algorithmes récursifs

### Valeurs

{% exercice %}
En utilisant l'équation de récurrence, montrez que :

<div>
$$
\begin{array}{ccccc}
\Omega((\sqrt{2})^n)&=&F(n)&=& \mathcal{O}(2^n)
\end{array}
$$
</div>

{% endexercice %}
{% details "corrigé" %}
La suite de Fibonacci est clairement croissante (vous pouvez le prouver par récurrence), ce qui permet d'écrire pour $n > 2$ :

<div>
$$
\begin{array}{ccccc}
&&F(n) = F(n-1) + F(n-2)&&\\
2\cdot F(n-2)&\leq&F(n)&\leq& 2\cdot F(n-1)\\
4\cdot F(n-4)&\leq&F(n)&\leq& 4\cdot F(n-2)\\
&&\dots&&\\
2^p\cdot F(n-2p)&\leq&F(n)&\leq& 2^p\cdot F(n-p)\\
\end{array}
$$
</div>

Tant que les indices restent supérieurs ou égaux à 1. Pour la borne inférieure on prend $p = \lfloor \frac{n-1}{2} \rfloor$, ce qui donne $n - 2p \in \\{1, 2\\}$ et donc $F(n-2p) = 1$. Pour la borne supérieure on prend $p = n - 2$, ce qui donne $F(n-p) = F(2) = 1$. On a alors :

<div>
$$
\begin{array}{ccccc}
2^{\lfloor \frac{n-1}{2} \rfloor}&\leq&F(n)&\leq& 2^{n-2}\\
\frac{1}{2}\cdot(\sqrt{2})^{n}&\leq&F(n)&\leq& 2^n
\end{array}
$$
</div>

Puisque $\lfloor \frac{n-1}{2} \rfloor \geq \frac{n-2}{2}$, ce qui donne bien $F(n) = \Omega((\sqrt{2})^n)$ et $F(n) = \mathcal{O}(2^n)$.

{% enddetails %}

En utilisant le fait que la suite de Fibonacci est [une suite récurrente linéaire](https://fr.wikipedia.org/wiki/Suite_r%C3%A9currente_lin%C3%A9aire), on peut même donner une valeur explicite de chaque terme. Démontrons-le :

{% exercice %}
En utilisant le fait que les deux racines du polynôme $P(X) = X^2 -X-1$ sont $\phi_+ = \frac{1 + \sqrt{5}}{2}$ et $\phi_- = \frac{1 - \sqrt{5}}{2}$, montrez que pour $n>1$ :

<div>
$$
\begin{cases}
\phi_+^n = F(n)\phi_+ + F(n-1)\\
\phi_-^n = F(n)\phi_- + F(n-1)\\
\end{cases}
$$
</div>

En déduire la valeur de $F(n)$

{% endexercice %}
{% details "corrigé" %}

Les deux égalités sont clairement vraies (par récurrence) pour tout $n>1$. En les soustrayant et en utilisant le fait que $\phi_+ - \phi_- = \sqrt{5}$ permet de conclure que :

<div>
$$
F(n) = \frac{\phi_+^n - \phi_-^n}{\sqrt{5}}
$$
</div>

{% enddetails %}

### Fibonacci récursif

<span id="algorithme-fibonacci-rec"></span>

```pseudocode/
algorithme fibonacci_rec(n: int) → int:
    si n ≤ 2:
        rendre 1
    rendre fibonacci_rec(n-1) + fibonacci_rec(n-2)
```

{% exercice %}
Montrez que le programme précédent est bien un algorithme qui calcule la valeur de Fibonacci.
{% endexercice %}
{% details "corrigé" %}
Il faut démontrer que ce programme est bien un algorithme car il y a plusieurs récursions !

Ceci se fait facilement par une récurrence sur $n$ car chaque appel se rapproche strictement de la condition d'arrêt.

1. initialisation : `fibonacci_rec(n)`{.language-} admet un nombre fini de récursions pour $n\leq 2$.
2. hypothèse de récurrence : `fibonacci_rec(m)`{.language-} admet un nombre fini de récursions pour $m < n$.
3. Pour $n$, `fibonacci_rec(n - 1)`{.language-} et `fibonacci_rec(n-2)`{.language-} se terminent en un nombre fini de récursions donc la ligne 4 de l'algorithme aura aussi un nombre fini de récursions.

Une fois la finitude démontrée la correction est évidente, comme souvent avec les algorithmes récursifs, puisque l'algorithme ne fait que transcrire l'équation de récursion.

{% enddetails %}

{% exercice %}
Montrez que la complexité de l'algorithme `fibonacci_rec(n)`{.language-} est en $\Omega(F(n))$.
{% endexercice %}
{% details "corrigé" %}
En notant $C(n)$ la complexité de `fibonacci_rec(n)`{.language-}, on a clairement l'équation suivante :

<div>
$$
C(n) = \mathcal{O}(1) + C(n-1) + C(n-2)
$$
</div>

On ne peut pas faire directement une récurrence sur $n$ avec des $\Omega$ : la constante cachée dans le $\Omega$ pourrait changer à chaque étape. Il faut donc expliciter les constantes. Notons $c > 0$ le nombre minimum d'opérations effectuées par un appel hors récursion. On a alors $C(1) \geq c$, $C(2) \geq c$ et $C(n) \geq c + C(n-1) + C(n-2)$ pour $n > 2$.

Montrons par récurrence (forte) que $C(n) \geq c \cdot F(n)$ pour tout $n \geq 1$ :

- **initialisation** : $C(1) \geq c = c\cdot F(1)$ et $C(2) \geq c = c\cdot F(2)$,
- **hérédité** : pour $n > 2$, si $C(m) \geq c \cdot F(m)$ pour tout $m < n$ alors :

<div>
$$
C(n) \geq c + C(n-1) + C(n-2) \geq c\cdot F(n-1) + c\cdot F(n-2) = c\cdot F(n)
$$
</div>

On a donc bien $C(n) = \Omega(F(n))$.
{% enddetails %}

Sa complexité est rédhibitoire.

### Récursif terminal

L'algorithme récursif est sous-optimal car il recalcule plein de fois la même chose. Pour calculer $F(n)$ il calcule deux fois $F(n-2)$, une fois dans la somme et une fois dans le calcul de $F(n-1)$.

{% exercice %}

Utilisez [la transformation en récursion terminale](../../1-algorithme/projet/#accumulateur) qui consiste à stocker les variables nécessaires au calcul récursif dans des paramètres (il faudra ici stocker 2 résultats intermédiaires, $F(n-1)$ et $F(n-2)$) pour améliorer la complexité de l'algorithme récursif.
{% endexercice %}
{% details "corrigé" %}

En utilisant deux accumulateurs, l'un pour $F(n - 1)$, l'autre pour $F(n - 2)$ on obtient :

<span id="algorithme-fibonacci-rec-terminale"></span>

```pseudocode
fonction fibonacci_rec_terminale(n: int, acc_n_1: int, acc_n_2: int) → int:
     si n == 2:
          rendre acc_n_1
     sinon si n ≤ 1:
          rendre acc_n_2
     
     rendre fibonacci_rec_terminale(n-1, acc_n_1 + acc_n_2, acc_n_1)


algorithme fibonacci_rec(n: int) → int:
    rendre fibonacci_rec_terminale(n, 1, 1)

```

L'algorithme se termine puisque le paramètre d'arrêt de la récursion, `n`{.language-}, décroît strictement à chaque appel.

Par une récurrence triviale sur `i`{.language-} (la profondeur de l'appel récursif), les paramètres `acc_n_1`{.language-} et `acc_n_2`{.language-} de l'appel de `fibonacci_rec_terminale(n - i, acc_n_1, acc_n_2)`{.language-} valent :

- `acc_n_1`{.language-} vaut $F(i + 2)$
- `acc_n_2`{.language-} vaut $F(i + 1)$

Lors du dernier appel on a `fibonacci_rec_terminale(2, acc_n_1, acc_n_2)`{.language-} et donc `acc_n_1`{.language-} vaut $F(n-2 + 2) = F(n)$

La complexité $C(n)$ de l'algorithme satisfait l'équation de récurrence :

<div>
$$
C(n) = \mathcal{O}(1) + C(n-1)
$$
</div>

On a déjà vu cette récurrence, elle vaut : $C(n) = \mathcal{O}(n)$.

{% enddetails %}

### Fibonacci Itératif

{% exercice %}
Créez un algorithme itératif calculant $F(n)$ avec une complexité de $\mathcal{O}(n)$
{% endexercice %}
{% details "corrigé" %}
On adapte l'algorithme en récursion terminale :

<span id="algorithme-fibonacci-itératif"></span>

```pseudocode
algorithme fibonacci(n: int) → int:
    ref acc_n_1 ← 1
    ref acc_n_2 ← 1

    ref temp int

    tant que n > 2:
        temp ← acc_n_1
        acc_n_1 ← acc_n_1 + acc_n_2
        acc_n_2 ← temp
        n ← n - 1
    
    rendre acc_n_1
```

Sa correction est claire puisque c'est la transcription de l'algorithme récursif terminal et sa complexité est évidemment $\mathcal{O}(n)$.

{% enddetails %}

## $X$ marks the spot

> - **Utilité** : crucial à comprendre
> - **Difficulté** : difficile

Un robot se déplace sur une droite à la vitesse de 1 mètre par seconde. Il doit chercher un endroit particulier sur cette droite à $X$ mètres de 0, $X$ pouvant être **positif ou négatif** mais est entier. Cet endroit est inconnu pour le robot, mais s'il passe sur cet endroit il le reconnaîtra.

{% exercice %}
Donnez un algorithme en $\mathcal{O}(\vert X \vert)$ permettant au robot d'atteindre $X$ à partir de sa position initiale qui vaut $0$.
{% endexercice %}
{% details "corrigé" %}

Remarquer que l'on ne peut pas :

1. avancer uniquement dans une direction : il faut osciller
2. osciller en incrémentant d'un pas constant : on est de complexité au carré de $X$ (c'est facile à montrer)

L'idée est d'osciller autour de l'origine en puissances de 2 :

1. avancer de $2^0 = 1$ : position finale $+1$
2. reculer de $2^0 + 2^0$ : position finale $-1$
3. avancer de $2^0 + 2^1$ : position finale $+2$
4. reculer de $2^1 + 2^1$ : position finale $-2$
5. avancer de $2^1 + 2^2$ : position finale $+4$
6. reculer de $2^2 + 2^2$ : position finale $-4$
7. avancer de $2^2 + 2^3$ : position finale $+8$
8. reculer de $2^3 + 2^3$ : position finale $-8$
9. ...

Au pire, le robot arrivera sur la marque $X$ au bout de $2 \cdot \log_2(X)$ itérations.

Il aura effectué un déplacement de l'ordre de $2 \cdot (X + X/2 + X/4 + \dots + 1)$ unités (en notant $X$ pour $\vert X \vert$). Or $2 \cdot (X + X/2 + X/4 + \dots + 1) = 2\cdot X \cdot \sum_{i=0}^{\log_2(X)} 1/2^i \leq 4 \cdot X = \mathcal{O}(X)$.

L'astuce de se déplacer par puissances de 2 permet de majorer la distance par un multiple de $X$ car la série des $\sum 1/2^i$ est, on l'a vu, convergente. Il est crucial de connaître cette technique qui vous tirera de nombreux mauvais pas en algorithmie.

{% enddetails %}

## <span id="compteur-binaire"></span>Compteur binaire

> - **Utilité** : algorithme à la base de nombreux autres algorithmes d'énumération. À connaître pour son énumération récursive.
> - **Difficulté** : moyen

Un entier écrit sous forme binaire peut s'écrire comme un tableau $N$ composé de bits (entier valant 0 ou 1). Par exemple l'entier 19 s'écrira $N = [1, 1, 0, 0, 1]$ avec $19 = \sum_i N[i] \cdot 2^i$

<span id="bits-poids"></span>

{% definition "Bits de poids faible et de poids fort" %}
Si le tableau de bits $N$ représente l'entier $\sum_i N[i] \cdot 2^i$, le bit $N[i]$ a pour **_poids_** $2^i$ :

- $N[0]$, de poids $2^0 = 1$, est le **_bit de poids faible_** de $N$,
- $N[N.\texttt{\small longueur} - 1]$, de poids le plus grand, est le **_bit de poids fort_** de $N$.

{% enddefinition %}

Attention, on écrit les tableaux de gauche à droite par indices croissants : le bit de poids faible est donc le plus à gauche, alors que dans l'écriture binaire usuelle d'un nombre ($19 = (10011)_2$) il est le plus à droite.

L'algorithme `successeur(N: []bit) → ∅`{.language-} suivant prend en paramètre un entier écrit sous sa forme binaire et qui **le modifie** pour que sa valeur soit l'entier suivant. L'algorithme n'augmente pas la taille en bits de l'entier passé et donc `successeur([1, 1, 1, 1])`{.language-} change le tableau en entrée en `[0, 0, 0, 0]`{.language-}.

Cette fonction permet d'écrire le code suivant :

```pseudocode
ref n ← [1, 1, 0, 0, 1]
successeur(n)
affiche n
```

Qui affichera `[0, 0, 1, 0, 1]`{.language-}

{% info %}
Les fonctions qui ne rendent rien modifient souvent leurs paramètres.
{% endinfo %}

### <span id="successeur"></span>L'algorithme

```pseudocode
algorithme successeur(N: []bit):
    ref i ← 0

    tant que (i ≤ N.longueur - 1) ET (N[i] == 1):
        N[i] ← 0
        i ← i + 1

    si i ≤ N.longueur - 1:
        N[i] ← 1
```

{% code "python" %}

```python/
def successeur(N):
    i = 0

    while (i < len(N)) and (N[i] == 1):
        N[i] = 0
        i += 1

    if i < len(N):
        N[i] = 1
```

{% endcode %}

{% exercice %}
Démontrez que l'algorithme précédent répond aux spécifications.
{% endexercice %}
{% details "corrigé" %}
Le successeur d'un élément est l'élément plus 1. La somme du bit de poids faible de `N`{.language-} (c'est `N[0]`{.language-}) avec 1 fait alors soit :

- 1 si ce bit vaut 0
- 10 si ce bit vaut 1

Si la somme vaut 10, cela revient à réitérer le processus sur le bit suivant (on a une retenue).

Donc on regarde les bits `N[i]`{.language-} en commençant par `N[0]`{.language-}. S'il vaut :

- 1 on le place à 0 et on incrémente i
- 0 on le place à 1 et on stoppe.

{% enddetails %}

{% exercice %}
Que valent ses complexités min et max ?
{% endexercice %}
{% details "corrigé" %}
La complexité de l'algorithme va dépendre du nombre d'éléments dans la liste en entrée. Notons $n = N.\texttt{\small longueur}$.

On remarque (facilement) que cette complexité vaut $C(n) = K \cdot \mathcal{O}(1)$ où $K$ est le nombre de fois où l'on rentre dans la boucle `tant que`{.language-}. D'où :

- complexité (max) : parcourt toute la liste (pour une liste uniquement constituée de 1) : $\mathcal{O}(n)$
- complexité min : parcourt 1 seul élément de la liste (pour une liste commençant par un 0) : $\mathcal{O}(1)$
{% enddetails %}

### Complexité en moyenne

Analysez selon le nombre en entrée le nombre d'itérations dans la boucle `tant que`{.language-}.

{% exercice %}
Montrez que le nombre moyen d'itérations de la boucle `tant que`{.language-} sous un modèle que vous expliciterez, vaut (avec $n = N.\texttt{\small longueur}$) :

<div>
$$
W_\text{moy}(n) = \mathcal{O}(1) \cdot \sum_{i=0}^{n-1} i \cdot \frac{1}{2^{i+1}}
$$
</div>

{% endexercice %}
{% details "corrigé" %}
On suppose que chaque nombre décrit par $N$ peut apparaître de façon équiprobable. En posant $n = N.\texttt{\small longueur}$, séparons les $2^n$ nombres possibles en classes selon le nombre d'itérations dans la boucle :

- premier élément `N[0]`{.language-} vaut 0 : 0 itération. Vrai pour $2^n/2$ nombres. Probabilité de $1/2$.
- premiers éléments valent `[1, 0]`{.language-} : 1 itération. Vrai pour $(2^n/2)/2 = 2^n/4$ nombres. Probabilité de $1/4$.
- premiers éléments valent `[1, 1, 0]`{.language-} : 2 itérations. Vrai pour $(2^n/4)/2 = 2^n/8$ nombres. Probabilité de $1/8$.
- ...
- premiers éléments valent `i * [1] + [0]`{.language-} : $i$ itérations. Vrai pour $2^n/2^{i+1}$ nombres. Probabilité de $1/2^{i+1}$.
- ...
- tous les éléments valent 1 : $n$ itérations. Vrai pour 1 nombre. Probabilité de $1/2^{n}$ (ce cas ajoute $n/2^n \leq 1$ au calcul, ce qui ne change pas le $\mathcal{O}$).

Le nombre moyen d'itérations dans la boucle vaut alors :

<div>
$$
W_\text{moy}(n) = \mathcal{O}(1) \cdot \sum_{i=0}^{n-1} i \cdot \frac{1}{2^{i+1}}
$$
</div>

{% enddetails %}

{% exercice %}
Conclure que la moyenne de l'algorithme vaut $\mathcal{O}(1)$
{% endexercice %}
{% details "corrigé" %}
On a vu que $\sum_{i=0}^{+\infty} i \cdot \frac{1}{2^{i}} = 2$, donc $\sum_{i=0}^{n-1} i \cdot \frac{1}{2^{i+1}} \leq \frac{1}{2}\sum_{i=0}^{n-1} i \cdot \frac{1}{2^{i}} \leq \frac{1}{2}\sum_{i=0}^{+\infty} i \cdot \frac{1}{2^{i}} \leq 1$. Ceci montre que $W_\text{moy}(n) \leq \mathcal{O}(1)$.

{% enddetails %}

Que le nombre moyen d'itérations soit borné par 1 rappelle le résultat obtenu pour [les sous-mots](../../2-complexités/projet-recherche-élément/#sous-mot). On en conclut qu'en moyenne énumérer tous les nombres binaires va prendre $\Theta(2^n)$ opérations : le parcours de la suite est en moyenne en temps constant.

On verra dans l'exercice sur [les permutations](./#permutations) que ceci est toujours vrai pour la complexité en faisant un calcul fin de celle-ci !

### Récursif

<span id="algorithme-compteur-binaire-rec"></span>

```pseudocode
fonction tous_rec(N: []bit, i: int):

    si i == -1:
        affiche à l'écran N
    sinon:
        pour chaque x de [0 .. 1]:
            N[i] ← x
            tous_rec(N, i - 1)

algorithme tous(n: int):
    ref N ← [n]bit

    tous_rec(N, N.longueur-1)
```

{% code "python" %}

```python/
def tous_rec(N, i):
    if i == -1:
        print(N)
    else:
        for x in range(2):
            N[i] = x
            tous_rec(N, i - 1)

def tous(n):
    N = n * [0]
    tous_rec(N, n-1)

tous(5)
```

{% endcode %}

{% exercice %}
Montrez que l'algorithme ci-dessus est une façon récursive d'afficher tous les nombres binaires à $n$ bits.
{% endexercice %}
{% details "corrigé" %}
Chaque récursion modifie le tableau à une position inférieure, cet élément valant d'abord 0, puis 1 lorsque l'on reviendra à cette fonction après la récursion.

{% enddetails %}
{% exercice %}
Quelles sont les complexités en instructions et en mémoire de cet algorithme ?
{% endexercice %}
{% details "corrigé" %}
Il y a $1 + 2 + \dots + 2^n = 2^{n+1} - 1$ appels à `tous_rec`{.language-}, chacun en $\mathcal{O}(1)$ hors affichage. La complexité est donc en $\Theta(2^n)$ sans compter les affichages et en $\Theta(n \cdot 2^n)$ si l'on compte l'affichage des $2^n$ tableaux de longueur $n$.

La complexité en mémoire est de $\mathcal{O}(n)$ (le tableau et les $n+1$ appels récursifs imbriqués au maximum), car aucune récursion ne crée de nouveau tableau ! C'est le même tableau qui est modifié à chaque récursion.

{% enddetails %}

### Généralisation

{% exercice %}
Modifiez `tous(n: int) → ∅`{.language-} pour afficher l'ensemble des jets de $n$ dés à 6 faces.
{% endexercice %}
{% details "corrigé" %}
Clairement, l'algorithme suivant fonctionne :

```pseudocode
fonction tous_rec(N: []char, i: int):

    si i == -1:
        affiche à l'écran N
    sinon:
        pour chaque x de ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"]:
            N[i] ← x
            tous_rec(N, i-1)

algorithme tous(n: int):
    ref N ← [n]char

    tous_rec(N, n-1)
```

Ou en python :

```python/
def tous_rec(N, i):
    if i == -1:
        print(N)
    else:
        for x in ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"]:
            N[i] = x
            tous_rec(N, i - 1)

def tous(n):
    N = n * [0]
    tous_rec(N, n-1)

tous(5)
```

{% enddetails %}

## Chaînes de caractères

> - **Utilité** : classique mais pas indispensable
> - **Difficulté** : facile avec les indications données

Le but de cette série d'exercices est d'étudier les modifications d'une chaîne de caractères.

### Sous-séquence

Commençons par une variante d'[un exercice que l'on a déjà résolu](../../2-complexités/projet-recherche-élément/#sous-mot). Soient deux chaînes de caractères $S_1$ et $S_2$ de longueurs $n_1$ et $n_2$ respectivement.

{% definition "Sous-séquence" %}
La chaîne $S_2$ est **_une sous-séquence_** de $S_1$ s'il existe une fonction strictement croissante $f: [0, n_2[ \to [0, n_1[$ telle que $S_1[f(j)] = S_2[j]$ pour tout $j$ de $[0, n_2[$.
{% enddefinition %}
{% exercice %}
Proposez, prouvez et donnez la complexité d'un algorithme qui détermine si $S_2$ est une sous-séquence de $S_1$.
{% endexercice %}
{% details "corrigé" %}
```pseudocode
algorithme sous_sequence(S1: str, S2: str) → bool:
    ref i1 ← 0
    ref i2 ← 0
    tant que (i1 < S1.longueur) ET (i2 < S2.longueur):
        si S2[i2] == S1[i1]:
            i2 ← i2 + 1
        i1 ← i1 + 1

    rendre i2 == S2.longueur
```

Comme `i1`{.language-} augmente à chaque itération, la boucle va forcément s'arrêter ce qui finira l'algorithme.

Enfin l'algorithme fonctionne car `i2`{.language-} est incrémenté à la première occurrence possible.

Sa complexité est en $\mathcal{O}(\max(n_1, n_2))$. Cet algorithme est linéaire, il est donc optimal.

{% enddetails %}

### <span id="permutation-circulaire"></span> Permutation circulaire

Étant donné un tableau de caractères $S$ de longueur $n$ et un entier $k$, le problème est de transformer $S$ par **_permutation circulaire_** en décalant (circulairement) tous les éléments de $S$ de $k$ places. Par exemple, avec $S = \text{LongtempsJeMeSuisCouchéDeBonneHeure}$ et $k = 4$, on obtient $S' = \text{eureLongtempsJeMeSuisCouchéDeBonneH}$.

{% exercice %}

Donnez un algorithme optimal simple, `permutation(S: []char, k: int) → []char`{.language-} qui rend à partir de $S$ et de $k$, un nouveau tableau permutation circulaire de $S$ de $k$ caractères.
{% endexercice %}
{% details "corrigé" %}

La solution est optimale puisqu'elle est en $\mathcal{O}(n)$

```pseudocode
algorithme permutation(S: []char, k: int) → []char:
    ref S2 ← [S.longueur]char

    pour chaque i de [0 .. k[:
        S2[i] ← S[S.longueur-k + i]
    pour chaque i de [k .. S.longueur[:
        S2[i] ← S[i-k]
    
    rendre S2
```

L'algorithme ci-dessus rend un tableau, il est donc facile de faire le décalage.

{% enddetails %}

On veut maintenant faire une permutation circulaire sur site, _ie._ sans utiliser plus que $\mathcal{O}(1)$ place mémoire supplémentaire (il arrive (par exemple quand on étudie le génome) que $n$ soit très grand). Il faut pour cela
remarquer que permuter circulairement $L$ revient à prendre les $k$ dernières lettres de $L$ et à les mettre en tête. On note $L^R$ la liste $L$ **_renversée_** (par exemple, si $L =\text{Couché}$, $L^R = \text{éhcuoC}$).

{% exercice %}

Donnez un algorithme `retournement(S: []char) → ∅`{.language-} en $\mathcal{O}(n)$ et utilisant $\mathcal{O}(1)$ place mémoire supplémentaire, qui transforme $L$ en $L^R$.

{% endexercice %}
{% details "corrigé" %}
On échange deux à deux les éléments symétriques du tableau :

```pseudocode
algorithme retournement(S: []char):
    pour chaque i de [0 .. S.longueur // 2[:
        S[i], S[S.longueur - 1 - i] ← S[S.longueur - 1 - i], S[i]

```

{% enddetails %}

{% exercice %}
Montrez que, si on note $L = AB$, où $B$ est de longueur $k$ (par exemple, avec $L = \text{LongtempsJeMeSuisCouchéDeBonneHeure}$ et $k = 4$, $A =\text{LongtempsJeMeSuisCouchéDeBonneH}$ et $B =\text{eure}$), alors $\text{Permut}(L, k) = (A^RB^R)^R$.
{% endexercice %}
{% details "corrigé" %}

Comme $(A^R)^R = A$ et $(AB)^R = B^RA^R$, on a :

<div>
$$
(A^RB^R)^R = ((B^R)^R)((A^R)^R) = BA
$$
</div>

{% enddetails %}

{% exercice %}
Déduisez-en un algorithme de complexité $\mathcal{O}(n)$ qui permute une liste (de longueur $n$), _ie._ qui transforme $L$ en $\text{Permut}(L,k)$, en utilisant $\mathcal{O}(1)$ espace mémoire supplémentaire.

{% endexercice %}
{% details "corrigé" %}

Attention, en pseudo-code une tranche `S[i:j]`{.language-} est un **nouveau** tableau : retourner une tranche ne modifie pas `S`{.language-}. On commence donc par généraliser l'algorithme `retournement`{.language-} pour qu'il retourne sur place la partie `S[début:fin]`{.language-} du tableau :

```pseudocode
algorithme retournement_partiel(S: []char, début: int, fin: int):
    pour chaque i de [0 .. (fin - début) // 2[:
        S[début + i], S[fin - 1 - i] ← S[fin - 1 - i], S[début + i]
```

L'algorithme de permutation est alors tout simple :

<span id="algorithme-permutation"></span>

```pseudocode
algorithme permutation(S: []char, k: int):
    retournement_partiel(S, 0, S.longueur - k)           # A devient A^R
    retournement_partiel(S, S.longueur - k, S.longueur)  # B devient B^R
    retournement_partiel(S, 0, S.longueur)               # (A^R B^R)^R = BA

```

Et sa complexité est bien $\mathcal{O}(n-k) + \mathcal{O}(k) + \mathcal{O}(n) = \mathcal{O}(n)$, avec $\mathcal{O}(1)$ mémoire supplémentaire.

{% enddetails %}


## <span id="permutations"></span>Permutations

> - **Utilité** : 
>   - indispensable car à la base de nombreux algorithmes d'énumération
>   - on verra des algorithmes (encore) plus efficaces mais (bien) plus complexes plus tard
> - **Difficulté** : moyen avec les indications données


On se pose la question de trouver toutes les permutations d'un tableau de taille $n$ donné.
Ceci revient à trouver toutes les bijections de $[0 .. n-1]$, donc toutes les permutations $\sigma(S)$ de $S = [0, 1, \dots, n-1]$ puisque pour tout tableau d'entiers $T$, $\sigma(T)[i] = T[\sigma(S)[i]]$ pour tout $0 \leq i < n$. 

### Successeur

Pour trouver toutes les permutations d'un tableau on va utiliser ici une technique similaire à celle utilisée pour [le compteur binaire](#compteur-binaire) : créer une fonction qui trouve le successeur d'un tableau.

Pour cela, il nous faut :

1. trouver un ordre pour les tableaux d'entiers
2. caractériser l'ensemble de nos tableaux

L'ordre classique entre les tableaux d'entiers est l'[ordre lexicographique](https://fr.wikipedia.org/wiki/Ordre_lexicographique) :

{% definition "Ordre lexicographique" %}
L'**_ordre lexicographique_** entre tableaux d'entiers est défini tel que si $T_1$ et $T_2$ sont deux tableaux d'entiers :

- $T_1 = T_2$ si $|T_1| = |T_2|$ et $T_1[i] = T_2[i]$ pour tout $0 \leq i < |T_1|$
- $T_1 < T_2$ si :
  - soit il existe $i^\star$ tel que $T_1[i] = T_2[i]$ pour tout $0 \leq i < i^\star$ et $T_1[i^\star] < T_2[i^\star]$
  - soit $T_1[i] = T_2[i]$ pour tout $0 \leq i < |T_1|$ et $|T_1| < |T_2|$
- $T_1 > T_2$ si $T_2 < T_1$

{% enddefinition %}

Dans notre cas, nous ne considérons pas tous les tableaux d'entiers, uniquement toutes les permutations $S_i$ ($1\leq i \leq n!$) de $S=[0 .. n-1]$.

{% exercice %}

Quelle est la plus petite $S_1$ et la plus grande $S_{n!}$ des permutations de S ?

{% endexercice %}
{% details "corrigé" %}

- la plus petite est celle où les entiers sont rangés par ordre croissant
- la plus grande est celle où les entiers sont rangés par ordre décroissant

{% enddetails %}

Essayons de trouver le **_successeur_** d'une permutation $S_i$, c'est-à-dire la plus petite des permutations plus grandes que $S_i$. Ceci peut se faire de façon efficace en considérant l'indice
$i^{\star}$ le plus petit indice tel que $S_i[i^{\star}:]$ est un tableau rangé par ordre décroissant.

{% exercice %}

En utilisant $i^{\star}$, caractérisez le successeur de la permutation $S_{i}$.

{% endexercice %}

{% details "corrigé" %}

Si $i^{\star} = 0$, alors $S_i$ est la permutation la plus grande. Elle ne possède pas de successeur.

Sinon, soient :

- $i_1 = i^\star - 1$
- $i_2 \geq i^\star$ l'indice tel que :
  - $S_i[i_1] < S_i[i_2]$
  - $S_i[i_2] \leq S_i[j]$ pour tout $j \geq i^\star$ tel que $S_i[i_1] < S_i[j]$ ($S_i[i_2]$ est le plus petit élément de $S_i[i^\star:]$ plus grand que $S_i[i_1]$)

Soit alors $S^\star$ le tableau tel que :

- $S^\star[i_1] = S_{i}[i_2]$
- $S^\star[i_2] = S_{i}[i_1]$
- $S^\star[j] = S_{i}[j]$ pour tout $j < i_1$
- les éléments de $S^\star[i^\star:]$ sont rangés par ordre croissant

Nous allons montrer que $S^\star$ est le successeur de $S_i$. En effet, soit $S_i < S'$ et $k$ le plus petit indice tel que $S_i[k] \neq S'[k]$. On a alors :

- $S'[k] = S_i[j]$ avec $j > k$
- $S_i[k] < S'[k]$
- $k < i^\star$ car $S_i[i^{\star}:]$ est un tableau rangé par ordre décroissant
- Si $k < i_1$ alors $S^\star < S'$
- Si $k = i_1$ alors $S^\star[i_1] \leq S'[i_1]$ par construction.
  - soit $S^\star[i_1] < S'[i_1]$ et $S^\star < S'$
  - soit $S^\star[i_1] = S'[i_1]$ et comme $S^\star[i^\star:]$ est rangé par ordre croissant et contient les mêmes éléments que $S'[i^\star:]$, $S^\star \leq S'$

{% enddetails %}

Une fois le successeur caractérisé, il nous reste à implémenter la fonction.

<div id="algorithme-successeur"></div>

{% exercice %}

Implémentez la fonction successeur qui prend une permutation de $S$ en entrée et la modifie en son successeur. Cette fonction devra être de complexité $\mathcal{O}(n-i^\star)$.

{% endexercice %}
{% details "corrigé" %}


```pseudocode/
algorithme successeur(T: []int):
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
```

{% code "python" %}
```python
def successeur(T):
    i = len(T) - 2
    while i >= 0 and T[i] > T[i + 1]:
        i -= 1

    i1 = i
    i_star = i + 1

    i = i_star
    j = len(T) - 1
    while i < j:
        T[i], T[j] = T[j], T[i]
        i += 1
        j -= 1

    
    for i2 in range(i_star, len(T)):
        if T[i2] > T[i1]:
            T[i2], T[i1] = T[i1], T[i2]
            return
```
{% endcode %}

Cet algorithme est bien exact car :

- il s'arrête
- la boucle `tant que`{.language-} de la ligne 3 trouve bien $i^\star$ en cherchant le plus grand indice tel que $T[i] < T[i+1]$
- la boucle `tant que`{.language-} de la ligne 11 inverse les éléments de la liste $T[i^\star:]$. Celle-ci étant initialement rangée par ordre décroissant, l'inverser la range par ordre croissant
- la boucle `pour chaque`{.language-} de la ligne 17 utilise le fait que $T[i^\star:]$ est rangé par ordre croissant pour trouver $i_2$ en s'arrêtant au premier élément plus grand que $T[i_1]$

{% enddetails %}

### Énumération des permutations

On peut maintenant énumérer toutes les permutations par l'algorithme suivant :


```pseudocode
algorithme tous(n: int):
    ref S ← [0 .. n[
    pour chaque _ de [1 .. n!]:
        affiche S
        successeur(S)
        

ref n ← donne int
tous(n)

```
{% code "python" %}
```python
from math import factorial

def successeur(T):
    i = len(T) - 2
    while i >= 0 and T[i] > T[i + 1]:
        i -= 1

    i1 = i
    i_star = i + 1

    i = i_star
    j = len(T) - 1
    while i < j:
        T[i], T[j] = T[j], T[i]
        i += 1
        j -= 1

    
    for i2 in range(i_star, len(T)):
        if T[i2] > T[i1]:
            T[i2], T[i1] = T[i1], T[i2]
            return


def tous(n):

    S = list(range(n))
    
    for _ in range(1, factorial(n)+1):
        print(S)
        successeur(S)
        

n = int(input("Donnez un entier : "))
tous(n)
```

{% endcode %}

Pour $n = 4$ on aura :

```text
[0, 1, 2, 3]
[0, 1, 3, 2]
[0, 2, 1, 3]
[0, 2, 3, 1]
[0, 3, 1, 2]
[0, 3, 2, 1]
[1, 0, 2, 3]
[1, 0, 3, 2]
[1, 2, 0, 3]
[1, 2, 3, 0]
[1, 3, 0, 2]
[1, 3, 2, 0]
[2, 0, 1, 3]
[2, 0, 3, 1]
[2, 1, 0, 3]
[2, 1, 3, 0]
[2, 3, 0, 1]
[2, 3, 1, 0]
[3, 0, 1, 2]
[3, 0, 2, 1]
[3, 1, 0, 2]
[3, 1, 2, 0]
[3, 2, 0, 1]
[3, 2, 1, 0]
```

On remarque que :

- le premier élément du tableau de sortie est le tableau initial
- le dernier élément du tableau de sortie est le retournement du tableau initial
- les permutations commençant par 0 sont placées en premier, puis celles commençant par 1, et ainsi de suite jusqu'à placer toutes les permutations commençant par $n-1$.


On pourrait faire une analyse similaire à celle du [compteur binaire](#compteur-binaire) pour calculer la complexité en moyenne de l'algorithme `tous`{.language-}, mais on peut faire bien mieux en calculant finement sa complexité.

On peut partitionner l'ensemble des permutations (il y en a $n!$ au total) selon l'ordre de leurs derniers éléments.

{% exercice %}
Pour $2 \leq i \leq n$, montrez que l'ensemble $\mathcal{S}_i$ des permutations $S$ telles que :

1. $S[n-i] < S[n-i+1]$
2. $S[n-i+j] > S[n-i+j+1]$ pour tout $0 < j < i-1$

(c'est-à-dire les permutations pour lesquelles $i^\star = n - i + 1$) est de cardinal $n! \cdot \frac{i-1}{i!}$.
{% endexercice %}
{% details "corrigé" %}
Une permutation de $\mathcal{S}_i$ est déterminée par :

- le choix de l'ensemble des $i$ valeurs placées aux $i$ dernières positions : $\binom{n}{i}$ possibilités,
- l'ordre des $n-i$ autres valeurs aux $n-i$ premières positions : $(n-i)!$ possibilités,
- l'ordre des $i$ dernières valeurs : les $i-1$ dernières sont rangées par ordre décroissant et la première d'entre elles, $S[n-i]$, doit être plus petite que $S[n-i+1]$ qui est le maximum des $i-1$ dernières. $S[n-i]$ peut donc être n'importe laquelle des $i$ valeurs sauf la plus grande : $i-1$ possibilités, le reste étant alors déterminé.

On a donc $\binom{n}{i} \cdot (n-i)! \cdot (i-1) = n! \cdot \frac{i-1}{i!}$ permutations dans $\mathcal{S}_i$.

Attention, il est tentant de dire qu'à chaque condition ajoutée on divise le nombre de permutations par deux (ce qui donnerait $\frac{n!}{2^{i-1}}$), mais c'est faux car les conditions ne sont pas indépendantes.

{% enddetails %}

Ce comptage va nous permettre de calculer la complexité de `tous`{.language-} :

{% exercice %}
Montrez que la complexité de l'algorithme `tous`{.language-} est :

<div>
$$
C = \Theta(n! \cdot \sum_{i=2}^{n}\frac{i(i-1)}{i!})
$$
</div>

{% endexercice %}
{% details "corrigé" %}
Il faut de l'ordre de $i$ opérations pour que `successeur`{.language-} traite une permutation de $\mathcal{S}_i$ (on parcourt les $i$ derniers éléments), on en conclut que la complexité totale de l'énumération de toutes les permutations vaut :

<div>
$$
C(n) = \sum_{i=2}^{n}\Theta(i)\cdot n! \cdot \frac{i-1}{i!} = \Theta(n! \cdot \sum_{i=2}^{n}\frac{i(i-1)}{i!})
$$
</div>


{% enddetails %}


On utilise enfin le fait que $\sum_{i=2}^{n}\frac{i(i-1)}{i!} = \sum_{k=0}^{n-2}\frac{1}{k!} \leq e$ (c'est le début de [la série de l'exponentielle](https://fr.wikipedia.org/wiki/E_(nombre)#Définition_par_une_série) en 1) pour en conclure le résultat remarquable que la modification du tableau est négligeable :

<div>
$$
C(n) = \Theta(n!)
$$
</div>

{% attention %}
Si l'énumération de toutes les permutations est de l'ordre du nombre de permutations, si l'on veut toutes les stocker il va falloir dupliquer la liste rendue par `successeur`{.language-} car cet algorithme **modifie** la liste qui lui est passée en paramètre. La complexité devient alors $\Theta(n\cdot n!)$.
{% endattention %}

## pgcd

> - **Utilité** : des résultats sympathiques mais pas indispensable
> - **Difficulté** : moyen à dur

On ne peut pas toujours trouver une équation de récurrence fonctionnant pour toutes les entrées. Mais comme le calcul de complexité ne s'intéresse qu'au cas le pire, il suffit de trouver une relation pour des données engendrant le plus d'instructions. Pour illustrer cela, nous allons considérer deux algorithmes permettant de calculer le pgcd de deux nombres.

### Itératif

Reprenons un de nos algorithmes fil rouge, [l'algorithme du pgcd itératif](../../1-algorithme/pseudo-code/récursifs-itératifs/#algorithme-pgcd) :

```pseudocode/
algorithme pgcd(a: int, b: int) → int:  # a, b ≥ 0
    tant que min(a, b) > 0:
        a, b ← max(a, b) - min(a, b), min(a, b)
    rendre max(a, b)
```

{% exercice %}
Montrez que la complexité de l'algorithme itératif précédent est :

<div>
$$
C(a, b) = \mathcal{O}(\max(a, b))
$$
</div>

{% endexercice %}
{% details "corrigé" %}

En notant $K$ le nombre d'itérations de la boucle tant que, comme toutes les lignes sont en $\mathcal{O}(1)$ opérations, la complexité $C(a, b)$ de l'algorithme vaut :

<div>
$$
C(a, b) = K \cdot \mathcal{O}(1)
$$
</div>

On ne peut pas simplifier car $K$ dépend de $a$ et de $b$. À chaque itération soit $a$ soit $b$ va décroître strictement jusqu'à ce que $\min(a, b) = 0$ ce qui stoppera la boucle.

Donc au bout de $K = \mathcal{O}(\max(a, b))$ itérations on aura forcément soit $a$ soit $b$ qui vaudra 0 (pas la peine d'être plus précis que cela) :

<div>
$$
C(a, b) = \mathcal{O}(\max(a, b))
$$
</div>

{% enddetails %}


### Récursif

Reprenons l'exemple de [l'algorithme du pgcd récursif](../../1-algorithme/pseudo-code/récursifs-itératifs/#algorithme-pgcd-rec) :

```pseudocode
algorithme pgcd(a: int, b: int) → int:  # a, b ≥ 0
    si min(a, b) == 0:
        rendre max(a, b)
    sinon:
        rendre pgcd(max(a, b) - min(a, b), min(a, b))
```

{% exercice %}
Montrez que la complexité de l'algorithme récursif précédent est :

<div>
$$
C(a, b) = \mathcal{O}(\max(a, b))
$$
</div>

{% endexercice %}
{% details "corrigé" %}

La complexité de cet algorithme dépend de ses paramètres, notons-la : $C(a, b)$. Comme toutes les opérations hors récursion sont en $\mathcal{O}(1)$ opérations on obtient l'équation de récurrence :

<div>
$$
C(a, b) = \mathcal{O}(1) + C(\max(a, b) - \min(a, b), \min(a, b))
$$
</div>

En itérant sur cette équation comme on l'a fait précédemment avec le calcul de la complexité de l'algorithme factorielle récursif on obtient :

<div>
$$
C(a, b) = K(a, b) \cdot \mathcal{O}(1)
$$
</div>

Où $K(a, b)$ est le nombre de récursions de l'algorithme avec les paramètres $a$ et $b$. De même que pour l'algorithme itératif soit $a$ soit $b$ va décroître strictement à chaque récursion, donc $K(a, b) \leq \max(a, b)$, ce qui implique :

<div>
$$
C(a, b) = K(a, b) \cdot \mathcal{O}(1) \leq \max(a, b) \cdot \mathcal{O}(1) = \mathcal{O}(\max(a, b))
$$
</div>

Comme les $\mathcal{O}$ sont des majorants, on a donc également $C(a, b) = \mathcal{O}(\max(a, b))$.


{% enddetails %}

### Avec un modulo

La version couramment utilisée est celle utilisant un modulo qui converge plus vite.

Cet algorithme est basé sur le fait que si la division euclidienne de $a$ par $b$ vaut $a = qb + r$ (avec $q$ et $r$ entiers et $r < b$) on a `pgcd(a, b) = pgcd(b, r)`{.language-}.

{% exercice %}
Donnez un algorithme récursif calculant le pgcd en utilisant le modulo.
{% endexercice %}
{% details "corrigé" %}

<span id="algorithme-pgcd-modulo"></span>

```pseudocode
algorithme pgcd_mod(a: int, b: int) → int:  # a, b ≥ 0
    si b == 0:
        rendre a
    si a < b:
        a, b ← b, a
    
    rendre pgcd_mod(b, a mod b)
```

{% enddetails %}


Knuth analyse en détail cet algorithme dans le tome 2 (partie 3.5.2) de [The Art of Computer Programming](https://fr.wikipedia.org/wiki/The_Art_of_Computer_Programming). Comme à chaque fois avec Knuth : les résultats sont précis, intéressants et très bien écrits. Je ne peux que vous conseiller d'aller y jeter un coup d'œil : nous ne ferons en effet ici qu'effleurer le sujet.

Avant de prouver sa complexité, commencez par :

{% exercice %}
Démontrez que si $a\geq b$ alors $a \bmod b < \frac{a}{2}$.
{% endexercice %}
{% details "corrigé" %}
Comme $a \bmod b < b$, si $b \leq \frac{a}{2}$ la propriété est démontrée et si $b > \frac{a}{2}$ on a $a // b = 1$ et donc $a \bmod b = a - b < \frac{a}{2}$

{% enddetails %}

Rappelez-vous de cette propriété, elle peut se révéler extrêmement utile pour le calcul de complexité :

{% exercice %}
Déduire que le nombre de récursions de l'algorithme récursif utilisant le modulo est en $\mathcal{O}(\log_2(\max(a, b)))$.
{% endexercice %}
{% details "corrigé" %}

Si $a \geq b$, après deux récursions on passe de `pgcd_mod(a, b)`{.language-} à `pgcd_mod(a mod b, ...)`{.language-} : le premier paramètre est au moins divisé par 2 toutes les deux récursions. Le nombre de récursions ne peut donc excéder deux fois le nombre de fois où l'on peut diviser $\max(a, b)$ par 2 : il est inférieur à $2 \cdot \log_2(\max(a, b)) + 2$.
{% enddetails %}

{% exercice %}
Si l'opération calculant le modulo est élémentaire, en déduire que la complexité de l'algorithme récursif utilisant le modulo est en $\mathcal{O}(\ln(\max(a, b)))$.
{% endexercice %}
{% details "corrigé" %}

Si le calcul du modulo s'effectue en $\mathcal{O}(1)$ opérations, la complexité totale de l'algorithme est en $\mathcal{O}(\ln(\max(a, b)))$, ce qui est très bon !

{% enddetails %}


### Pgcd et Fibonacci

On va maintenant montrer que la complexité de la version avec le modulo est atteinte. Pour cela, exhibons d'étranges propriétés des éléments de [la suite de Fibonacci](./#fibonacci).

{% exercice %}
Si $F(n)$ est le $n$ème nombre de la suite de Fibonacci, montrez que $F(n) \bmod F(n-1) = F(n-2)$ pour $n > 3$.
{% endexercice %}
{% details "corrigé" %}

Par définition, on a $F(n) = F(n-1) + F(n-2)$ et comme $0 \leq F(n-2) < F(n-1)$ pour $n > 3$, cette équation est aussi la division euclidienne de $F(n)$ par $F(n-1)$ (de quotient 1 et de reste $F(n-2)$) puisqu'elle est unique.

{% enddetails %}

En déduire que :

{% exercice %}
Il y a de l'ordre de $n$ récursions de l'algorithme récursif utilisant le modulo pour calculer le pgcd de $F(n+1)$ et $F(n)$.
{% endexercice %}
{% details "corrigé" %}

La propriété précédente nous montre que `pgcd_mod(F(n+1), F(n))`{.language-} va appeler `pgcd_mod(F(n), F(n+1) % F(n)) = pgcd_mod(F(n), F(n-1))`{.language-}. Il va donc y avoir de l'ordre de $n$ récursions jusqu'à arriver à l'appel de `pgcd_mod(F(1), 0)`{.language-} qui va conclure la récursion.

{% enddetails %}

On a même mieux :

{% exercice %}
Si pour $a> b$ il y a au moins $n$ récursions de l'algorithme récursif, alors $a\geq F(n+1)$ et $b\geq F(n)$.
{% endexercice %}
{% details "corrigé" %}

Montrer que ces nombres sont minimaux se fait simplement par récurrence sur le nombre de récursions.

- **initialisation**. Pour qu'il y ait au moins 1 récursion, il faut que $a \geq b \geq 1 = F(2) = F(1) > 0$.
- **récurrence**. On suppose que pour faire au moins $k$ récursions il faut que $a \geq F(k+1)$ et $b \geq F(k)$. Soit $a \geq b$ deux entiers tels que `pgcd_mod(a, b)`{.language-} effectue $k+1$ récursions. Ceci implique que `pgcd_mod(b, a % b)`{.language-} effectue $k$ récursions, par hypothèse de récurrence on a alors que $b \geq F(k+1)$ et $a {\small \\%} b \geq F(k)$ et donc $a \geq F(k+1) + F(k) = F(k+2)$.

Cette propriété permet de borner le nombre de récursions grâce à $b$ ! Pour qu'il y ait au moins $n$ récursions, il faut que $a \geq b \geq F(n)$. 

{% enddetails %}

{% exercice %}
Si l'opération calculant le modulo est élémentaire, en conclure que la complexité de l'algorithme récursif utilisant le modulo est en $\mathcal{O}(\ln(\min(a, b)))$.

{% endexercice %}
{% details "corrigé" %}

Comme $F(n) = \Omega((\sqrt{2})^n)$, avoir au moins $n$ récursions implique $\min(a, b) \geq F(n) \geq K \cdot (\sqrt{2})^n$ et donc $n \leq 2\log_2(\min(a, b)) + \mathcal{O}(1)$ : le nombre de récursions et donc la complexité de `pgcd_mod(a, b)`{.language-} est en $\mathcal{O}(\ln(\min(a, b)))$. Ce qui est à comparer à l'algorithme avec des soustractions dont la complexité était $\mathcal{O}(\max(a, b))$.

{% enddetails %}
{% info %}
Mesurées en fonction de [la taille des entrées](../../2-complexités/définitions-et-mesure/définitions/#valeur-ou-taille) (le nombre $m$ de bits nécessaires pour écrire $a$ et $b$) et non de leurs valeurs, ces complexités deviennent :

- $\mathcal{O}(m)$ pour l'algorithme avec modulo : il est linéaire en la taille des entrées,
- $\mathcal{O}(2^m)$ pour l'algorithme avec des soustractions : il est exponentiel en la taille des entrées.

C'est pour cela que l'algorithme d'Euclide avec modulo peut être utilisé avec les très grands entiers de la cryptographie (plusieurs milliers de bits) alors que la version avec soustractions est inutilisable.
{% endinfo %}

Si cela vous intéresse, vous pouvez jeter un petit coup d'œil au lien suivant qui liste quelques propriétés liées au pgcd des nombres de la suite de Fibonacci :

{% lien %}
<https://proofwiki.org/wiki/GCD_of_Fibonacci_Numbers>
{% endlien %}

### pgcd binaire

{% lien %}
<https://fr.wikipedia.org/wiki/Algorithme_binaire_de_calcul_du_PGCD>
{% endlien %}

Cet algorithme est répertorié dès le 1er siècle (Knuth cite le [九章算术](https://fr.wikipedia.org/wiki/Les_Neuf_Chapitres_sur_l%27art_math%C3%A9matique) chapitre 1 section 6) et a été publié dans sa forme actuelle en 1967 par Stein.

<span id="algorithme-pgcd-binaire"></span>

```pseudocode
algorithme pgcd_binaire(a: int, b: int) → int:  # a, b ≥ 0

    si b == 0:
        rendre a
    si a == 0:
        rendre b
    si a et b sont pairs:
        rendre 2 * pgcd_binaire(a // 2, b // 2)
    si a est impair et b pair:
        rendre pgcd_binaire(a, b // 2)
    si a est pair et b impair:
        rendre pgcd_binaire(a // 2, b)
    si a et b sont impairs:
        si a < b:
            a, b ← b, a
        rendre pgcd_binaire(a - b, b)
```

{% exercice %}
Montrez que l'algorithme `pgcd_binaire(a, b)`{.language-} calcule bien le pgcd des deux entiers positifs a et b.
{% endexercice %}
{% details "corrigé" %}

Les propriétés utilisées conservent clairement le pgcd et, comme pour l'algorithme du pgcd initial, à chaque récursion le max de $a$ et $b$ sera strictement plus petit : on arrivera forcément à la condition d'arrêt ce qui en fait bien un algorithme.

{% enddetails %}

{% exercice %}
Quelle est la complexité de cet algorithme ?
{% endexercice %}
{% details "corrigé" %}

Si $a$ et $b$ sont impairs alors $a-b$ sera pair et la prochaine récursion aura un premier paramètre pair : il y a au plus autant de récursions avec les 2 paramètres impairs qu'il n'y a de récursions avec au moins un des paramètres pair.

Comme le nombre maximum de récursions avec un paramètre pair est de l'ordre de $\mathcal{O}(\max(\log_2(a), \log_2(b)))$ (c'est le même argument que l'on a utilisé pour la dichotomie), la complexité totale de l'algorithme vaut : $\mathcal{O}(\ln(\max(a, b)))$

{% enddetails %}

L'intérêt de cette version est qu'elle se fait très simplement en machine où les entiers sont codés par des tableaux de bits et où la multiplication et la division d'un nombre par 2 reviennent à décaler sa représentation binaire d'un bit vers la gauche ou la droite respectivement.

Il n'y a pas à calculer le modulo, opération plus complexe.








