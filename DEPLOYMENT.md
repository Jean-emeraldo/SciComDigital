
# Connexion administrateur et assistant IA en production

## Activer Gemini en local

L'erreur « L'assistant IA n'est pas configuré » signifie que Django ne trouve
pas de `AI_API_KEY`. Ajoutez les paramètres ci-dessous dans `backend/.env`
(pas dans `frontend/.env.local`) et remplacez la valeur de `AI_API_KEY` par
votre clé Gemini. Utilisez un modèle auquel cette clé donne accès :

```dotenv
AI_API_KEY=votre_cle_gemini
AI_API_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai
AI_MODEL=gemini-2.5-flash
AI_TIMEOUT_SECONDS=45
```

`backend/.env` est ignoré par Git. Ne collez pas la clé dans le chat et ne la
mettez jamais dans une variable `VITE_`. Après avoir enregistré le fichier,
arrêtez puis redémarrez Django ; un redémarrage de Vite seul ne suffit pas.
Si le serveur est lancé avec `npm --prefix frontend run dev:backend`, relancez
cette commande depuis le terminal du projet. Si le modèle est refusé, remplacez
`AI_MODEL` par un identifiant Gemini activé pour votre clé.

## Connexion administrateur

Le fichier `backend/.env` est volontairement ignoré par Git. Il n'est pas envoyé
automatiquement à Vercel. Les variables de production doivent être configurées
dans les paramètres du projet Vercel, puis le déploiement doit être relancé :

- `DJANGO_SECRET_KEY` : une clé aléatoire forte, différente de la clé locale.
- `DJANGO_DEBUG=False`.
- `DATABASE_URL` : l'URL de la base PostgreSQL de production.
- `ADMIN_LOGIN_EMAIL` : l'adresse exacte du compte administrateur autorisé.

La base PostgreSQL en ligne est distincte de `backend/db.sqlite3` en local.
Créer les tables et le compte dans la base de production, depuis un terminal
d'administration sécurisé configuré pour utiliser cette même `DATABASE_URL` :

```bash
cd backend
python manage.py migrate
python manage.py createsuperuser
```

Saisissez pour ce compte l'adresse définie dans `ADMIN_LOGIN_EMAIL`. Django
demande le mot de passe de façon interactive et le stocke sous forme de hash ;
ne mettez pas le mot de passe dans Vercel, dans le code ou dans le frontend.
Si le compte administrateur existe déjà et qu'il faut définir son adresse et
son mot de passe, `python manage.py configure_admin` les demande de façon
masquée. Cette commande nécessite exactement un compte administrateur actif.

Vérifiez que les quatre variables ci-dessus s'appliquent au même environnement
Vercel (Production ou Preview) que le site consulté. Une variable modifiée
nécessite un nouveau déploiement. Si l'API renvoie une erreur, consultez les
journaux de la fonction backend Vercel ; ne publiez ni mot de passe ni jeton.

## Assistant IA

L'interface du tableau de bord envoie ses demandes à Django ; la clé du
fournisseur reste donc côté serveur. Pour l'activer, configurez `AI_API_KEY`
dans les variables backend de Vercel, puis redéployez. Ne créez jamais de
variable `VITE_` pour une clé privée.

Le backend accepte une API compatible OpenAI. Pour utiliser l'API Gemini
compatible OpenAI, configurez par exemple `AI_API_BASE_URL` avec
`https://generativelanguage.googleapis.com/v1beta/openai` et `AI_MODEL` avec
un modèle Gemini disponible sur votre compte. Sans `AI_API_KEY`, le chat
renvoie un message indiquant que le service n'est pas configuré.
