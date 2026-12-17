---
layout: layout/post.njk

title: "Projet : calcul de complexités"

eleventyNavigation:
  prerequis:
    - /cours/algorithmie/1-algorithme/projet/

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---



On reprend ici les exercices que nous avons créés précédemment (voir prérequis) et on en calcule la complexité. On utilisera les algorithmes donnés dans le corrigé mais faites également le calcul avec vos propres algorithmes pour vous entraîner.

{% retenir %}
Rappelez-vous, lorsque l'on parle de complexité sans plus de précision, ce sera toujours la complexité maximale en nombre d'opérations dont on parle, que l'on calculera toujours en $\mathcal{O}$.
{% endretenir %}

Nous allons aller de plus en plus vite dans le corrigé, à mesure que nous gagnerons en confiance et que nous aurons acquis les automatismes de calculs.

## Concaténation

{% aller %}
[Création et preuve de l'algorithme concaténation](../../1-algorithme/projet/#algorithme-concaténation)
{% endaller %}

{% exercice %}
Quelle est la complexité de l'algorithme `concaténation`{.language-} ?
{% endexercice %}
{% details "corrigé" %}

Les lignes 1, 5 et 9 définissent des blocs, les autres sont des instructions composées d'instructions basiques (affectations, sommes et lectures) toutes en $\mathcal{O}(1)$ : la complexité va être égale au nombre de fois où chaque ligne est exécutée. Calculons-la en regroupant les lignes de l'algorithme en _paquets_ :

1. boucle 5-7
2. boucle 9-11
3. le reste

Les lignes du paquet 1 vont être exécutées autant de fois que la boucle va itérer, c'est-à-dire `début.longueur`{.language-} fois. La complexité du paquet 1 est donc : $\mathcal{O}(1) \cdot \texttt{début.longueur} = \mathcal{O}(\texttt{début.longueur})$

De la même manière, les lignes du paquet 2 vont être exécutées autant de fois que la boucle va itérer, c'est-à-dire `fin.longueur`{.language-} fois. La complexité du paquet 2 est donc : $\mathcal{O}(\texttt{fin.longueur})$.

Enfin, les lignes du paquet 3 vont toutes être exécutées 1 fois et sont en $\mathcal{O}(1)$, sauf la ligne 2 qui crée un tableau de longueur `début.longueur + fin.longueur`{.language-} : la complexité totale de l'exécution de toutes les lignes du paquet 3 va être $\mathcal{O}(\texttt{début.longueur} + \texttt{fin.longueur})$.

La complexité totale est donc en $\mathcal{O}(\texttt{début.longueur} + \texttt{fin.longueur})$.

{% enddetails %}

## <span id="égalité-tableaux"></span>Égalité de tableaux

### Intersection non vide

{% aller %}
[Création et preuve de l'algorithme d'intersection non vide](../../1-algorithme/projet/#algorithme-intersection-non-vide)
{% endaller %}

{% exercice %}
Quelle est la complexité min et max de l'algorithme `intersection_non_vide`{.language-} ?
{% endexercice %}
{% details "corrigé" %}

- Dans le meilleur des cas, si $T1 = T2$ par exemple, le premier test d'égalité est vérifié et on rend directement `Vrai` : la complexité min est $\mathcal{O}(1)$
- Dans le cas le pire, si les deux tableaux ne contiennent aucune valeur commune, on rend `Faux` et on a effectué toutes les itérations des deux boucles `pour chaque` imbriquées : on a effectué $\mathcal{O}(T1.\texttt{\small longueur} \cdot T2.\texttt{\small longueur})$ opérations.

{% enddetails %}

### Mêmes valeurs

{% aller %}
[Création et preuve de l'égalité des valeurs](../../1-algorithme/projet/#algorithme-égalité-valeurs)
{% endaller %}

{% exercice %}
Quelle est la complexité min et max de l'algorithme `égalité_valeurs`{.language-} ?
{% endexercice %}
{% details "corrigé" %}

- Dans le meilleur des cas, si les deux tableaux ne contiennent aucune valeur commune, on rend `Faux` le plus vite possible. L'algorithme fait une seule itération de la première boucle `pour chaque`{.language-} et toutes les itérations de la seconde : la complexité min est $\mathcal{O}(T2.\texttt{\small longueur})$

- Dans le cas le pire, si $T1 = T2$ par exemple, on rend `Vrai` et on a effectué toutes les itérations des deux boucles `pour chaque` imbriquées : on a effectué $\mathcal{O}(T1.\texttt{\small longueur} \cdot T2.\texttt{\small longueur})$ opérations.

{% enddetails %}

### Permutations

{% aller %}
[Création et preuve de l'égalité des éléments](../../1-algorithme/projet/#algorithme-permutation)
{% endaller %}

{% exercice %}
Quelle est la complexité min et max de l'algorithme `permutation`{.language-} ?
{% endexercice %}
{% details "corrigé" %}

- Dans le meilleur des cas, si les deux tableaux n'ont pas la même longueur, on rend `Faux` en $\mathcal{O}(1)$ opérations. Si les deux tableaux ont même longueur mais ne contiennent aucune valeur commune, on rend `Faux` le plus vite possible : l'algorithme fait une seule itération de la boucle et deux exécutions de `nombre`{.language-}. La complexité min pour des tableaux de même longueur est donc $\mathcal{O}(T1.\texttt{\small longueur} + T2.\texttt{\small longueur})$

- Dans le cas le pire, si $T1 = T2$, il faut exécuter l'algorithme `nombre`{.language-}, de complexité min et max égale à la taille du tableau en entrée, autant de fois qu'il y a d'éléments dans `T1`{.language-} et pour les tableaux `T1`{.language-} et `T2`{.language-}. La complexité totale est donc de : $\mathcal{O}(T1.\texttt{\small longueur} \cdot (T1.\texttt{\small longueur} + T2.\texttt{\small longueur}))$

{% enddetails %}

## <span id="suppression-valeur"></span>Suppression de valeurs

### Itératif

{% aller %}
[Création et preuve de l'algorithme suppression valeurs itératif](../../1-algorithme/projet/#algorithme-suppression-valeur-itératif)
{% endaller %}

{% exercice %}
Quelle est la complexité de l'algorithme `supprime`{.language-} ?
{% endexercice %}
{% details "corrigé" %}

L'algorithme `nombre`{.language-} est en $\mathcal{O}(\texttt{T.longueur})$,
toutes les autres lignes sont en $\mathcal{O}(1)$ et une boucle de $\mathcal{O}(\texttt{T.longueur})$ itérations.

La complexité est donc en $\mathcal{O}(\texttt{T.longueur})$

{% enddetails %}

### Récursif

{% aller %}
[Création et preuve de l'algorithme suppression valeurs récursif](../../1-algorithme/projet/#algorithme-suppression-valeur-récursif)
{% endaller %}

{% exercice %}
Quelle est la complexité de l'algorithme `supprime_rec`{.language-} ?
{% endexercice %}
{% details "corrigé" %}

L'algorithme est récursif, calculer sa complexité va dépendre d'une équation récurrente. Une analyse rapide de l'algorithme nous indique que cette équation de récursion est basée sur la taille du tableau en entrée, on note alors $C(n)$ la complexité de `supprime_rec`{.language-} pour un tableau de taille $n$ passé en entrée.

Regardons la complexité de l'algorithme ligne à ligne :

- lignes 1 à 3 : chaque ligne est en $\mathcal{O}(1)$. Complexité totale de ce paquet : $\mathcal{O}(1)$
- ligne 5 : création d'un tableau de longueur $n-1$ en $\mathcal{O}(n)$
- lignes 6 à 7 : une boucle de $n-1 = \mathcal{O}(n)$ itérations. Comme chaque ligne de la boucle est en $\mathcal{O}(1)$, la complexité totale de ce paquet est : $\mathcal{O}(n)$
- lignes 9 à 12 : selon la valeur du test soit la ligne 10 soit la ligne 12 est exécutée.

Il faut faire **très attention** pour ce genre de lignes car :

- un des paramètres de l'appel à `concaténation`{.language-} est le résultat de l'appel récursif
- la complexité de la fonction `concaténation`{.language-} n'est **pas** $\mathcal{O}(1)$, on ne peut donc pas l'ignorer dans nos calculs.

Ces deux lignes sont de même complexité : $C(n-1) + \mathcal{O}(n)$. Le premier terme correspond au calcul du second paramètre de l'appel à la fonction `concaténation`{.language-} et le second à la complexité de l'exécution de `concaténation`{.language-}.

On a maintenant assez pour écrire l'équation qui régit la complexité :

<div>
$$
\begin{array}{lcl}
C(n) & = & \mathcal{O}(1) + \\
&  & \mathcal{O}(n) + \\
&  & \mathcal{O}(n) + C(n-1)\\
&=& \mathcal{O}(n) + C(n-1)
\end{array}
$$
</div>

Cette équation se résout simplement :

<div>
$$
\begin{array}{lcl}
C(n) & = & \mathcal{O}(n) + C(n-1)\\
     & = & \mathcal{O}(n) + \mathcal{O}(n) + C(n-2)\\
     & = & \dots\\
     & = & \mathcal{O}(n) + \dots + \mathcal{O}(n) + C(1)\\
     & = & n\cdot \mathcal{O}(n) + \mathcal{O}(1)\\
     & = & \mathcal{O}(n^2)
\end{array}
$$
</div>

{% enddetails %}

### Comparaison

{% exercice %}
Quel algorithme est préférable pour résoudre le problème de la suppression ? Et pourquoi ?
{% endexercice %}
{% details "corrigé" %}
L'algorithme itératif est bien meilleur que l'algorithme récursif : $\mathcal{O}(n)$ versus $\mathcal{O}(n^2)$ si $n$ est la taille du tableau passé en paramètre.

Ceci est dû à la duplication du tableau dans la version récursive qui ajoute un facteur $\mathcal{O}(n)$ à chaque récursion.

Pour que les complexités soient comparables il faudrait pouvoir ajouter petit à petit des éléments au tableau ce qui est impossible. Les algorithmes récursifs préfèrent utiliser des structures dynamiques comme les listes qui permettent d'ajouter efficacement des objets à un conteneur. Nous verrons ces structures plus tard dans le cours.

{% enddetails %}

## Retournement d'un tableau

{% aller %}
[Création et preuve de l'algorithme retournement](../../1-algorithme/projet/#algorithme-retournement)
{% endaller %}

{% exercice %}
Quelle est la complexité de l'algorithme `retournement_indice`{.language-} ?
{% endexercice %}
{% details "corrigé" %}

L'algorithme est récursif et toutes les lignes à part l'appel récursif sont en $\mathcal{O}(1)$. Comme la condition d'arrêt de la récursion se passe sur le second paramètre, on peut écrire
l'équation de récurrence :

<div>
$$
\begin{array}{lcl}
C(i) & = & \mathcal{O}(1) + C(i + 1)\\
\end{array}
$$
</div>

Avec $C(n/2) = \mathcal{O}(1)$ si $n$ est la taille du tableau. On a donc : $C(i) = \mathcal{O}(n/2 - i)$ et la complexité de `retournement_indice(T, 0)`{.language-} vaut $C(0) = \mathcal{O}(n)$.

{% enddetails %}

## McCarthy

{% aller %}
[Définitions et propriétés de la fonction de McCarthy](../../1-algorithme/projet/#fonction-McCarty)
{% endaller %}

En utilisant uniquement la relation de récurrence, résolvez les exercices suivants (vous pourrez utiliser ce que l'on a démontré précédemment) :

{% exercice %}
Montrer que le calcul de $M(n)$ passe par le calcul de $M^{k}(91)$ pour tout $n\leq 100$.
{% endexercice %}
{% details "corrigé" %}
Dérive directement de la définition et du fait qu'on a démontré que :

- pour tout $90 \leq n < 101$, on a $M(n) = M(n+1) = \dots = M(101) = 91$
- pour tout $n < 101$, il existe $k\geq 1$ et $90 \leq n' < 101$ tels que $M(n) = M^k(n')$

{% enddetails %}

{% exercice %}
Montrer que le calcul de $M^k(91)$ passe par le calcul de $M^{k-1}(91)$ si $k>1$.
{% endexercice %}
{% details "corrigé" %}

$M^k(91) = M^{k-1}(M(91)) = M^{k-1}(M(M(102))) = M^{k-1}(M(92)) = \dots = M^{k-1}(M(101)) = M^{k-1}(91)$
{% enddetails %}

{% exercice %}
En déduire que, pour tout entier $n \geq 1$, le nombre maximum d'appels à $M$ pour calculer $M(n)$ est 201.
{% endexercice %}
{% details "corrigé" %}

- si $n > 100$ il y a 1 appel,
- si $101 > n > 90$, il y a 2 appels pour passer de $M(n)$ à $M(n+1)$ ($M(n) = M(M(n+11)) = M(n+1)$). Donc au plus 20 appels pour aller de $M(91)$ à $M(101)$ qui se calcule en 1 appel : le calcul de $M(91)$ nécessite 21 appels.
- sinon, $n \leq 90$ et $M(n)$ sera égal à un $M^k(n')$ avec $90 < n' < 101$. Le maximum sera atteint pour $n=1$ en 11 appels, $M^{11}(111) = M^{10}(101) = M^{9}(91)$.

Le nombre d'appels maximum sera atteint pour $n=1$. Dans ce cas-là,
au pire il faudra 13 appels pour arriver à $M^{9}(91)$, puis 21 appels pour arriver à $M^{8}(91)$, puis encore $7 \cdot 21$ appels pour arriver à $M(91)$ qui se calcule en 20 appels supplémentaires.

Une borne sera donc de $13 + 21 \cdot 8 + 20 = 201$ appels.

Une vérification expérimentale possible en python :

```python
compte = [0]

def M(n):
  compte[0] += 1
  # print("    ", compte[0], n)

  if n > 100:
    return n - 10
  else:
    return M(M(n+11))

max_compte = 0

for n in range(1, 102):
  compte[0] = 0
  m = M(n)
  # print("n =", n, "M = ", m, "compte =", compte[0])
  max_compte = max(max_compte, compte[0])
print("max =", max_compte)
```

Attention, la borne n'est valable que pour $n \geq 1$ : plus $n$ est petit, plus il faut d'appels pour remonter jusqu'à 101 (il en faut par exemple 203 pour calculer $M(0)$).

{% enddetails %}
