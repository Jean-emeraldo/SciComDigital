# Déploiement sur Vercel

Le projet déploie le frontend Vite et l'API Django avec la configuration de
`vercel.json`. En production, Django refuse de démarrer si sa clé secrète ou
sa base PostgreSQL ne sont pas configurées.

## Variables d'environnement Vercel

Dans **Vercel → Project → Settings → Environment Variables**, ajoutez :

| Variable | Valeur |
| --- | --- |
| `DATABASE_URL` | **Obligatoire.** Exemple : `postgresql://<user>:<password>@<host>:5432/<database>?sslmode=require`. Encodez les caractères spéciaux du nom d'utilisateur/mot de passe en URL. |
| `DJANGO_SECRET_KEY` | **Obligatoire.** Secret aléatoire généré localement avec la commande ci-dessous; jamais publié dans Git. |
| `DJANGO_DEBUG` | À définir à `False` pour Production et Preview (valeur par défaut sûre sur Vercel). |
| `ADMIN_LOGIN_EMAIL` | **Obligatoire pour la connexion admin.** Exemple de forme : `admin@example.com`; remplacez par l'adresse réelle du compte admin autorisé. |
| `DJANGO_ALLOWED_HOSTS` | Facultatif. Hôtes personnalisés séparés par des virgules, par ex. `site.example.com,www.site.example.com`; Vercel ajoute ses domaines automatiquement. |
| `CORS_ALLOWED_ORIGINS` | Facultatif si frontend et API partagent le domaine Vercel. Sinon, origines complètes, par ex. `https://site.example.com,https://www.site.example.com`. Les domaines Vercel sont ajoutés automatiquement. |
| `CSRF_TRUSTED_ORIGINS` | Facultatif. Origines complètes séparées par des virgules, par ex. `https://site.example.com`, si des formulaires/admin utilisent un domaine distinct. |
| `CORS_ALLOW_CREDENTIALS` | Facultatif; défaut `False`. Exemple `False`; ne mettre `True` que pour l'authentification par cookies entre origines différentes. |
| `AI_API_KEY` | Facultatif; requis uniquement pour l'assistant IA. Exemple : clé du fournisseur ajoutée comme variable secrète Vercel, jamais au frontend. |
| `AI_API_BASE_URL` | Facultatif; défaut et exemple `https://api.openai.com/v1`. |
| `AI_MODEL` | Facultatif; défaut et exemple `gpt-4o-mini`. |
| `AI_TIMEOUT_SECONDS` | Facultatif; défaut et exemple `45`. |
| `DB_SSLMODE` | Facultatif; défaut et exemple `require` sur Vercel. Le paramètre `sslmode` de `DATABASE_URL` est prioritaire. |
| `DB_CONN_MAX_AGE` | Facultatif; défaut et exemple `0` sur Vercel. |
| `VITE_API_URL` | Facultatif, côté frontend; défaut et exemple `/api`, utilisé par les routes de `vercel.json`. N'y mettez aucun secret. |

`DB_NAME`, `DB_ENGINE`, `DB_USER`, `DB_PASSWORD`, `DB_HOST` et `DB_PORT` ne
sont qu'une configuration de secours pour PostgreSQL local; ne les ajoutez
pas à Vercel lorsque `DATABASE_URL` est utilisé. `VERCEL`, `VERCEL_URL`,
`VERCEL_PROJECT_PRODUCTION_URL` et `VERCEL_BRANCH_URL` sont fournis par
Vercel. Le projet ne lit aucune variable de connexion courriel/SMTP.

Ajoutez-les aux environnements Vercel concernés (**Production** et, si vous
utilisez les déploiements de prévisualisation, **Preview**). L'erreur
`PostgreSQL DATABASE_URL must be configured for production deployment` signifie
que Vercel ne reçoit pas `DATABASE_URL` : ajoutez-la avant de relancer le build.
Elle est nécessaire au chargement des paramètres Django lui-même, avant que
les fonctions backend puissent démarrer. Ne placez pas de secrets dans le
dépôt ou le frontend.
Utilisez une base de test distincte pour **Preview**; ne faites pas pointer les
déploiements de prévisualisation vers la base de production.

Générez une clé localement avec :

```bash
python -c "import secrets; print(secrets.token_urlsafe(50))"
```

Copiez le résultat directement dans la variable Vercel `DJANGO_SECRET_KEY`.
N'envoyez pas cette valeur dans le dépôt ou dans une conversation.

Après avoir enregistré les variables, relancez le déploiement : Vercel ne
reprend pas les nouvelles variables dans un déploiement déjà lancé.

## Erreurs de configuration

- `DJANGO_SECRET_KEY must be configured in Vercel Environment Variables` :
  ajoutez `DJANGO_SECRET_KEY` dans les paramètres Vercel. Cette variable est
  l'erreur rapportée dans les logs du déploiement.
- `DATABASE_URL must be configured in Vercel Environment Variables` :
  ajoutez l'URL PostgreSQL dans Vercel → Project → Settings → Environment
  Variables pour Production et Preview, puis relancez le déploiement.
- `DATABASE_URL must be a valid PostgreSQL connection URL` :
  vérifiez le schéma PostgreSQL, l'identifiant, le mot de passe, l'hôte, le
  port et le nom de base. Encodez en pourcentage les caractères réservés dans
  le nom d'utilisateur et le mot de passe (`@` → `%40`, `#` → `%23`, `/` →
  `%2F`, `:` → `%3A`).

Vercel fournit automatiquement `VERCEL`, `VERCEL_URL`,
`VERCEL_PROJECT_PRODUCTION_URL` et `VERCEL_BRANCH_URL`; Django s'en sert pour
autoriser les hôtes, origines CORS et origines CSRF correspondants. Ne créez
pas de variables Vercel manuelles pour ces valeurs de plateforme.

Il n'y a pas de variables SMTP dans ce projet : Django utilise actuellement
`django.core.mail.backends.console.EmailBackend`. Aucun envoi SMTP n'est
configuré ou nécessaire au démarrage.

`psycopg==3.3.10` et `psycopg-binary==3.3.10` sont déjà dans
`backend/requirements.txt`; psycopg2 n'est pas utilisé et ne doit pas être
ajouté. `Pillow` y est aussi requis par les champs `ImageField` du projet.
Le parseur standard `urllib.parse` lit les URL
PostgreSQL `postgres://` et `postgresql://`, décode les identifiants URL et
transmet le paramètre `sslmode` à psycopg.

Vercel construit le backend depuis `backend/`, y détecte `manage.py` et charge
`config.wsgi:application`; `vercel.json` route `/api/` et `/admin/` vers Django
et les autres chemins vers Vite. La base du message d'erreur est donc
l'absence de `DATABASE_URL` dans les réglages Vercel, pas un format de route
ou un pilote PostgreSQL manquant.

### Appliquer les migrations en production

N'exécutez pas `migrate` dans le build Vercel : le build est aussi lancé pour
les previews et peut être parallèle ou annulé. Après avoir renseigné les
variables et avant d'utiliser la base (ou après un déploiement qui ajoute une
migration), installez d'abord les dépendances Python et récupérez les variables
de Production localement :

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cd ..
vercel env pull .env.vercel.production --environment=production
cd backend
python -c 'from dotenv import load_dotenv; load_dotenv("../.env.vercel.production"); from django.core.management import execute_from_command_line; execute_from_command_line(["manage.py", "migrate", "--noinput"])'
```

`.env.vercel.production` est ignoré par Git. Cette commande vise la base de
production; vérifiez `DATABASE_URL` dans les paramètres Vercel et ne l'affichez
pas dans un terminal partagé. Vérifiez ensuite avec
`./venv/bin/python manage.py showmigrations`.

### Fichiers statiques

`STATIC_ROOT = BASE_DIR / "staticfiles"` est déjà configuré. Vercel exécute
`collectstatic` pendant le build Django et sert les fichiers collectés depuis
son CDN; WhiteNoise n'est pas nécessaire sur Vercel. Les fichiers téléversés
par les utilisateurs (`MEDIA_ROOT`) ne sont pas un stockage persistant sur
Vercel : utilisez un stockage objet si l'application doit conserver ces images.

## PostgreSQL local et migration depuis SQLite

### Créer la base

Dans pgAdmin, connectez-vous au serveur PostgreSQL local, ouvrez le Query Tool
sur la base de maintenance `postgres`, puis exécutez
[`backend/create_database.sql`](./backend/create_database.sql) seulement si
`scicomdigital_db` n'existe pas déjà. La commande échoue si la base existe. Le
rôle connecté devient propriétaire de la nouvelle base.

Dans `backend/.env` (ne le remplacez pas s'il contient déjà votre configuration),
configurez les identifiants du rôle propriétaire :

```dotenv
DATABASE_URL=
DB_NAME=scicomdigital_db
DB_USER=<votre_role_postgres>
DB_PASSWORD=<votre_mot_de_passe>
DB_HOST=127.0.0.1
DB_PORT=5432
```

Le rôle doit avoir le droit de se connecter et de créer les tables. Ne stockez
pas de vrais mots de passe dans le dépôt. Les mêmes variables sont documentées
dans [`backend/.env.example`](./backend/.env.example).

### Créer le schéma Django

Depuis le dossier `backend`, activez l'environnement Python du projet, puis
appliquez et vérifiez les migrations :

```bash
source venv/bin/activate
python manage.py migrate
python manage.py showmigrations
```

Sous Windows, activez plutôt `venv\Scripts\activate` dans PowerShell. Django
choisit PostgreSQL lorsque `DATABASE_URL` ou `DB_NAME` est renseigné; laissez
les deux vides pour utiliser `db.sqlite3`.

### Transférer des données SQLite existantes

Exportez les données depuis SQLite **avant** de pointer Django vers PostgreSQL.
Les variables vides ci-dessous prennent le pas sur celles de `.env` et
sélectionnent SQLite. La migration préalable crée les tables des applications
avant l'export. Le fichier temporaire peut contenir des données personnelles et
des mots de passe hachés : gardez-le hors du dépôt et supprimez-le après
l'import.

```bash
cd backend
DJANGO_DEBUG=True DATABASE_URL= DB_NAME= DB_USER= DB_PASSWORD= \
  ./venv/bin/python manage.py migrate
DJANGO_DEBUG=True DATABASE_URL= DB_NAME= DB_USER= DB_PASSWORD= \
  ./venv/bin/python manage.py dumpdata \
  --natural-foreign --natural-primary \
  --exclude contenttypes --exclude auth.permission \
  --exclude sessions --exclude admin.logentry \
  --indent 2 > /tmp/scicom-data.json
```

Configurez ensuite `backend/.env` pour PostgreSQL, puis importez les données :

```bash
python manage.py migrate
python manage.py loaddata /tmp/scicom-data.json
```

Dans la copie de `backend/db.sqlite3` examinée pour ce projet, il n'y a pas de
tables applicatives ni d'utilisateurs : elle ne contient que les tables Django
internes, sans données métier à transférer. Le transfert de données décrit
ci-dessus ne sera utile que si vous disposez d'une autre base SQLite déjà
alimentée.

## Démarrer frontend et backend en local

L'erreur Vite `ECONNREFUSED 127.0.0.1:8000` signifie que Django n'est pas
démarré sur le port attendu par le proxy Vite. Dans deux terminaux distincts,
depuis la racine du dépôt, lancez :

```bash
npm --prefix frontend run dev:backend
npm --prefix frontend run dev
```

Le raccourci backend utilise `backend/venv` et démarre Django sur
`127.0.0.1:8000`. Configurez d'abord PostgreSQL et les identifiants locaux
dans `backend/.env`, puis gardez les deux terminaux ouverts pendant le
développement.

La migration Django `publications.0003` copie également les anciennes
publications de l'application `services` vers la table actuelle `publications`
avant que la migration suivante ne retire l'ancienne table. Les identifiants,
contenus, images et dates sont conservés.

## Configurer le compte administrateur

La connexion au tableau de bord se fait par adresse e-mail et mot de passe.
Après avoir configuré PostgreSQL, lancez depuis `backend` :

Ajoutez d'abord l'adresse autorisée dans `backend/.env`, par exemple :

```dotenv
ADMIN_LOGIN_EMAIL=votre-adresse@example.com
```

Puis lancez la commande depuis la racine du dépôt :

```bash
./backend/venv/bin/python backend/manage.py configure_admin
```

La connexion refuse toute adresse différente de `ADMIN_LOGIN_EMAIL`. La
commande configure l'unique compte administrateur actif avec cette adresse,
puis demande le nouveau mot de passe deux fois avec saisie masquée. Django
enregistre uniquement son empreinte sécurisée; email et mot de passe ne sont
pas écrits dans le code ou les fichiers suivis par Git. Elle s'arrête si la
base contient zéro ou plusieurs comptes administrateurs. Si vous êtes déjà
dans `backend`, utilisez plutôt `./venv/bin/python manage.py configure_admin`.
