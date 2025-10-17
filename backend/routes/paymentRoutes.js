import express from "express";
import {
  createPayment,
  getPayments,
} from "../controllers/paymentController.js";

const router = express.Router();

router.post("/", createPayment); // Simula un pago
router.get("/", getPayments); // Ver historial de pagos

export default router;
