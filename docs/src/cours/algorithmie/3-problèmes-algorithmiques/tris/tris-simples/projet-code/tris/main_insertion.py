import numpy as np

from mesure_temps import calcul, calcul_n_max, affiche_complexité, affiche_complexité_3
from tableaux import tableau_croissant, tableau_décroissant, tableau_aléatoire
from tris import insertion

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

N_min = 1

T_max = 10**8  # 0.1s
N_max = calcul_n_max(calcule_max_insertion, N_min, T_max)
print("Pour", T_max / 10**9, "seconde, N_max =", N_max)

K = 10
Ns = [int(n) for n in np.linspace(N_min, N_max, K)]
print(Ns)

c_min = []
c_moy = []
c_max = []
for n in Ns:
    print("taille", n)
    c_min.append(calcule_min_insertion(n))
    print("     min :", c_min[-1], "; rapport :", c_min[-1] / n)
    c_max.append(calcule_max_insertion(n))
    print("     max :", c_max[-1], "; rapport :", c_max[-1] / n**2)
    c_moy.append(calcule_moyenne_insertion(n))
    print("     moy :", c_moy[-1], "; max / moy :", c_max[-1] / c_moy[-1])

affiche_complexité_3(Ns, c_min, c_moy, c_max)
affiche_complexité(Ns, c_min)
