---
layout: layout/post.njk
title: "Projet : tris simples"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

On code des tris, on vérifie que nos algorithmes fonctionnent puis on mesure expérimentalement leurs complexités.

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

## Tris basiques

En reprenant le code du cours :

{% faire %}
Implémentez :

- l'algorithme du tri `sélection`{.language-} et ses tests
- l'algorithme du tri `insertion`{.language-} et ses tests

{% endfaire %}

Pour les tests des algorithmes de tri, vous pouvez par exemple utiliser 3 tableaux différents :

- le tableau des $3$ premiers entiers triés par ordre croissant
- le tableau des $3$ premiers entiers triés par ordre décroissant
- le tableau des $3$ premiers entiers mélangés (choisissez une permutation)

{% attention %}
Les deux fonctions [`sélection`{.language-}](../algorithme-sélection) et [`insertion`{.language-}](../algorithme-insertion) du cours sur les tris ne rendent rien. Elles **modifient** leurs paramètres. Pour tester de telles fonctions, il faut créer un objet dont on va tester s'il est bien modifié après être passé en paramètre de la fonction à tester. Le test suivant par exemple vérifie que la fonction `sélection`{.language-} trie bien un tableau trié par ordre décroissant :

```python
def test_sélection_décroissant():
    t = [3, 2, 1]
    sélection(t)
    assert t == [1, 2, 3]
```

{% endattention %}

## Mesure de complexité

On va procéder exactement comme pour le projet exponentiation :

{% prerequis %}

- [Mesures de complexités](../../../../2-complexités/complexité-code/)
- [Projet exponentiation](../../../exponentiation/implémentation-code/)

{% endprerequis %}

### Fichiers de mesure

{% faire %}

1. Ajoutez au projet le fichier `mesure_temps.py`{.fichier} que vous avez utilisé dans le [projet exponentiation](../../../exponentiation/implémentation-code/).
2. Ajoutez-lui la fonction `affiche_complexité_3(N, c_min, c_moy, c_max)`{.language-} qui affiche les 3 courbes de complexité sur un même graphique (c'est la fonction `affiche_complexité`{.language-} de [la partie sur la représentation graphique](../../../../2-complexités/complexité-code/#representation-graphique)).

{% endfaire %}

Les complexités des tris dépendent de la taille du tableau à trier mais aussi de l'ordre de ses éléments. On aura besoin de trois types de tableaux :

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

### Des algorithmes qui modifient leurs paramètres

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
La copie d'un tableau de taille $n$ est de complexité $\mathcal{O}(n)$, ce qui ne change pas les complexités des tris qui sont toutes au moins linéaires.
{% endinfo %}

### Tri par sélection

{% faire %}
Créez un fichier `main_sélection.py`{.fichier} qui contiendra le code de mesure du tri par sélection.
{% endfaire %}

Le tri par sélection effectue le même nombre d'opérations pour tous les tableaux de même taille : ses complexités minimale, maximale et en moyenne sont égales. Une seule mesure suffit donc :

{% exercice %}
Dans le fichier `main_sélection.py`{.fichier}, créez la fonction `calcule_max_sélection(n)`{.language-} qui rend le temps mis pour trier le tableau `tableau_croissant(n)`{.language-} avec le tri par sélection.
{% endexercice %}
{% details "solution" %}

```python
def sélection_copie(T):
    sélection(list(T))


def calcule_max_sélection(n):
    return calcul(sélection_copie, (tableau_croissant(n),), rep=5)
```

{% enddetails %}

{% faire %}
Dans le fichier `main_sélection.py`{.fichier}, déterminez la taille `N_max`{.language-} du tableau à trier pour que le tri par sélection prenne 0.1 seconde.
{% endfaire %}
{% info %}
Je trouve `N_max = 4096`{.language-} sur mon ordinateur.
{% endinfo %}

{% faire %}
Dans le fichier `main_sélection.py`{.fichier}, procédez comme dans le cours pour mesurer la complexité du tri par sélection (faites 10 mesures) et affichez sa courbe de complexité.
{% endfaire %}

La complexité du tri par sélection est en $\Theta(n^2)$. Vérifiez-le :

{% faire %}
Vérifiez que le rapport entre le temps mesuré et le carré de la taille du tableau reste à peu près constant.
{% endfaire %}
{% info %}
Je trouve un rapport qui varie entre 7 et 10 sur mon ordinateur.
{% endinfo %}

### Tri par insertion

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
2. procédez comme dans le cours pour mesurer les complexités minimale, maximale et en moyenne du tri par insertion (faites 10 mesures)
3. affichez les 3 courbes de complexité sur un même graphique

{% endfaire %}
{% info %}
Les mesures de la complexité en moyenne prennent du temps (de l'ordre de la minute chez moi). Si vous voulez accélérer le processus, diminuez le nombre de répétitions ou le nombre d'essais pour la moyenne.
{% endinfo %}

La complexité minimale est tellement plus petite que les deux autres que sa courbe semble plate :

{% faire %}
Affichez la courbe de complexité minimale seule.
{% endfaire %}

Vérifions enfin les complexités théoriques :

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

## Tri à bulles

{% exercice %}
Implémentez [le tri à bulles optimisé](https://fr.wikipedia.org/wiki/Tri_%C3%A0_bulles) dans le fichier `tris.py`{.fichier} (nommez l'algorithme `bulles`) et ses tests dans le fichier `test_tris.py`{.fichier}.

{% endexercice %}

### Complexités du tri à bulles

Les complexités maximale (pour les tableaux triés par ordre décroissant) et en moyenne du tri à bulles optimisé sont en $\Theta(n^2)$ où $n$ est la taille du tableau et la complexité minimale (pour les tableaux triés par ordre croissant) est en $\Theta(n)$. Vérifiez-le expérimentalement :

{% exercice %}
En procédant comme pour le tri par insertion, affichez dans un fichier `main_bulles.py`{.fichier} les courbes des complexités minimale, maximale et en moyenne du tri à bulles et vérifiez les complexités théoriques.
{% endexercice %}

{% exercice %}
Comparez les complexités en moyenne du tri par insertion et du tri à bulles. Lequel de ces deux tris utiliseriez-vous ?
{% endexercice %}

## Visualisation

Cette partie va vous montrer comment un tri se trie. Chaque tri est différent et vous allez le _voir_.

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
insertion_visu(tab)

print(tab)
```

{% endfaire %}

Le code précédent modifie l'algorithme `insertion`{.language-} pour qu'il affiche dans un graphique le tableau après chaque modification.

{% faire %}

1. Exécutez le code précédent, et comprenez pourquoi il fonctionne.
2. Ajoutez une modification du tri par `sélection`{.language-} pour le voir trier le même tableau et voir les différences entre les deux algorithmes.
3. Ajoutez une modification du tri par `bulles`{.language-} pour le voir trier le même tableau et voir les différences entre les trois algorithmes.

{% endfaire %}
