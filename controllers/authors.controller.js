import db from "../db.js";

export const getAllAuthors = (req, res) => {
  const authors = db.prepare("SELECT * FROM authors").all();
  res.json(authors);
};

export const createAuthor = (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Le champ name est obligatoire" });
  }

  const result = db.prepare("INSERT INTO authors (name) VALUES (?)").run(name);
  const newAuthor = db.prepare("SELECT * FROM authors WHERE id = ?").get(result.lastInsertRowid);

  res.status(201).json(newAuthor);
};

export const deleteAuthor = (req, res) => {
  const { id } = req.params;

  const author = db.prepare("SELECT * FROM authors WHERE id = ?").get(id);
  if (!author) {
    return res.status(404).json({ error: "Auteur introuvable" });
  }

  const articles = db.prepare("SELECT id FROM articles WHERE author_id = ?").all(id);
  if (articles.length > 0) {
    return res.status(400).json({ error: "Impossible de supprimer cet auteur car il possède des articles" });
  }

  db.prepare("DELETE FROM authors WHERE id = ?").run(id);

  res.json({ message: "Auteur supprimé avec succès" });
};

export const getArticlesByAuthor = (req, res) => {
  const { id } = req.params;

  const author = db.prepare("SELECT * FROM authors WHERE id = ?").get(id);
  if (!author) {
    return res.status(404).json({ error: "Auteur introuvable" });
  }

  const articles = db
    .prepare(
      `SELECT articles.id, articles.title, articles.content, authors.name AS author
       FROM articles
       JOIN authors ON articles.author_id = authors.id
       WHERE articles.author_id = ?`
    )
    .all(id);

  res.json(articles);
};
