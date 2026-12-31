# Mon Budget

Application web de budget personnel : revenus, dépenses, budgets par catégorie et objectifs d'épargne.

React 18, TypeScript, Vite, Tailwind CSS, Firebase (Authentication et Firestore).

*Capture réalisée avec des données d’exemple.*

![Tableau de bord : revenus, dépenses du mois et graphique par catégorie](docs/tableau-de-bord.png)

## Fonctionnalités

- Création de compte et connexion par e-mail
- Saisie des revenus et des dépenses, avec le solde
- Budget par catégorie, comparé aux dépenses réelles
- Graphique des dépenses du mois par catégorie, et moyenne par mois
- Objectifs d'épargne avec leur progression

Chaque utilisateur a ses propres données, rangées sous `users/{uid}` dans Firestore.

## Lancer le projet

Il faut Node.js 18 ou plus.

```bash
npm ci
npm run dev
npm test
```

La configuration Firebase se trouve dans `src/config/firebase.ts`. Pour utiliser votre propre base, remplacez-la par celle de votre projet Firebase.

## Limites actuelles

- Le thème sombre est commencé, mais pas encore accessible.
- Un objectif d'épargne est créé avec des valeurs par défaut. Il ne peut pas encore être modifié depuis l'interface.
- Les tests couvrent les calculs, pas encore les écrans ni Firebase.

Projet personnel de 2024, commencé avec Bolt sur StackBlitz.
