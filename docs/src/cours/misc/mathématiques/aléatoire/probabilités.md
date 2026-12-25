---
layout: layout/post.njk

title: Probabilités discrètes

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

<!-- 

TBD partie sécurité en commentaire. Voir quand je ferai le cours s'il faut la remettre,



> TBD <https://mathoverflow.net/questions/358184/probability-of-a-random-variable-greater-than-its-expected-value>
> chernoff bound, reverse markov inequality,
> Paley–Zygmund inequality <https://en.wikipedia.org/wiki/Paley%E2%80%93Zygmund_inequality>
> Chebyshev inequality <https://en.wikipedia.org/wiki/Chebyshev%27s_inequality>
> <https://www.youtube.com/watch?v=lKkyxtzz4Uo>
> thm centrale limite : <https://www.youtube.com/watch?v=FGIxzMGE01A> et <https://www.youtube.com/watch?v=axA1-yR-KDw>
> convergences : <https://www.youtube.com/watch?v=KedtZmQ5GyM> et <https://www.youtube.com/watch?v=UmSSrXr4ixM&list=PLl7EPYrsru4_usb1yKNUr8wtQGcVP9DZ6> 
> 
-->

{% lien %}

- [proba discrete](https://en.wikibooks.org/wiki/High_School_Mathematics_Extensions/Discrete_Probability)
- [Probabilités pour les non-probabilistes](https://www.amazon.fr/Probabilit%C3%A9s-pour-probabilistes-Walter-Appel/dp/2351412982)
- <https://www-sop.inria.fr/members/Frederic.Havet/Cours/proba-notes.pdf>
- <http://vonbuhren.free.fr/Prepa/TSI2/probabilites_univers_denombrable_cours.pdf>

{% endlien %}

Comme on est en informatique, on va considérer des ensembles finis ou au pire dénombrables.

## Probabilités

### Définitions

{% definition "Probabilité sur un univers fini" %}

- **_univers_** : $\Omega$ un ensemble fini.
- **_probabilité_** : $p : \Omega \rightarrow [0, 1]$ telle que $\sum\limits_{x \in \Omega} p(x) = 1$.

La probabilité $p$ est dite **_uniforme_** si $p(x) = \frac{1}{\vert \Omega \vert}$ pour tout $x \in \Omega$.
{% enddefinition %}

Par défaut, toutes les probabilités seront uniformes.

On étend la notion de probabilité aux ensembles :

{% definition "Probabilité d'un évènement" %}

On définit la **_probabilité_** $\mathbb{P}(A)$ d'un **_évènement_** $A \subseteq \Omega$ comme étant :

<div>
$$
\mathbb{P}(A) \coloneqq \sum_{x \in A}p(x)
$$
</div>

{% enddefinition %}

Cette définition se généralise simplement aux ensembles dénombrables (ce qui est réaliste, à défaut d'être réel, en informatique) :

{% definition "Espace probabilisé" %}

- **_univers_** : $\Omega$ un ensemble dénombrable.
- **_probabilité_** : $\mathbb{P} : \mathcal{P}(\Omega) \rightarrow [0, 1]$ telle que :
  - $\mathbb{P}(\Omega) = 1$.
  - Pour toute suite $(A_n)_{n\in \mathbb{N}}$ d'éléments deux à deux disjoints de $\mathcal{P}(\Omega)$, on a : $\mathbb{P}(\bigcup\limits_n A_n) = \sum\limits_n \mathbb{P}(A_n)$

Le couple $(\Omega, \mathbb{P})$ est appelé **_espace probabilisé_**. On dit aussi que $\mathbb{P}$ est une probabilité sur $\Omega$.
{% enddefinition %}
Notez que la définition dénombrable généralise bien la définition du cas fini puisqu'une suite finie $(A_n)_{1\leq n \leq N}$ d'éléments deux à deux disjoints peut s'écrire comme une suite infinie où $A_n =\emptyset$ pour tout $n > N$.

Un exemple d'espace probabilisé pourrait être $(\mathbb{N}, \mathbb{P})$ avec $\mathbb{P}$ défini uniquement sur les entiers : $\mathbb{P}(\\{n\\}) = \frac{n}{2^{n+1}}$. On a alors $\mathbb{P}(A) = \sum_{x\in A} \mathbb{P}(\\{x\\})$. Cet exemple montre que, comme dans le cas fini, on n'a besoin que de peu d'évènements pour inférer toute la probabilité. Ce ne sont plus forcément des singletons mais des partitions de $\Omega$ que l'on appelle **systèmes complets d'évènements** :

{% definition "Système complet d'évènements" %}

Soit $\Omega$ un ensemble dénombrable. Un **_système complet d'évènements_** est une **partition** $\Omega$, c'est à dire une suite $(A_n)_{n\in \mathbb{N}}$ d'éléments deux à deux disjoints de $\mathcal{P}(\Omega)$ telle que $\bigcup_n A_n = \Omega$.

{% enddefinition %}

On a les propriétés suivantes dont les preuves sont triviales :

{% proposition %}

Pour tout espace probabilisé $(\Omega, \mathbb{P})$ on a :

- $\mathbb{P}(\varnothing) = 0$
- $\mathbb{P}(\Omega) = 1$
- $\mathbb{P}(\Omega\backslash A) = 1 - \mathbb{P}(A)$
- $\mathbb{P}(A \cup B) = \mathbb{P}(A) + \mathbb{P}(B) - \mathbb{P}(A \cap B)$

{% endproposition %}

### Indépendance

Une notion que l'on utilisera souvent est **_la notion d'indépendance entre 2 ensembles_**. L'ensemble $A$ est dit indépendant de l'ensemble $B$ si la probabilité d'être dans $A$ pour un élément de l'univers ($\frac{\mathbb{P}(A)}{\mathbb{P}(\Omega)}$) est la même que la probabilité d'être dans $A$ pour les éléments de $B$ ($\frac{\mathbb{P}(A \cap B)}{\mathbb{P}(B)}$). Comme $\mathbb{P}(\Omega) = 1$ on utilise la définition suivante :

{% definition "Évènements indépendants" %}

Soit $\mathbb{P}$ une probabilité sur $\Omega$. Les ensembles $A$ et $B$ sont dits **_indépendants_** si :

<div>
$$
\mathbb{P}(A \cap B) = \mathbb{P}(A) \cdot \mathbb{P}(B)
$$
</div>

Plus généralement, les ensembles $A_1, \dots, A_n$ sont dits **_mutuellement indépendants_** si pour toute partie non vide $I \subseteq \\{1, \dots, n\\}$ :

<div>
$$
\mathbb{P}\left(\bigcap_{i \in I} A_i\right) = \prod_{i \in I} \mathbb{P}(A_i)
$$
</div>

{% enddefinition %}

Pour $n = 2$, on retrouve la définition de deux ensembles indépendants.

{% attention %}
Il ne suffit pas que les ensembles soient indépendants deux à deux pour qu'ils soient mutuellement indépendants. Si l'on tire deux bits uniformes et indépendants, les évènements « le premier bit vaut 1 », « le second bit vaut 1 » et « les deux bits sont égaux » sont indépendants deux à deux (chaque intersection de deux d'entre eux est de probabilité $\frac{1}{4}$), mais l'intersection des trois est de probabilité $\frac{1}{4} \neq \frac{1}{8}$.
{% endattention %}

### Conditionnement

Le pendant de l'indépendance est le conditionnement où on ne considère que les probabilités où un évènement donné est réalisé. Cela permet de répondre aux questions de type _"quelle est la probabilité de $A$ sachant que $B$ est vrai ?"_. On peut alors définir la notion ainsi :

{% definition "Probabilité conditionnelle" %}

Soit $\mathbb{P}$ une probabilité sur $\Omega$ et $B$ un évènement tel que $\mathbb{P}(B) > 0$. La **_probabilité de $A$ sachant $B$_** est définie telle que :

<div>
$$
\mathbb{P}_B(A) \coloneqq \mathbb{P}(A \vert B)\coloneqq \frac{\mathbb{P}(A\cap B)}{\mathbb{P}(B)}
$$
</div>

{% enddefinition %}

C'est bien une probabilité :

{% proposition %}

Si $(\Omega, \mathbb{P})$ est un espace probabilisé alors $\mathbb{P}_B$ est une probabilité sur $\Omega$ quel que soit $B \subseteq \Omega$ tel que $\mathbb{P}(B) > 0$.

{% endproposition %}
{% details "preuve", "open" %}

- $\mathbb{P}_B(\Omega) = \frac{\mathbb{P}(B\cap \Omega)}{\mathbb{P}(B)} = 1$.
- Pour toute suite $(A_n)$ d'éléments deux à deux disjoints de $\mathcal{P}(\Omega)$ la restriction de la suite $(A^\prime_n)_{n\in \mathbb{N}}$ définie telle que $A^\prime_n = A_n \cap B$ est également d'éléments deux à deux disjoints. De là : $\mathbb{P}_B(\bigcup\limits_n A_n) = \frac{\mathbb{P}((\bigcup\limits_n A_n) \cap B)}{\mathbb{P}(B)} = \frac{\mathbb{P}(\bigcup\limits_n (A_n \cap B))}{\mathbb{P}(B)} = \frac{\mathbb{P}(\bigcup\limits_n A^\prime_n)}{\mathbb{P}(B)} = \sum\limits_n \frac{\mathbb{P}(A^\prime_n)}{\mathbb{P}(B)} = \sum\limits_n \frac{\mathbb{P}(A_n \cap B)}{\mathbb{P}(B)} = \sum\limits_n \mathbb{P}_B(A_n)$

{% enddetails %}

On a alors les deux propositions suivantes qui vont servir de cadre à l'utilisation du conditionnement :

{% proposition "Formule des probabilités totales" %}

Si $(\Omega, \mathbb{P})$ est un espace probabilisé et $(B_n)$ un système complet d'évènements, on a pour tout évènement $A$ :

<div>
$$
\mathbb{P}(A) = \sum\limits_n(\mathbb{P}(B_n)\cdot \mathbb{P}(A \mid B_n))
$$
</div>

{% endproposition %}
{% details "preuve", "open" %}

<div>
$$
\mathbb{P}(A) = \mathbb{P}(A \cap \Omega) = \mathbb{P}(A \cap (\bigcup_n B_n)) = \mathbb{P}( \bigcup_n (A \cap B_n)) = \sum\limits_n\mathbb{P}(A \cap B_n) = \sum\limits_n(\mathbb{P}(B_n)\cdot \mathbb{P}(A \mid B_n))
$$
</div>

{% enddetails %}

{% proposition "Théorème de Bayes" %}

Si $(\Omega, \mathbb{P})$ est un espace probabilisé, pour tous évènements $A$ et $B$ de probabilités non nulles on a :

<div>
$$
\mathbb{P}(A \mid B) =\frac{\mathbb{P}(A)\cdot \mathbb{P}(B \mid A)}{\mathbb{P}(B)}
$$
</div>

{% endproposition %}
{% details "preuve", "open" %}

Par définition :
<div>
$$
\mathbb{P}(A \cap B) = \mathbb{P}(A) \cdot \mathbb{P}(B \mid A) = \mathbb{P}(B) \cdot \mathbb{P}(A \mid B)
$$
</div>

{% enddetails %}

## Variables aléatoires

Les événements se manifestent via des **_variables aléatoires_**. L'univers étant souvent soit inconnu soit trop compliqué pour en tirer quoi que ce soit d'utile.

### Définitions et notations

{% definition "Variable aléatoire" %}

Une **_variable aléatoire_** $X$ est une fonction $X : \Omega \rightarrow \mathcal{U}$ ($\mathcal{U}$ quelconque a priori) où $(\Omega, \mathbb{P})$ est un espace probabilisé. On note alors :

- ${\Pr}[X = u] \coloneqq \mathbb{P}(X^{-1}(\\{u\\}))$
- $\Pr[X \in U] \coloneqq \mathbb{P}(X^{-1}(U))$,
- $\Pr[X \in U \\, , \\, Y \in V] \coloneqq \mathbb{P}(X^{-1}(U) \cap Y^{-1}(V))$ (les deux variables aléatoires sont sur le même espace probabilisé)

On dira que $X(\omega) = x$ est une **_réalisation_** de la variable aléatoire $X$. Cette réalisation est de probabilité $\Pr[X = u]$.
{% enddefinition %}
{% attention %}
Ne confondez pas la variable aléatoire et ses réalisations.
{% endattention %}

Comme une variable aléatoire est indissociable de sa mesure de probabilité associée et que l'espace $\Omega$ sous-jacent est très souvent inutile (et inconnu), on l'omettra la plupart du temps.

{% retenir %}
S'il n'y a pas ambiguïté, on écrira :

- ${\Pr}[x = k]$ si l'on s'intéresse aux réalisations $X(\omega) = x$ de la variable aléatoire $X$
- ${\Pr}[X = k]$ si l'on veut expliciter la variable aléatoire $X$
 
{% endretenir %}

Enfin, pour nos cas d'application on utilisera toujours ces types de variables aléatoires :

{% definition "Variable aléatoire réelle, simple, discrète" %}
Une variable aléatoire est dite :
- **_réelle_** si elle prend ses valeurs dans $\mathbb{R}$
- **_simple_** si elle prend un nombre fini de valeurs,
- **_discrète_** si elle prend au plus un nombre dénombrable de valeurs.
{% enddefinition %}

{% retenir %}
Lorsque l'on parlera de :

- **variable aléatoire** dans le cours, elle sera **réelle et simple**. 
- **variable aléatoire discrète**, elle sera de plus **réelle**.

{% endretenir %}

Les variables aléatoires discrètes s'écrivent trivialement comme une somme d'[indicatrices](https://fr.wikipedia.org/wiki/Fonction_caract%C3%A9ristique_(th%C3%A9orie_des_ensembles)) :


<span id="indicatrice"></span>

{% definition "Fonction indicatrice" %}
La fonction $\mathbb{1}_{A}$ est appelée **_indicatrice_**, **_fonction indicatrice_** ou encore **_fonction caractéristique_** et est définie telle que :

<div>
$$
\mathbb{1}_{A}(x) = 
\begin{cases}
1 & \text{si } x \in A\\
0 & \text{sinon}
\end{cases}
$$
</div>
{% enddefinition %}

{% proposition %}
Soit $X$ une variable aléatoire discrète de valeurs $(x_i)$ ($i \in \mathbb{N}$). On peut l'écrire sous la forme :

<div>
$$
X = \sum\limits_i x_i \mathbb{1}_{\{X = x_i\}}
$$
</div>

Réciproquement, si $(A_i)$ est un système complet d'évènements d'un espace probabilisé $(\Omega, \mathbb{P})$, et $(x_i)$ une suite dénombrable de réels (pas forcément distincts) alors la fonction :

<div>
$$
X = \sum\limits_i x_i \mathbb{1}_{A_i}
$$
</div>

est une variable aléatoire discrète.
{% endproposition %}

Nos notations permettent d'étendre les définitions des évènements aux variables aléatoires.

### Conditionnement 

{% definition "Conditionnement" %}

Pour deux expressions $A$ et $B$ on définit le **_conditionnement_** comme étant :
<div>
$$
{\Pr}[A \,\vert\, B] \coloneqq \frac{\Pr[A\, , \, B]}{\Pr[B]}
$$
</div>

{% enddefinition %}

### <span id="variables-indépendantes"></span>Uniformité et Indépendance

{% definition "Variable aléatoire uniforme" %}

Une variable aléatoire est dite **_uniforme_** si $\Pr[X = x]$ est une constante pour tout $x \in U$. On la notera $u \xleftarrow{U} \mathcal{U}$.

{% enddefinition %}

{% definition "Variables aléatoires indépendantes" %}

Des variables aléatoires $X_1, \dots, X_n$ sur le même espace probabilisé sont **_mutuellement indépendantes_** si les évènements qui les dirigent sont eux-mêmes mutuellement indépendants, c'est-à-dire que les ensembles $X_1^{-1}(U_1), \dots, X_n^{-1}(U_n)$ sont mutuellement indépendants quels que soient $U_1 \subseteq \mathcal{U}_1, \dots, U_n \subseteq \mathcal{U}_n$.

{% enddefinition %}
{% info %}
Pour $n = 2$, on dit simplement que $X_1$ et $X_2$ sont indépendantes.
{% endinfo %}

Par exemple, les bits rendus par $n$ appels successifs à un générateur de bits aléatoires sont mutuellement indépendants.

Comme on a rarement accès à l'espace probabilisé sous-jacent, ce qui va nous intéresser lorsque des variables aléatoires sont indépendantes c'est la caractérisation suivante :

{% proposition %}
Des variables aléatoires $X_1, \dots, X_n$ prenant leurs valeurs dans $\mathcal{U}_1, \dots, \mathcal{U}_n$ sont mutuellement indépendantes si et seulement si, quels que soient $U_1 \subseteq \mathcal{U}_1, \dots, U_n \subseteq \mathcal{U}_n$ :

<div>
$$
\Pr[X_1 \in U_1, \dots, X_n \in U_n] = \prod_{i=1}^n \Pr[X_i \in U_i]
$$
</div>

{% endproposition %}
{% details "preuve", "open" %}

Si les variables sont mutuellement indépendantes, l'égalité est la définition appliquée à $I = \\{1, \dots, n\\}$.

Réciproquement, soient $U_1, \dots, U_n$ et une partie non vide $I \subseteq \\{1, \dots, n\\}$. En posant $U'_i \coloneqq U_i$ si $i \in I$ et $U'_i \coloneqq \mathcal{U}_i$ sinon, on a $X_i^{-1}(U'_i) = \Omega$ pour $i \notin I$ et donc :

<div>
$$
\mathbb{P}\left(\bigcap_{i \in I} X_i^{-1}(U_i)\right) = \Pr[X_1 \in U'_1, \dots, X_n \in U'_n] = \prod_{i=1}^n \Pr[X_i \in U'_i] = \prod_{i \in I} \Pr[X_i \in U_i]
$$
</div>

{% enddetails %}

On essaiera toujours de se ramener à des variables aléatoires indépendantes car tout se simplifient avec elles et l'indépendance se "_propage_" comme le montre la proposition suivante :

<span id="fonctions-indépendantes"></span>

{% proposition %}
Si $X_1, \dots, X_n$ sont des variables aléatoires mutuellement indépendantes prenant leurs valeurs dans $\mathcal{U}_1, \dots, \mathcal{U}_n$ et $f_1, \dots, f_n$ des fonctions de domaines respectifs $\mathcal{U}_1, \dots, \mathcal{U}_n$, alors les variables aléatoires $f_1(X_1), \dots, f_n(X_n)$ sont mutuellement indépendantes.

{% endproposition %}
{% details "preuve", "open" %}

Pour tout ensemble $V_i$ on a $f_i(X_i)^{-1}(V_i) = X_i^{-1}(f_i^{-1}(V_i))$, c'est-à-dire que $f_i(X_i) \in V_i$ si et seulement si $X_i \in f_i^{-1}(V_i)$. L'indépendance des $X_i$ appliquée aux ensembles $f_i^{-1}(V_i) \subseteq \mathcal{U}_i$ donne alors :

<div>
$$
\Pr[f_1(X_1) \in V_1, \dots, f_n(X_n) \in V_n] = \Pr[X_1 \in f_1^{-1}(V_1), \dots, X_n \in f_n^{-1}(V_n)] = \prod_{i=1}^n \Pr[X_i \in f_i^{-1}(V_i)] = \prod_{i=1}^n \Pr[f_i(X_i) \in V_i]
$$
</div>

et on conclut avec la caractérisation précédente.

{% enddetails %}

## <span id="espérance">Espérance

[La notion d'espérance](https://fr.wikipedia.org/wiki/Esp%C3%A9rance_math%C3%A9matique) en probabilité généralise la notion de moyenne.


{% definition "Espérance d'une variable aléatoire simple" %}

Soit $X$ $X : \Omega \rightarrow \mathbb{R}$ une variable aléatoire simple sur l'espace probabilisé $(\Omega, \mathbb{P})$. **_L'espérance de $X$_** est définie telle que :

<div>
$$
\mathbb{E}[X] \coloneqq \sum\limits_{\omega \in \Omega}X(\omega)\mathbb{P}(\{\omega\})
$$
</div>

{% enddefinition %}

L'ensemble $\Omega$ étant (presque) tout le temps inconnu, on utilise plutôt la formule suivante, clairement équivalente à la définition, pour calculer l'espérance d'une variable aléatoire réelle simple :

{% proposition %}

Soit $X$ une variable aléatoire réelle simple de valeurs $x_i$ ($1\leq i \leq p$). Son espérance vaut :

<div>
$$
\mathbb{E}[X] = \sum\limits_{i=1}^px_i\cdot \Pr[X=x_i]
$$
</div>

{% endproposition %}

Cette proposition se généralise _mutatis mutandis_ aux variables aléatoires discrètes si la somme converge et permet de donner une définition de l'espérance pour celle ci :

{% definition "Espérance d'une variable aléatoire discrète" %}

Soit $X$ une variable aléatoire discrète de valeurs $(x_i)$ ($i \in \mathbb{N}$). 

Si $\sum\limits_{i=0}^{+\infty} x_i\cdot \Pr[X=x_i]$ est définie, on l'appelle **_espérance de $X$_** et on la note $\mathbb{E}[X]$.

{% enddefinition %}

Une conséquence immédiate, qui généralise un résultat similaire pour la moyenne, mais que l'on utilise souvent lorsque l'on fait des preuves par la méthode probabiliste est :

{% proposition %}
Pour toute variable aléatoire $X$ (réelle et simple), si $\mathbb{E}[X] = M$, alors il existe une valeur de $X$ plus grande ou égale à $M$.
{% endproposition %}
{% details "preuve", "open" %}
Si toutes les valeurs de $X$ étaient strictement plus petites que $M$, on aurait :

<div>
$$
\mathbb{E}[X] = \sum\limits_{i=1}^px_i\cdot \Pr[X=x_i] < \sum\limits_{i=1}^pM\cdot \Pr[X=x_i] = M \cdot \sum\limits_{i=1}^p \Pr[X=x_i] = M
$$
</div>

ce qui est impossible.

{% enddetails %}

### Partitionnement de l'espace

Les deux propositions suivantes sont très utilisées :

{% proposition %}
Soit $X$ une variable aléatoire (discrète admettant une espérance) que l'on écrit sous la forme $X = \sum_i a_i\mathbb{1}_{A_i}$ (les $a_i$ ne sont pas forcément distincts) où $(A_i)$ est une partition (système complet d'évènements) de $\Omega$. Alors :

<div>
$$
\mathbb{E}[X] = \sum\limits_{i} (a_i\cdot \mathbb{P}(A_i))
$$
</div>


{% endproposition %}
{% details "preuve", "open" %}
Si la partition $(A_i)$ est finie ou dénombrable on peut rassembler ceux qui ont même valeur pour former une partition $(A'_i)$ où toutes les valeurs sont distinctes.

{% enddetails %}

Une variation de la proposition précédente pour des variables aléatoires prenant des valeurs entières, très utilisée en pratique :

<div id="espérance-N"></div>

{% proposition %}
Soit $X$ une variable aléatoire (discrète admettant une espérance) prenant ses valeurs dans $\mathbb{N}$. On a :

<div>
$$
\mathbb{E}[X] = \sum\limits_{i \geq 0} i \cdot \Pr[X = i] = \sum\limits_{i \geq 1}\Pr[X \geq i]
$$
</div>

{% endproposition %}
{% details "preuve", "open" %}

La première égalité est claire puisque les $X^{-1}(\\{ i \\})$ forment une partition de $\Omega$. Pour la seconde, on remarque que $i \cdot \Pr[X = i] = \sum_{1 \leq k \leq i} \Pr[X = i]$, et on échange les sommes : 

<div>
$$
\sum_{i \geq 0} \sum_{1 \leq k \leq i} \Pr[X = i] = \sum_{k \geq 1} \sum_{i \geq k} \Pr[X = i] = \sum_{k \geq 1}\Pr[X \geq k]
$$
</div>

{% enddetails %}


### <span id="linéarité-espérance"></span>Linéarité de l'espérance

Sûrement la plus utilisée des propriétés de l'espérance. On ne démontrera ici que le cas qui nous est utile, à savoir pour les variables aléatoires simples, mais il se généralise au cas discret moyennant quelques résultats de convergence de séries infinies que nous ne verrons pas dans ce cours.

{% proposition %}
Soient $X$ et $Y$ deux variables aléatoires. On a :
<div>
$$
\mathbb{E}[\alpha \cdot X + \beta\cdot Y] = \alpha \cdot \mathbb{E}[X] +\beta \cdot \mathbb{E}[Y]
$$
</div>

{% endproposition %}
{% details "preuve", "open" %}

On note $X$ et $Y$ avec leurs fonctions indicatrices :

- $X = \sum\limits_i x_i \mathbb{1}_{\\{X = x_i\\}}$
- $Y = \sum\limits_j y_j \mathbb{1}_{\\{Y = y_j\\}}$

On a alors que la variable aléatoire :

<div>
$$
\alpha \cdot X = \sum\limits_i (\alpha\cdot x_i) \mathbb{1}_{\{X = x_i\}}
$$
</div>

est telle que :

<div>
$$
\mathbb{E}[\alpha \cdot X] = \alpha \cdot \mathbb{E}[X]
$$
</div>

Il nous reste à montrer que pour deux variables aléatoires $X$ et $Y$ telles que :

- $X = \sum\limits_i x_i \mathbb{1}_{\\{X = x_i\\}}$
- $Y = \sum\limits_j y_j \mathbb{1}_{\\{Y = y_j\\}}$

On a bien $\mathbb{E}[X + Y] = \mathbb{E}[X] + \mathbb{E}[Y]$ pour conclure.

Pour cela on considère la variable aléatoire $X+Y = \sum\limits_{i, j} (x_i + y_j) \mathbb{1}_{\\{X = x_i\\} \cap \\{Y = y_j\\}}$. C'est bien une variable aléatoire puisque les $\\{X = x_i\\} \cap \\{Y = y_j\\}$ forment une partition de l'univers. Les $x_i + y_j$ ne sont pas forcément distincts mais on a vu juste avant que ce n'est pas grave.

On peut alors calculer son espérance :

<div>
$$
\begin{array}{lcl}
\mathbb{E}[X+Y] &=& \sum_{i, j}(x_i + y_j) \Pr[X = x_i, Y=y_j]\\
&=& \sum_{i}\sum_{j}(x_i + y_j) \Pr[X = x_i, Y=y_j]\\
&=& \sum_{i}(x_i \cdot (\sum_{j}\Pr[X = x_i, Y=y_j])) + \sum_{j}(y_j \cdot (\sum_{i}\Pr[X = x_i, Y=y_j]))\\
&=& \sum_{i}(x_i \cdot \Pr[X = x_i]) + \sum_{j}(y_j \cdot \Pr[Y=y_j])\\
&=& \mathbb{E}[X] + \mathbb{E}[Y]\\
\end{array}
$$
</div>
{% enddetails %}

### Espérance d'un produit

La linéarité de l'espérance s'étend au produit lorsque les variables aléatoires sont mutuellement indépendantes :

<span id="espérance-produit"></span>

{% proposition %}
Si $X_1, \dots, X_n$ sont des variables aléatoires **mutuellement indépendantes**, alors :

<div>
$$
\mathbb{E}\left[\prod_{i=1}^n X_i\right] = \prod_{i=1}^n \mathbb{E}[X_i]
$$
</div>

{% endproposition %}
{% details "preuve", "open" %}

Les évènements $\\{X_1 = x_1, \dots, X_n = x_n\\}$, où $x_i$ parcourt les valeurs de $X_i$, forment une partition de l'univers sur chaque élément de laquelle $\prod_i X_i$ vaut $\prod_i x_i$. La proposition sur le partitionnement de l'espace et l'indépendance donnent :

<div>
$$
\begin{array}{lcl}
\mathbb{E}\left[\prod_{i=1}^n X_i\right] &=& \sum\limits_{x_1, \dots, x_n} \left(\prod_{i=1}^n x_i\right) \cdot \Pr[X_1 = x_1, \dots, X_n = x_n]\\
&=& \sum\limits_{x_1, \dots, x_n} \prod_{i=1}^n \left(x_i \cdot \Pr[X_i = x_i]\right)\\
&=& \prod_{i=1}^n \left(\sum\limits_{x_i} x_i \cdot \Pr[X_i = x_i]\right)\\
&=& \prod_{i=1}^n \mathbb{E}[X_i]
\end{array}
$$
</div>

{% enddetails %}


## Inégalités utiles

Lorsque l'on étudie des variables aléatoires, connaître leur espérance ne suffit pas toujours : on aimerait aussi savoir avec quelle probabilité elles s'éloignent de leurs moyennes. Les inégalités qui suivent permettent de borner ces probabilités.

Ces deux inégalités sont utilisées dans une vaste game d'applications en informatique, allant de la complexité d'algorithmes aléatoires à des preuves de sécurités d'algorithmes : Sachez qu'elles existent pour les mobiliser lorsque vous en aurez besoin :

{% retenir %}

- L'inégalité de Markov n'utilise que l'espérance : elle s'applique à toute variable aléatoire positive mais est grossière.
- L'inégalité de Chernoff utilise l'indépendance : la probabilité qu'une somme de bits indépendants s'éloigne de sa moyenne décroît exponentiellement vite.

{% endretenir %}


### <span id="markov"></span>Inégalité de Markov

La première inégalité n'utilise que l'espérance :

{% proposition "Inégalité de Markov" %}
Si $X$ est une variable aléatoire discrète positive admettant une espérance, alors pour tout réel $t > 0$ :

<div>
$$
\Pr[X \geq t] \leq \frac{\mathbb{E}[X]}{t}
$$
</div>

{% endproposition %}
{% details "preuve", "open" %}

En notant $(x_i)$ les valeurs de $X$, qui sont toutes positives :

<div>
$$
\mathbb{E}[X] = \sum_{i} x_i \cdot \Pr[X = x_i] \geq \sum_{x_i \geq t} x_i \cdot \Pr[X = x_i] \geq t \cdot \sum_{x_i \geq t} \Pr[X = x_i] = t \cdot \Pr[X \geq t]
$$
</div>

{% enddetails %}

En prenant $t = \lambda \cdot \mathbb{E}[X]$, la probabilité qu'une variable aléatoire positive dépasse $\lambda$ fois sa moyenne est au plus $\frac{1}{\lambda}$.

{% attention %}
Cette borne étant valable pour toute variable aléatoire positive, elle est souvent très grossière.
{% endattention %}

### <span id="chernoff"></span>Inégalité de Chernoff

Lorsque la variable aléatoire est une somme de variables aléatoires indépendantes, on peut faire beaucoup mieux que l'inégalité de Markov en l'appliquant non pas à la somme, mais à son exponentielle :

{% proposition "Inégalité de Chernoff" %}
Soient $X_1, \dots, X_n$ des variables aléatoires **mutuellement indépendantes** et $X \coloneqq \sum_i X_i$. Pour tout réel $t$ et tout réel $\lambda > 0$ :

<div>
$$
\Pr[X \geq t] \leq e^{-\lambda t} \cdot \prod_{i=1}^n \mathbb{E}[e^{\lambda X_i}]
$$
</div>

{% endproposition %}
{% details "preuve", "open" %}

La fonction exponentielle étant strictement croissante, l'inégalité de Markov appliquée à la variable aléatoire positive $e^{\lambda X}$ donne :

<div>
$$
\Pr[X \geq t] = \Pr[e^{\lambda X} \geq e^{\lambda t}] \leq \frac{\mathbb{E}[e^{\lambda X}]}{e^{\lambda t}}
$$
</div>

Comme $e^{\lambda X} = \prod_i e^{\lambda X_i}$ et que les $e^{\lambda X_i}$ sont mutuellement indépendantes puisque les $X_i$ le sont, l'espérance d'un produit donne $\mathbb{E}[e^{\lambda X}] = \prod_i \mathbb{E}[e^{\lambda X_i}]$.

{% enddetails %}

Pour l'utiliser, il reste à majorer les $\mathbb{E}[e^{\lambda X_i}]$ selon le type de variables considérées, puis à choisir au mieux $\lambda$. Nous allons le faire pour deux cas très fréquents en informatique.

#### Variables d'espérance nulle

{% proposition %}
Soient $X_1, \dots, X_n$ des variables aléatoires **mutuellement indépendantes**, à valeurs dans $[-1, 1]$ et d'espérance nulle. On note $X \coloneqq \sum_i X_i$. Pour tout réel $t > 0$ :

<div>
$$
\begin{cases}
\Pr[X \geq t] \leq e^{-\frac{t^2}{2n}}\\
\Pr[X \leq -t] \leq e^{-\frac{t^2}{2n}}
\end{cases}
$$
</div>

Et donc :

<div>
$$
\Pr[\vert X \vert \geq t] \leq 2 e^{-\frac{t^2}{2n}}
$$
</div>



{% endproposition %}
{% details "preuve", "open" %}


Soit $\lambda > 0$ et $Y$ une variable aléatoire à valeurs dans $[-1, 1]$ d'espérance nulle. Tout $y \in [-1, 1]$ s'écrit $y = \alpha \cdot 1 + (1 - \alpha) \cdot (-1)$ avec $\alpha \coloneqq \frac{1+y}{2} \in [0, 1]$ et $1 - \alpha = \frac{1-y}{2}$. La fonction $y \mapsto e^{\lambda y}$ étant [convexe](https://fr.wikipedia.org/wiki/Fonction_convexe), on a donc :

<div>
$$
e^{\lambda y} \leq \frac{1+y}{2} \cdot e^{\lambda} + \frac{1-y}{2} \cdot e^{-\lambda} = \frac{e^{\lambda} + e^{-\lambda}}{2} + y \cdot \frac{e^{\lambda} - e^{-\lambda}}{2}
$$
</div>

On termine en posant $g(\lambda) \coloneqq \frac{\lambda^2}{2} - \ln\left(\frac{e^{\lambda} + e^{-\lambda}}{2}\right)$ et en montrant qu'elle est positive :

1. $g(0) = 0$ et $g'(\lambda) = \lambda - \frac{e^{\lambda} - e^{-\lambda}}{e^{\lambda} + e^{-\lambda}}$,
2. la fonction $\lambda \mapsto \frac{e^{\lambda} - e^{-\lambda}}{e^{\lambda} + e^{-\lambda}}$ est nulle en 0 et a pour dérivée $1 - \left(\frac{e^{\lambda} - e^{-\lambda}}{e^{\lambda} + e^{-\lambda}}\right)^2 \leq 1$ : la fonction $g'$ est croissante et nulle en 0, donc $g' \geq 0$,
3. $g$ est croissante et nulle en 0, donc positive.

On a donc $\mathbb{E}[e^{\lambda Y}] \leq e^{\frac{\lambda^2}{2}}$ ce qui injecté dans l'inégalité de Chernoff donne la première inégalité.

On procède de façon symétrique en utilisant les variables aléatoires $-X_1, \dots, -X_n$ qui sont également mutuellement indépendantes, à valeurs dans $[-1, 1]$ et d'espérance nulle ce qui donne la seconde inégalité. 

Enfin, comme $\Pr[\vert X \vert \geq t] \leq \Pr[X \geq t] + \Pr[X \leq -t]$ on en déduit la dernière inégalité.

{% enddetails %}

Une somme de $n$ variables d'espérance nulle dépasse donc très rarement quelques $\sqrt{n}$ en valeur absolue : en prenant $t = c\sqrt{n}$, on a $\Pr[\vert X \vert \geq c\sqrt{n}] \leq 2e^{-c^2/2}$. Par exemple, pour une marche aléatoire de $n$ pas valant $+1$ ou $-1$ avec probabilité $\frac{1}{2}$, la probabilité de s'éloigner de plus de $10\sqrt{n}$ de son point de départ est inférieure à $2e^{-50} < 10^{-21}$.

#### Bits

On considère maintenant une somme de bits indépendants (on parle de [variables de Bernoulli](https://fr.wikipedia.org/wiki/Loi_de_Bernoulli)), pas forcément de même probabilité :

{% proposition %}
Soient $X_1, \dots, X_n$ des variables aléatoires mutuellement indépendantes à valeurs dans $\\{0, 1\\}$ avec $\Pr[X_i = 1] = p_i$. On note $X \coloneqq \sum_i X_i$ et $\mu \coloneqq \mathbb{E}[X]$. Pour tout réel $\delta > 0$ :

<div>
$$
\Pr[X \geq (1+\delta)\mu] \leq \left(\frac{e^\delta}{(1+\delta)^{1+\delta}}\right)^\mu
$$
</div>

Et pour $0 < \delta \leq 1$ :

<div>
$$
\begin{cases}
\Pr[X \geq (1+\delta)\mu] \leq e^{-\delta^2\mu/3}\\
\Pr[X \leq (1-\delta)\mu] \leq e^{-\delta^2\mu/2}\\
\end{cases}
$$
</div>

{% endproposition %}
{% details "preuve", "open" %}

Par linéarité de l'espérance, $\mu = \sum_i \mathbb{E}[X_i] = \sum_i p_i$. Pour $\lambda > 0$, l'inégalité $1 + x \leq e^x$, vraie pour tout réel $x$, donne :

<div>
$$
\mathbb{E}[e^{\lambda X_i}] = 1 - p_i + p_i e^\lambda = 1 + p_i(e^\lambda - 1) \leq e^{p_i(e^\lambda - 1)}
$$
</div>

L'inégalité de Chernoff avec $t = (1 + \delta)\mu$ donne alors :

<div>
$$
\Pr[X \geq (1+\delta)\mu] \leq e^{-\lambda(1+\delta)\mu} \cdot \prod_{i} e^{p_i(e^\lambda - 1)} = \frac{e^{\mu(e^\lambda - 1)}}{e^{\lambda(1+\delta)\mu}}
$$
</div>

En choisissant $\lambda \coloneqq \ln(1+\delta) > 0$, on a $e^\lambda - 1 = \delta$ et $e^{\lambda(1+\delta)\mu} = (1+\delta)^{(1+\delta)\mu}$, ce qui donne la première inégalité.

Pour la seconde, il suffit de montrer que $\frac{e^\delta}{(1+\delta)^{1+\delta}} \leq e^{-\delta^2/3}$, c'est-à-dire que la fonction $f(\delta) \coloneqq \delta - (1+\delta)\ln(1+\delta) + \frac{\delta^2}{3}$ est négative sur $[0, 1]$. On a :

<div>
$$
\begin{cases}
f'(\delta) = -\ln(1+\delta) + \frac{2\delta}{3}\\
f''(\delta) = \frac{2}{3} - \frac{1}{1+\delta}
\end{cases}
$$
</div>

La dérivée $f'$ est décroissante sur $[0, \frac{1}{2}]$ et croissante sur $[\frac{1}{2}, 1]$. Comme $f'(0) = 0$ et $f'(1) = \frac{2}{3} - \ln(2) < 0$, on a $f' \leq 0$ sur $[0, 1]$ : $f$ est décroissante sur $[0, 1]$ et donc $f(\delta) \leq f(0) = 0$.

Pour la troisième inégalité, commençons par le cas $\delta = 1$. Comme les $X_i$ sont mutuellement indépendantes et que $1 - p_i \leq e^{-p_i}$ :

<div>
$$
\Pr[X \leq 0] = \Pr[X_1 = 0, \dots, X_n = 0] = \prod_i (1 - p_i) \leq \prod_i e^{-p_i} = e^{-\mu} \leq e^{-\mu/2}
$$
</div>

Pour $0 < \delta < 1$, on applique l'inégalité de Chernoff aux variables $-X_1, \dots, -X_n$, [mutuellement indépendantes](#fonctions-indépendantes), avec $t = -(1-\delta)\mu$. Pour $\lambda > 0$, on a comme précédemment $\mathbb{E}[e^{-\lambda X_i}] = 1 + p_i(e^{-\lambda} - 1) \leq e^{p_i(e^{-\lambda} - 1)}$ et donc :

<div>
$$
\Pr[X \leq (1-\delta)\mu] = \Pr[-X \geq -(1-\delta)\mu] \leq e^{\lambda(1-\delta)\mu} \cdot e^{\mu(e^{-\lambda} - 1)}
$$
</div>

En choisissant $\lambda \coloneqq -\ln(1-\delta) > 0$, on a $e^{-\lambda} - 1 = -\delta$ et $e^{\lambda(1-\delta)\mu} = (1-\delta)^{-(1-\delta)\mu}$, ce qui donne :

<div>
$$
\Pr[X \leq (1-\delta)\mu] \leq \left(\frac{e^{-\delta}}{(1-\delta)^{1-\delta}}\right)^\mu
$$
</div>

Il suffit alors de montrer que $\frac{e^{-\delta}}{(1-\delta)^{1-\delta}} \leq e^{-\delta^2/2}$, c'est-à-dire que la fonction $k(\delta) \coloneqq -\delta - (1-\delta)\ln(1-\delta) + \frac{\delta^2}{2}$ est négative sur $[0, 1[$. On a $k(0) = 0$ et $k'(\delta) = \ln(1-\delta) + \delta \leq 0$ puisque $1 - \delta \leq e^{-\delta}$ : $k$ est décroissante sur $[0, 1[$ et donc $k(\delta) \leq k(0) = 0$.

{% enddetails %}

Lorsque les bits sont uniformes ($p_i = \frac{1}{2}$), on peut aussi se ramener au cas des variables d'espérance nulle : les variables $Y_i \coloneqq 2X_i - 1$ sont mutuellement indépendantes, valent $\pm 1$ et sont d'espérance nulle. Comme $\sum_i Y_i = 2X - n$, on obtient pour tout $s > 0$ :

<div>
$$
\Pr\left[X \geq \frac{n}{2} + s\right] = \Pr\left[\sum_i Y_i \geq 2s\right] \leq e^{-\frac{2s^2}{n}}
$$
</div>

Comparons ces inégalités sur un exemple. On génère $n$ bits aléatoires uniformes et indépendants et on note $X$ le nombre de 1 obtenus, d'espérance $\mu = \frac{n}{2}$. La probabilité d'obtenir au moins $\frac{3n}{4}$ fois 1 est majorée :

- par $\frac{\mathbb{E}[X]}{3n/4} = \frac{2}{3}$ avec l'inégalité de Markov, quel que soit $n$,
- par $e^{-\frac{1}{4}\cdot\frac{n}{2}\cdot\frac{1}{3}} = e^{-n/24}$ avec l'inégalité pour les bits ($\delta = \frac{1}{2}$),
- par $e^{-\frac{2 (n/4)^2}{n}} = e^{-n/8}$ en se ramenant aux variables d'espérance nulle ($s = \frac{n}{4}$). Pour $n = 1000$, elle est inférieure à $10^{-54}$.

