// Path: backend/routes/categoryRoutes.js

import express from "express";
import {
  getCategories,
  createCategory,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";

const router = express.Router();

/**
 * @route   GET /api/categories
 * @desc    Obtener todas las categorías
 * @access  Público
 */
router.get("/", getCategories);

/**
 * @route   POST /api/categories
 * @desc    Crear una nueva categoría
 * @access  Público (o protegido si usas autenticación)
 */
router.post("/", createCategory);

/**
 * @route   GET /api/categories/:id
 * @desc    Obtener una categoría por su ID
 * @access  Público
 */
router.get("/:id", getCategoryById);

/**
 * @route   PUT /api/categories/:id
 * @desc    Actualizar una categoría existente
 * @access  Público (o protegido)
 */
router.put("/:id", updateCategory);

/**
 * @route   DELETE /api/categories/:id
 * @desc    Eliminar una categoría
 * @access  Público (o protegido)
 */
router.delete("/:id", deleteCategory);

export default router;
