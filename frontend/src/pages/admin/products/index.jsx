// Path: src/pages/admin/products/index.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts, deleteProduct } from "@/api/productsApi";

export default function ProductsAdminPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.error("Error al cargar productos:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (confirm("¿Estás seguro de eliminar este producto?")) {
      try {
        await deleteProduct(id);
        setProducts(products.filter((p) => p._id !== id));
      } catch (error) {
        console.error("Error al eliminar producto:", error);
      }
    }
  };

  if (loading) return <p className="text-center mt-8">Cargando productos...</p>;

  return (
    <div className="container mt-4">
      {/* Encabezado */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h4 fw-bold text-primary">📦 Lista de Productos</h1>
        <button
          onClick={() => navigate("/admin/products/create")}
          className="btn btn-primary btn-sm"
        >
          ➕ Crear Producto
        </button>
      </div>

      {/* Tabla o mensaje vacío */}
      {products.length === 0 ? (
        <div className="alert alert-info">No hay productos disponibles.</div>
      ) : (
        <div className="table-responsive shadow-sm rounded">
          <table className="table table-bordered table-striped align-middle bg-white">
            <thead className="table-light">
              <tr>
                <th scope="col">Imagen</th>
                <th scope="col">Nombre</th>
                <th scope="col">Precio</th>
                <th scope="col">Stock</th>
                <th scope="col">Categoría</th>
                <th scope="col">Marca</th>
                <th scope="col" className="text-center">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>
                    {product.images?.length > 0 ? (
                      <img
                        src={`http://localhost:5000${product.images[0]}`}
                        alt={product.name}
                        className="img-thumbnail"
                        style={{
                          width: "70px",
                          height: "70px",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <span className="text-muted">Sin imagen</span>
                    )}
                  </td>
                  <td className="fw-semibold">{product.name}</td>
                  <td>S/ {product.price}</td>
                  <td>{product.stock}</td>
                  <td>{product.category?.name || "Sin categoría"}</td>
                  <td>{product.brand || "—"}</td>
                  <td className="text-center">
                    <div className="btn-group" role="group">
                      <button
                        className="btn btn-sm btn-warning text-white"
                        onClick={() =>
                          navigate(`/admin/products/edit/${product._id}`)
                        }
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(product._id)}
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
