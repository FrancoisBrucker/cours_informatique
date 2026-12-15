import random


def tableau_croissant(n):
    return list(range(n))


def tableau_décroissant(n):
    return list(range(n - 1, -1, -1))


def tableau_aléatoire(n):
    T = list(range(n))
    random.shuffle(T)
    return T
