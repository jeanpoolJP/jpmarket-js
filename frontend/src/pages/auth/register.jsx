// path: src/pages/auth/register.jsx

import React, { useState } from "react";
import { registerUser } from "../../api/usersApi";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    phone: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(null);

  // 🔹 Manejar cambios en los inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🔹 Enviar formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await registerUser(formData);
      setMessage(response.message || "Usuario registrado correctamente");
      setIsSuccess(true);
      setFormData({
        name: "",
        email: "",
        password: "",
        address: "",
        phone: "",
      });
    } catch (error) {
      setMessage(error.response?.data?.message || "Error al registrar usuario");
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light p-4">
      <div
        className="bg-white p-5 rounded-4 shadow-lg w-100"
        style={{ maxWidth: "420px" }}
      >
        <h2 className="text-center mb-4 fw-bold text-dark">Crear cuenta</h2>

        {message && (
          <div
            className={`alert text-center ${
              isSuccess ? "alert-success" : "alert-danger"
            }`}
            role="alert"
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              name="name"
              placeholder="Nombre completo"
              value={formData.name}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="email"
              name="email"
              placeholder="Correo electrónico"
              value={formData.email}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="password"
              name="password"
              placeholder="Contraseña"
              value={formData.password}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="text"
              name="address"
              placeholder="Dirección"
              value={formData.address}
              onChange={handleChange}
              className="form-control"
            />
          </div>

          <div className="mb-4">
            <input
              type="text"
              name="phone"
              placeholder="Teléfono"
              value={formData.phone}
              onChange={handleChange}
              className="form-control"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-100"
          >
            {loading ? "Registrando..." : "Registrarse"}
          </button>
        </form>

        <p className="text-center text-muted mt-4">
          ¿Ya tienes una cuenta?{" "}
          <a href="/login" className="text-decoration-none text-primary">
            Inicia sesión
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;
