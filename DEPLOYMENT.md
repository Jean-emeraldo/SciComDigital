# Déploiement sur Vercel

Le projet déploie le frontend Vite et l'API Django avec la configuration de
`vercel.json`. En production, Django refuse de démarrer si sa clé secrète ou
sa base PostgreSQL ne sont pas configurées.

## Variables d'environnement Vercel

Dans **Vercel → Project → Settings → Environment Variables**, ajoutez :

| Variable | Valeur |
| --- | --- |
| `DJANGO_SECRET_KEY` | Une clé aléatoire privée (voir ci-dessous) |
| `DJANGO_DEBUG` | `False` |
| `DATABASE_URL` | L'URL de connexion PostgreSQL fournie par votre hébergeur de base de données |
| `ADMIN_LOGIN_EMAIL` | L'adresse e-mail unique autorisée à se connecter comme administrateur |

Ajoutez-les aux environnements Vercel concernés (**Production** et, si vous
utilisez les déploiements de prévisualisation, **Preview**). Ne placez pas la
clé secrète ni l'URL de base de données dans le dépôt ou dans le frontend.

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
- `PostgreSQL DATABASE_URL must be configured for production deployment` :
  ajoutez `DATABASE_URL` avec une URL PostgreSQL valide. C'est l'erreur
  suivante que Django signalera si la clé est configurée mais que la base ne
  l'est pas.

Vercel fournit automatiquement les variables d'URL utilisées par Django pour
les hôtes autorisés et les origines CSRF. Les migrations Django doivent être
appliquées à la base de production avant que l'API puisse servir correctement
les données.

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
