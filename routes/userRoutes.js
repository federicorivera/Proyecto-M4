import express from "express";
import controller from "../controllers/userController.js";
import auth from "../middlewares/authMiddleware.js";

const router = express.Router();

// PUBLICAS
router.post("/register", controller.register);
router.post("/login", controller.login);

// PRIVADAS
router.get("/profile", auth, controller.getProfile);
router.put("/update", auth, controller.updateUser);
router.delete("/delete", auth, controller.deleteUser);

export default router;
