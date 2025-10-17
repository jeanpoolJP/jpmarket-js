// Path: frontend/src/api/ordersApi.js
import axios from "axios";

const API_URL = "http://localhost:5000/api/orders"; 
// 🛒 Crear una nueva orden
export const createOrder = async (orderData) => {
  try {
    const token = localStorage.getItem("token");
    const res = await axios.post(API_URL, orderData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    console.error("Error al crear orden:", error);
    throw error.response?.data || error;
  }
};

// 📃 Obtener detalles de una orden específica
export const getOrderById = async (orderId) => {
  try {
    const token = localStorage.getItem("token");
    const res = await axios.get(`${API_URL}/${orderId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    console.error("Error al obtener orden:", error);
    throw error.response?.data || error;
  }
};

// 🧾 Obtener historial de pedidos del usuario logueado
export const getMyOrders = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await axios.get(`${API_URL}/user/my-orders`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    console.error("Error al obtener historial de pedidos:", error);
    throw error.response?.data || error;
  }
};

// 🚚 Actualizar el estado de una orden (solo admin)
export const updateOrderStatus = async (orderId, newStatus) => {
  try {
    const token = localStorage.getItem("token");
    const res = await axios.put(
      `${API_URL}/${orderId}/status`,
      { status: newStatus },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return res.data;
  } catch (error) {
    console.error("Error al actualizar estado de orden:", error);
    throw error.response?.data || error;
  }
};

// 🗑️ Eliminar una orden (solo admin)
export const deleteOrder = async (orderId) => {
  try {
    const token = localStorage.getItem("token");
    const res = await axios.delete(`${API_URL}/${orderId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    console.error("Error al eliminar orden:", error);
    throw error.response?.data || error;
  }
};
