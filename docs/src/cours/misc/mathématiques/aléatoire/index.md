---
layout: layout/post.njk

title: Aléatoire

eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---

## Probabilités 

Petit précis de probabilité discrète qui devrait rassembler en un tout concis toutes les définitions et propriétés utiles en informatique :

{% aller %}
[Probabilités (discrètes)](./probabilités)
{% endaller %}

## Lois classiques

Lois Utilisés en informatique (mais vraiment pas que) :

{% aller %}
[Lois de probabilités classiques](./lois-classiques)
{% endaller %}

## Tests statistiques

Vérifier qu'une suite de nombres ressemble à une suite aléatoire, et évaluer les générateurs pseudo-aléatoires :

{% aller %}
[Tests statistiques](./tests-statistiques)
{% endaller %}

<!-- TBD à ajouter lorsque l'on en aura besoin

## Fonction génératrice

> TBD utiliser les fct génératrice pour la combinatoire.

## Méthode probabiliste

- simple
- avec altération
- lemme local de Lovász

> TBD trouver un exemple pas graphe.
 
 

## Exemple : en sécurité

> TBD utile ?  sûrement à étoffer.


En sécurité on utilisera souvent la notation suivante pour expliciter les variables aléatoires :

{% definition "Variable aléatoire de loi donnée" %}

On définit $u \xleftarrow{\mathbb{P}} \mathcal{U}$ comme étant une variable aléatoire :

- prenant ses valeurs dans $\mathcal{U}$
- suivant la loi de probabilité $\mathbb{P}$

{% enddefinition %}

Les lois de probabilités pouvant changer on les précisera si nécessaires en utilisant la notation suivante :

{% definition "Probabilité d'une variable aléatoire de loi donnée" %}

<div>
$$
{\Pr}_{u \xleftarrow{\mathbb{P}} \mathcal{U}}[u = x] \coloneqq \Pr[(u \xleftarrow{\mathbb{P}} \mathcal{U})^{-1} = x]
$$
</div>

{% enddefinition %}

On aura typiquement :

- $\Omega = \\{0, 1\\}^n$ l'ensemble des clés
- probabilité uniforme
- la variable aléatoire associée est le chiffre : $E(k, m)$

Ou, si l'on s'intéresse à un couple $(m_0, m_1)$ de deux mots de longueur $L$ :

- l'univers est tout ce qui arrive : $\Omega = \\{0, 1\\}^L \times \\{0, 1\\}^L$ et correspond aux deux mots
- probabilité uniforme
- les variables aléatoires :
  - $M_0 : \Omega \rightarrow \\{0, 1\\}^L$
  - $M_1 : \Omega \rightarrow \\{0, 1\\}^L$

-->
