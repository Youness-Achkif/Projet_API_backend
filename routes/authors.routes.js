import { Router } from "express";
import { getAllAuthors, createAuthor, deleteAuthor, getArticlesByAuthor } from "../controllers/authors.controller.js";

const router = Router();

router.get("/", getAllAuthors);
router.post("/", createAuthor);
router.delete("/:id", deleteAuthor);
router.get("/:id/articles", getArticlesByAuthor);

export default router;
