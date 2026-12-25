---
layout: layout/post.njk

title: Tests statistiques

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Les tests statistiques permettent deux choses permettent de savoir si une suite de nombres peuvent avoir été générés par une variable aléatoire satisfaisant une propriété donnée. 

Lorsque l'on parle d'une suite aléatoire, on sous-entend que ses éléments sont indépendants et suivent tous la même loi :

{% definition "Suite aléatoire" %}
Une suite $(X_i)\_{i \geq 0}$ de variables aléatoires à valeurs dans $[0 .. m[$ est **_aléatoire_** de loi $\mathcal{L}$ si les variables $X_i$ sont [mutuellement indépendantes](../probabilités/#variables-indépendantes) et suivent toutes la loi $\mathcal{L}$.

Lorsque la loi n'est pas précisée, elle est **_uniforme_** : $\Pr[X_i = k] = \frac{1}{m}$ pour tout $0 \leq k < m$.
{% enddefinition %}

Une suite aléatoire est donc une propriété du _procédé_ qui génère les nombres, pas d'une suite finie particulière. Savoir si une suite finie donnée est aléatoire n'a d'ailleurs pas de sens : pour des bits uniformes et indépendants, toutes les suites de $n$ bits ont la même probabilité $\frac{1}{2^n}$. Une suite d'un million de 0 a donc exactement la même probabilité d'apparaître que n'importe quelle autre suite d'un million de bits. La connaissance que l'on pourra obtenir se traduira ainsi par soit :

- une probabilité que notre suite soit issu d'une loi spécifique,
- des paramètres objectifs permettant de mesurer l'adéquation.

## Définitions

Un [test statistique](https://fr.wikipedia.org/wiki/Test_statistique) confronte une suite finie observée $x_0, \dots, x_{n-1}$ à une hypothèse, appelée **_hypothèse nulle_** et notée $H_0$, par exemple : « la suite est aléatoire uniforme ».

{% definition "Test statistique" %}
Un **_test statistique_** de l'hypothèse $H_0$ est constitué :

- d'une **_statistique_** $S$, c'est-à-dire une fonction qui associe un réel à chaque suite finie,
- d'une **_région de rejet_** $R \subseteq \mathbb{R}$.

On **_rejette_** $H_0$ pour la suite $x_0, \dots, x_{n-1}$ si $S(x_0, \dots, x_{n-1}) \in R$, et on ne la rejette pas sinon.
{% enddefinition %}

Une statistique n'est pas une loi de probabilité mais une fonction. Appliquée à une suite observée $x_0, \dots, x_{n-1}$, elle donne un nombre $S(x_0, \dots, x_{n-1})$. Appliquée à des variables aléatoires $X_0, \dots, X_{n-1}$, elle donne une **_variable aléatoire_** $S(X_0, \dots, X_{n-1})$, qui a une loi de probabilité. Un test compare la valeur observée à la loi de $S(X_0, \dots, X_{n-1})$ lorsque les $X_i$ satisfont $H_0$ : il faut donc que $H_0$ suffise à déterminer cette loi.

La région de rejet contient les valeurs de la statistique qui sont peu probables si $H_0$ est vraie. C'est pourquoi la zone de rejet est souvent définie par **_un risque_**  :

{% definition "Risques d'un test" %}

Le **_risque de première espèce_** $\alpha$ est la probabilité de rejeter $H_0$ alors qu'elle est vraie :

<div>
$$
\alpha = \Pr[S(X_0, \dots, X_{n-1}) \in R \mid (X_i) \text{ satisfait } H_0]
$$
</div>

Le **_risque de seconde espèce_** $\beta$ est la probabilité de ne pas rejeter $H_0$ alors qu'elle est fausse :
<div>
$$
\beta = \Pr[S(X_0, \dots, X_{n-1}) \notin R \mid (X_i) \text{ ne satisfait pas } H_0]
$$
</div>

La **_puissance_** du test est $1 - \beta$, c'est-à-dire la probabilité de rejeter $H_0$ lorsqu'elle est fausse.
{% enddefinition %}

{% retenir %}
Le risque de première espèce se calcule à partir de $H_0$ seule, alors que le risque de seconde espèce dépend de la façon dont $H_0$ est fausse et est en général difficile à déterminer. 
{% endretenir %}

On construit donc les tests en fixant un risque de première espèce acceptable, souvent $\alpha = 5\\%$, et on choisit la région de rejet en conséquence. On accepte alors notre test avec un risque de première espèce donné si sa $p$-valeur lui est inférieure :

{% definition "p-valeur" %}
Si les grandes valeurs de la statistique $S$ sont peu probables sous $H_0$ et que l'on observe $S(x_0, \dots, x_{n-1}) = v$, la **_p-valeur_** du test est la probabilité $\Pr[S(X_0, \dots, X_{n-1}) \geq v]$ lorsque la suite $(X_i)$ satisfait $H_0$.
{% enddefinition %}

On utilise donc un test comme suit :

1. on choisit l'hypothèse $H_0$ et le risque de première espèce acceptable $\alpha$,
2. on choisit une statistique $S$ qui prend des valeurs inhabituelles lorsque $H_0$ est fausse,
3. on calcule $S$ sur la suite observée, puis la p-valeur,
4. on rejette $H_0$ si la p-valeur est inférieure ou égale à $\alpha$.

{% attention %}
Ne pas rejeter $H_0$ ne prouve pas que $H_0$ est vraie : cela signifie seulement que le test n'a pas trouvé d'anomalie. Une suite qui passe un test n'est pas « aléatoire », elle possède seulement la propriété vérifiée par le test.

Réciproquement, un générateur parfait échoue à un test de risque $\alpha$ avec une probabilité $\alpha$ : avec $\alpha = 5\\%$, une suite sur vingt réellement aléatoire est rejetée.
{% endattention %}


Un test statistique permet de vérifier avec un risque calculé que nos données possède une propriété statistique vérifiée par le test, il existe une large variété de tests selon la propriété à tester.

{% attention %}
Dernière recommendation importante : un test va **toujours** donner un résultat. C'est à vous de le choisir avec soin car :

- ils ne testent qu'une seule propriété,
- ils ont (presque) toujours des prérequis sans lesquels ils ne peuvent être utilisés.
{% endattention %}

## Test du $\chi^2$

{% lien %}
[Test du $\chi^2$](https://fr.wikipedia.org/wiki/Test_du_%CF%87%C2%B2)
{% endlien %}

Le test du $\chi^2$ (lettre grecque chi, qui se prononce « ki ») est un test **_général_** d'adéquation : il vérifie qu'une suite finie d'observations suit une loi donnée, quelle qu'elle soit, du moment qu'elle prend un nombre fini de valeurs. C'est le test statistique le plus utilisé. On considère une loi sur $m$ valeurs $e_0, \dots, e_{m-1}$ avec $\Pr[X = e_j] = p_j$, et une suite de $N$ observations $x_0, \dots, x_{N-1}$. On note pour tout $0 \leq j < m$ :

- $O_j$ le nombre d'**_observations_** valant $e_j$,
- $E_j = N \cdot p_j$ le nombre d'observations **_espérées_** valant $e_j$ si les observations sont aléatoires de loi $\Pr[X = e_j] = p_j$.

{% definition "Statistique du khi-deux" %}
La **_statistique du $\chi^2$_** des observations est :

<div>
$$
\chi^2 = \sum_{j=0}^{m-1} \frac{(O_j - E_j)^2}{E_j}
$$
</div>

{% enddefinition %}
{% attention "**Condition d'utilisation**" %}
- les observations doivent être **indépendantes**,
- on considère en pratique que l'approximation est valable lorsque $E_j \geq 5$ pour tout $j$,
- le nombre total d'observations $N = \sum_j O_j$  doit aussi être supérieur à 100.
{% endattention %}

Appliquée à des observations aléatoires, la statistique du $\chi^2$ est une variable aléatoire : sous $H_0$, chaque $O_j$ suit la loi binomiale $\mathcal{B}(N, p_j)$, et la loi du $\chi^2$ ne dépend que des $p_j$ et de $N$. C'est cette loi qui permet de dire si la valeur observée du $\chi^2$ est plausible ou non.

Si les observations suivent la loi, chaque $O_j$ est proche de $E_j$ et le $\chi^2$ est petit ; on peut montrer qu'il vaut en moyenne $m - 1$. Un $\chi^2$ grand indique au contraire que les observations s'écartent de la loi. Le test du $\chi^2$ est donc le suivant :

- hypothèse $H_0$ : les observations sont aléatoires de loi $\Pr[X = e_j] = p_j$,
- statistique : le $\chi^2$, la p-valeur étant la probabilité d'obtenir un $\chi^2$ au moins aussi grand que celui observé.

Calculer exactement la loi de la statistique du $\chi^2$, et donc la p-valeur, est difficile. Mais lorsque $N$ est grand, elle est très proche de la [loi du $\chi^2$ à $m-1$ degrés de liberté](https://fr.wikipedia.org/wiki/Loi_du_%CF%87%C2%B2). C'est une [loi continue](https://fr.wikipedia.org/wiki/Variable_al%C3%A9atoire_%C3%A0_densit%C3%A9) décrite par une fonction continue $f$ (appelée **_densité_**)  telle que $\Pr[a \leq \chi^2 \leq b] = \int_a^b f(x)\\,\mathrm{d}x$, La figure suivante montre la densité de la loi du $\chi^2$ à $k$ degrés de liberté pour $k = 2$, $4$ et $9$ :

{% typst %}
#import "@preview/cetz:0.4.1"
#let gamma-demi(k) = if k == 1 { calc.sqrt(calc.pi) } else if k == 2 { 1.0 } else { (k / 2 - 1) * gamma-demi(k - 2) }
#let densite(k, x) = (if k == 2 { 1.0 } else { calc.pow(x, k / 2 - 1) }) * calc.exp(-x / 2) / (calc.pow(2, k / 2) * gamma-demi(k))
#cetz.canvas({
  import cetz.draw: *
  let (X, Y, xmax) = (0.45, 14, 26)
  let pts(k, a, b) = range(0, 201).map(i => {
    let x = a + (b - a) * i / 200
    (X * x, Y * densite(k, x))
  })
  let seuil = 16.919
  line((X * seuil, 0), ..pts(9, seuil, xmax), (X * xmax, 0), close: true, fill: blue.lighten(70%), stroke: none)
  line((0, 0), (X * xmax + 0.3, 0), mark: (end: ">"))
  line((0, 0), (0, Y * 0.52), mark: (end: ">"))
  for t in range(0, 26, step: 5) {
    line((X * t, 0), (X * t, -0.1))
    content((X * t, -0.35), [#t])
  }
  for (y, l) in ((0.1, "0.1"), (0.2, "0.2"), (0.3, "0.3"), (0.4, "0.4"), (0.5, "0.5")) {
    line((0, Y * y), (-0.1, Y * y))
    content((-0.45, Y * y), [#l])
  }
  line((X * seuil, 0), (X * seuil, Y * densite(9, seuil) + 0.8), stroke: (dash: "dashed"))
  content((X * seuil, Y * densite(9, seuil) + 1.1), [$16.919$])
  content((X * 19.5, Y * 0.006 + 0.35), text(fill: blue.darken(30%))[$alpha = 5%$])
  for (k, c, lx, ly) in ((2, gray.darken(20%), 2.2, 0.36), (4, green.darken(30%), 4.6, 0.2), (9, blue, 9.5, 0.12)) {
    line(..pts(k, 0.0, xmax), stroke: 1.2pt + c)
    content((X * lx, Y * ly), anchor: "south-west", text(fill: c)[$k = #k$])
  }
  content((X * xmax + 0.3, -0.35), [$x$])
})
{% endtypst %}

La p-valeur est donc l'aire sous la courbe à droite du $\chi^2$ observé. Au risque $\alpha$, on rejette $H_0$ lorsque le $\chi^2$ dépasse la valeur dont l'aire à droite vaut $\alpha$ : pour $k = 9$ degrés de liberté et $\alpha = 5\\%$, cette valeur est $16.919$ (aire colorée sur la figure).

La valeur de ces intégrales est connue et donnée par des tables, par exemple celle ci :

{% lien %}
[table du $\chi^2$](https://who.rocq.inria.fr/Jean-Marc.Lasgouttes/ana-donnees/chi-deux.pdf)
{% endlien %}

On la lit comme suit. On choisit : 

- la ligne donne le nombre $n$ de degrés de liberté,
- la colonne est une probabilité $p$.

La case de la matrice correspond à $v$ tel que $\int_0^v f(x)\\,\mathrm{d}x = 1-p$, c'est à dire $\Pr[\chi^2 \geq v] = p$. 

{% retenir %}
Pour un test du $\chi^2$ à $n = m-1$ degré de liberté en ligne et le risque de première espèce $p = \alpha$ en colonne. On obtient la valeur  au-delà de laquelle on rejette $H_0$ au risque $\alpha$.
{% endretenir %}

Par exemple avec 1 degré de liberté (2 choix) et $\alpha = 5\\%$, on rejette $H_0$ si $\chi^2 \geq 3.841$.

{% exercice %}
On a obtenu 42 fois 0 et 58 fois 1 en tirant 100 fois une variable aléatoire de [loi de Bernoulli](../lois-classiques/#bernoulli) de paramètre $p$ inconnu. Peut-on avoir $p = \frac{1}{2}$ ? Utilisez le test du $\chi^2$ et la table.
{% endexercice %}
{% details "solution" %}

On teste l'hypothèse $H_0$ : « les observations sont aléatoires de loi de Bernoulli de paramètre $\frac{1}{2}$ ». Il y a $m = 2$ valeurs et $N = 100$ observations, donc $E_0 = E_1 = 50$ : les conditions d'utilisation du test sont satisfaites. On a $O_0 = 42$ et $O_1 = 58$, d'où :

<div>
$$
\chi^2 = \frac{(42 - 50)^2}{50} + \frac{(58 - 50)^2}{50} = 1.28 + 1.28 = 2.56
$$
</div>

Le test a $m - 1 = 1$ degré de liberté. Sur la première ligne de la table, $2.56$ est compris entre $1.642$ (colonne $p = 0.20$) et $2.706$ (colonne $p = 0.10$) : la p-valeur est comprise entre $0.10$ et $0.20$. On ne rejette donc pas $p = \frac{1}{2}$, ni au risque $5\\%$, ni même au risque $10\\%$.

{% enddetails %}


On peut utiliser la bibliothèque [scipy](https://scipy.org/) et sa fonction [`scipy.stats.chisquare`{.language-}](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.chisquare.html) qui calcule le $\chi^2$ et la p-valeur. Elle prend deux listes de même longueur $m$ :

- la liste $O = [O_0, \dots, O\_{m-1}]$ des nombres d'observations de chaque valeur,
- la liste $E = [E_0, \dots, E\_{m-1}]$ des nombres d'observations espérés, dans le même ordre,

et rend la statistique du $\chi^2$ (`statistic`{.language-}) et la p-valeur (`pvalue`{.language-}) calculée avec la loi du $\chi^2$ à $m - 1$ degrés de liberté.

Pour l'exercice précédent, on a obtenu 42 fois 0 et 58 fois 1 sur 100 tirages, et on en espère 50 de chaque si $p = \frac{1}{2}$ :

```python
import scipy.stats

O = [42, 58]
E = [50, 50]
print(scipy.stats.chisquare(O, E))
```

On retrouve $\chi^2 = 2.56$, et la p-valeur vaut environ $0.11$ : elle est bien comprise entre $0.10$ et $0.20$, comme on l'avait lu dans la table.


{% exercice %}
Vérifiez avec le test du $\chi^2$ que la fonction `random.randint`{.language-} de python génère des entiers uniformes :

1. tirez 1000 entiers entre 0 et 9 (inclus) avec `random.randint(0, 9)`{.language-},
2. comptez le nombre d'apparitions de chaque valeur,
3. calculez le $\chi^2$ et la p-valeur avec `scipy.stats.chisquare`{.language-},
4. retrouvez l'encadrement de la p-valeur avec la [table du $\chi^2$](https://who.rocq.inria.fr/Jean-Marc.Lasgouttes/ana-donnees/chi-deux.pdf).

Rejetez-vous l'uniformité au risque $5\\%$ ?
{% endexercice %}
{% details "solution" %}

Si la loi est uniforme, on devrait obtenir $1000 / 10 = 100$ fois chaque valeur :

```python
import random
import scipy.stats

X = [random.randint(0, 9) for i in range(1000)]

E = [100] * 10

O = [0] * 10
for x in X:
    O[x] += 1

print(O)  # [111, 103, 103, 101, 87, 77, 110, 97, 115, 96]
print(scipy.stats.chisquare(O, E))  # statistic=11.88, pvalue=0.22015919911793527
```

On obtient ici (vous obtiendrez des valeurs un peu différentes puisque les nombres sont tirés aléatoirement) un $\chi^2$ de $11.88$, proche de sa moyenne $m - 1 = 9$, et une p-valeur de $0.22$. Celle-ci est supérieure à $5\\%$ : on ne rejette donc pas l'hypothèse que `random.randint`{.language-} génère des entiers uniformes.

Avec la table, à la ligne $m - 1 = 9$, la valeur $11.88$ est comprise entre $10.656$ (colonne $p = 0.30$) et $12.242$ (colonne $p = 0.20$) : la p-valeur est comprise entre $0.20$ et $0.30$, et $11.88$ est bien inférieur au seuil $16.919$ de la colonne $p = 0.05$.

{% enddetails %}


## Teste d'indépendance

> TBD intro.

Le test du $\chi^2$ permet aussi de tester l'indépendance des éléments successifs d'une suite. Pour une suite de bits, on la découpe en $\frac{n}{2}$ paires disjointes de bits consécutifs. Si les bits sont aléatoires uniformes, chacune des 4 paires $00$, $01$, $10$ et $11$ apparaît avec probabilité $\frac{1}{4}$, et on effectue un test du $\chi^2$ sur ces 4 valeurs. Plus généralement, on peut découper la suite en blocs de $k$ bits et tester l'uniformité des $2^k$ blocs possibles.

La suite $0101 \dots 01$, qui contient autant de 0 que de 1 et passe donc parfaitement le test du $\chi^2$ sur les bits, échoue de façon spectaculaire à ce test : toutes ses paires valent $01$, d'où $O = (0, \frac{n}{2}, 0, 0)$ et un $\chi^2$ égal à $\frac{3n}{2}$, très loin de sa moyenne de 3.

> TBD ajouter <https://fr.wikipedia.org/wiki/Test_du_%CF%87%C2%B2#Test_du_%CF%872_de_Pearson> coefficient V de cramer

## Test des écarts

Le test des écarts (_gap test_ en anglais) vérifie que les apparitions d'une valeur sont bien réparties dans la suite, et pas seulement en nombre.

On considère une suite d'entiers de $[0 .. m[$ et un ensemble $A \subseteq [0 .. m[$ de valeurs, de probabilité $p \coloneqq \frac{|A|}{m}$ pour des entiers uniformes. L'**_écart_** entre deux apparitions consécutives de valeurs de $A$ est le nombre de valeurs hors de $A$ qui les séparent. Par exemple, pour $A = \\{0\\}$, la suite $0, 3, 5, 0, 0, 7, 0$ a pour écarts $2$, $0$ et $1$.

Sous l'hypothèse $H_0$ que la suite est aléatoire uniforme, chaque valeur est dans $A$ avec probabilité $p$, indépendamment des autres. Après une apparition d'une valeur de $A$, le rang de la prochaine apparition suit donc une [loi géométrique](../lois-classiques/#géométrique) $\mathcal{G}(p)$ et l'écart, qui vaut ce rang moins 1, vérifie pour tout entier $r \geq 0$ :

<div>
$$
\Pr[\text{écart} = r] = (1-p)^r \cdot p \quad \text{et} \quad \Pr[\text{écart} \geq r] = (1-p)^r
$$
</div>

La loi géométrique étant sans mémoire, les écarts successifs sont de plus indépendants. On choisit alors un entier $t$, on compte les écarts valant $0, 1, \dots, t-1$ et ceux valant au moins $t$, et on effectue un test du $\chi^2$ sur ces $t + 1$ classes, de probabilités respectives $p, (1-p) p, \dots, (1-p)^{t-1} p$ et $(1-p)^t$.

Par exemple, la suite $0, 1, 2, \dots, 9, 0, 1, 2, \dots, 9, \dots$ passe parfaitement le test du $\chi^2$ sur les fréquences des chiffres, puisque chaque chiffre apparaît exactement le même nombre de fois. Mais pour $A = \\{0\\}$, tous ses écarts valent 9 alors qu'un écart vaut 9 avec une probabilité $0.9^9 \cdot 0.1 \simeq 0.039$ : le test des écarts la rejette nettement.

{% exercice %}
Écrivez une fonction python `écarts(X, A)`{.language-} qui rend la liste des écarts de la liste d'entiers `X`{.language-} pour l'ensemble de valeurs `A`{.language-}, puis effectuez le test des écarts sur 10000 chiffres générés avec `random.randint(0, 9)`{.language-}, pour $A = \\{0\\}$ et $t = 20$.
{% endexercice %}
{% details "solution" %}

```python
import random
import scipy.stats


def écarts(X, A):
    résultat = []
    courant = None  # pas encore vu de valeur de A
    for x in X:
        if x in A:
            if courant is not None:
                résultat.append(courant)
            courant = 0
        elif courant is not None:
            courant += 1
    return résultat


X = [random.randint(0, 9) for i in range(10000)]
p = 1 / 10
t = 20

E = écarts(X, {0})
O = [0] * (t + 1)
for e in E:
    O[min(e, t)] += 1

probas = [(1 - p) ** r * p for r in range(t)] + [(1 - p) ** t]
print(scipy.stats.chisquare(O, [len(E) * q for q in probas]))
```

{% enddetails %}


## Tests pour des données binaires

> TBD données binaires
> 
Le test du $\chi^2$ est générique : il ne connaît de la loi que les probabilités $p_j$, et ne tient compte ni de la nature des valeurs ni de la façon dont $H_0$ pourrait être fausse. Lorsque l'on a une loi spécifique en vue, on peut souvent faire mieux :

- calculer la p-valeur **_exactement_**, au lieu d'utiliser une approximation valable seulement pour un grand nombre d'observations,
- obtenir des **_seuils explicites_** à l'aide d'inégalités de concentration,
- choisir une statistique adaptée à l'écart que l'on cherche à détecter, et augmenter ainsi la **_puissance_** du test.

C'est le cas des suites de bits, pour lesquelles les statistiques naturelles suivent une loi binomiale.

### Test de fréquence

Le test de fréquence vérifie qu'une suite de $n$ bits contient à peu près autant de 0 que de 1. Il est souvent appelé test **_monobit_**.

On teste l'hypothèse $H_0$ : « les bits sont aléatoires uniformes ». Si $X$ est le nombre de 1 parmi les $n$ bits, alors $X \sim \mathcal{B}(n, \frac{1}{2})$ sous $H_0$ et la statistique est l'écart $|X - \frac{n}{2}|$ au nombre de 1 attendu. Si l'on observe $s$ comme écart, la p-valeur vaut :

<div>
$$
\Pr\left[\left|X - \frac{n}{2}\right| \geq s\right] = \frac{1}{2^n} \cdot \sum_{k \,:\, |k - \frac{n}{2}| \geq s} \binom{n}{k}
$$
</div>

Cette somme se calcule facilement par ordinateur. L'[inégalité de Chernoff](../probabilités/#chernoff) donne de plus un seuil explicite :

{% proposition %}
Si $X \sim \mathcal{B}(n, \frac{1}{2})$, alors pour tout $s > 0$ :

<div>
$$
\Pr\left[\left|X - \frac{n}{2}\right| \geq s\right] \leq 2e^{-\frac{2s^2}{n}}
$$
</div>

Rejeter $H_0$ lorsque $|X - \frac{n}{2}| \geq \sqrt{\frac{n}{2} \ln\left(\frac{2}{\alpha}\right)}$ donne donc un test de risque de première espèce au plus $\alpha$.
{% endproposition %}
{% details "preuve", "open" %}

L'inégalité de Chernoff pour des bits uniformes donne $\Pr[X \geq \frac{n}{2} + s] \leq e^{-\frac{2s^2}{n}}$. Comme $n - X$ compte le nombre de 0, il suit aussi une loi $\mathcal{B}(n, \frac{1}{2})$ et on a de même $\Pr[X \leq \frac{n}{2} - s] = \Pr[n - X \geq \frac{n}{2} + s] \leq e^{-\frac{2s^2}{n}}$. On conclut en sommant les deux probabilités.

Enfin, $2e^{-\frac{2s^2}{n}} \leq \alpha$ si et seulement si $s^2 \geq \frac{n}{2}\ln\left(\frac{2}{\alpha}\right)$.

{% enddetails %}

Par exemple, pour $n = 1000$ bits et $\alpha = 5\\%$, le seuil vaut $\sqrt{500 \ln(40)} \simeq 42.9$ : on rejette $H_0$ si l'on obtient au plus 457 ou au moins 543 fois 1. Si l'on obtient 550 fois 1, la p-valeur exacte vaut environ $0.0017$ (et la borne de Chernoff $2e^{-5} \simeq 0.013$) : on rejette l'hypothèse que les bits sont uniformes.

{% info %}
La borne de Chernoff est prudente : le seuil exact au risque $5\\%$, calculé avec la loi binomiale, est un écart de 32 et non de 43. Un test construit avec Chernoff a donc un risque de première espèce plus petit que $\alpha$, mais un risque de seconde espèce plus grand.
{% endinfo %}

{% exercice %}
Écrivez une fonction python `monobit(bits)`{.language-} qui rend la p-valeur exacte du test de fréquence pour une liste de bits, et testez-la sur des bits générés avec `random.randint(0, 1)`{.language-}.
{% endexercice %}
{% details "solution" %}

```python
from math import comb

def monobit(bits):
    n = len(bits)
    s = abs(sum(bits) - n / 2)
    return sum(comb(n, k) for k in range(n + 1) if abs(k - n / 2) >= s) / 2**n
```

{% enddetails %}

Le test de fréquence est un test du $\chi^2$ sur $m = 2$ valeurs. On a $O_1 = X$, $O_0 = n - X$ et $E_0 = E_1 = \frac{n}{2}$, donc :

<div>
$$
\chi^2 = \frac{(X - \frac{n}{2})^2}{\frac{n}{2}} + \frac{(n - X - \frac{n}{2})^2}{\frac{n}{2}} = \frac{4}{n} \cdot \left(X - \frac{n}{2}\right)^2
$$
</div>

Le $\chi^2$ est une fonction croissante de l'écart $|X - \frac{n}{2}|$ : les deux tests rejettent exactement les mêmes suites et ont donc la même puissance. Mais la loi binomiale donne la p-valeur exacte, alors que la loi du $\chi^2$ à 1 degré de liberté n'en donne qu'une approximation, mauvaise lorsque $n$ est petit :

| $n$ | nombre de 1 | $\chi^2$ | p-valeur exacte | p-valeur du $\chi^2$ |
|:---:|:---:|:---:|:---:|:---:|
| 10 | 9 | 6.4 | 0.021 | 0.011 |
| 20 | 15 | 5 | 0.041 | 0.025 |
| 30 | 21 | 4.8 | 0.043 | 0.028 |
| 50 | 33 | 5.12 | 0.033 | 0.024 |
| 100 | 60 | 4 | 0.057 | 0.046 |
| 200 | 114 | 3.92 | 0.056 | 0.048 |
| 1000 | 532 | 4.1 | 0.046 | 0.043 |
| 1000 | 550 | 10 | 0.0017 | 0.0016 |

Pour $n = 10$, on a pourtant $E_0 = E_1 = 5$ : la condition $E_j \geq 5$ ne suffit pas, et il faut de l'ordre de 100 bits pour que l'approximation devienne correcte.

La loi binomiale permet aussi de gagner en puissance lorsque l'on sait comment $H_0$ peut être fausse. Si l'on cherche à détecter un générateur qui produit trop de 1, on ne rejette $H_0$ que pour les grandes valeurs de $X$ : pour $n = 1000$ et $\alpha = 5\\%$, on rejette alors dès 527 fois 1, au lieu de 532 pour le test qui rejette aussi les petites valeurs. Ce test est plus puissant contre un excès de 1, ce que le $\chi^2$, qui élève l'écart au carré, ne permet pas.

Le test de fréquence ne voit que le nombre de 1 : les suites $0101 \dots 01$ et $00 \dots 0 11 \dots 1$ le passent parfaitement alors qu'elles n'ont rien d'aléatoire. Il faut donc d'autres tests, qui regardent d'autres propriétés.

### Test des séquences

Le test des séquences (_runs test_ en anglais) regarde la façon dont les 0 et les 1 se succèdent.

{% definition "Séquence" %}
Une **_séquence_** d'une suite de bits est un bloc maximal de bits consécutifs identiques.
{% enddefinition %}

Par exemple, la suite $0011101$ contient 4 séquences : $00$, $111$, $0$ et $1$. Une suite de $n$ bits contient entre 1 séquence (si tous ses bits sont égaux) et $n$ séquences (si ses bits alternent). Le nombre de séquences augmente de 1 à chaque fois que deux bits consécutifs sont différents :

{% proposition %}
Si $b_0, \dots, b_{n-1}$ sont des bits aléatoires uniformes et $R$ leur nombre de séquences, alors $R - 1 \sim \mathcal{B}(n-1, \frac{1}{2})$.
{% endproposition %}
{% details "preuve", "open" %}

Pour $1 \leq i < n$, notons $d_i \coloneqq b_i \oplus b_{i-1}$, qui vaut 1 si et seulement si les bits $b_{i-1}$ et $b_i$ sont différents. On a $R - 1 = \sum_{i=1}^{n-1} d_i$.

L'application qui associe $(b_0, d_1, \dots, d_{n-1})$ à $(b_0, \dots, b_{n-1})$ est une bijection de $\\{0, 1\\}^n$ dans lui-même, de réciproque $b_i = b_0 \oplus d_1 \oplus \dots \oplus d_i$. Comme les $b_i$ sont aléatoires uniformes, chacune des $2^n$ suites $(b_0, \dots, b_{n-1})$ a la probabilité $\frac{1}{2^n}$, donc chacune des $2^n$ suites $(b_0, d_1, \dots, d_{n-1})$ aussi : les $d_i$ sont des bits mutuellement indépendants et uniformes, et $R - 1$ est la somme de $n - 1$ variables de Bernoulli de paramètre $\frac{1}{2}$ mutuellement indépendantes.

{% enddetails %}

Le test des séquences est donc un test de fréquence sur les $d_i$ : le nombre de séquences vaut en moyenne $\frac{n+1}{2}$ et la p-valeur se calcule exactement avec la loi binomiale. Les suites $0101 \dots 01$ et $00 \dots 0 11 \dots 1$ ont respectivement $n$ et $2$ séquences et sont nettement rejetées.

Ce test détecte en particulier les suites générées par des humains, qui alternent trop souvent les 0 et les 1. Pour une suite de $n = 100$ bits ayant 70 séquences (au lieu de 50.5 en moyenne), la p-valeur vaut environ $0.0001$ : on rejette l'hypothèse que la suite est aléatoire.

Une variante utilise la longueur de la plus longue séquence. Une séquence d'au moins $k$ bits identiques commençant à une position donnée apparaît avec probabilité $\frac{2}{2^k}$, donc la plus longue séquence d'une suite de $n$ bits aléatoires uniformes a une longueur au moins $k$ avec une probabilité au plus $\frac{n - k + 1}{2^{k-1}}$, et dépasse donc rarement $\log_2(n)$ de beaucoup. Mais elle en est proche : pour $n = 100$, il y a une séquence d'au moins 5 bits identiques avec une probabilité d'environ $0.97$, et d'au moins 7 bits identiques avec une probabilité d'environ $0.54$.

{% info %}
C'est une expérience classique : on demande à une moitié de la classe de lancer 100 fois une pièce et de noter les résultats, et à l'autre moitié d'inventer une suite de 100 lancers. Les suites inventées se reconnaissent presque toujours car elles ne contiennent pas de séquence d'au moins 6 résultats identiques.

Cette expérience, due à Pál Révész, est décrite dans M. F. Schilling, _The longest run of heads_, The College Mathematics Journal, 21(3), 1990, qui étudie aussi la loi de la plus longue séquence.
{% endinfo %}

## Batteries de tests

Chaque test ne vérifie qu'une propriété. Pour évaluer un générateur, on lui fait donc passer une **_batterie_** de nombreux tests différents :

- [Diehard](https://en.wikipedia.org/wiki/Diehard_tests) (George Marsaglia, 1995) et sa version étendue [Dieharder](https://webhome.phy.duke.edu/~rgb/General/dieharder.php),
- [TestU01](https://en.wikipedia.org/wiki/TestU01) (Pierre L'Écuyer et Richard Simard, 2007) et ses batteries _SmallCrush_, _Crush_ et _BigCrush_, qui est la référence actuelle pour les générateurs destinés à la simulation,
- la suite de tests du [NIST SP 800-22](https://csrc.nist.gov/pubs/sp/800/22/r1/upd1/final), destinée aux générateurs utilisés en cryptographie, qui commence par le test de fréquence.

Avec de nombreux tests, il faut interpréter les résultats avec soin. Avec 100 tests au risque $5\\%$, un générateur parfait en échoue en moyenne 5 (par linéarité de l'espérance). On ne rejette donc pas un générateur pour un échec isolé, mais lorsqu'il échoue de façon répétée et nette aux mêmes tests, avec des p-valeurs extrêmement petites.

{% attention %}
Réussir tous les tests ne rend pas un générateur sûr pour la cryptographie. Le [Mersenne Twister](https://fr.wikipedia.org/wiki/Mersenne_Twister), utilisé par défaut par le module `random`{.language-} de python, passe la grande majorité des tests statistiques, mais son état interne se reconstruit à partir de 624 valeurs consécutives : toutes les valeurs suivantes sont alors prévisibles. Les tests statistiques vérifient qu'une suite _ressemble_ à une suite aléatoire, pas qu'elle est _imprévisible_.
{% endattention %}
