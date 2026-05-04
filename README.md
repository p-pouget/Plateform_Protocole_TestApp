# 🧪 Gestionnaire de Protocoles de Test

Ce projet a été réalisé dans le cadre d'un **stage de deux semaines** au cours de ma formation en développement web.

Il s'agit d'une application web permettant de créer, gérer et compléter des protocoles de tests (attribution à des utilisateurs, définition des actions, résultats attendus et validation des résultats obtenus).

## 🚀 Technologies Utilisées

- **[Astro](https://astro.build/)** : Framework web, configuré ici en mode dynamique (SSR - Server-Side Rendering) pour gérer les routes API.
- **[Tailwind CSS](https://tailwindcss.com/)** : Framework CSS utilitaire pour la conception de l'interface.
- **[Supabase](https://supabase.com/)** : Utilisé comme base de données (PostgreSQL) et BaaS pour le stockage et la gestion des protocoles.
- **[Vercel](https://vercel.com/)** : Plateforme cloud utilisée pour le déploiement du projet, offrant une excellente intégration avec l'adaptateur SSR d'Astro.

## 🎯 Fonctionnalités Principales

- **Espace Administration (`/admin`)** :
  - Création sur mesure d'une matrice de tests (ajout d'utilisateurs, d'actions spécifiques et du nombre d'itérations).
  - Définition des résultats attendus pour chaque action.
  - Tableau de bord pour consulter et supprimer les protocoles existants.
- **Espace Utilisateur (`/user`)** :
  - Accès à la liste complète des protocoles.
  - Validation des tests en temps réel (coche de réussite/échec, ajout de descriptions, signalement de bugs non liés et datation).

## 🛠️ Installation en Local

1. Clonez ce dépôt :

```bash
git clone <lien>
cd <nom-du-dossier>
```

2. Installez les dépendances :

```bash
npm install
```

3. Configurez les variables d'environnement. Créez un fichier `.env` à la racine du projet et ajoutez vos clés Supabase :

```env
SUPABASE_URL=votre_url_supabase
SUPABASE_ANON_KEY=votre_cle_anon_supabase
```

_(⚠️ Assurez-vous d'avoir créé une table nommée `protocoles` dans votre projet Supabase avec au moins les colonnes `nom_projet` (texte) et `content` (JSONB))._

4. Lancez le serveur de développement :

```bash
npm run dev
```

## 🌍 Déploiement

Ce projet est prêt à être déployé sur **Vercel**. L'adaptateur `@astrojs/vercel` est déjà configuré dans `astro.config.mjs` pour garantir le bon fonctionnement du mode dynamique (SSR), indispensable pour les appels API vers Supabase en production.

```

```
