---
layout: layout/post.njk

title: Aléatoire

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

> TBD on a mis des choses dans </cours/algor>

> TBD <https://en.wikipedia.org/wiki/Entropy_(information_theory)>
> TBD entropy : <https://www.youtube.com/watch?v=QjD3nvJLmbA>
> TBD <https://sortingsearching.com/2023/11/25/random.html>
> TBD loi aléatoire, genre Poisson : <https://www.youtube.com/shorts/Ofg_S9Lk20E>


D. Knuth cite dans le volume 2 de [Art of computer programming](https://www.amazon.fr/Art-Computer-Programming-Seminumerical-Combinatorial/dp/0137935102/) près d'une dizaine d'application où l'on a besoin de nombres aléatoires (simulation, échantillonnages, jeu, ...). Cependant, à part l'usage de [générateurs aléatoires physiques](https://fr.wikipedia.org/wiki/G%C3%A9n%C3%A9rateur_de_nombres_al%C3%A9atoires_mat%C3%A9riel) ou encore l'utilisation de [tables](https://fr.wikipedia.org/wiki/Table_de_nombres_al%C3%A9atoires), l'aléatoire semble cependant hors de portée d'un ordinateur, par essence déterministe.

{% lien %}
<https://www.random.org/>
{% endlien %}

Si un algorithme ne ne peut "créer" de nombres aléatoires, le relancer avec les mêmes paramètres redonnera exactement les mêmes résultats, on peut cependant des nombres ayant *l'air* d'être aléatoire. Ces nombres sont alors appelés ***nombres pseudo-aléatoires***.

Il nous faut cependant avant tout définir précisément ce qu'aléatoire veut dire avant de montrer deux méthodes permettant d'en générer.


Ca existe :

- [les nombres pseudo-aléatoire de python](https://docs.python.org/fr/3.14/library/random.html). Fonctionnent avec une seed.
- le modulo $x_{n+1} = a \cdot x_n + b \pmod p$ avec $p$ un nombre premier.

Ou encore les décimales de pi à partir de la $k$ème
voir des méthodes plus sophistiquée comme [les lsfr](../../sécurité/cryptographie/confidentialité/nombres-pseudo-aléatoires-cryptographiques/Rapport_de_Stage_Laura_Michelutti.pdf).


Ces générateur (python, ou encore le modulo avec un entier premier) sont parfait pour prédire le monde physique, les sorties sont bien uniformes et indétectables de l'aléatoire, mais pour les applications crypto on veut en plus non-prédictible.

Du coup $\pi$ marche pas non plus trop (<https://mathoverflow.net/questions/26942/is-pi-a-good-random-number-generator> et <https://www2.lbl.gov/Science-Articles/Archive/pi-random.html>).

Et les lsfr il faut travailler.

{% lien %}
[Différences entre les différents générateur pseudo-aléatoires](https://fr.eitca.org/cybersecurity/eitc-is-ccf-classical-cryptography-fundamentals/stream-ciphers/stream-ciphers-random-numbers-and-the-one-time-pad/examination-review-stream-ciphers-random-numbers-and-the-one-time-pad/what-are-the-key-differences-between-true-random-number-generators-trngs-pseudorandom-number-generators-prngs-and-cryptographically-secure-pseudorandom-number-generators-csprngs/)
{% endlien %}



<!-- > TBD TP
>
> - lsfr avec python etc.
> - les décimales de pi :
>   - sont aléatoires si tu ne sais pas que c'est elles.
>   - prendre les bits de la représentation binaire des décimales de pi et leur faire passer des tests d'aléatoire. 
> - humain (alternance de 0 et de 1) vs uniforme (meme proba 11110000 que 0101010) vs non predictable (crypto. Très non uniforme.)
> -->
> 


## TRNG

{% aller %}

[_Truly Random Number Generator_](nombres-aléatoires)

{% endaller %}

## PRNG

{% aller %}

[_Pseudo Random Number Generator_](nombres-pseudo-aléatoires)

{% endaller %}
