/**
 * Formulaire de création de nouveau compte bancaire.
 * Gère la saisie et l'envoi des données vers l'API.
 */
import React, { useState, useCallback } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';

const TYPES_COMPTE = [
  { valeur: 'COURANT', libelle: 'Compte Courant' },
  { valeur: 'EPARGNE', libelle: 'Compte Épargne' }
];

const CompteForm = () => {
  // État initial du formulaire
  const [formulaire, setFormulaire] = useState({
    montant: '',
    dateOuverture: '',
    categorieCompte: 'COURANT'
  });

  const [enCours, setEnCours] = useState(false);
  const [notification, setNotification] = useState({ type: '', message: '' });

  // Gestion des changements de champs
  const gererChangement = useCallback((evenement) => {
    const { name, value } = evenement.target;
    setFormulaire(precedent => ({
      ...precedent,
      [name]: value
    }));
  }, []);

  // Réinitialisation du formulaire
  const reinitialiser = useCallback(() => {
    setFormulaire({
      montant: '',
      dateOuverture: '',
      categorieCompte: 'COURANT'
    });
  }, []);

  // Soumission du formulaire
  const soumettre = useCallback(async (evenement) => {
    evenement.preventDefault();

    if (!formulaire.montant || !formulaire.dateOuverture) {
      setNotification({ type: 'warning', message: 'Veuillez remplir tous les champs' });
      return;
    }

    setEnCours(true);

    try {
      const donnees = {
        solde: parseFloat(formulaire.montant),
        dateCreation: formulaire.dateOuverture,
        type: formulaire.categorieCompte
      };

      await axios.post(`${API_BASE_URL}/comptes`, donnees);
      setNotification({ type: 'success', message: 'Compte créé avec succès!' });
      reinitialiser();
    } catch (err) {
      setNotification({ type: 'danger', message: 'Échec de la création du compte' });
    } finally {
      setEnCours(false);
    }
  }, [formulaire, reinitialiser]);

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Nouveau Compte</h5>
        </div>
        <div className="card-body">
          {notification.message && (
            <div className={`alert alert-${notification.type} alert-dismissible`}>
              {notification.message}
              <button type="button" className="btn-close"
                onClick={() => setNotification({ type: '', message: '' })} />
            </div>
          )}

          <form onSubmit={soumettre}>
            <div className="mb-3">
              <label className="form-label">Montant initial (€)</label>
              <input
                type="number"
                name="montant"
                className="form-control"
                value={formulaire.montant}
                onChange={gererChangement}
                placeholder="0.00"
                step="0.01"
                min="0"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Date d'ouverture</label>
              <input
                type="date"
                name="dateOuverture"
                className="form-control"
                value={formulaire.dateOuverture}
                onChange={gererChangement}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Type de compte</label>
              <select
                name="categorieCompte"
                className="form-select"
                value={formulaire.categorieCompte}
                onChange={gererChangement}
              >
                {TYPES_COMPTE.map(option => (
                  <option key={option.valeur} value={option.valeur}>
                    {option.libelle}
                  </option>
                ))}
              </select>
            </div>

            <div className="d-grid gap-2">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={enCours}
              >
                {enCours ? 'Création en cours...' : 'Créer le compte'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CompteForm;