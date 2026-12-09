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
