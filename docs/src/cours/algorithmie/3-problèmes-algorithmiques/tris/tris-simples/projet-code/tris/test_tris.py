from tris import insertion


def test_insertion_croissant():
    tab = [1, 2, 3]
    insertion(tab)

    assert tab == [1, 2, 3]


def test_insertion_décroissant():
    tab = [3, 2, 1]
    insertion(tab)

    assert tab == [1, 2, 3]


def test_insertion_mélangé():
    tab = [2, 3, 1]
    insertion(tab)

    assert tab == [1, 2, 3]
