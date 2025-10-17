// Path: backend/routes/userRoutes.js

import express from "express";
import {
  registerUser,
  loginUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

const router = express.Router();

// 🧾 Obtener todos los usuarios
router.get("/", getUsers);

// 🔍 Obtener un usuario por ID
router.get("/:id", getUserById);

// 🧑‍💻 Registro de usuario
router.post("/register", registerUser);

// 🔐 Inicio de sesión
router.post("/login", loginUser);

// ✏️ Actualizar usuario
router.put("/:id", updateUser);

// ❌ Eliminar usuario
router.delete("/:id", deleteUser);

export default router;
