// Path: backend/controllers/categoryController.js

import Category from "../models/Category.js";


// Obtener todas las categorías
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    res.status(200).json(categories);
  } catch (error) {
    console.error("Error al obtener categorías:", error);
    res
      .status(500)
      .json({ message: "Error del servidor al obtener categorías" });
  }
};

// Crear una nueva categoría
export const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    // Validación básica
    if (!name) {
      return res
        .status(400)
        .json({ message: "El nombre de la categoría es obligatorio" });
    }

    // Verificar si ya existe una categoría con ese nombre
    const existingCategory = await Category.findOne({ name });
    if (existingCategory) {
      return res
        .status(400)
        .json({ message: "Ya existe una categoría con ese nombre" });
    }

    const category = new Category({ name, description });
    await category.save();

    res.status(201).json({
      message: "Categoría creada correctamente",
      category,
    });
  } catch (error) {
    console.error("Error al crear categoría:", error);
    res.status(500).json({ message: "Error del servidor al crear categoría" });
  }
};

// Obtener una categoría por su ID
export const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({ message: "Categoría no encontrada" });
    }

    res.status(200).json(category);
  } catch (error) {
    console.error("Error al obtener categoría:", error);
    res.status(400).json({ message: "ID de categoría inválido" });
  }
};

// Actualizar una categoría por ID
export const updateCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { name, description },
      { new: true, runValidators: true }
    );

    if (!category) {
      return res.status(404).json({ message: "Categoría no encontrada" });
    }

    res.status(200).json({
      message: "Categoría actualizada correctamente",
      category,
    });
  } catch (error) {
    console.error("Error al actualizar categoría:", error);
    res
      .status(500)
      .json({ message: "Error del servidor al actualizar categoría" });
  }
};

// Eliminar una categoría por ID
export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);

    if (!category) {
      return res.status(404).json({ message: "Categoría no encontrada" });
    }

    res.status(200).json({ message: "Categoría eliminada correctamente" });
  } catch (error) {
    console.error("Error al eliminar categoría:", error);
    res
      .status(500)
      .json({ message: "Error del servidor al eliminar categoría" });
  }
};
