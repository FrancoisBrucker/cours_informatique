---
layout: layout/post.njk

title: "Partie IV : Algorithmie et aléatoire"

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

Un ordinateur et encore plus un algorithme est forcément déterministe : répéter un algorithme avec les mêmes entrées doit rendre la même sortie. Alors comment expliquer que python fournisse [le module random](https://docs.python.org/fr/3.15/library/random.html) qui génère des nombres aléatoires ([`random.random`{.language-}](https://docs.python.org/fr/3.15/library/random.html#random.random)) ou mélange des tableaux ([`random.shuffle`{.language-}](https://docs.python.org/fr/3.15/library/random.html#random.shuffle)) ?

Il y a trois techniques qu'utilise un ordinateur peut proposer de l'aléatoire :

- il demande de l'aide extérieure,
- il fait semblant,
- il relâche des conditions.

On va montrer le principe des trois techniques dans ce qui suit. Ce ne sera cependant qu'une introduction le sujet est vaste et peut devenir vite (très) compliqué et contre intuitif. 

{% info %}
"_Random numbers should not be generated with a method chosen at random. Some theory
should be used._" (Donald Knuth, 1969)
{% endinfo %}
{% lien %}
[![comic](./dilbert-random.png)](https://fr.wikipedia.org/wiki/Dilbert)
[![xkcd](./xkcd-random.png)](https://xkcd.com/221/)
{% endlien %}

Donc dans le doute :

{% retenir %}
Ne recodez pas vos propres algorithmes pour gérer l'aléatoire : utilisez des bibliothèques ou modules développés par des professionnels.
{% endretenir %}

## Nombres aléatoires

{% aller %}
[Nombres aléatoires](./nombres-aléatoires)
{% endaller %}

## Nombres pseudo-aléatoires

Générer des nombres aléatoire est un processus coûteux pour chaque bit généré et non borné dans le cas général. On préfère donc (presque) toujours simuler l'aléatoire :

{% aller %}
[Nombres pseudo-aléatoires](./pseudo-aléatoire)
{% endaller %}

## Mélanger un tableau

> TBD tirage avec/sans remise 

{% aller %}
[Permutation uniforme d'un tableau](./permutation-tableau)
{% endaller %}

## Humain et aléatoire

> TBD les home n'aiment pas l'aléatoire parfait (ex cartes) et si on leur demande de générer des nombre aléatoires ils ne le seront pas.
> TBD si aléatoire pour les humains alors ce n'est pas uniforme qu'on cherche c'est même proportions.
> répartition non uniforme <https://www.youtube.com/watch?v=XP-QED-VYp0> ou encore <https://www.youtube.com/watch?v=xA2DkYIiLTM> Permet de voir si les données sont générées aléatoirement ou pas <https://fr.wikipedia.org/wiki/Loi_de_Benford> <https://www.youtube.com/watch?v=xA2DkYIiLTM>

{% info %}
C'est pourquoi les êtres humains ne sont pas bons pour générer des suites aléatoires : ils évitent les longues répétitions comme $000000$, qui leur paraissent peu aléatoires, et alternent trop souvent les 0 et les 1.
{% endinfo %}

En revanche, une suite d'un million de 0 a un nombre de 1 très éloigné de ce que l'on attend d'une suite aléatoire uniforme. On ne peut donc pas décider si une suite est aléatoire, mais on peut vérifier qu'elle possède les propriétés _typiques_ d'une suite aléatoire : environ autant de 0 que de 1, autant de paires $00$, $01$, $10$ et $11$, pas de motif répété, etc. C'est le rôle des tests statistiques.









Les êtres humains ont une idée très particulière de l'aléatoire. Laquelle de ces deux suites de 10 lancers de pièce vous paraît la plus aléatoire ?

- $0101101001$
- $0000011111$

La plupart des gens choisissent la première, alors que les deux ont exactement la même probabilité $\frac{1}{2^{10}}$ d'apparaître. Nous jugeons une suite aléatoire lorsqu'elle est **_représentative_** : on s'attend à ce que chacun de ses morceaux, même petit, ait les proportions de la loi (autant de 0 que de 1) et à ce qu'elle ne présente aucun motif visible. Ce biais a été mis en évidence par Daniel Kahneman et Amos Tversky.

### Les humains ne savent pas générer de l'aléatoire

Lorsqu'on demande à des humains d'inventer une suite de bits (ou de pile ou face) aléatoire, les suites obtenues échouent de façon systématique à plusieurs [tests statistiques](/cours/misc/mathématiques/aléatoire/tests-statistiques/), comme le montrent les expériences menées depuis les années 1950 :

- le **_test des séquences_** : les humains changent de valeur avec une probabilité d'environ $0.6$ au lieu de $\frac{1}{2}$, leurs suites contiennent donc trop de séquences,
- la **_plus longue séquence_** est trop courte : les humains évitent les répétitions comme $00000$ alors qu'une suite de 100 bits aléatoires contient presque toujours une séquence d'au moins 5 bits identiques,
- le **_test du $\chi^2$ sur les paires_** : les paires $01$ et $10$ sont trop fréquentes et les paires $00$ et $11$ trop rares, et ce biais est encore plus marqué pour les triplets $000$ et $111$,
- la **_fréquence_** est, paradoxalement, _trop_ bonne : même sur de petits morceaux de la suite, les proportions de 0 et de 1 sont trop proches de $\frac{1}{2}$, ce qui donne des $\chi^2$ anormalement petits.

Pour des chiffres de 0 à 9, on observe les mêmes biais : les humains répètent trop rarement un chiffre (le [test des écarts](/cours/misc/mathématiques/aléatoire/tests-statistiques/) échoue) et utilisent trop souvent des chiffres consécutifs comme $3, 4$ ou $7, 6$.

Ces biais rendent les suites humaines **_prévisibles_** : un programme qui retient simplement quel bit a suivi chacune des suites de 5 bits déjà rencontrées devine correctement environ 60 à 70 % des bits tapés par un humain, au lieu des 50 % attendus pour une suite aléatoire.

{% faire %}
Écrivez une suite de 100 bits « au hasard » sans réfléchir, puis comptez son nombre de séquences et la longueur de sa plus longue séquence. Comparez avec les valeurs attendues pour une suite aléatoire : environ 50 séquences, et une plus longue séquence d'au moins 5 bits avec une probabilité d'environ $0.97$.
{% endfaire %}

{% attention %}
Il ne faut donc jamais demander à un humain de choisir « au hasard » : un mot de passe, une graine ou un échantillon choisis par un humain sont biaisés et prévisibles. Il faut utiliser un générateur aléatoire.
{% endattention %}

### Les humains n'aiment pas l'aléatoire parfait

Réciproquement, l'aléatoire véritable paraît souvent suspect. Lorsque Spotify proposait une lecture réellement aléatoire des morceaux, des utilisateurs se plaignaient d'entendre plusieurs morceaux du même artiste à la suite et pensaient que la lecture n'était pas aléatoire. Spotify a donc remplacé en 2014 son mélange uniforme par un algorithme qui répartit volontairement les morceaux d'un même artiste dans la liste : la lecture est moins aléatoire, mais paraît plus aléatoire aux humains.

{% lien %}

- W. A. Wagenaar, _Generation of random sequences by human subjects: A critical survey of literature_, Psychological Bulletin, 77(1), 1972
- D. Kahneman et A. Tversky, _Subjective probability: A judgment of representativeness_, Cognitive Psychology, 3(3), 1972
- R. Falk et C. Konold, _Making sense of randomness: Implicit encoding as a basis for judgment_, Psychological Review, 104(2), 1997
- R. S. Nickerson, _The production and perception of randomness_, Psychological Review, 109(2), 2002

{% endlien %}

## Projet code

> On vérifie tout ça expérimentalement.

{% aller %}
[projet (code)](./projet-code/)
{% endaller %}