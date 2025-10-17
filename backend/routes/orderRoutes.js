// Path: backend/routes/orderRoutes.js

import express from "express";
import {
  getOrders,
  createOrder,
  getOrderById,
  getOrdersByUser,
  updateOrderStatus,
  deleteOrder,
} from "../controllers/orderController.js";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

// 🛒 Crear un pedido (cliente logueado)
router.post("/", protect, createOrder);

// 📦 Ver todas las órdenes (solo admin)
router.get("/", protect, adminOnly, getOrders);

// 📃 Ver detalles de una orden específica (cliente o admin)
router.get("/:id", protect, getOrderById);

// 🧾 Ver historial de pedidos del usuario logueado
router.get("/user/my-orders", protect, getOrdersByUser);

// 🚚 Actualizar estado de una orden (solo admin)
router.put("/:id/status", protect, adminOnly, updateOrderStatus);

// 🗑️ Eliminar una orden (solo admin)
router.delete("/:id", protect, adminOnly, deleteOrder);

export default router;
