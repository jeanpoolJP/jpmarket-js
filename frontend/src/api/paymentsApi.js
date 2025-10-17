// Path: frontend/src/api/paymentsApi.js
import axios from "axios";

const API_URL = "http://localhost:5000/api/payments";

// 💰 Crear un pago simulado
export const createPayment = async (paymentData) => {
  try {
    const token = localStorage.getItem("token");
    const res = await axios.post(API_URL, paymentData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    console.error("Error al crear pago simulado:", error);
    throw error.response?.data || error;
  }
};

// 📜 Obtener todos los pagos (opcional, útil para admin)
export const getPayments = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await axios.get(API_URL, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    console.error("Error al obtener pagos:", error);
    throw error.response?.data || error;
  }
};
