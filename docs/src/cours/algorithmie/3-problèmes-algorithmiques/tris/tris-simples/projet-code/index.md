---
layout: layout/post.njk
title: "Projet (code) : tris simples"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

On étudie d'abord le tri par insertion : on vérifie qu'il fonctionne, on mesure expérimentalement ses complexités, en particulier sa complexité en moyenne, puis on le visualise. On compare ensuite sa visualisation à celle du tri par sélection, puis à celles d'autres tris simples.

## Mise en place

On va utiliser les méthodes d'écriture de code déjà vues. Pour une piqûre de rappel :

{% prerequis %}
[Écrire du code](/cours/coder-et-développer/apprendre-programmation/coder-projets/écrire-code/)
{% endprerequis %}

### Structures

{% faire %}

1. créez un dossier nommé `tris`{.fichier} où vous placerez vos fichiers
2. créez un projet vscode dans ce dossier
3. créez dans ce dossier les 2 fichiers de la trinité du code (on fera plusieurs `main`{.fichier} ensuite) :
   - `tris.py`{.fichier} : où vous placez les algorithmes de tris
   - `test_tris.py`{.fichier} : où vous placez les tests des algorithmes de tris

{% endfaire %}

### Vérifications

{% faire %}

- on vérifie que python est OK avec le terminal et avec vscode
- on vérifie que le linter est actif dans vscode
- on vérifie que les tests fonctionnent (en créant un test bidon dans `test_tris.py`{.fichier} et en vérifiant que `pytest` et vscode le trouvent)

{% endfaire %}

## Tri par insertion

### Code et tests

On ne code pas le tri : on copie/colle le code python du cours. Il faut en revanche vérifier qu'il fonctionne.

{% faire %}
Recopiez dans le fichier `tris.py`{.fichier} le code python de [la version optimisée du tri par insertion](../algorithme-insertion/#optimisation) (fonction `insertion`{.language-}).
{% endfaire %}

{% exercice %}
Écrivez dans le fichier `test_tris.py`{.fichier} les tests de la fonction `insertion`{.language-}.
{% endexercice %}

Pour tester un algorithme de tri, vous pouvez par exemple utiliser 3 tableaux différents :

- le tableau des $3$ premiers entiers triés par ordre croissant
- le tableau des $3$ premiers entiers triés par ordre décroissant
- le tableau des $3$ premiers entiers mélangés (choisissez une permutation)

{% attention %}
La fonction `insertion`{.language-} ne rend rien. Elle **modifie** son paramètre. Pour tester de telles fonctions, il faut créer un objet dont on va tester s'il est bien modifié après être passé en paramètre de la fonction à tester. Le test suivant par exemple vérifie que la fonction `insertion`{.language-} trie bien un tableau trié par ordre décroissant :

```python
def test_insertion_décroissant():
    t = [3, 2, 1]
    insertion(t)
    assert t == [1, 2, 3]
```

{% endattention %}

### Complexités

On va utiliser ce que l'on a fait lorsque l'on a appris à mesurer des complexités :

{% prerequis %}

[Mesures de complexités](/cours/algorithmie/2-complexités/complexité-code/)

{% endprerequis %}

On va procéder comme on l'a déjà fait avec [le projet exponentiation](/cours/algorithmie/3-problèmes-algorithmiques/exponentiation/implémentation-code/).

#### Fichiers de mesure

{% faire %}

Ajoutez au projet [le fichier `mesure_temps.py`{.fichier}](/cours/algorithmie/2-complexités/complexité-code/#fichier-mesure-temps). Sa fonction `affiche_complexité(N, c_min, c_moy, c_max)`{.language-} affiche les 3 courbes de complexité sur un même graphique.

{% endfaire %}

La complexité du tri par insertion dépend de la taille du tableau à trier mais aussi de l'ordre de ses éléments. On aura besoin de trois types de tableaux :

{% exercice %}
Créez un fichier `tableaux.py`{.fichier} contenant les trois fonctions suivantes, chacune rendant un tableau contenant les $n$ premiers entiers :

- `tableau_croissant(n)`{.language-} : les entiers sont rangés par ordre croissant
- `tableau_décroissant(n)`{.language-} : les entiers sont rangés par ordre décroissant
- `tableau_aléatoire(n)`{.language-} : les entiers sont placés à des positions aléatoires

Vous n'oublierez pas leurs tests dans le fichier `test_tableaux.py`{.fichier}.
{% endexercice %}
{% info %}
Vous pourrez utiliser les techniques de [création de listes classiques](/cours/coder-et-développer/apprendre-programmation/concepts/conteneurs/listes/#listes-classiques) pour créer ces listes et la fonction [`random.shuffle`{.language-}](https://docs.python.org/fr/3/library/random.html#random.shuffle) pour les mélanger.
{% endinfo %}

#### Des algorithmes qui modifient leurs paramètres

Pour mesurer le temps mis par un algorithme, on utilise la fonction `calcul`{.language-} du fichier `mesure_temps.py`{.fichier}. Elle exécute l'algorithme `rep`{.language-} fois **avec les mêmes paramètres** et rend le temps minimum.

{% exercice %}
Pourquoi le code suivant ne mesure-t-il pas la complexité maximale du tri par insertion ?

```python
def calcule_max_insertion(n):
    return calcul(insertion, (tableau_décroissant(n),), rep=5)
```

{% endexercice %}
{% details "solution" %}

La première exécution de `insertion`{.language-} trie le tableau passé en paramètre. Les 4 exécutions suivantes trient donc un tableau trié par ordre croissant, c'est-à-dire la complexité minimale. Comme la fonction `calcul`{.language-} rend le minimum des temps mesurés, on mesure la complexité minimale de l'algorithme et non sa complexité maximale.

{% enddetails %}

Pour que chaque exécution trie le même tableau, on mesure une fonction qui trie une **copie** du tableau :

```python
def insertion_copie(T):
    insertion(list(T))
```

{% info %}
La copie d'un tableau de taille $n$ est de complexité $\mathcal{O}(n)$, ce qui ne change pas les complexités du tri par insertion qui sont toutes au moins linéaires.
{% endinfo %}

#### Mesures

{% faire %}
Créez un fichier `main_insertion.py`{.fichier} qui contiendra le code de mesure du tri par insertion.
{% endfaire %}

Le tri par insertion n'effectue pas le même nombre d'opérations pour tous les tableaux de même taille :

- les tableaux triés par ordre croissant donnent la complexité minimale, en $\Theta(n)$
- les tableaux triés par ordre décroissant donnent la complexité maximale, en $\Theta(n^2)$
- la complexité en moyenne est en $\Theta(n^2)$

{% exercice %}
Dans le fichier `main_insertion.py`{.fichier}, créez les fonctions :

- `calcule_min_insertion(n)`{.language-}
- `calcule_max_insertion(n)`{.language-}
- `calcule_moyenne_insertion(n, rep=10)`{.language-}

qui rendent respectivement les temps minimum, maximum et moyen du tri par insertion pour un tableau de taille $n$.
{% endexercice %}
{% details "solution" %}

```python
def insertion_copie(T):
    insertion(list(T))


def calcule_min_insertion(n):
    return calcul(insertion_copie, (tableau_croissant(n),), rep=5)


def calcule_max_insertion(n):
    return calcul(insertion_copie, (tableau_décroissant(n),), rep=5)


def calcule_moyenne_insertion(n, rep=10):
    t = 0
    for _ in range(rep):
        t += calcul(insertion_copie, (tableau_aléatoire(n),), rep=5)
    return t / rep
```

{% enddetails %}

{% faire %}
Dans le fichier `main_insertion.py`{.fichier} :

1. déterminez la taille `N_max`{.language-} du tableau à trier pour que la complexité maximale du tri par insertion prenne 0.1 seconde
2. procédez comme dans le cours pour mesurer les complexités minimale, maximale et en moyenne du tri par insertion (faites 6 mesures, c'est-à-dire `K = 6`{.language-})
3. affichez les 3 courbes de complexité sur un même graphique

{% endfaire %}

La complexité minimale est tellement plus petite que les deux autres que sa courbe semble plate. Vérifions les complexités théoriques :

{% faire %}
Vérifiez que :

- le rapport entre la complexité minimale mesurée et la taille du tableau reste à peu près constant
- le rapport entre la complexité maximale mesurée et le carré de la taille du tableau reste à peu près constant
- le rapport entre la complexité maximale mesurée et la complexité en moyenne mesurée reste à peu près constant

{% endfaire %}

{% exercice %}
Je trouve un rapport entre complexité maximale et complexité en moyenne d'environ $2$. Pourquoi ?
{% endexercice %}
{% details "solution" %}

Pour un tableau trié par ordre décroissant, l'élément $T[i]$ remonte de $i$ cases. Pour un tableau aléatoire, [il remonte en moyenne de $\frac{i}{2}$ cases](../algorithme-insertion/#complexités-insertion) : la boucle `tant que`{.language-} effectue en moyenne deux fois moins d'itérations.

{% enddetails %}

### Visualisation

Voyons maintenant comment le tri par insertion trie un tableau.

{% faire %}
Copiez le code suivant dans un fichier `main_visu.py`{.fichier} :

```python
import random

import matplotlib.pyplot as plt


def draw_tab(tab):
    ax.cla()  # on efface le dessin
    ax.plot(tab, 'ro')
    plt.pause(0.1)  # on pause le dessin


def insertion_visu(T):
    for i in range(1, len(T)):
        courant = T[i]
        j = i
        while (j > 0) and (courant < T[j - 1]):
            T[j] = T[j - 1]
            draw_tab(T)  # on affiche le tableau

            j -= 1
        T[j] = courant
        draw_tab(T)
    draw_tab(T)


fig, ax = plt.subplots(figsize=(20, 5))

tab = list(range(30))
random.shuffle(tab)

print(tab)

ax.plot(tab, 'ro')
insertion_visu(list(tab))  # on trie une copie pour garder tab

print(tab)
```

{% endfaire %}

Le code précédent modifie [la version optimisée de l'algorithme `insertion`{.language-}](../algorithme-insertion/#optimisation), qui décale les éléments au lieu de les échanger, pour qu'il affiche dans un graphique le tableau après chaque modification.

{% faire %}
Exécutez le code précédent, et comprenez pourquoi il fonctionne.
{% endfaire %}

## Tri par sélection

On se propose maintenant d'ajouter un autre tri à la visualisation pour voir comment il trie.

{% faire %}
Dans le fichier `main_visu.py`{.fichier}, ajoutez une fonction `sélection_visu`{.language-} : le code python [du tri par sélection](../algorithme-sélection/#algorithme-tri-sélection) modifié pour afficher le tableau après chaque modification. Utilisez-la pour voir le tri par sélection trier le même tableau que le tri par insertion.
{% endfaire %}

{% exercice %}
Comparez les visualisations du tri par insertion et du tri par sélection. Quelle différence voyez-vous ?
{% endexercice %}
{% details "solution" %}

Le tri par sélection place à chaque itération le plus petit élément restant à sa place définitive : le début du tableau se remplit avec les plus petites valeurs, dans l'ordre, [et n'est plus modifié ensuite](../algorithme-sélection/#preuve-sélection).

Le tri par insertion insère à chaque itération l'élément suivant dans le début du tableau : ce début est toujours trié, [mais il contient les premiers éléments du tableau initial](../algorithme-insertion/#preuve-insertion) et pas les plus petits. Ses éléments seront encore décalés par les insertions suivantes.

{% enddetails %}

## Pour aller plus loin

Ajoutons d'autres tris à la visualisation : chaque tri est différent et vous allez le _voir_.

{% faire %}
Dans le fichier `main_visu.py`{.fichier}, ajoutez de la même manière une fonction de visualisation pour chacun des tris suivants, en partant de leur code python :

- [le tri à bulles optimisé](../projet/#algorithme-tr-bulles) : fonction `bulles_visu`{.language-}
- [le tri par permutation](../projet/#tri-par-permutation) : fonction `tri_permutation_visu`{.language-}
- [le tri du nain de jardin](../projet/#tri-du-nain-de-jardin) : fonction `tri_nain_de_jardin_visu`{.language-}

Utilisez-les pour voir ces tris trier le même tableau que les tris par insertion et par sélection.
{% endfaire %}

{% exercice %}
Comparez les visualisations du tri par insertion et du tri du nain de jardin. Qu'en concluez-vous ?
{% endexercice %}
{% details "solution" %}

Les deux tris font remonter chaque élément vers le début du tableau jusqu'à sa place, de la même manière : [le tri du nain de jardin est un tri par insertion écrit avec une seule boucle](../projet/#tri-du-nain-de-jardin). Le tri par insertion décale les éléments plus grands puis place l'élément courant alors que le nain l'échange pas à pas avec son voisin, ce qui donne les mêmes tableaux une fois l'élément placé. Les pas en avant du nain ne modifient pas le tableau : ils n'apparaissent pas dans la visualisation.

{% enddetails %}
