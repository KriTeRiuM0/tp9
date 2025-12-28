/**
 * Composant d'affichage de la liste des comptes bancaires.
 * Effectue une requête HTTP au démarrage et affiche les résultats.
 */
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';

const CompteList = () => {
  const [donnees, setDonnees] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  // Fonction de récupération des données
  const chargerComptes = useCallback(async () => {
    try {
      setChargement(true);
      const reponse = await axios.get(`${API_BASE_URL}/comptes`);
      setDonnees(reponse.data);
      setErreur(null);
    } catch (err) {
      setErreur('Impossible de charger les données');
      console.error('Erreur de chargement:', err);
    } finally {
      setChargement(false);
    }
  }, []);

  // Exécution au montage du composant
  useEffect(() => {
    chargerComptes();
  }, [chargerComptes]);

  // Affichage pendant le chargement
  if (chargement) {
    return (
      <div className="container mt-4 text-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  // Affichage en cas d'erreur
  if (erreur) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">{erreur}</div>
        <button className="btn btn-primary" onClick={chargerComptes}>
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Comptes Bancaires</h2>
        <span className="badge bg-secondary">{donnees.length} comptes</span>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th scope="col">#</th>
              <th scope="col">Montant</th>
              <th scope="col">Ouverture</th>
              <th scope="col">Catégorie</th>
            </tr>
          </thead>
          <tbody>
            {donnees.map((item) => (
              <tr key={item.id}>
                <th scope="row">{item.id}</th>
                <td className="text-end">{item.solde.toLocaleString('fr-FR')} €</td>
                <td>{item.dateCreation}</td>
                <td>
                  <span className={`badge ${item.type === 'EPARGNE' ? 'bg-success' : 'bg-primary'}`}>
                    {item.type}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CompteList;