---
layout: layout/post.njk

title: Lois de probabilités classiques

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

{% prerequis %}

- [Probabilités discrètes](../probabilités/)

{% endprerequis %}

Certaines lois de probabilités reviennent sans cesse en informatique. Elles se construisent toutes à partir de la plus simple d'entre elles, la loi d'un bit aléatoire :

- la loi de **Bernoulli** décrit un bit aléatoire,
- la loi **binomiale** compte le nombre de 1 parmi $n$ bits aléatoires indépendants,
- la loi **géométrique** donne le rang du premier 1 d'une suite de bits aléatoires indépendants,
- la loi de **Poisson** est la limite de la loi binomiale lorsque l'on a beaucoup de bits, chacun valant 1 rarement.

Comme l'univers $\Omega$ sous-jacent à une variable aléatoire est le plus souvent inconnu, on ne s'intéresse pas à la façon dont une variable aléatoire est construite mais uniquement à la répartition de ses valeurs :

{% definition "Loi d'une variable aléatoire" %}
La **_loi_** d'une variable aléatoire discrète $X$ est la fonction qui associe à chaque valeur $x$ de $X$ sa probabilité $\Pr[X = x]$.

Si $\mathcal{L}$ est une loi, on dit que $X$ **_suit la loi_** $\mathcal{L}$, et on note $X \sim \mathcal{L}$, si la loi de $X$ est $\mathcal{L}$.
{% enddefinition %}

Deux variables aléatoires peuvent avoir la même loi sans être égales. Par exemple si $X$ est un bit aléatoire uniforme, les variables aléatoires $X$ et $1 - X$ ont la même loi ($\Pr[X = 0] = \Pr[1 - X = 0] = \frac{1}{2}$ et $\Pr[X = 1] = \Pr[1 - X = 1] = \frac{1}{2}$) alors qu'elles ne sont jamais égales.

Toutes les quantités que nous avons définies à partir des $\Pr[X = x]$, comme l'[espérance](../probabilités/#espérance), ne dépendent que de la loi de $X$ : deux variables aléatoires de même loi ont même espérance.

## <span id="bernoulli"></span>Loi de Bernoulli

{% definition "Loi de Bernoulli" %}
Une variable aléatoire $X$ suit une **_loi de Bernoulli_** de paramètre $p \in [0, 1]$, notée $X \sim \mathcal{B}(p)$, si elle est à valeurs dans $\\{0, 1\\}$ avec :

<div>
$$
\begin{cases}
\Pr[X = 1] = p\\
\Pr[X = 0] = 1 - p
\end{cases}
$$
</div>

{% enddefinition %}

On appelle souvent **_succès_** l'évènement $X = 1$ et **_échec_** l'évènement $X = 0$. Un générateur de bits aléatoires uniformes suit une loi $\mathcal{B}(\frac{1}{2})$ et, plus généralement, l'[indicatrice](../probabilités/#indicatrice) $\mathbb{1}\_A$ d'un évènement $A$ de probabilité $p$ suit une loi $\mathcal{B}(p)$.

{% proposition %}
Si $X \sim \mathcal{B}(p)$, alors $\mathbb{E}[X] = p$.
{% endproposition %}
{% details "preuve", "open" %}
$\mathbb{E}[X] = 0 \cdot (1 - p) + 1 \cdot p = p$.
{% enddetails %}

La loi de Bernoulli modélise toute expérience aléatoire n'ayant que deux issues, un succès ou un échec :

- **lancer de dé** : on lance un dé équilibré et on regarde si l'on obtient un 6. L'indicatrice de l'évènement « obtenir un 6 » suit une loi $\mathcal{B}(\frac{1}{6})$,
- **transmission d'un bit** : on envoie un bit sur un canal qui l'inverse avec une probabilité $p$. L'indicatrice de l'évènement « le bit reçu est erroné » suit une loi $\mathcal{B}(p)$,
- **algorithme probabiliste** : on exécute un algorithme qui répond correctement avec une probabilité $p$. L'indicatrice de l'évènement « la réponse est correcte » suit une loi $\mathcal{B}(p)$.

Les lois suivantes s'obtiennent en répétant de façon indépendante ces expériences.

## <span id="binomiale"></span>Loi binomiale

{% definition "Loi binomiale" %}
Une variable aléatoire $X$ suit une **_loi binomiale_** de paramètres $n \in \mathbb{N}$ et $p \in [0, 1]$, notée $X \sim \mathcal{B}(n, p)$, si elle a la même loi que le nombre de succès parmi $n$ variables de Bernoulli de paramètre $p$ mutuellement indépendantes, c'est-à-dire que $X$ a la même loi que $\sum_{i=1}^n X_i$ avec $X_1, \dots, X_n$ mutuellement indépendantes et $X_i \sim \mathcal{B}(p)$.
{% enddefinition %}

Par exemple, le nombre de 1 parmi $n$ bits aléatoires uniformes suit une loi $\mathcal{B}(n, \frac{1}{2})$.

{% proposition %}
Si $X \sim \mathcal{B}(n, p)$, alors pour tout $0 \leq k \leq n$ :

<div>
$$
\Pr[X = k] = \binom{n}{k} \cdot p^k \cdot (1-p)^{n-k}
$$
</div>

et $\mathbb{E}[X] = n \cdot p$.
{% endproposition %}
{% details "preuve", "open" %}

Soit $X = \sum_i X_i$ avec $X_1, \dots, X_n$ mutuellement indépendantes de loi $\mathcal{B}(p)$. Pour une suite de bits $b_1 \dots b_n$ comportant exactement $k$ fois 1, l'indépendance donne :

<div>
$$
\Pr[X_1 = b_1, \dots, X_n = b_n] = \prod_{i=1}^n \Pr[X_i = b_i] = p^k \cdot (1-p)^{n-k}
$$
</div>

L'évènement $X = k$ est la réunion disjointe de ces évènements pour les $\binom{n}{k}$ suites de $n$ bits comportant exactement $k$ fois 1, ce qui donne la première égalité.

Pour l'espérance, inutile d'utiliser la formule précédente : la [linéarité de l'espérance](../probabilités/#linéarité-espérance) donne directement $\mathbb{E}[X] = \sum_{i=1}^n \mathbb{E}[X_i] = n \cdot p$.

{% enddetails %}

{% info %}
Le calcul de l'espérance montre toute la puissance de la linéarité de l'espérance : il n'est pas nécessaire de connaître la loi d'une variable aléatoire pour calculer son espérance si on peut l'écrire comme une somme de variables plus simples. Notez que la linéarité ne nécessite même pas l'indépendance des $X_i$.
{% endinfo %}

La loi binomiale apparaît dès que l'on compte les succès parmi un nombre fixé d'essais indépendants ayant tous la même probabilité de succès :

- **erreurs de transmission** : on envoie un message de $n$ bits sur un canal qui inverse chaque bit indépendamment avec une probabilité $p$. Le nombre $X$ de bits erronés suit une loi $\mathcal{B}(n, p)$ et un code capable de corriger $t$ erreurs échoue avec probabilité $\Pr[X > t]$,
- **algorithme probabiliste répété** : on exécute $n$ fois, indépendamment, un algorithme qui répond correctement avec une probabilité $p > \frac{1}{2}$. Le nombre de bonnes réponses suit une loi $\mathcal{B}(n, p)$ et on se trompe en prenant la réponse majoritaire si ce nombre est inférieur ou égal à $\frac{n}{2}$, ce qui arrive avec une probabilité exponentiellement petite en $n$ d'après l'[inégalité de Chernoff](../probabilités/#chernoff),
- **QCM** : on répond à un QCM de $n$ questions. Si chaque réponse est juste avec probabilité $p$, indépendamment des autres, le nombre de bonnes réponses suit une loi $\mathcal{B}(n, p)$. Avec $n = 20$ : on a la moyenne si l'on a au moins 10 bonnes réponses. Si $X \sim \mathcal{B}(20, p)$ est le nombre de bonnes réponses, la probabilité d'avoir la moyenne vaut : $\Pr[X \geq 10] = \sum_{k=10}^{20} \binom{20}{k} \cdot p^k \cdot (1-p)^{20-k}$. Si l'on n'a pas révisé, on répond au hasard et la probabilité $p$ vaut l'inverse du nombre de choix par question. Pour un QCM à 3 choix avec une seule réponse juste par question, la probabilité d'avoir au moins 10 réponses justes en répondant au hasard vaut ainsi $\Pr[X \geq 10] \simeq 0.092$. C'est pourquoi on met des points négatifs pour chaque réponse fausse, $-\frac{1}{2}$ ici, de sorte qu'un élève répondant au hasard ait une note nulle en moyenne.

## <span id="géométrique"></span>Loi géométrique

On répète des épreuves de Bernoulli de paramètre $p > 0$ mutuellement indépendantes jusqu'à obtenir un succès, et on s'intéresse au nombre d'épreuves effectuées.

{% definition "Loi géométrique" %}
Une variable aléatoire $X$ suit une **_loi géométrique_** de paramètre $p \in ]0, 1]$, notée $X \sim \mathcal{G}(p)$, si elle a la même loi que le rang du premier succès dans une suite d'épreuves de Bernoulli de paramètre $p$ mutuellement indépendantes.
{% enddefinition %}

C'est la loi du nombre d'itérations d'un algorithme qui recommence un tirage aléatoire jusqu'à obtenir un résultat valide, lorsque chaque tirage est valide avec probabilité $p$.

{% proposition %}
Si $X \sim \mathcal{G}(p)$, alors pour tout entier $k \geq 1$ :

<div>
$$
\begin{cases}
\Pr[X > k] = (1-p)^k\\
\Pr[X = k] = (1-p)^{k-1} \cdot p
\end{cases}
$$
</div>

et $\mathbb{E}[X] = \frac{1}{p}$.
{% endproposition %}
{% details "preuve", "open" %}

L'évènement $X > k$ signifie que les $k$ premières épreuves sont des échecs, ce qui arrive avec probabilité $(1-p)^k$ par indépendance. L'évènement $X = k$ signifie que les $k-1$ premières épreuves sont des échecs et la $k$-ième un succès, ce qui arrive avec probabilité $(1-p)^{k-1} \cdot p$.

Comme $X$ est à valeurs entières, on peut [calculer son espérance](../probabilités/#espérance-N) avec les $\Pr[X \geq k] = \Pr[X > k-1]$ :

<div>
$$
\mathbb{E}[X] = \sum_{k \geq 1} \Pr[X \geq k] = \sum_{k \geq 1} (1-p)^{k-1} = \sum_{k \geq 0} (1-p)^{k} = \frac{1}{1 - (1-p)} = \frac{1}{p}
$$
</div>

{% enddetails %}

Un algorithme qui recommence jusqu'à obtenir un tirage valide effectue donc en moyenne $\frac{1}{p}$ tirages, et la probabilité qu'il en effectue plus de $k$ décroît exponentiellement vite avec $k$.

La loi géométrique est **_sans mémoire_** : savoir que l'on a déjà subi $m$ échecs ne change rien à la suite.

{% proposition %}
Si $X \sim \mathcal{G}(p)$, alors pour tous entiers $k, m \geq 0$ :

<div>
$$
\Pr[X > m + k \,\vert\, X > m] = \Pr[X > k]
$$
</div>

{% endproposition %}
{% details "preuve", "open" %}

Comme l'évènement $X > m + k$ est inclus dans l'évènement $X > m$ :

<div>
$$
\Pr[X > m + k \,\vert\, X > m] = \frac{\Pr[X > m + k]}{\Pr[X > m]} = \frac{(1-p)^{m+k}}{(1-p)^m} = (1-p)^k = \Pr[X > k]
$$
</div>

{% enddetails %}

La loi géométrique apparaît dès que l'on répète une même expérience, de façon indépendante, jusqu'au premier succès :

- **lancer de dé** : le nombre de lancers nécessaires pour obtenir un 6 suit une loi $\mathcal{G}(\frac{1}{6})$. Il faut en moyenne 6 lancers et la probabilité de ne pas avoir obtenu de 6 après 12 lancers vaut $(\frac{5}{6})^{12} \simeq 0.11$. La loi étant sans mémoire, un joueur qui n'a pas obtenu de 6 lors des 10 premiers lancers devra encore lancer le dé 6 fois en moyenne : le 6 n'est jamais « en retard »,
- **recherche au hasard** : on cherche un mot de passe parmi $N$ possibles en essayant à chaque fois un mot de passe tiré uniformément (on peut donc essayer plusieurs fois le même). Le nombre d'essais suit une loi $\mathcal{G}(\frac{1}{N})$ et vaut $N$ en moyenne,
- **collectionneur de vignettes** : un album contient $N$ vignettes différentes et chaque paquet acheté contient une vignette uniformément choisie. Lorsque l'on possède déjà $i$ vignettes différentes, le nombre de paquets à acheter pour en obtenir une nouvelle suit une loi $\mathcal{G}(\frac{N - i}{N})$, d'espérance $\frac{N}{N - i}$. Le nombre total de paquets à acheter pour compléter l'album est la somme de ces $N$ variables et, par [linéarité de l'espérance](../probabilités/#linéarité-espérance), vaut en moyenne : $\sum_{i=0}^{N-1} \frac{N}{N - i} = N \cdot \sum_{j=1}^{N} \frac{1}{j} \simeq N \cdot \ln(N)$. Pour un album de $N = 100$ vignettes, il faut donc acheter en moyenne environ 519 paquets.

## <span id="poisson"></span>Loi de Poisson

On considère un très grand nombre $n$ d'épreuves de Bernoulli indépendantes, chacune ayant une très faible probabilité de succès, de telle sorte que le nombre moyen de succès $\lambda \coloneqq n \cdot p$ reste constant. Le nombre de succès suit une loi $\mathcal{B}(n, \frac{\lambda}{n})$ qui tend vers la loi suivante lorsque $n$ tend vers l'infini :

{% definition "Loi de Poisson" %}
Une variable aléatoire $X$ suit une **_loi de Poisson_** de paramètre $\lambda > 0$, notée $X \sim \mathcal{P}(\lambda)$, si elle est à valeurs dans $\mathbb{N}$ avec, pour tout entier $k \geq 0$ :

<div>
$$
\Pr[X = k] = e^{-\lambda} \cdot \frac{\lambda^k}{k!}
$$
</div>

{% enddefinition %}

C'est bien une loi de probabilité puisque ces probabilités sont positives et que leur somme vaut $e^{-\lambda} \cdot \sum_{k \geq 0} \frac{\lambda^k}{k!} = e^{-\lambda} \cdot e^{\lambda} = 1$.

{% proposition %}
Soit $\lambda > 0$ et, pour $n > \lambda$, $X_n \sim \mathcal{B}(n, \frac{\lambda}{n})$. Pour tout entier $k \geq 0$ :

<div>
$$
\lim_{n \to +\infty} \Pr[X_n = k] = e^{-\lambda} \cdot \frac{\lambda^k}{k!}
$$
</div>

{% endproposition %}
{% details "preuve", "open" %}

Pour $n \geq k$, on a :

<div>
$$
\Pr[X_n = k] = \binom{n}{k} \cdot \left(\frac{\lambda}{n}\right)^k \cdot \left(1 - \frac{\lambda}{n}\right)^{n-k} = \frac{n \cdot (n-1) \cdots (n-k+1)}{n^k} \cdot \frac{\lambda^k}{k!} \cdot \left(1 - \frac{\lambda}{n}\right)^{n} \cdot \left(1 - \frac{\lambda}{n}\right)^{-k}
$$
</div>

Lorsque $n$ tend vers l'infini, $k$ étant fixé :

- $\frac{n \cdot (n-1) \cdots (n-k+1)}{n^k} = \prod_{j=0}^{k-1}\left(1 - \frac{j}{n}\right)$ tend vers 1,
- $\left(1 - \frac{\lambda}{n}\right)^{-k}$ tend vers 1,
- $\left(1 - \frac{\lambda}{n}\right)^{n} = e^{n \ln(1 - \frac{\lambda}{n})}$ tend vers $e^{-\lambda}$ puisque $n \ln(1 - \frac{\lambda}{n}) \sim n \cdot (-\frac{\lambda}{n}) = -\lambda$.

{% enddetails %}

{% proposition %}
Si $X \sim \mathcal{P}(\lambda)$, alors $\mathbb{E}[X] = \lambda$.
{% endproposition %}
{% details "preuve", "open" %}

<div>
$$
\mathbb{E}[X] = \sum_{k \geq 0} k \cdot e^{-\lambda} \cdot \frac{\lambda^k}{k!} = \lambda \cdot e^{-\lambda} \cdot \sum_{k \geq 1} \frac{\lambda^{k-1}}{(k-1)!} = \lambda \cdot e^{-\lambda} \cdot e^{\lambda} = \lambda
$$
</div>

{% enddetails %}

La loi de Poisson apparaît dès que l'on compte les occurrences d'un évènement rare parmi un très grand nombre de possibilités indépendantes. Elle sert en particulier à modéliser le **_nombre d'occurrences d'un évènement par unité de temps_**, lorsque ces occurrences sont indépendantes les unes des autres et arrivent en moyenne $\lambda$ fois par unité de temps : on découpe l'unité de temps en $n$ petits intervalles, pendant chacun d'eux l'évènement se produit (au plus une fois) avec la faible probabilité $\frac{\lambda}{n}$, et on retrouve la proposition précédente lorsque $n$ tend vers l'infini :

- **standard téléphonique** : un standard reçoit en moyenne 10 appels par heure. Le nombre $X$ d'appels reçus en une heure suit une loi $\mathcal{P}(10)$ et la probabilité de recevoir au moins 15 appels en une heure vaut $\Pr[X \geq 15] = 1 - \sum_{k=0}^{14} e^{-10} \cdot \frac{10^k}{k!} \simeq 0.083$ : cela arrive environ une heure sur douze, ce qui permet de dimensionner le nombre d'opérateurs,
- **serveur web** : un serveur reçoit en moyenne 100 requêtes par seconde et peut en traiter 120. Le nombre de requêtes reçues en une seconde suit une loi $\mathcal{P}(100)$ et le serveur est saturé avec une probabilité d'environ $0.023$, c'est-à-dire plus d'une seconde par minute,
- **radioactivité** : le nombre de désintégrations d'un échantillon radioactif en une minute suit une loi de Poisson : l'échantillon contient un très grand nombre d'atomes et chacun a une très faible probabilité de se désintégrer pendant cette minute.

{% info %}
Historique de la loi de Poisson :

- **1711** : [Abraham de Moivre](https://fr.wikipedia.org/wiki/Abraham_de_Moivre) l'obtient comme approximation de la loi binomiale pour des évènements rares, sans en faire une loi à part entière,
- **1837** : [Siméon Denis Poisson](https://fr.wikipedia.org/wiki/Sim%C3%A9on_Denis_Poisson) l'obtient comme limite de la loi binomiale $\mathcal{B}(n, \frac{\lambda}{n})$ (c'est la proposition de convergence ci-dessus) dans ses _Recherches sur la probabilité des jugements en matière criminelle et en matière civile_, où il l'applique au nombre de condamnations erronées, sans la confronter à des données,
- **1860** : [Simon Newcomb](https://fr.wikipedia.org/wiki/Simon_Newcomb) l'utilise pour le nombre d'étoiles dans une petite région du ciel,
- **1898** : [Ladislaus Bortkiewicz](https://fr.wikipedia.org/wiki/Ladislaus_Bortkiewicz) la popularise dans son livre _Das Gesetz der kleinen Zahlen_ (« la loi des petits nombres ») avec son premier grand succès sur des données réelles : le nombre de soldats de l'armée prussienne tués par un coup de pied de cheval, pour 10 corps d'armée sur 20 ans (1875-1894). Chaque soldat a une très faible probabilité de mourir ainsi mais les soldats sont nombreux : le nombre de morts par corps et par an suit une loi de Poisson.

La loi porte donc le nom de Poisson alors qu'elle a été découverte avant lui : c'est un exemple de [loi de Stigler](https://fr.wikipedia.org/wiki/Loi_de_Stigler), selon laquelle une découverte ne porte souvent pas le nom de son premier auteur. On dit aussi, en plaisantant, qu'une découverte porte le nom du dernier à l'avoir trouvée.

{% endinfo %}

## Conclusion

{% retenir %}

| Loi | Valeurs | $\Pr[X = k]$ | $\mathbb{E}[X]$ |
|---|---|---|---|
| Bernoulli $\mathcal{B}(p)$ | $\\{0, 1\\}$ | $p$ si $k = 1$, $1-p$ si $k = 0$ | $p$ |
| Binomiale $\mathcal{B}(n, p)$ | $[0 .. n]$ | $\binom{n}{k} p^k (1-p)^{n-k}$ | $np$ |
| Géométrique $\mathcal{G}(p)$ | $\mathbb{N} \setminus \\{0\\}$ | $(1-p)^{k-1}p$ | $\frac{1}{p}$ |
| Poisson $\mathcal{P}(\lambda)$ | $\mathbb{N}$ | $e^{-\lambda}\frac{\lambda^k}{k!}$ | $\lambda$ |

{% endretenir %}
