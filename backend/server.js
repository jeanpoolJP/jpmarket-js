// Path: backend/server.js

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";

// Importar rutas 
import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";

// Inicializar configuración
dotenv.config();

// Conexión a la base de datos
connectDB();

// Inicializar app
const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Carpeta de archivos estáticos (imágenes)
app.use("/uploads", express.static("uploads"));

// 🔗 Rutas principales
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payments", paymentRoutes);

// Ruta de prueba / health-check
app.get("/", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Servidor E-commerce funcionando 🚀",
  });
});

// Middleware para manejar rutas no encontradas
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `No se encontró la ruta: ${req.originalUrl}`,
  });
});

// Middleware general de manejo de errores
app.use((err, req, res, next) => {
  console.error("🔥 Error del servidor:", err.message);
  res.status(500).json({
    success: false,
    message: "Error interno del servidor",
  });
});

// Configuración del puerto
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});
