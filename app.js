import express from "express";
import userRoutes from "./routes/userRoutes.js";

const app = express();

// Middleware para parsear JSON
app.use(express.json());

// Rutas de usuarios
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.status(200).send("<h1>El servidor responde correctamente ✅</h1>");
});

export default app;
