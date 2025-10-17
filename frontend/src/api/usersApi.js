// Path: src/api/usersApi.js
import axios from "axios";

// URL base del backend
const API_URL = "http://localhost:5000/api/users";

// 🔹 Registrar nuevo usuario
export const registerUser = async (userData) => {
  try {
    const response = await axios.post(`${API_URL}/register`, userData);
    return response.data;
  } catch (error) {
    console.error("Error al registrar usuario:", error);
    throw error.response?.data || error;
  }
};

// 🔹 Login (iniciar sesión)
export const loginUser = async (credentials) => {
  try {
    const response = await axios.post(`${API_URL}/login`, credentials);
    return response.data;
  } catch (error) {
    console.error("Error al iniciar sesión:", error);
    throw error.response?.data || error;
  }
};

// 🔹 Obtener todos los usuarios (solo admin)
export const getUsers = async (token) => {
  try {
    const response = await axios.get(API_URL, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
    throw error.response?.data || error;
  }
};

// 🔹 Obtener un usuario por ID
export const getUserById = async (id, token) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    console.error("Error al obtener usuario:", error);
    throw error.response?.data || error;
  }
};

// 🔹 Actualizar usuario
export const updateUser = async (id, updatedData, token) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, updatedData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    console.error("Error al actualizar usuario:", error);
    throw error.response?.data || error;
  }
};

// 🔹 Eliminar usuario
export const deleteUser = async (id, token) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    console.error("Error al eliminar usuario:", error);
    throw error.response?.data || error;
  }
};
