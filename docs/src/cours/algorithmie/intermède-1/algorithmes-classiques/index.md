---
layout: layout/post.njk

title: Algorithmes classiques

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Algorithmes classiques dont l'intérêt est à la fois esthétique (ce sont de jolis algorithmes),pratiques (ils mettent en oeuvre des techniques facilement réutilisables) et didactiques (trouver et prouver leurs fonctionnement vous fera progresser).

## Tours de Hanoï à piquets alignés

> - **Utilité** : à connaître car :
>   - une variation d'un problème connu
>   - il permet de vérifier que vous avez compris le problème originel
> - **Difficulté** : facile

Le problème à résoudre est le même que celui [des tours de Hanoï](../../complexité-algorithmes#tours-Hanoï) **mais** on ne peut déplacer de disque que vers une tour adjacente (`A`{.language-} et `B`{.language-} ou `B`{.language-} et `C`{.language-}).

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

algorithme Hanoï(nombre: int, départ: []int, arrivée: []int, intermédiaire: []int)
    si nombre > 0:
        Hanoï(nombre - 1, départ, arrivée, intermédiaire)  # déplace n-1 à arrivée
        déplace(départ, intermédiaire)                     # place le premier disque
        affiche A, B, C                                    # affichage après chaque déplacement
        Hanoï(nombre - 1, arrivée, départ, intermédiaire)  # déplace n-1 au départ
        déplace(intermédiaire, départ)                     # place le premier disque
        affiche A, B, C                                    # affichage après chaque déplacement
        Hanoï(nombre - 1, départ, arrivée, intermédiaire)  # déplace n-1 à arrivée

ref n ← donne int

ref A ← [n] + [n-i pour chaque i de [0 .. n[]
ref B ← [0] + [0 pour chaque _ de [1 .. n]]
ref C ← [0] + [0 pour chaque _ de [1 .. n]]

affiche A, B, C
Hanoï(n, A, B, C)
```

{% details "code python" %}

On a pas besoin d'utiliser le premier indice comme longueur de tableau, on utilise directement la fonction `len`{.language-}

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
{% enddetails %}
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

## Fibonacci

> - **Utilité** : à connaître car :
>   - exemple de transformation d'un algo de complexité exponentiel à linéaire.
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
La suite de Fibonacci est clairement croissante (vous pouvez le prouver par récurrence), ce qui permet d'écrire :

<div>
$$
\begin{array}{ccccc}
&&F(n) = F(n-1) + F(n-2)&&\\
2\cdot F(n-2)&\leq&F(n)&\leq& 2\cdot F(n-1)\\
4\cdot F(n-4)&\leq&F(n)&\leq& 4\cdot F(n-2)\\
&&\dots&&\\
2^p\cdot F(n-2p)&\leq&F(n)&\leq& 2^p\cdot F(n-p)\\
2^{n/2}\cdot F(1)&\leq&F(n)&\leq& 2^n\cdot F(1)\\
2^{n/2}&\leq&F(n)&\leq& 2^n\\
(\sqrt{2})^{n}&\leq&F(n)&\leq& 2^n
\end{array}
$$
</div>

{% enddetails %}

En utilisant le fait que la suite de Fibonacci est [une suite récurrente linéaire](https://fr.wikipedia.org/wiki/Suite_r%C3%A9currente_lin%C3%A9aire), on peut même donner une valeur explicite de chaque valeur. Démontrons le :

{% exercice %}
En utilisant le fait que les deux racines du polynôme $P(X) = X^2 -X-1$ sont $\phi_+ = \frac{1 + \sqrt{5}}{2}$ et $\phi_- = \frac{1 - \sqrt{5}}{2}$, montrez que pour $n>0$ :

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

1. initialisation : `fibonacci_rec(n)`{.language-} admet un nombre fini de récursion pour $n\leq 2$.
2. hypothèse de récurrence : `fibonacci_rec(m)`{.language-} admet un nombre fini de récursion pour $m < n$.
3. Pour $n$, `fibonacci_rec(n - 1)`{.language-} et `fibonacci_rec(n-2)`{.language-} se terminent en un nombre fini de récursion donc la ligne 4 de l'algorithme aura aussi un nombre fini de récursion.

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

On prouve ensuite par récurrence que si $C(m) = \Omega(F(m))$ pour tout $m < n$ alors :

<div>
$$
C(n) = \mathcal{O}(1) + \Omega(F(n-1)) + \Omega(F(n-2)) = \mathcal{O}(1) + \Omega(F(n-1) + F(n-2)) = \mathcal{O}(1) + \Omega(F(n)) = \Omega(F(n))
$$
</div>
{% enddetails %}

Sa complexité est rédhibitoire.

### Récursif terminal

L'algorithme récursif est sous optimal car il recalcule plein de fois la même chose. Pour calculer $F(n)$ il calcule deux fois $F(n-2)$, une fois dans la somme et une fois dans le calcul de $F(n-1)$.

{% exercice %}

Utilisez [la transformation en récursion terminale](../projet-itératif-récursif/#transformer-rec-terminale) qui consiste à stocker les variables nécessaires au calcul récursif dans des paramètres (il faudra ici stocker 2 résultats indermédiaires, $F(n-1)$ et $F(n-2)$) pour améliorer la complexité de  l'algorithme récursif.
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

L'algorithme se termine  puisque le paramètre d'arrêt de la récursion, `n`{.language-}, décroît strictement à chaque appel.

Par une récurrence triviale sur `n`{.language-}, les paramètres `acc_n_1`{.language-} et `acc_n_2`{.language-} de l'appel de `fibonacci_rec_terminale(n - i, acc_n_1, acc_n_2)`{.language-} valent :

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

    tant que n > 1:
        temp ← acc_n_1 
        acc_n_1 ← acc_n_1 + acc_n_2
        acc_n_2 ← acc_n_1
        n ← n - 1
    
    rendre acc_n_1
```

Sa correction est claire puisque c'est la transcription de l'algorithme récursif terminal et sa complexité est évidemment $\mathcal{O}(n)$.

{% enddetails %}


## $X$ marks the spot

> - **Utilité** : crucial à comprendre
> - **Difficulté** : difficile

Un robot se déplace sur une droite à la vitesse de 1 mètre par seconde. Il doit chercher un endroit particulier sur cette droite à $X$ mètres de 0, $X$ pouvant être **positif ou négatif** mais est entier. Cette endroit est inconnu pour le robot, mais s'il passe sur cet endroit il le reconnaîtra.

{% exercice %}
Donnez un algorithme en $\mathcal{O}(X)$ permettant au robot d'atteindre $X$ à partir de sa position initiale qui vaut $0$.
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

Il aura effectué un déplacement d'au plus : $2 \cdot (X + X/2 + X/4 + \dots + 1)$ unités. Or $2 \cdot (X + X/2 + X/4 + \dots + 1) = 2\cdot X \cdot \sum_{i=0}^{i=\log_2(X)} 1/2^i = 2\cdot X \cdot(1- 1/2^{\log_2(X)}) = \mathcal{O}(X)$.

L'astuce de se déplacer par puissance de 2 permet de majorer la distance par $X$ car la série des $\sum 1/2^i$ qui est, on l'a vu, convergente. Il est crucial de connaître cette technique qui vous tirera de nombreux mauvais pas en algorithmie.

{% enddetails %}

## <span id="compteur-binaire"></span>Compteur binaire

> - **Utilité** : algorithme à la base de nombreux autres algorithmes d'énumération. A connaître pour son énumération récursive.
> - **Difficulté** : moyen

Un entier écrit sous forme binaire peut s'écrire comme un tableau $x$ composées de bits (entier valant 0 ou 1). Par exemple l'entier 19 s'écrira $N = [1, 1, 0, 0, 1]$ avec $19 = \sum_i N[i] \cdot 2^i$

L'algorithme `algorithme successeur(N: []bit) → vide:`{.language-} suivant prend en paramètre un entier écrit sous sa forme binaire et qui **le modifie** pour que sa valeur soit l'entier suivant. L'algorithme  n'augmente pas la taille en bits de l'entier passé et donc `succ([1, 1, 1, 1])`{.language-} change le tableau en entrée en `[0, 0, 0, 0]`{.language-}.

Cette fonction permet d'écrire le code suivant :

```pseudocode
ref n ← [1, 1, 0, 0, 1]
successeur(n)
affiche n à l'écran
```

Qui affichera `[0, 0, 1, 0, 1]`{.language-}

{% info %}
Les fonctions qui ne rendent rien modifient souvent leurs paramètres.
{% endinfo %}

### <span id="successeur"></span>L'algorithme

```pseudocode
algorithme successeur(N: []bit) → vide:
    ref i ← 0

    tant que (i ≤ N.longueur - 1) et (N[i] == 1):
        N[i] ← 0
        i ← i + 1

    si i ≤ N.longueur - 1:
        N[i] ← 1
```

{% details "code python" %}

```python/
def successeur(N):
    i = 0

    while (i < len(N)) and (N[i] == 1):
        N[i] = 0
        i += 1

    if i < len(N):
        N[i] = 1
```

{% enddetails %}

{% exercice %}
Démontrez que l'algorithme précédent répond aux spécifications.
{% endexercice %}
{% details "corrigé" %}
Le successeur d'un élément est l'élément plus 1. La somme du dernier bit de `N`{.language-} avec 1 fait alors soit :

- 1 si le dernier bit vaut 0
- 10 si le dernier bit vaut 1

Si la somme vaut 10, cela revient à réitérer le processus sur le prochain bit.

Donc on commence par regarder le bit `N[i]`{.language-} en commençant par le dernier. S'il vaut :

- 1 on le place à 0 et on incrémente i
- 0 on le place à 1 et on stoppe.

{% enddetails %}

{% exercice %}
Que valent ses complexités min et max ?
{% endexercice %}
{% details "corrigé" %}
La complexité de l'algorithme va dépendre du nombre d'éléments dans la liste en entré. Notons $n = N.\mbox{\small longueur}$.

On remarque (facilement) que cette complexité vaut $C(n) = K \cdot \mathcal{O}(1)$ où $K$ est le nombre de fois où l'on rentre dans la boucle `tant que`{.language-}. D'où :

- complexité (max) : parcourt toute la liste (pour une liste uniquement constituée): $\mathcal{O}(n)$
- complexité min : parcourt 1 seul élément de la liste (pour une liste se terminant par un 0): $\mathcal{O}(1)$
{% enddetails %}

### Complexité en moyenne

Analysez selon le nombre en entrée le nombre d'itérations dans la boucle `tant que`{.language-}.

{% exercice %}
Montrez que que le nombre moyen d'itérations de la boucle `tant que`{.language-} sous un modèle que vous expliciterez, vaut :

<div>
$$
W_\text{moy}(N) = \mathcal{O}(1) \cdot \sum_{i=0}^{N-1} i \cdot \frac{1}{2^{i+1}}
$$
</div>

{% endexercice %}
{% details "corrigé" %}
On suppose que chaque nombre décrit par $N$ peut apparaître de façon équiprobable. En posant $n = N.\mbox{\small longueur}$, séparons les $2^n$ nombres possibles en classes selon le nombre d'itérations dans la boucle :

- dernier élément vaut 0 : 0 itération. Vrai pour $2^n/2$ nombres. Probabilité de 1/2.
- derniers éléments valent `[0, 1]`{.language-} : 1 itération. Vrai pour $(2^N/2)/2 = 2^N/4$ nombres. Probabilité de 1/4.
- derniers éléments valent `[0, 1, 1]`{.language-} : 2 itérations. Vrai pour $(2^N/4)/2 = 2^N/8$ nombres. Probabilité de 1/8.
- ...
- derniers éléments valent `[0] + i *[1]`{.language-} : i itérations. Vrai pour $(2^N/4)/2 = 2^N/2^{i+1}$ nombres. Probabilité de 1/2^{i+1}.
- le premier élément vaut 0 et tous les autres valent 1 : $N-1$ itérations Vrai pour 1 nombre. Probabilité de 1/2^{N}.

Le nombre moyen d'itérations dans la boucle vaut alors :

<div>
$$
W_\text{moy}(N) = \mathcal{O}(1) \cdot \sum_{i=0}^{N-1} i \cdot \frac{1}{2^{i+1}}
$$
</div>

{% enddetails %}

{% exercice %}
Conclure que la moyenne de l'algorithme vaut $\mathcal{O}(1)$
{% endexercice %}
{% details "corrigé" %}
On a vu que $\sum_{i=0}^{+\infty} i \cdot \frac{1}{2^{i}} = 2$, donc $\sum_{i=0}^{N-1} i \cdot \frac{1}{2^{i+1}} \leq \frac{1}{2}\sum_{i=0}^{N-1} i \cdot \frac{1}{2^{i}} \leq \frac{1}{2}\sum_{i=0}^{+\infty} i \cdot \frac{1}{2^{i}} \leq 1$. Ceci montre que $W_\text{moy}(N) \leq \mathcal{O}(1)$.

{% enddetails %}


Que le nombre moyen d'itération valent 1 est assez contre intuitif. Vérifiez expérimentalement qu'en moyenne, si l'on appelle successeur $2^N$ fois à partir de $[0] * N$ :

- on a bien cyclé sur tous les éléments
- en moyenne le nombre d'itération dans la boucle vaut bien 1.

{% exercice %}
Codez l'algorithme `successeur`{.language-} en python puis :

1. modifiez le pour qu'il rende le nombre d'itération dans la boucle effectuée pour calculer le successeur.
2. parcourir tous les nombres possible (en partant de $[0] * N$ affichez itérativement les successeurs)
3. une fois tous les nombres vus, afficher le nombre moyens d'itération de la boucle while de l'algorithme `successeur`{.language-}.

{% endexercice %}
{% details "corrigé" %}
```python
def successeur(N):
    K = 0
    i = 0

    while i < len(N) and (N[i] == 1):
        K += 1

        N[i] = 0
        i += 1

    if i < len(N):
        N[i] = 1

    return K


def tous(n):

    N = [0] * n
    total = 0
    for i in range(2**n):
        K = successeur(N)
        total += K
        print(N, K)

    return total / 2 ** n


x = tous(5)
print(x)

```

{% enddetails %}

### Récursif

<span id="algorithme-compteur-binaire-rec"></span>

```pseudocode
fonction tous_rec(N: []bit, i: int) → vide:

    si i == -1:
        affiche à l'écran N
    sinon:
        pour chaque x de [0 .. 1]:
        N[i] ← x
        tous_rec(N, i - 1)

algorithme tous(n) → vide:
    N ← nouveau tableau de bit de taille n

    tous_rec(N, N.longueur-1)
```

{% details "code python" %}

```python/
def tous_rec(N, i):
    if i == -1:
        print(N)
    else:
        for x in range(2):
            N[i] = x
            tous_rec(N, i -  1)

def tous(n):
    N = n * [0]
    tous_rec(N, n-1)

tous(5)
```

{% enddetails %}

{% exercice %}
Montrez que l'algorithme ci-dessus est une façon récursive d'afficher tous les nombres binaires à $n$ bits.
{% endexercice %}
{% details "corrigé" %}
Chaque récursion modifie le tableau à une position inférieure, cet élément valant d'abord 0, puis 1 lorsque l'on reviendra à cette fonction après la récursion.

{% enddetails %}
{% exercice %}
Quelle est sa complexité en instruction et en mémoire de cet algorithme ?
{% endexercice %}
{% details "corrigé" %}
La complexité en mémoire est de $n$, car chaque aucune récursion ne crée de nouveau tableau ! C'est le même tableau qui est modifié à chaque récursion.

{% enddetails %}

### Généralisation

{% exercice %}
Modifiez `tous(n: []bit)  → vide`{.language-} pour afficher l'ensemble des jets de $n$ dés à 6 faces ?
{% endexercice %}
{% details "corrigé" %}
Clairement, l'algorithme suivant fonctionne :

```pseudocode
fonction tous_rec(N: []char, i: int) → vide:

    si i == -1:
        affiche à l'écran N
    sinon:
        pour chaque x de ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"]:
        N[i] ← x
        tous_rec(N, i-1)

algorithme tous(n) → vide:
    N ← nouveau tableau de caractères de taille n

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
            tous_rec(N, i -  1)

def tous(n):
    N = n * [0]
    tous_rec(N, n-1)

tous(5)
```

{% enddetails %}


## Chaînes de caractères

> - **Utilité** : classique mais pas indispensable
> - **Difficulté** : facile avec les indications données

Le but de cet série d'exercices est d'étudier les modifications d'une chaîne de caractères.

### Sous-séquence

Commençons par une variante d'[un exercice que l'on a déjà résolu](../../2-complexités/projet-recherche-élément/#sous-mot). Soient deux chaînes de caractères $S_1$ et $S_2$ de longueurs $n_1$ et $n_2$ respectivement.

{% definition %}
La chaîne $S_2$ est **_une sous-séquence_** de $S_1$ si il existe une fonction strictement croissante $f: [0, n_2[ \to [0, n_1[$ telle que $S_1[f(j)] = S_2[j]$ pour tout $j$ de $[0, n_2[$.
{% enddefinition %}
{% exercice %}
Proposez, prouvez et donnez la complexité d'un algorithme qui détermine si $S_2$ est une sous-séquence de $S_1$.
{% endexercice %}
{% details "corrigé" %}
```pseudocode
algorithme sous_sequence(S1: str, S2: str) → bool:
    ref i1 ← 0
    ref i2 ← 0
    tant que i1 < S1.longueur et i2 < S2.longueur:
        si S2[i2] == S1[i1]:
            i2 ← i2 + 1
        i1 ← i1 + 1

    rendre i2 == S2.longueur
```

Comme `i1`{,language-} augmente à chaque itération, la boucle va forcément s'arrêter ce qui finira l'algorithme.

Enfin l'algorithme fonctionne car `i2`{,language-} est incrémenté à la première occurrence possible.

Sa complexité est en $\mathcal{O}(\max(n_1, n_2))$. Cet algorithme est linéaire il est optimal.

{% enddetails %}

### <span id="permutation-circulaire"></span> Permutation circulaire

Étant donné un tableau de caractères $S$ de longueur $n$ et un entier $k$, le problème est de transformer $S$ par **_permutation circulaire_** en décalant (circulairement) tous les éléments de $S$ de $k$ places. Par exemple, avec $S = \text{LongtempsJeMeSuisCouchéDeBonneHeure}$ et $k = 4$, on obtient $S' = \text{eureLongtempsJeMeSuisCouchéDeBonneH}$.

{% exercice %}

Donnez un algorithme optimal simple, `permutation(S: []char, k: int) →[]char`{.language-} qui rend à partir de $S$ et de $k$, un nouveau tableau permutation circulaire de $S$ de $k$ caractères.
{% endexercice %}
{% details "corrigé" %}

La solution est optimale puisqu'elle est en $\mathcal{O}(n)$

```pseudocode
algorithme permutation(S: []char, k: int) → []char:
    S2 ← un tableau de n caractères

    pour chaque i de [0 .. k [:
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
Si on droit qu'à un nombre constant de variables ceci n'est plus possible. Il faut ruser en utilisant des retournements

```pseudocode
algorithme retournement(S: []char) → ∅:
    pour chaque i de [0 .. S.longueur // 2[:
    S[i], S[S.longueur - 1 - i] ← S[S.longueur - 1 - i], S[i]

```

{% enddetails %}

{% exercice %}
Montrez que, si on note $L = AB$, où $B$ est de longueur $k$ (par exemple, avec $L = \text{LongtempsJeMeSuisCouchéDeBonneHeure}$ et $k = 4$, $A =\text{LongtempsJeMeSuisCouchéDeBonneH}$ et $B =\text{eure}$), alors $\text{Permut}(L, k) = (A^RB^R)^R$.
{% endexercice %}
{% details "corrigé" %}

Comme $(A^R)^R =  A$ et $(AB)^R = B^RA^R$, on a :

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

L'algorithme de permutation est alors tout simple :

<span id="algorithme-permutation"></span>

```pseudocode
algorithme permutation(S: []char, k: int) → ∅:
    retournement(S[:-k])
    retournement(S[k:])
    retournement(S)

```

Et sa complexité est bien $\mathcal{O}(n-k) + \mathcal{O}(k) + \mathcal{O}(n) = \mathcal{O}(n)$.

{% enddetails %}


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


Knuth analyse en détails cet algorithme dans le tome 2 (partie 3.5.2) de [the art of computer programming](https://fr.wikipedia.org/wiki/The_Art_of_Computer_Programming). Comme à chaque fois avec Knuth : les résultats sont précis, intéressants et très bien écrits. Je ne peux que vous conseiller d'allez y jeter un coup d'œil nous ne ferons en effet ici qu'effleurer le sujet.

Avant de prouver sa complexité, commencez par :

{% exercice %}
Démontrez que si $a\geq b$ alors $a \bmod b < \frac{a}{2}$.
{% endexercice %}
{% details "corrigé" %}
Comme $a \bmod b < b$, si $b \leq \frac{a}{2}$ la propriété est démontrée et si $b > \frac{a}{2}$ on a $a // b = 1$ et donc $a \bmod b = a - b < \frac{a}{2}$

{% enddetails %}

Rappelez vous de cette propriété, elle peut se révéler extrêmement utile pour le calcul de complexité :

{% exercice %}
Déduire que le nombre de récursions de l'algorithme récursif utilisant le pgcd est inférieur à $\log_2(\max(a, b))$.
{% endexercice %}
{% details "corrigé" %}

Le nombre de récursions ne peut excéder le nombre de fois où l'on peut diviser $a$ ou $b$ par 2 : il est inférieur à $\log_2(a)$.
{% enddetails %}

{% exercice %}
Si l'opération calculant le modulo est élémentaire, en déduire que la complexité de l'algorithme récursif utilisant le pgcd est en $\mathcal{O}(\ln(\max(a, b)))$.
{% endexercice %}
{% details "corrigé" %}

Si le calcul du modulo s'effectue en $\mathcal{O}(1)$ opérations, la complexité totale de l'algorithme est en $\mathcal{O}(\ln(\max(a, b)))$, ce qui est très bon !

{% enddetails %}


### Pgcd et Fibonacci

On va maintenant montrer que la complexité de la version avec le modulo  est atteinte. Pour cela, exhibons d'étranges propriétés des éléments de [la suite de Fibonacci](../fibonacci/).

{% exercice %}
Si $F(n)$ est le $n$ème nombre de la suite de Fibonacci, montrez que $F(n) \bmod F(n-1) = F(n-2)$.
{% endexercice %}
{% details "corrigé" %}

Par définition, on a $F(n+1) = F(n) + F(n-1)$ et comme $F(n) > F(n-1)$, cette équation est aussi la division euclidienne de $F(n)$ par $F(n-1)$ puisqu'elle est unique.

{% enddetails %}

En déduire que :

{% exercice %}
Il y a exactement $n$ récursions de l'algorithme récursif utilisant le pgcd pour calculer le pgcd de  $F(n+1)$ et $F(n)$.
{% endexercice %}
{% details "corrigé" %}

La propriété précédente nous montre que `pgcd_mod(F(n+1), F(n))`{.language-} va appeler `pgcd_mod(F(n), F(n+1) % F(n)) = pgcd_mod(F(n), F(n-1))`{.language-}. Il va donc y avoir $n$ récursion jusqu'à arriver à l'appel de `pgcd_mod(F(1), 0)`{.language-} qui va conclure la récursion.

{% enddetails %}

On a même mieux :

{% exercice %}
Si pour $a> b$ il y a au moins $n$ récursions de l'algorithme récursif, alors $a\geq F(n+1)$ et $b\geq F(n)$.
{% endexercice %}
{% details "corrigé" %}

Montrer que ces nombres sont minimaux se fait simplement par récurrence sur le nombre  de récursions.

- **initialisation**. Pour qu'il y ait qu moins 1 récursion, il faut que $a \geq b \geq 1 = F(2) = F(1) > 0$.
- **récursion**. On suppose que pour faire au moins $k$ itérations il faut que  $a \geq F(k+1)$ et  $b \geq F(k)$. Soit $a \geq b$ deux entiers tels que `pgcd_mod(a, b)`{.language-} effectue $k+1$ itérations. Ceci implique que `pgcd_mod(b, a % b)`{.language-} effectue $k$ itérations, par hypothèse de récursion on a alors que $b \geq F(k+1)$ et $a {\small \\%} b \geq F(k)$ et donc $a \geq F(k+1) + F(k) = F(k+2)$.

Cette propriété permet que l'on peut borner le nombre de récursions par $b$ ! Pour qu'il y ait au moins $n$ récursion, il faut que $a \geq b \geq F(n)$. 

{% enddetails %}

{% exercice %}
Si l'opération calculant le modulo est élémentaire, en conclure que la complexité de l'algorithme récursif utilisant le pgcd est en $\mathcal{O}(\ln(\min(a, b)))$.

{% endexercice %}
{% details "corrigé" %}

Comme $F(n) = \mathcal{O}(2^n)$ on en déduit que le nombre de récursions et donc la complexité de `pgcd_mod(a, b)`{.language-} est en $\mathcal{O}(\ln(\min(a, b)))$. Ce qui est à comparer à l'algorithme avec des soustractions dont la complexité était $\mathcal{O}(\min(a, b))$.

{% enddetails %}

Si cela vous intéresse, vous pouvez jeter un petit coup d'œil au lien suivant qui liste quelques propriétés liées au pgcd des nombres de la suite de Fibonacci :

{% lien %}
<https://proofwiki.org/wiki/GCD_of_Fibonacci_Numbers>
{% endlien %}

### pgcd binaire

{% lien %}
<https://fr.wikipedia.org/wiki/Algorithme_binaire_de_calcul_du_PGCD>
{% endlien %}

Cet algorithme, répertorié dès le 1er siècle (Knuth cite le [九章算术](https://fr.wikipedia.org/wiki/Les_Neuf_Chapitres_sur_l%27art_math%C3%A9matique) chapitre 1 section 6) puis publié dans sa forme actuelle en 1967 par Stein.

<span id="algorithme-pgcd-binaire"></span>

```pseudocode
algorithme pgcd_binaire(a: int, b: int) → int:  # a, b ≥ 0

    si b == 0:
        rendre a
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

Si $a$ et $b$ sont impair alors $a-b$ sera pair et la prochaine récursion aura un premier paramètre pair : il y a au plus autant de récursion avec les 2 paramètres impairs qu'il n'y a de récursion avec au moins un des paramètre pair.

Comme le nombre maximum de récursion pair pour un des paramètre est de l'ordre de $\mathcal{O}(\max(\log_2(a), \log_2(b)))$ (c'est le même argument que l'on a utilisé pour la dichotomie), la complexité totale de l'algorithme vaut : $\mathcal{O}(\ln(\max(a, b)))$

{% enddetails %}

L'intérêt de cette version est qu'elle se fait tres simplement en machine où les entiers sont codés par des tableaux de bits et où la multiplication et la division d'un nombre par 2 revient à décaler sa représentation binaire d'un bit vers la droite ou la gauche respectivement.

Il n'y a pas à calculer le modulo, opération plus complexe.








