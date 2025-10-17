// Path: frontend/src/pages/admin/categories/edit.jsx

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCategoryById, updateCategory } from "../../../api/categoriesApi";

export default function EditCategory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    loadCategory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadCategory = async () => {
    try {
      const data = await getCategoryById(id);
      setName(data.name);
      setDescription(data.description || "");
    } catch (error) {
      console.error("Error al cargar categoría:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateCategory(id, { name, description });
      navigate("/admin/categories");
    } catch (error) {
      console.error("Error al actualizar categoría:", error);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-sm mx-auto" style={{ maxWidth: "500px" }}>
        <div className="card-body">
          <h1 className="h4 fw-bold mb-4 text-primary text-center">
            ✏️ Editar Categoría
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
              <button type="submit" className="btn btn-primary">
                Actualizar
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
