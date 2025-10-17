// Path: frontend/src/pages/admin/categories/create.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCategory } from "../../../api/categoriesApi";

export default function CreateCategory() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createCategory({ name, description });
      navigate("/admin/categories");
    } catch (error) {
      console.error("Error al crear categoría:", error);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-sm mx-auto" style={{ maxWidth: "500px" }}>
        <div className="card-body">
          <h1 className="h4 fw-bold mb-4 text-success text-center">
            ➕ Nueva Categoría
          </h1>

          <form onSubmit={handleSubmit}>
            {/* Campo nombre */}
            <div className="mb-3">
              <label className="form-label">Nombre</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            {/* Campo descripción */}
            <div className="mb-3">
              <label className="form-label">Descripción</label>
              <textarea
                className="form-control"
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>

            {/* Botones */}
            <div className="d-flex justify-content-between">
              <button type="submit" className="btn btn-success">
                Guardar
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/admin/categories")}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
