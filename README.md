# API Backend — Articles & Authors

## Lancer le serveur

```bash
npm install
npm start
```

Serveur disponible sur : `http://localhost:3000`

---

## Routes

### Authors

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | /authors | Récupérer tous les auteurs |
| POST | /authors | Créer un auteur |
| GET | /authors/:id/articles | Récupérer les articles d'un auteur |
| DELETE | /authors/:id | Supprimer un auteur |

### Articles

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | /articles | Récupérer tous les articles |
| GET | /articles/:id | Récupérer un article par id |
| POST | /articles | Créer un article |
| PUT | /articles/:id | Modifier un article |
| DELETE | /articles/:id | Supprimer un article |

---

## Exemples JSON

### POST /authors
```json
{ "name": "Victor Hugo" }
```
Réponse (201) :
```json
{ "id": 1, "name": "Victor Hugo" }
```

### POST /articles
```json
{ "title": "Les Misérables", "content": "Un roman historique.", "author_id": 1 }
```
Réponse (201) :
```json
{ "id": 1, "title": "Les Misérables", "content": "Un roman historique.", "author": "Victor Hugo" }
```

### GET /articles
Réponse (200) :
```json
[
  { "id": 1, "title": "Les Misérables", "content": "Un roman historique.", "author": "Victor Hugo" }
]
```

### PUT /articles/:id
```json
{ "title": "Nouveau titre", "content": "Nouveau contenu.", "author_id": 1 }
```

---

## Codes d'erreur

| Code | Description |
|------|-------------|
| 400 | Champ manquant ou auteur inexistant |
| 404 | Ressource introuvable |
