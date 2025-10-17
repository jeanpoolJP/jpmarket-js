// Path: frontend/src/api/categoriesApi.js  

import axios from "axios";

// URL base de tu backend (ajústala si usas un puerto distinto)
const API_URL = "http://localhost:5000/api/categories";

// ✅ Obtener todas las categorías
export const getCategories = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (error) {
    console.error("❌ Error al obtener categorías:", error.response?.data || error);
    throw error;
  }
};

// ✅ Crear una categoría
export const createCategory = async (categoryData) => {
  try {
    const res = await axios.post(API_URL, categoryData);
    return res.data;
  } catch (error) {
    console.error("❌ Error al crear categoría:", error.response?.data || error);
    throw error;
  }
};

// ✅ Obtener categoría por ID
export const getCategoryById = async (id) => {
  try {
    const res = await axios.get(`${API_URL}/${id}`);
    return res.data;
  } catch (error) {
    console.error("❌ Error al obtener categoría:", error.response?.data || error);
    throw error;
  }
};

// ✅ Actualizar categoría
export const updateCategory = async (id, categoryData) => {
  try {
    const res = await axios.put(`${API_URL}/${id}`, categoryData);
    return res.data;
  } catch (error) {
    console.error("❌ Error al actualizar categoría:", error.response?.data || error);
    throw error;
  }
};

// ✅ Eliminar categoría
export const deleteCategory = async (id) => {
  try {
    const res = await axios.delete(`${API_URL}/${id}`);
    return res.data;
  } catch (error) {
    console.error("❌ Error al eliminar categoría:", error.response?.data || error);
    throw error;
  }
};
