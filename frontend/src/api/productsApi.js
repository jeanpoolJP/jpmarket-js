// Path: src/api/productsApi.js
import axios from "axios";

const API_URL = "http://localhost:5000/api/products";

// Obtener todos los productos
export const getProducts = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

// Crear producto (con imagen opcional)
export const createProduct = async (formData) => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.post(API_URL, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error al crear producto en API:", error);
    throw error.response?.data || error;
  }
};

// Obtener un producto
export const getProductById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};

// Actualizar producto
export const updateProduct = async (id, formData) => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.put(`${API_URL}/${id}`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error al actualizar producto en API:", error);
    throw error.response?.data || error;
  }
};

// Eliminar producto
export const deleteProduct = async (id) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};
