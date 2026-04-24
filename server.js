import express from "express";
import authorsRoutes from "./routes/authors.routes.js";
import articlesRoutes from "./routes/articles.routes.js";

const app = express();

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use(express.json());

app.use("/authors", authorsRoutes);
app.use("/articles", articlesRoutes);

app.listen(3000, () => {
  console.log("Serveur démarré sur le port 3000");
});
