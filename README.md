# 🧪 Gestionnaire de Protocoles de Test

Ce projet a été réalisé dans le cadre d'un **stage de deux semaines** au cours de ma formation en développement web.

Il s'agit d'une application web full-stack permettant de créer, gérer et compléter des protocoles de tests (attribution à des utilisateurs, définition des actions, résultats attendus et validation des résultats obtenus).

## 🚀 Technologies Utilisées

- **[Astro](https://astro.build/)** : Framework web, configuré ici en mode dynamique (SSR - Server-Side Rendering) pour gérer les routes API.
- **[Tailwind CSS](https://tailwindcss.com/)** : Framework CSS utilitaire pour la conception de l'interface.
- **[Supabase](https://supabase.com/)** : Utilisé comme base de données (PostgreSQL) et BaaS pour le stockage et la gestion des protocoles.
- **[Vercel](https://vercel.com/)** : Plateforme cloud utilisée pour le déploiement du projet, offrant une excellente intégration avec l'adaptateur SSR d'Astro.

## 🎯 Fonctionnalités Principales

- **Authentification** :
  - Accès protégé par mot de passe via un cookie de session sécurisé.
  - Middleware Astro bloquant toutes les pages et routes API sans session valide.
  - Déconnexion propre via suppression serveur du cookie.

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

> ⚠️ **Note développement local** : L'adaptateur `@astrojs/vercel` étant destiné à la production, le middleware d'authentification nécessite `@astrojs/node` pour fonctionner correctement en local. Il est déjà inclus dans les dépendances et le `astro.config.mjs` bascule automatiquement entre les deux selon l'environnement (`development` vs `production`).

3. Configurez les variables d'environnement. Créez un fichier `.env` à la racine du projet et ajoutez vos clés Supabase :

```env
# Supabase
SUPABASE_URL=votre_url_supabase
SUPABASE_ANON_KEY=votre_cle_anon_supabase

# Authentification
AUTH_PASSWORD=votre_mot_de_passe
COOKIE_NAME=votre_nom_de_cookie
COOKIE_VALUE=votre_valeur_de_cookie
```

_(⚠️ Assurez-vous d'avoir créé une table nommée `protocoles` dans votre projet Supabase avec au moins les colonnes `nom_projet` (texte) et `content` (JSONB))._

4. Lancez le serveur de développement :

```bash
npm run dev
```

## 🔐 Sécurité

- Le mot de passe et les identifiants de cookie sont stockés **uniquement en variables d'environnement**, jamais dans le code.
- Le middleware intercepte **toutes les requêtes** (pages et API) et bloque tout accès non authentifié.
- En cas d'appel API sans session, le serveur retourne une erreur `401` JSON.

## 🌍 Déploiement

Ce projet est prêt à être déployé sur **Vercel**. L'adaptateur `@astrojs/vercel` est déjà configuré dans `astro.config.mjs` pour garantir le bon fonctionnement du mode dynamique (SSR), indispensable pour les appels API vers Supabase en production.

```


```
