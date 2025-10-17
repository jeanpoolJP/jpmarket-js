// Path: backend/controllers/paymentController.js

import Payment from "../models/Payment.js";
import Order from "../models/Order.js";

// Crear un pago simulado
export const createPayment = async (req, res) => {
  try {
    const { order, method, amount } = req.body;

    const existingOrder = await Order.findById(order);
    if (!existingOrder) {
      return res.status(404).json({ message: "Orden no encontrada" });
    }

    // Crear registro del pago
    const payment = new Payment({
      order,
      method,
      amount,
      status: "paid", // Simulamos que el pago fue exitoso
      transactionId: "TX-" + Date.now(),
    });

    await payment.save();

    // Actualizamos el estado de la orden a "paid"
    existingOrder.status = "paid";
    existingOrder.payment = payment._id;
    await existingOrder.save();

    res.status(201).json({
      message: "Pago simulado registrado correctamente",
      payment,
    });
  } catch (error) {
    console.error("Error al crear pago:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

// Obtener todos los pagos (solo para admin)
export const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate("order")
      .sort({ createdAt: -1 });
    res.status(200).json(payments);
  } catch (error) {
    console.error("Error al listar pagos:", error);
    res.status(500).json({ message: "Error al obtener pagos" });
  }
};
