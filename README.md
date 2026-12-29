# Noora Store

Boutique en ligne de tissus, vêtements et accessoires, avec un espace de gestion.

| Partie | Technologies |
|---|---|
| Frontend | React 19, React Router, Vite |
| Backend | Java 17, Spring Boot 4, Spring Security, Spring Data JPA |
| Base de données | PostgreSQL, schéma versionné avec Flyway |

## Démarrage

Prérequis : Java 17+, Node.js 22+, PostgreSQL.

1. Créer les deux bases (la seconde ne sert qu'aux tests) :

   ```sql
   CREATE DATABASE noora_store_spring;
   CREATE DATABASE noora_store_spring_test;
   ```

2. Copier `.env.example` en `.env` et renseigner les mots de passe.

3. Lancer le backend (http://localhost:8080) :

   ```powershell
   cd backend
   .\mvnw.cmd spring-boot:run
   ```

4. Dans un second terminal, lancer le frontend (http://localhost:5173) :

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

Au premier démarrage, le backend crée les tables, le compte administrateur défini dans `.env` et le catalogue de
démonstration. L'espace de gestion est sur http://localhost:5173/gestion.

`ADMIN_PASSWORD` ne sert qu'à la création du compte : le modifier ensuite n'a aucun effet.

> Si Maven échoue avec `JAVA_HOME` ou « était inattendu », la variable contient des guillemets en trop. La corriger dans
> les variables d'environnement de Windows, ou seulement pour le terminal ouvert :
> `$env:JAVA_HOME = "C:\Program Files\Java\jdk-17"`

## Structure

```
backend/src/main/java/tg/noora/store/
├── config/       sécurité, configuration web, propriétés
├── common/       erreurs, stockage des images, utilitaires
├── auth/         inscription, connexion, session
├── user/         utilisateurs et rôles
├── catalog/      category/, product/, favorite/
├── cart/         panier
├── order/        commandes
├── contact/      messages de contact
├── home/         données de la page d'accueil
├── dashboard/    tableau de bord
└── seed/         compte administrateur et catalogue de démonstration

frontend/src/
├── app/          point d'entrée, routes
├── layouts/      habillage de la boutique et de l'espace de gestion
├── features/     une fonctionnalité par dossier (pages, composants, appels API)
└── shared/       composants, hooks, client API et styles communs
```

Dans chaque module du backend : le contrôleur gère le HTTP, le service les règles métier, le repository l'accès aux
données ; les DTO (`dto/`) définissent ce qui entre et sort de l'API. Les contrôleurs `Admin…` sont servis sous
`/api/admin` et réservés au rôle `ADMIN`.

Pour modifier le schéma, ajouter une migration `V2__….sql` dans `backend/src/main/resources/db/migration` ; ne jamais
modifier une migration déjà appliquée.

## Tests et vérifications

```powershell
cd backend;  .\mvnw.cmd test
cd frontend; npm run lint; npm run build
```

Les tests du backend vident la base `DB_TEST_NAME` à chaque exécution.

## Version vitrine (Vercel)

Une version sans serveur ni base de données : catalogue intégré au site, commande et contact par WhatsApp.
Sur Vercel, le dossier racine du projet est `frontend` et `frontend/vercel.json` contient la configuration ; chaque envoi sur `master` met le site à jour.

Après une modification des produits, serveur démarré :

```bash
cd frontend
npm run export:vitrine
```

puis envoyer sur GitHub `frontend/src/showcase/catalogue.json` et `frontend/public/img/catalogue/` (s'il existe).

## Docker

```powershell
docker compose up --build
```

Le site est alors servi sur http://localhost. En production, le placer derrière HTTPS, mettre `COOKIE_SECURE=true` et
choisir un mot de passe administrateur solide.
