---
layout: layout/post.njk
title: Définitions d'un algorithme

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Le mot algorithme vient du nom latinisé (_Algoritmi_) d'un savant persan du IXe siècle (né vers 780 et mort en 850 à Bagdad) nommé [Al-Khwârizmî](https://fr.wikipedia.org/wiki/Al-Khw%C3%A2rizm%C3%AE) qui a publié le premier manuel d'algèbre connu à ce jour. On doit le premier programme informatique publié à [Ada Lovelace](https://fr.wikipedia.org/wiki/Ada_Lovelace) (1815-1852), qui est ainsi la première informaticienne de l'histoire.

On va montrer quelques propriétés générales d'un programme et d'un algorithme.


{% prerequis %}
Comme ce n'est pas le sujet de ce cours, on va supposer que vous avez des connaissances intuitives sur les ensembles et les fonctions. Cependant, lorsque l'on abordera ces notions pour la première fois, on vous renverra aux définitions formelles du [cours sur les ensembles](/cours/misc/mathématiques/ensembles-fonctions/).

Ce cours est technique et n'est pas un pré-requis indispensable à la compréhension de cette partie relativement informelle sur ce qu'est un algorithme, mais je ne peux que vous conseiller de le lire pour comprendre comment tout peut être déduit de rien.

{% endprerequis %}

## <span id="algorithme"></span> Algorithme ?

{% definition "Algorithme, première approche" %}
Un **_algorithme_** est un ensemble des règles opératoires propres à un _calcul_.
{% enddefinition %}

Qu'est-ce que ça veut dire ? Cherchons dans [le Petit Robert](https://dictionnaire.lerobert.com/fr/) :

- **algorithme** : ensemble des règles opératoires propres à un **calcul**
- **calcul** : enchaînement des instructions nécessaires à l'accomplissement d'une **tâche**
- **tâche** : ...

Tel monsieur Jourdain, on a utilisé un algorithme pour comprendre ce qu'est un algorithme ! Formalisons-le :

```text
Nom : comprendre_une_définition_du_petit_Robert
Entrées :
    m : un mot à définir
Programme :
    1. étant donné la définition de m dans le dictionnaire du 'Petit Robert'
    2. afficher la définition à l'écran
    3. lire la définition puis, pour chaque mot non compris dans la définition, chercher ce mot dans le Petit Robert
```

C'est un algorithme tout à fait valable. Ce n'est pas du python, mais c'est :

- compréhensible
- chaque instruction (lire une définition, comprendre un mot, ...) peut être caractérisée par un petit texte en français
- notre algorithme est récursif (il s'appelle lui-même) mais s'arrête bien à un moment (au pire une fois que l'on a passé en revue et compris tous les mots du dictionnaire)

Règles de construction de l'algorithme utilisées :

- **des** paramètres en entrée mais **au plus une** sortie (qui peut être une structure composée comme une liste par exemple).
- le **retour** d'un algorithme est la dernière instruction qu'il fait, en rendant la sortie (ici, il ne rend rien)
- une description de ce qu'il fait
- l'exécution d'un algorithme est signifiée par son nom suivi de parenthèses contenant ses paramètres
- afficher à l'écran n'est **PAS** un retour de fonction/méthode/algorithme : l'algorithme continue de fonctionner après l'affichage

{% retenir %}
Donald Knuth (1938-) liste, comme prérequis d'un algorithme, [cinq propriétés](https://fr.wikipedia.org/wiki/Algorithme#Quelques_d%C3%A9finitions_connexes) :

- **finitude** : Un algorithme doit toujours se terminer après un nombre fini d’étapes.
- **définition précise** : Chaque étape d'un algorithme doit être définie précisément, les actions à transposer doivent être spécifiées rigoureusement et sans ambiguïté pour chaque cas.
- **entrées** : […] des quantités qui lui sont données avant qu'un algorithme ne commence. Ces entrées sont prises dans un ensemble d'objets spécifié.
- **sortie** : […] des quantités ayant une relation spécifiée avec les entrées.
- **rendement** : […] toutes les opérations que l'algorithme doit accomplir doivent être suffisamment basiques pour pouvoir être en principe réalisées dans une durée finie par un homme utilisant un papier et un crayon.
{% endretenir %}
{% lien %}
N'hésitez pas à regarder cette vidéo, [petite biographie de Donald Knuth](https://www.youtube.com/watch?v=d2a4MpY7I2w), grand informaticien.
{% endlien %}

On peut en déduire la définition suivante : un **_programme_** est une succession d'instructions simples et clairement définies. Ou, de façon équivalente :

<div id="définition-règles-générales"></div>
{% definition "Programme" %}
Un **_programme_** est défini par les trois propriétés suivantes :

1. il est constitué d'une **suite finie d'instructions**, chacune décrite avec **un nombre fini de symboles**
2. un humain doit pouvoir suivre chaque étape avec **un papier et un crayon**
3. exécuter une instruction **ne doit pas nécessiter d'intelligence** (à part celle pour comprendre l'instruction)

{% enddefinition %}

Un algorithme est un programme qui s'arrête à coup sûr :

{% definition "Algorithme" %}

Un **_algorithme_** est un programme qui s'arrête quelles que soient ses entrées après **un nombre fini d'étapes** successives (une étape étant l'application d'une instruction).

{% enddefinition %}

Une recette de cuisine est donc un algorithme, un trajet Google Maps, etc.

Prenons l'énoncé suivant qui décrit une procédure permettant de chercher un élément particulier dans une suite finie de nombres :

```text
Demander à l'utilisateur :
  - de donner un entier que l'on appellera x
  - de donner une suite d'entiers que l'on appellera t

Parcourir chaque élément de t jusqu'à trouver un élément dont la valeur est égale à la valeur de x.
Si on trouve un tel élément, afficher "J'ai trouvé ton entier dans la liste ! Je suis trop trop fort !" à l'écran.
```

Pour transformer cette description en programme/algorithme, il faut procéder à plusieurs modifications :

1. Un programme a un nom pour qu'on puisse le retrouver une fois décrit
2. L'utilisateur n'existe pas : un programme doit exister en tant que tel. Les entrées (demander des choses à l'utilisateur) et les sorties (afficher des résultats) sont abstraites :
   - on parle de paramètres d'entrée du programme
   - on parle de sortie du programme (le programme rend quelque chose, comme une [fonction](/cours/misc/mathématiques/ensembles-fonctions/fonctions/))

En appliquant ces règles, la description précédente devient :

```text
Nom : recherche
Entrées :
    t : un tableau d'entiers
    x : un entier
Programme :
    Parcourir chaque élément de t jusqu'à trouver un élément dont la valeur est égale à la valeur de x.
    Si on trouve un tel élément, rendre "J'ai trouvé ton entier dans la liste ! Je suis trop trop fort !".
```

Il nous manque cependant encore une chose : si le programme s'arrête il doit rendre quelque chose, ce qui n'est pas le cas ici si on ne trouve pas `x`{.language-} dans `t`{.language-}. Modifions-le :

```text
Nom : recherche
Entrées :
    t : un tableau d'entiers
    x : un entier
Programme :
    Parcourir chaque élément de t jusqu'à trouver un élément dont la valeur est égale à la valeur de x.
    Si on trouve un tel élément, rendre "J'ai trouvé ton entier dans la liste ! Je suis trop trop fort !".
    Sinon rendre "L'entier n'est pas dans la liste".
```

Notre programme s'arrête tout le temps : c'est un algorithme.

On peut le rendre un peu plus professionnel en ne rendant pas une chaîne de caractères mais un booléen (`Vrai` s'il est dans la liste et `Faux` sinon) :

```text
Nom : recherche
Entrées :
    t : un tableau d'entiers
    x : un entier
Sortie :
    un booléen
Programme :
    Parcourir chaque élément de t jusqu'à trouver un élément dont la valeur est égale à la valeur de x.
    Si on trouve un tel élément, rendre `Vrai`.
    Sinon rendre `Faux`.
```

{% retenir %}
Un **programme** possède :

- un nom
- des paramètres d'entrée (il peut y en avoir 0). Chaque paramètre a un nom qui pourra être utilisé dans la description du programme et un type qui décrit sa nature.
- une sortie. Si le programme s'arrête il doit rendre quelque chose. La sortie doit toujours être du même type.
- une description qui explicite ce qu'il fait.

Si le programme s'arrête quelles que soient ses entrées, c'est un **algorithme**.
{% endretenir %}
{% info %}
Afficher un résultat à l'écran est différent de rendre un résultat : le premier s'adresse à un utilisateur et est _perdu_, le second peut être à nouveau utilisé par un autre programme.
{% endinfo %}

## Anatomie d'un programme

Le terme **fini** de la définition d'un programme/algorithme est crucial : pour qu'un humain comprenne, et surtout puisse agir, il faut que :

- chaque algorithme soit décrit par un texte **fini**
- chaque instruction s'exécute en un temps **fini**
- chaque donnée manipulée soit de taille **finie**

### Des textes écrits en Unicode

Un algorithme est un texte : une suite finie de symboles. Encore faut-il se mettre d'accord sur les symboles utilisables. Plutôt que de choisir un alphabet particulier, prenons-les tous ! L'ensemble [des caractères Unicode](https://fr.wikipedia.org/wiki/Unicode), que l'on notera $\mathcal{U}$, rassemble les caractères de toutes les langues écrites, actuelles ou passées. Il est fini : chaque caractère y est associé à un numéro (son _point de code_) compris entre 0 et 1114111. Par exemple le caractère `A` a le numéro 65 et le caractère `𑒣` le numéro 70819.

{% info %}
Tous les numéros ne sont pas utilisés : Unicode ajoute des caractères de temps en temps, avec une nouvelle version à peu près chaque année. Un petit historique :

- **1991** : Unicode 1.0 contient environ 7000 caractères, principalement les alphabets européens, arabe, hébreu et quelques écritures d'Asie.
- **1996** : Unicode 2.0 fixe la limite actuelle des points de code à 1114111. On passe ainsi de 65536 numéros possibles à plus d'un million.
- **2001** : premiers caractères au-delà du numéro 65535, avec plus de 40000 nouveaux idéogrammes chinois. La même année, la proposition d'ajouter le klingon est rejetée.
- **2006–2009** : arrivée d'écritures anciennes comme le cunéiforme (2006) ou les hiéroglyphes égyptiens (2009).
- **2010** : Unicode 6.0 ajoute plus de 700 [emojis](https://fr.wikipedia.org/wiki/%C3%89moji). Ils ont été inventés au Japon à la fin des années 1990 pour les téléphones portables, et chaque opérateur japonais avait les siens. Leur entrée dans Unicode, poussée par Google et Apple, permet de les échanger entre tous les téléphones et ordinateurs. Depuis, chaque version en ajoute de nouveaux, comme les couleurs de peau (2015).
- **2025** : Unicode 17.0 compte 159801 caractères, soit environ 14 % des numéros possibles.

Le caractère `𑒣` de l'exemple appartient à l'écriture tirhuta, utilisée pour le maïthili en Inde et au Népal, ajoutée en 2014.
{% endinfo %}

On peut ainsi décrire un algorithme en français, en chinois, en arabe, en hiéroglyphes égyptiens ou en cunéiforme… mais malheureusement ni en runes naines ni en klingon : ces écritures inventées ne font (pour l'instant ?) pas partie d'Unicode.

<span id="définition-mot"></span>

{% definition "Chaîne de caractères" %}
Une **_chaîne de caractères_** est une suite finie de caractères Unicode. On note $\mathcal{U}^\star$ l'ensemble des chaînes de caractères, la chaîne vide (sans caractère) étant notée $\varepsilon$.
{% enddefinition %}
{% info %}
Plus généralement, une suite finie d'éléments d'un ensemble fini $\mathcal{A}$ (appelé **_alphabet_**) est un **_mot_** et on note $\mathcal{A}^\star$ l'ensemble des mots de $\mathcal{A}$ : les chaînes de caractères sont les mots de l'alphabet $\mathcal{U}$.

Voir la partie [mots d'un ensemble](/cours/misc/mathématiques/ensembles-fonctions/ensembles/#mots) pour les définitions précises.
{% endinfo %}

### Des instructions clairement définies

La définition d'un programme n'impose **aucune règle** sur la façon d'écrire ses instructions : on peut utiliser ce que l'on veut du moment que le lecteur les comprenne **de façon univoque**, c'est-à-dire sans ambiguïté possible. Deux personnes qui suivent le programme sur les mêmes entrées doivent faire exactement la même chose. Une description en français, un programme écrit dans un langage informatique, un dessin, … tout convient.

{% info %}
Dans [le Petit Chaperon rouge](https://fr.wikisource.org/wiki/Histoires_ou_Contes_du_temps_pass%C3%A9_(1697)/Original/Le_petit_chaperon_rouge) de Perrault (1697), la mère-grand indique au loup comment entrer : « _Tire la chevillette, la bobinette cherra_ ». Pour un lecteur du XVIIe siècle, c'est une instruction parfaitement claire : la bobinette est le loquet en bois qui ferme la porte, la chevillette une petite cheville reliée à une ficelle qui permet de l'actionner depuis l'extérieur, et cherra est le futur du verbe choir (tomber). Pour la plupart des lecteurs actuels, cette instruction n'est plus univoque : ce n'est plus un algorithme mais du charabia.

{% endinfo %}

Illustrons la multiplicité des écritures possibles en reprenant l'algorithme `recherche`{.language-} précédent décrit en français. On peut aussi l'écrire en **_pseudo-code_**, c'est-à-dire en utilisant un nombre restreint d'instructions générales précisément définies :

<span id="algorithme-recherche"></span>

```pseudocode
algorithme recherche(T: []int, x: int) → bool:
    pour chaque e de T:
        si e == x:
            rendre Vrai
    rendre Faux
```

Ou en code exécutable par un ordinateur. Par exemple en python, qui est très similaire au pseudo-code :

```python/
def recherche(T, x):
    for e in T:
        if e == x:
            return True
    return False
```

Ou encore en [Haskell](https://fr.wikipedia.org/wiki/Haskell), un langage _fonctionnel_ :

```haskell
recherche :: [Int] -> Int -> Bool
recherche [] x = False
recherche (e:t) x = (e == x) || recherche t x
```

Ou même avec un dessin ! Si l'on se restreint à la recherche de `1` dans un tableau de `0` et de `1`, on peut utiliser [un automate fini](https://fr.wikipedia.org/wiki/Automate_fini) :

{% typst %}
#import "@preview/cetz:0.4.1"
#cetz.canvas({
  import cetz.draw: *
  let r = 0.6
  let fleche = (end: "stealth", fill: black)
  circle((0, 0), radius: r, name: "a")
  content("a", $q_0$)
  circle((4, 0), radius: r, name: "b")
  circle((4, 0), radius: r - 0.1)
  content("b", $q_1$)
  line((-1.6, 0), (-r, 0), mark: fleche)
  line((r, 0), (4 - r, 0), mark: fleche)
  content((2, 0.1), anchor: "south", `1`)
  bezier((-0.35, 0.5), (0.35, 0.5), (-0.9, 1.8), (0.9, 1.8), mark: fleche)
  content((0, 1.5), anchor: "south", `0`)
  bezier((3.65, 0.5), (4.35, 0.5), (3.1, 1.8), (4.9, 1.8), mark: fleche)
  content((4, 1.5), anchor: "south", `0, 1`)
})
{% endtypst %}

Toutes ces descriptions sont équivalentes. En pratique, la description très générale d'un algorithme se décline sous deux formes concrètes :

1. le **_pseudo-code_** : l'écriture (sans ordinateur) d'algorithmes en utilisant un nombre restreint d'instructions générales précisément définies. Un pseudo-code n'est pas directement fait pour être exécuté par un ordinateur, même si l'on peut utiliser la syntaxe d'un langage de programmation pour le décrire (le python, par exemple, est très utilisé pour décrire des algorithmes). Le but ici est de montrer que l'on peut résoudre un problème donné avec un algorithme.
2. le **_code_** : l'écriture d'un programme pouvant s'exécuter sur un ordinateur. Le but sera ici de faire en sorte de vérifier que le code correspond bien au pseudo-code et — surtout — de maintenir son fonctionnement au cours du temps.

{% retenir %}
Code et pseudo-code ont des buts différents, mais on ne peut exceller dans l'un sans connaître l'autre. Tout _théoricien_ doit avoir de bonnes connaissances pratiques sur ce que peut calculer un ordinateur et — tôt ou tard — il devra programmer ses algorithmes. Réciproquement, tout _développeur_ doit avoir des connaissances fortes en algorithmie pour pouvoir écrire du code performant.
{% endretenir %}

### Données manipulées

Les données manipulées par un programme sont elles aussi écrites avec un nombre fini de symboles. Par exemple le programme suivant qui énumère tous les entiers :

```text
Nom : énumère
Programme :
    x = 0
    répéter le bloc de deux instructions suivant :
        écrire x en base 10 sur une feuille de papier
        x = x + 1
```

Même si le programme ne s'arrête pas, chaque étape est bien finie : 

- `x`{.language-} est toujours un entier que l'on peut écrire comme une chaîne de chiffres `0`{.language-}, `1`{.language-}, …, `9`{.language-}
- écrire un nombre sur une feuille de papier est toujours possible et prendra un temps proportionnel au nombre de ses chiffres à écrire.
- ajouter 1 à `x`{.language-} est possible en posant l'addition et cela prendra un temps proportionnel à son nombre de chiffres et l'[on peut décrire le principe de l'addition en français](https://fr.wikipedia.org/wiki/Addition#Proc%C3%A9d%C3%A9_de_calcul), donc avec une chaîne de caractères


La conséquence fondamentale de ceci est que :

{% proposition %}
Un programme ne peut manipuler que des données écrites sous la forme d'une chaîne de caractères.
{% endproposition %}
{% details "preuve", "open" %}

Comme une donnée doit être lue en temps fini, elle doit être composée d'une liste finie d'éléments. Si le nombre d'éléments possibles était infini, il faudrait une description infinie de chaque instruction qui l'utiliserait : les éléments sont donc pris dans un ensemble fini de symboles, que l'on peut toujours écrire avec des caractères Unicode.

{% enddetails %}

Un programme ne peut donc pas manipuler de nombres réels qui possèdent une infinité de décimales :

{% retenir %}
Un réel est une abstraction que l'on peut considérer soit comme une approximation (ne considérer qu'un nombre fini de ses décimales) soit comme un symbole mais jamais en tant que nombre. Bref :

**Un réel ne l'est pas : c'est une limite**. 

{% endretenir %}

Prenons $\pi$ par exemple. Il existe des algorithmes qui [calculent les décimales de pi](https://fr.wikipedia.org/wiki/Approximation_de_%CF%80#Calcul_de_la_n-i%C3%A8me_d%C3%A9cimale_de_%CF%80), mais on ne pourra jamais écrire que le nombre $\pi$ est le résultat d'un algorithme, puisque l'algorithme doit s'arrêter : on n'aura qu'un nombre fini de décimales, pas le nombre $\pi$. On ne pourra le considérer que de deux manières :

- soit comme un symbole et l'utiliser pour faire des opérations sur lui (comme $2 + \pi$, ou $\frac{3\pi}{3}$, ...) de façon formelle, c'est-à-dire sans jamais connaître sa valeur
- soit comme une valeur approchée de lui (3.1415 par exemple) et ainsi rendre des valeurs approchées des différentes opérations.

Ce n'est pas bien grave en général puisque les lois physiques sont presque tout le temps stables (de petites causes impliquent de petits effets) : considérer les réels en [notation scientifique](https://fr.wikipedia.org/wiki/Notation_scientifique) en se fixant une précision ne gêne pas les calculs physiques.

{% info %}
Faites tout de même attention car parfois, c'est problématique. Pour le calcul d'effets chaotiques comme la météo où [de petites causes produisent de grands effets](https://fr.wikipedia.org/wiki/Effet_papillon), certes, mais aussi lorsque l'on prend l'inverse de choses très petites qui du coup deviennent très grandes. Ce sont des problèmes dits de [stabilité numérique](https://fr.wikipedia.org/wiki/Stabilit%C3%A9_num%C3%A9rique).
{% endinfo %}

Or :

<span id="paramètres-binaires"></span>

{% proposition %}

Il existe [une injection](/cours/misc/mathématiques/ensembles-fonctions/fonctions/#injection) de $\mathcal{U}^\star$ dans $\\{0, 1\\}^\star$.

{% endproposition %}
{% details "preuve", "open" %}

En remplaçant chaque caractère par son point de code écrit sur 7 chiffres (c'est possible puisque $1114111 < 10^7$), une chaîne de $n$ caractères devient une suite de $7n$ chiffres. Par exemple : "Coucou toi !" correspond au nombre :

<div>
$$
\underbracket{0000067}_{\text{C}}\underbracket{0000111}_{\text{o}}\underbracket{0000117}_{\text{u}}\underbracket{0000099}_{\text{c}}\underbracket{0000111}_{\text{o}}\underbracket{0000117}_{\text{u}}\underbracket{0000032}_{\text{ }}\underbracket{0000116}_{\text{t}}\underbracket{0000111}_{\text{o}}\underbracket{0000105}_{\text{i}}\underbracket{0000032}_{\text{ }}\underbracket{0000033}_{\text{!}}
$$
</div>

Pour éviter tout souci avec des données commençant par le caractère Unicode de numéro 0 (un même nombre peut avoir autant de chiffres 0 qu'il veut au début), on fait commencer toute donnée par le chiffre 1. La chaîne de caractères "Coucou toi !" correspond ainsi au nombre :

<div>
$$
1000006700001110000117000009900001110000117000003200001160000111000010500000320000033
$$
</div>

Qui en notation binaire devient le mot :

<div>
$$
\begin{array}{l}
100000111100011101000010011010101101110011101001011110100001\\
101101101111000000100001000001000100010011001110110001000110\\
110010001110000010010011110011011010011100011111111110111100\\
110000000001110111111000111110101111110101011011100111101011\\
0111100010011100100101110001000000100001
\end{array}
$$
</div>

On associe bien de façon unique à toute chaîne de caractères un élément de l'ensemble $\\{0, 1\\}^\star$. 
{% enddetails %}
{% info %}
La preuve fonctionne pour n'importe quel alphabet fini $\mathcal{A}$ : il suffit de numéroter ses lettres. Il existe donc une injection de $\mathcal{A}^\star$ dans $\\{0, 1\\}^\star$ pour tout alphabet $\mathcal{A}$.
{% endinfo %}

La proposition précédente montre que l'on peut représenter toute chaîne de caractères par un **_mot binaire_**, c'est-à-dire un mot de $\\{0, 1\\}^\star$, de façon unique. On en déduit le résultat que tout le monde connaît :

{% definition "Bit" %}
Un caractère (`0` ou `1`) [est appelé **_bit_**](https://fr.wikipedia.org/wiki/Bit).
{% enddefinition %}

{% proposition %}
Un programme ne peut manipuler que des mots binaires.
{% endproposition %}

Un mot binaire pourra alors être interprété selon les cas comme :

- un entier relatif :
  - positif en utilisant sa notation binaire et en la faisant commencer par un `0`, par exemple 3 sera encodé par `011` (le `0` tout à gauche signifiant que l'entier est positif)
  - négatif en utilisant [le complément à deux](https://fr.wikipedia.org/wiki/Compl%C3%A9ment_%C3%A0_deux) de la représentation binaire de son opposé. Ainsi -3 sera encodé par `101` (un entier négatif ainsi représenté commencera toujours par un `1`)
- une approximation finie d'un réel en utilisant la norme [IEEE 754](https://fr.wikipedia.org/wiki/IEEE_754). Par exemple 3.1415 en codage IEEE 754 sur 32 bits correspond à l'entier binaire : `01000000010010010000111001010110` (j'ai utilisé [un convertisseur](https://www.h-schmidt.net/FloatConverter/IEEE754.html))
- une chaîne de caractères en utilisant le code utf-8 pour écrire les points de code Unicode. Par exemple "Yop !" correspond au nombre hexadécimal 0x596F702021 (là aussi, j'ai utilisé [un convertisseur](http://hapax.qc.ca/conversion.fr.html)) qui en binaire vaut : `0101100101101111011100000010000000100001`
- la vérité ou la fausseté
- ...

On pourrait se demander pourquoi utiliser deux symboles alors que :

{% exercice %}
Montrez qu'il existe une injection de $\mathcal{U}^\star$ dans $\\{1\\}^\star$.

{% endexercice %}
{% details "corrigé" %}
On utilise l'injection $f$ précédente de $\mathcal{U}^\star$ dans $\\{0, 1\\}^\star$.

La fonction $g: w \mapsto 1w$ (on ajoute un `1` au début du mot $w$) de $\\{0, 1\\}^\star$ dans l'ensemble des mots binaires commençant par un `1` est clairement une injection. Un mot binaire commençant par un `1` est l'écriture en base 2 d'un unique entier strictement positif (le `1` ajouté permet de ne pas perdre les `0` du début de $w$) : $g \circ f$ est donc une injection de $\mathcal{U}^\star$ dans $\mathbb{N} \backslash \\{0\\}$ puisque la [composition d'injections reste une injection](/cours/misc/mathématiques/ensembles-fonctions/fonctions/#exercice-composée-injections).

Enfin, la fonction $h$ qui à tout entier strictement positif $n$ associe le mot de $\\{1\\}^\star$ composé de $n$ `1` est une injection. Comme précédemment, la composée $h \circ g \circ f$ est une injection de $\mathcal{U}^\star$ dans $\\{1\\}^\star$.

{% enddetails %}

Le second symbole (ici `0`{.language-}) n'est pas là pour coder la donnée mais pour la terminer ! Si l'on n'avait qu'un seul symbole, comment savoir lorsque la séquence est finie ? Il faut explicitement déterminer la fin de ce qu'on écrit.

{% info %}
Dans une version minimale [des machines de Turing](https://fr.wikipedia.org/wiki/Machine_de_Turing), qui représentent un ordinateur théorique, les données de la machine sont décrites sur un ruban supposé infini dont les cases ne peuvent prendre que deux valeurs :

- `1` pour encoder les données,
- ` ` (dit le symbole _blanc_) pour séparer les différentes entrées.

{% endinfo %}

Tout entier naturel s'écrit en base 2 comme un mot binaire, mais réciproquement **tous** les mots binaires peuvent être numérotés par les entiers :

<span id="bijection-mots-entiers"></span>

{% exercice %}
1. Montrez que la fonction qui associe à l'entier $m \geq 1$ le mot $w$ tel que l'écriture binaire de $m$ soit $1w$ est une [bijection](/cours/misc/mathématiques/ensembles-fonctions/fonctions/#bijection) de $\mathbb{N} \backslash \\{0\\}$ dans $\\{0, 1\\}^\star$.
2. En déduire une bijection de $\mathbb{N}$ dans $\\{0, 1\\}^\star$.
{% endexercice %}
{% details "corrigé" %}

1. L'écriture binaire d'un entier $m \geq 1$ commence toujours par $1$ : elle s'écrit de façon unique $1w$ avec $w \in \\{0, 1\\}^\star$, la fonction est donc bien définie. Réciproquement, pour tout mot $w$, le mot $1w$ ne commence pas par $0$ : c'est l'écriture binaire d'un unique entier $m \geq 1$, et $w$ est l'image de $m$ et de lui seul. La fonction est une bijection :

   | $m$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
   |---|---|---|---|---|---|---|---|---|
   | binaire | `1` | `10` | `11` | `100` | `101` | `110` | `111` | `1000` |
   | $w$ | $\varepsilon$ | `0` | `1` | `00` | `01` | `10` | `11` | `000` |

2. La fonction $n \mapsto n + 1$ est une bijection de $\mathbb{N}$ dans $\mathbb{N} \backslash \\{0\\}$ : en la composant avec la bijection précédente, on associe à $n \in \mathbb{N}$ le mot $w$ tel que l'écriture binaire de $n + 1$ soit $1w$. C'est une bijection de $\mathbb{N}$ dans $\\{0, 1\\}^\star$, le mot vide ayant le numéro 0.

On obtient la numérotation $\varepsilon$, $0$, $1$, $00$, $01$, $10$, $11$, $000$, _etc_ : les mots sont rangés par longueur croissante puis, à longueur égale, dans l'[ordre du dictionnaire](/cours/misc/mathématiques/ensembles-fonctions/cardinaux/#ordre-lexicographique). C'est le cas particulier de l'alphabet $\\{0, 1\\}$ de la [numérotation des mots d'un alphabet quelconque](/cours/misc/mathématiques/ensembles-fonctions/cardinaux/#exercice-mots-dénombrable).
{% enddetails %}

Au final :

{% retenir %}
On peut sans perte de généralité supposer que les seuls objets manipulables par un programme sont soit :

- des mots binaires,
- des entiers positifs.
{% endretenir %}

## Nombre de paramètres d'entrée d'un programme

On vient de voir que tous les objets manipulables par des programmes peuvent être assimilés à des mots binaires, bref à des entiers représentés en base 2. On peut aller plus loin en représentant les tableaux de mots binaires par un unique mot binaire.
 
<div id="proposition-cartésien"></div>

{% proposition %}

Il existe une injection du [produit cartésien](/cours/misc/mathématiques/ensembles-fonctions/ensembles/#produit-cartésien) $\\{0, 1\\}^\star \times \\{0, 1\\}^\star$ dans $\\{0, 1\\}^\star$.
{% endproposition %}
{% details "preuve", "open" %}

On peut utiliser l'encodage suivant :

- le caractère `0` est encodé par la suite `10`
- le caractère `1` est encodé par la suite `11`
- le caractère de séparation est encodé par la suite `00`

Ainsi l'élément `(00110, 110)` de $\\{0, 1\\}^\star \times \\{0, 1\\}^\star$ sera encodé par la suite `101011111000111110`. 

Cet encodage est injectif puisque chaque caractère (`0`, `1` ou séparateur) est codé par exactement 2 bits et que les trois codes sont différents : en lisant la suite finale 2 bits par 2 bits, on retrouve de façon unique le couple initial.

{% enddetails %}

Cette proposition montre que l'on peut toujours représenter un algorithme à $p > 1$ paramètres dans $\\{0, 1\\}^\star$ en un algorithme avec $p-1$ paramètres dans $\\{0, 1\\}^\star$ en fusionnant les deux premiers paramètres (en utilisant l'injection définie dans la proposition précédente). On pourra ensuite retrouver ces deux paramètres en utilisant la procédure inverse au début de l'algorithme.

De là, tout programme peut être écrit avec un unique paramètre dans $\\{0, 1\\}^\star$, quitte à retrouver les paramètres initiaux en utilisant la réciproque de notre procédure de compactage des paramètres. Comme les mots binaires sont des entiers écrits en base 2, on obtient le résultat fondamental :


<div id="manipuler-01"></div>

{% retenir %}

Tout programme peut être écrit comme ayant :

- au plus une entrée dans $\\{0, 1\\}^\star$ 
- une sortie dans $\\{0, 1\\}^\star$ s'il s'arrête


**De manière équivalente**, tout programme peut être écrit comme ayant :

- au plus une entrée dans $\mathbb{N}$ 
- une sortie dans $\mathbb{N}$ s'il s'arrête

{% endretenir %}

Terminons avec un petit exercice pour voir si vous avez compris :

{% exercice %}
Donnez un encodage permettant d'écrire comme un mot binaire les listes imbriquées de tableaux de 0 et de 1, comme `[0, [1, [1]], 0]`.
{% endexercice %}
{% info %}
Vous pourrez encoder chaque caractère nécessaire (`0`, `1`, `,`, `[` et `]`) par un code sur 3 bits. 
{% endinfo %}
{% details "corrigé" %}

On peut utiliser le codage :

- le caractère `0` est encodé par la suite `100`
- le caractère `1` est encodé par la suite `101`
- le caractère de séparation `,` est encodé par la suite `000`
- le caractère `[` est encodé par la suite `110`
- le caractère `]` est encodé par la suite `111`

Par exemple `[0, [1, [1]], 0]` sera encodé par : `110100000110101000110101111111000100111`

{% enddetails %}


## Conclusion

On a vu que tout programme peut s'écrire avec [une entrée et une sortie](#manipuler-01) qui sont des mots binaires ou, de façon équivalente, des entiers. Selon que l'on préfère les entiers ou les mots, on obtient deux points de vue sur ce qu'est un algorithme.

Le **_point de vue du mathématicien_** qui privilégiera les entiers :

- un programme est une procédure prenant un entier en paramètre et dont le fonctionnement est décrit par un texte. S'il s'arrête, il rend un entier
- un algorithme est une fonction de $\mathbb{N}$ dans $\mathbb{N}$, mais une fonction particulière : celle dont le calcul peut être décrit par un texte, c'est-à-dire par une suite d'instructions élémentaires

Le **_point de vue de l'informaticien_** privilégiera les mots de $\\{0, 1\\}$ :

- un programme est une procédure prenant un mot binaire en paramètre et dont le fonctionnement est décrit par un texte. S'il s'arrête, il rend un mot binaire
- un algorithme est une fonction de $\\{0, 1\\}^\star$ dans $\\{0, 1\\}^\star$ dont le calcul peut être décrit par un texte, c'est-à-dire par une suite d'instructions élémentaires

Les deux points de vue sont équivalents puisque $\mathbb{N}$ et $\\{0, 1\\}^\star$ sont [en bijection](#bijection-mots-entiers) : on passe de l'un à l'autre sans rien perdre. Le mathématicien pourra ainsi utiliser tous les outils connus sur les fonctions et les entiers, alors que l'informaticien manipulera directement les objets.

{% retenir %}
Un algorithme est une fonction particulière, celle que l'on peut décrire par un texte, c'est-à-dire par une suite d'instructions élémentaires :

- de $\mathbb{N}$ dans $\mathbb{N}$ pour le mathématicien,
- de $\\{0, 1\\}^\star$ dans $\\{0, 1\\}^\star$ pour l'informaticien.
{% endretenir %}

Le lien entre ces deux points de vue va bien plus loin qu'une simple bijection entre $\mathbb{N}$ et $\\{0, 1\\}^\star$ : un algorithme est une démonstration mathématique, et réciproquement. On n'en parlera pas trop dans ce cours (cela a plus sa place dans un cours de logique ou de calculabilité) mais, en gros, les mathématiques sont une partie de l'informatique (certains, des mathématiciens certainement, diraient même, et réciproquement...).

De façon plus précise on a la suite d'équivalences :

1. faire une démonstration consiste — à partir d'une série finie d'axiomes — à effectuer une suite finie de déductions pour parvenir à un résultat. ([Aristote](https://fr.wikipedia.org/wiki/Aristote#Enqu%C3%AAte,_d%C3%A9monstration_et_syllogisme), en -350 environ)
2. (1) est équivalent à démontrer à l'aide d'une suite finie de déductions qu'une proposition logique est vraie ([Hilbert, années 1920](https://plato.stanford.edu/entries/hilbert-program/))
3. (en passant, [Gödel](https://fr.wikipedia.org/wiki/Th%C3%A9or%C3%A8mes_d%27incompl%C3%A9tude_de_G%C3%B6del), en 1931, démontre qu'il existe des propositions logiques qui sont vraies mais qu'il est impossible de démontrer)
4. [Turing](https://fr.wikipedia.org/wiki/Alan_Turing) démontre en [1936-1937](https://www.cambridge.org/core/journals/journal-of-symbolic-logic/article/computability-and-definability/FE8B4FC84276D7BACB8433BD578C6BFD) qu'écrire un programme en [$\lambda$-calcul](https://fr.wikipedia.org/wiki/Lambda-calcul) (introduit par Church au début des années 1930) est équivalent à écrire une machine de Turing
5. (en passant, Turing démontre en 1936 qu'il existe des machines de Turing qui ne s'arrêtent jamais et que savoir si une machine de Turing va s'arrêter est [indécidable](https://fr.wikipedia.org/wiki/Probl%C3%A8me_de_l%27arr%C3%AAt), ce qui est équivalent à (3))
6. [Curry puis Howard qui généralise](https://fr.wikipedia.org/wiki/Correspondance_de_Curry-Howard), de 1934 à 1969 (publié en 1980) montrent que (2) est équivalent à écrire un programme en $\lambda$-calcul typé, donc d'après (4) à écrire une machine de Turing

La correspondance de Curry-Howard se comprend bien avec les types : **un type est une proposition** (ce qu'il faut prouver) et **un algorithme de ce type en est une preuve**. Une fonction de type `a -> b`{.language-} (qui prend comme paramètre un objet de type `a`{.language-} et rend un objet de type `b`{.language-}) est ainsi une preuve que « $A$ implique $B$ » : elle transforme toute preuve de $A$ en une preuve de $B$. Par exemple la fonction Haskell suivante, qui compose deux fonctions :

```haskell
compose :: (a -> b) -> (b -> c) -> (a -> c)
compose f g = \x -> g (f x)
```

est une preuve de la transitivité de l'implication : si $A$ implique $B$ et si $B$ implique $C$, alors $A$ implique $C$. Le simple fait que ce programme soit bien typé suffit à prouver la proposition.


{% retenir %}

Algorithmes et démonstrations mathématiques sont deux notions équivalentes.

{% endretenir %}
