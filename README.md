# TP9 - Client React pour API REST Bancaire

```
╔══════════════════════════════════════════════════════════════╗
║   🌐 FRONTEND REACT + BACKEND SPRING BOOT                    ║
║   Application de gestion de comptes bancaires                ║
╚══════════════════════════════════════════════════════════════╝
```

## 📋 Description

Application **React** consommant l'API REST du TP8 pour afficher et gérer des comptes bancaires via une interface web moderne.

## 🧰 Technologies

- **React** 18 - Framework UI
- **Axios** - Client HTTP
- **Bootstrap 5** - CSS Framework
- **Spring Boot** - Backend API (TP8)

## 📂 Architecture

```
src/
├── components/
│   ├── CompteList.js   → Tableau des comptes (GET)
│   └── CompteForm.js   → Formulaire d'ajout (POST)
├── config.js           → URL de l'API backend
├── App.js              → Composant racine
└── index.js            → Point d'entrée React
```

## ⚡ Démarrage Rapide

```bash
# 1. Lancer le backend (TP8)
cd ../TP8 && mvn spring-boot:run

# 2. Installer les dépendances
npm install

# 3. Démarrer React
npm start
```

**Frontend**: http://localhost:3000  
**Backend API**: http://localhost:8082

## ⚙️ Configuration

Modifier `src/config.js` pour pointer vers votre backend:

```javascript
const API_BASE_URL = "http://localhost:8082/banque";
```

## 🎬 Démonstration

https://github.com/user-attachments/assets/b5b84bf6-6d29-4c8a-9780-30b55ec1ceb9

## 📡 Flux de Données

```
┌─────────────┐    HTTP/JSON    ┌─────────────┐    JPA    ┌────────┐
│   React     │ ◄────────────► │ Spring Boot │ ◄───────► │   H2   │
│  Frontend   │    Axios        │   Backend   │           │   DB   │
└─────────────┘                 └─────────────┘           └────────┘
```

---
*TP9 - Intégration Frontend/Backend*
