import db from "../db.js";

export const getAllArticles = (req, res) => {
  const articles = db
    .prepare(
      `SELECT articles.id, articles.title, articles.content, authors.name AS author
       FROM articles
       JOIN authors ON articles.author_id = authors.id`
    )
    .all();
  res.json(articles);
};

export const getArticleById = (req, res) => {
  const { id } = req.params;

  const article = db
    .prepare(
      `SELECT articles.id, articles.title, articles.content, authors.name AS author
       FROM articles
       JOIN authors ON articles.author_id = authors.id
       WHERE articles.id = ?`
    )
    .get(id);

  if (!article) {
    return res.status(404).json({ error: "Article introuvable" });
  }

  res.json(article);
};

export const createArticle = (req, res) => {
  const { title, content, author_id } = req.body;

  if (!title || !content || !author_id) {
    return res.status(400).json({ error: "Les champs title, content et author_id sont obligatoires" });
  }

  const author = db.prepare("SELECT * FROM authors WHERE id = ?").get(author_id);
  if (!author) {
    return res.status(400).json({ error: "L'auteur spécifié n'existe pas" });
  }

  const result = db
    .prepare("INSERT INTO articles (title, content, author_id) VALUES (?, ?, ?)")
    .run(title, content, author_id);

  const newArticle = db
    .prepare(
      `SELECT articles.id, articles.title, articles.content, authors.name AS author
       FROM articles
       JOIN authors ON articles.author_id = authors.id
       WHERE articles.id = ?`
    )
    .get(result.lastInsertRowid);

  res.status(201).json(newArticle);
};

export const updateArticle = (req, res) => {
  const { id } = req.params;
  const { title, content, author_id } = req.body;

  const article = db.prepare("SELECT * FROM articles WHERE id = ?").get(id);
  if (!article) {
    return res.status(404).json({ error: "Article introuvable" });
  }

  if (!title || !content || !author_id) {
    return res.status(400).json({ error: "Les champs title, content et author_id sont obligatoires" });
  }

  const author = db.prepare("SELECT * FROM authors WHERE id = ?").get(author_id);
  if (!author) {
    return res.status(400).json({ error: "L'auteur spécifié n'existe pas" });
  }

  db.prepare("UPDATE articles SET title = ?, content = ?, author_id = ? WHERE id = ?").run(title, content, author_id, id);

  const updatedArticle = db
    .prepare(
      `SELECT articles.id, articles.title, articles.content, authors.name AS author
       FROM articles
       JOIN authors ON articles.author_id = authors.id
       WHERE articles.id = ?`
    )
    .get(id);

  res.json(updatedArticle);
};

export const deleteArticle = (req, res) => {
  const { id } = req.params;

  const article = db.prepare("SELECT * FROM articles WHERE id = ?").get(id);
  if (!article) {
    return res.status(404).json({ error: "Article introuvable" });
  }

  db.prepare("DELETE FROM articles WHERE id = ?").run(id);

  res.json({ message: "Article supprimé avec succès" });
};
