# Callista Portal - Architecture Notes

## Components
- Next.js 14 (App Router, TypeScript)
- Prisma ORM connected to PostgreSQL
- NextAuth (a ajouter) pour la gestion des comptes clients et admins
- Storage S3 compatible (Supabase Storage ou AWS S3) pour les PDF
- File router: API route `/api/documents/upload` + route `/api/documents/presign`

## Data model (Prisma)
- `User`: id, email, password hash, name, role (ADMIN ou CLIENT), timestamps
- `Document`: id, userId, title, description, fileKey (chemin dans le bucket), uploadedAt
- Liens additionnels prevus: `uploadedBy` (staff Callista), tags, categorie

## Flux de depot de document
1. L'application back-office Callista demande une URL presignee via `/api/documents/presign` en envoyant `userId`, `fileName`, `mimeType`.
2. Le portail verifie les permissions (role ADMIN) puis retourne une URL presignee S3 + met a jour une entree temporaire en base.
3. L'application back-office charge le fichier directement vers le storage avec l'URL presignee.
4. Une fois l'upload termine, le back-office appelle `/api/documents/confirm` avec les meta donnees (taille, titre, description). La route finalise l'enregistrement en base et envoie une notification au client.
5. Les clients authentifies consultent `/client/documents`. Une route `GET /api/documents` renvoie les fichiers, chaque lien est signe dynamiquement.

## Authentification
- NextAuth avec adaptateur Prisma
- Providers prevus: email + mot de passe (clients), OAuth interne pour l'equipe Callista
- Middlewares: proteger `/client/**` et `/api/documents/**`

## Stockage et securite
- Buckets separes: `public-marketing` (assets vitrine) et `client-documents` (prive)
- Politique bucket: acces prive uniquement, lecture via URL presignee de courte duree
- Clefs presignees generees cote serveur via SDK du provider (Supabase, AWS SDK ou R2)

## Integration avec l'application existante
1. Ajouter un parametre `CALLISTA_PORTAL_API_URL` et `CALLISTA_PORTAL_API_KEY` dans l'application existante.
2. Depuis l'app, poster les documents via `POST /api/documents/presign` puis upload direct, suivi d'un `POST /api/documents/confirm`.
3. Mettre a jour les workflows existants pour pointer vers le portail client pour la consultation.

## Taches suivantes
1. Ajouter NextAuth + Prisma adapter, creer les routes d'auth.
2. Mettre en place la configuration Supabase (ou AWS) et stocker les secrets via `.env`.
3. Creer les routes API `presign`, `confirm`, `list` et `delete`.
4. Connecter Prisma (prisma migrate dev) et brancher le tableau de bord client sur la base.
5. Integrer la fonctionnalite d'envoi depuis l'application actuelle (SDK interne ou REST simple).

## CMS et personnalisation (Sanity)
- Studio disponible via `npm run studio` ou sur la route `/studio` du portail.
- Schemas definis dans `sanity/schemas`, la page d'accueil correspond au document `homePage`.
- Variables d'environnement a renseigner: `NEXT_PUBLIC_SANITY_PROJECT_ID` et `NEXT_PUBLIC_SANITY_DATASET`.
- La page d'accueil (`src/app/page.tsx`) lit les contenus Sanity et retombe sur un fallback statique si aucun document publie n'est trouve.
- Evolutions envisagees: gestion des menus, logos, sections additionnelles et preview temps reel pour les equipes marketing.

