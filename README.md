# Mon Budget

Application web de budget personnel : revenus, dépenses, budgets par catégorie et objectifs d'épargne.

React 18, TypeScript, Vite, Tailwind CSS, Firebase (Authentication et Firestore).

## Fonctionnalités

- Création de compte et connexion par e-mail
- Saisie des revenus et des dépenses, avec le solde
- Budget par catégorie, comparé aux dépenses réelles
- Répartition des dépenses et moyenne par mois
- Objectifs d'épargne avec leur progression

Chaque utilisateur a ses propres données, rangées sous `users/{uid}` dans Firestore.

## Lancer le projet

Il faut Node.js 18 ou plus.

```bash
npm ci
npm run dev
```

La configuration Firebase se trouve dans `src/config/firebase.ts`. Pour utiliser votre propre base, remplacez-la par celle de votre projet Firebase.

## Limites actuelles

- Le graphique de répartition du tableau de bord n'est pas encore dessiné. Les montants par catégorie sont affichés en dessous.
- Le thème sombre est commencé, mais pas encore accessible.
- Un objectif d'épargne est créé avec des valeurs par défaut. Il ne peut pas encore être modifié depuis l'interface.
- Il n'y a pas de tests automatiques.

Projet personnel de 2024, commencé avec Bolt sur StackBlitz.
