// Path: backend/controllers/orderController.js

import Order from "../models/Order.js";

// Obtener todos los pedidos (solo admin)
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.product", "name price");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener pedidos" });
  }
};

// Crear un nuevo pedido
export const createOrder = async (req, res) => {
  try {
    const { user, items, total, shippingAddress } = req.body;

    if (!user || !items || items.length === 0) {
      return res.status(400).json({ message: "Faltan datos de la orden" });
    }

    const order = new Order({
      user,
      items,
      total,
      shippingAddress,
    });

    await order.save();
    res.status(201).json(order);
  } catch (error) {
    console.error("Error al crear pedido:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

// Obtener un pedido por ID
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email")
      .populate("items.product", "name price");

    if (!order)
      return res.status(404).json({ message: "Pedido no encontrado" });

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener el pedido" });
  }
};

// Obtener pedidos del usuario autenticado
export const getOrdersByUser = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate("items.product", "name price")
      .sort({ createdAt: -1 }); // las más recientes primero

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener tus pedidos" });
  }
};

// Actualizar el estado de un pedido (solo admin)
export const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order)
      return res.status(404).json({ message: "Pedido no encontrado" });

    order.status = req.body.status || order.status;
    await order.save();

    res.json({ message: "Estado del pedido actualizado", order });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error al actualizar el estado del pedido" });
  }
};

// Eliminar un pedido (solo admin)
export const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order)
      return res.status(404).json({ message: "Pedido no encontrado" });

    res.json({ message: "Pedido eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar el pedido" });
  }
};
