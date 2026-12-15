from tableaux import tableau_croissant, tableau_décroissant, tableau_aléatoire


def test_tableau_croissant_vide():
    assert tableau_croissant(0) == []


def test_tableau_croissant_trois():
    assert tableau_croissant(3) == [0, 1, 2]


def test_tableau_décroissant_vide():
    assert tableau_décroissant(0) == []


def test_tableau_décroissant_trois():
    assert tableau_décroissant(3) == [2, 1, 0]


def test_tableau_aléatoire_éléments():
    T = tableau_aléatoire(10)
    assert sorted(T) == list(range(10))
