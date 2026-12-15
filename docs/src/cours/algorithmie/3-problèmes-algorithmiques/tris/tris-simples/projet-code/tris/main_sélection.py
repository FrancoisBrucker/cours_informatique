import numpy as np

from mesure_temps import calcul, calcul_n_max, affiche_complexité
from tableaux import tableau_croissant
from tris import sélection


def sélection_copie(T):
    sélection(list(T))


def calcule_max_sélection(n):
    return calcul(sélection_copie, (tableau_croissant(n),), rep=5)


N_min = 1

T_max = 10**8  # 0.1s
N_max = calcul_n_max(calcule_max_sélection, N_min, T_max)
print("Pour", T_max / 10**9, "seconde, N_max =", N_max)

K = 10
Ns = [int(n) for n in np.linspace(N_min, N_max, K)]
print(Ns)

c_max = []
for n in Ns:
    print("taille", n)
    c_max.append(calcule_max_sélection(n))
    print("     max :", c_max[-1], "; rapport :", c_max[-1] / n**2)

affiche_complexité(Ns, c_max)
