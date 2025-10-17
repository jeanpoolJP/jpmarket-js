// Path: frontend/src/pages/admin/categories/index.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCategories, deleteCategory } from "../../../api/categoriesApi";

export default function CategoriesList() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      console.error("Error al cargar categorías:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Seguro que deseas eliminar esta categoría?")) {
      try {
        await deleteCategory(id);
        loadCategories();
      } catch (error) {
        console.error("Error al eliminar categoría:", error);
      }
    }
  };

  return (
    <div className="container mt-4">
      {/* Encabezado */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h4 fw-bold text-primary">📂 Lista de Categorías</h1>
        <Link to="/admin/categories/create" className="btn btn-success btn-sm">
          ➕ Nueva Categoría
        </Link>
      </div>

      {/* Estado de carga */}
      {loading ? (
        <div className="text-muted">Cargando categorías...</div>
      ) : categories.length === 0 ? (
        <div className="alert alert-info">No hay categorías registradas.</div>
      ) : (
        <div className="table-responsive shadow-sm rounded">
          <table className="table table-striped table-bordered align-middle">
            <thead className="table-light">
              <tr>
                <th scope="col">#</th>
                <th scope="col">Nombre</th>
                <th scope="col">Descripción</th>
                <th scope="col" className="text-center">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat, index) => (
                <tr key={cat._id}>
                  <td>{index + 1}</td>
                  <td className="fw-semibold">{cat.name}</td>
                  <td>{cat.description || "Sin descripción"}</td>
                  <td className="text-center">
                    <div className="btn-group" role="group">
                      <Link
                        to={`/admin/categories/edit/${cat._id}`}
                        className="btn btn-sm btn-primary"
                      >
                        Editar
                      </Link>
                      <button
                        onClick={() => handleDelete(cat._id)}
                        className="btn btn-sm btn-danger"
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
