import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../api/productsApi";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      const data = await getProductById(id);
      setProduct(data);
    };
    fetchProduct();
  }, [id]);

  // 🛒 Funciones del carrito
  const getCart = () => JSON.parse(localStorage.getItem("cart")) || [];

  const saveCart = (cart) => {
    localStorage.setItem("cart", JSON.stringify(cart));
  };

  const addToCart = (product) => {
    const cart = getCart();
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images?.[0],
        quantity: 1,
      });
    }

    saveCart(cart);
    setAdded(true);

    // 🔔 mensaje visual por 2 segundos
    setTimeout(() => setAdded(false), 2000);
  };

  if (!product) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3">Cargando producto...</p>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card shadow-lg border-0">
        <div className="row g-0">
          {/* Imagen del producto */}
          <div className="col-md-6 text-center p-4">
            {product.images?.[0] ? (
              <img
                src={`http://localhost:5000${product.images[0]}`}
                alt={product.name}
                className="img-fluid rounded"
                style={{ maxHeight: "400px", objectFit: "cover" }}
              />
            ) : (
              <div className="text-muted py-5">Sin imagen disponible</div>
            )}
          </div>

          {/* Detalles del producto */}
          <div className="col-md-6 d-flex flex-column justify-content-center p-4">
            <h2 className="fw-bold mb-3">{product.name}</h2>

            <p className="fs-5 mb-2">
              💰 <strong>Precio:</strong> S/. {product.price}
            </p>
            <p className="fs-6 mb-2">
              🏷️ <strong>Marca:</strong> {product.brand || "Sin marca"}
            </p>
            <p className="fs-6 mb-2">
              📦 <strong>Stock:</strong>{" "}
              {product.stock > 0 ? (
                <span className="text-success">Disponible</span>
              ) : (
                <span className="text-danger">Agotado</span>
              )}
            </p>
            <p className="fs-6 mb-2">
              📚 <strong>Categoría:</strong>{" "}
              {product.category?.name || "Sin categoría"}
            </p>

            <p className="text-secondary mt-3">
              {product.description || "Sin descripción."}
            </p>

            {/* 🛒 Botón agregar al carrito */}
            <div className="mt-4">
              <button
                onClick={() => addToCart(product)}
                disabled={product.stock <= 0}
                className={`btn ${
                  product.stock <= 0 ? "btn-secondary disabled" : "btn-primary"
                } btn-lg`}
              >
                {product.stock <= 0 ? "Agotado" : "Agregar al carrito 🛍️"}
              </button>
            </div>

            {/* ✅ Mensaje visual de confirmación */}
            {added && (
              <div
                className="alert alert-success mt-3 py-2"
                role="alert"
                style={{ fontWeight: "500" }}
              >
                Producto agregado al carrito 🛒
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
