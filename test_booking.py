# Fichier: test_booking.py
import pytest
from booking_engine import calculer_prix_chambre


# Test 1: Cas nominal simple
def test_cas_nominal_simple():
    """Chambre standard, basse saison, sans vue mer, 3 nuits"""
    prix = calculer_prix_chambre("standard", "basse", False, 3)
    assert prix == 300.0


# Test 2: Cas complexe cumulant toutes les règles
def test_cas_complexe_toutes_regles():
    """Suite, haute saison, vue mer, 10 nuits (long séjour)"""
    # Prix de base: 250€
    # + Vue mer: +20€ = 270€/nuit
    # x 10 nuits = 2700€
    # x Haute saison (+50%): 2700 * 1.5 = 4050€
    # - Réduction long séjour (-10%): 4050 * 0.9 = 3645€
    prix = calculer_prix_chambre("suite", "haute", True, 10)
    assert prix == 3645.0


# Test 3: Erreur - Durée négative
def test_erreur_duree_negative():
    """La durée doit être positive"""
    with pytest.raises(ValueError, match="La durée du séjour doit être positive"):
        calculer_prix_chambre("standard", "basse", False, -1)


# Test 4: Erreur - Type de chambre inconnu
def test_erreur_type_chambre_inconnu():
    """Type de chambre invalide"""
    with pytest.raises(ValueError, match="Type de chambre inconnu"):
        calculer_prix_chambre("deluxe", "basse", False, 3)


# Test 5: Erreur - Saison invalide
def test_erreur_saison_invalide():
    """Saison inconnue"""
    with pytest.raises(ValueError, match="Saison inconnue"):
        calculer_prix_chambre("standard", "moyenne", False, 3)


# Test 6: Chambre avec vue mer
def test_chambre_vue_mer():
    """Standard avec vue mer, basse saison, 2 nuits"""
    # 100€ + 20€ vue mer = 120€/nuit x 2 = 240€
    prix = calculer_prix_chambre("standard", "basse", True, 2)
    assert prix == 240.0


# Test 7: Haute saison sans autres options
def test_haute_saison():
    """Suite en haute saison, sans vue mer, 5 nuits"""
    # 250€ x 5 nuits = 1250€ x 1.5 (haute saison) = 1875€
    prix = calculer_prix_chambre("suite", "haute", False, 5)
    assert prix == 1875.0


# Test 8: Réduction long séjour
def test_reduction_long_sejour():
    """Standard, basse saison, 8 nuits (juste au-dessus du seuil)"""
    # 100€ x 8 = 800€ x 0.9 (réduction) = 720€
    prix = calculer_prix_chambre("standard", "basse", False, 8)
    assert prix == 720.0