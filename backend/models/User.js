// Path: backend/models/User.js

import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["customer", "admin"], default: "customer" },
    address: {
      street: String,
      city: String,
      country: String,
      postalCode: String,
    },
    phone: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
