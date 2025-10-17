import { useEffect, useState } from "react";
import {
  getCart,
  removeFromCart,
  clearCart,
  getCartTotal,
} from "../context/cart";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);

  // Cargar carrito al iniciar
  useEffect(() => {
    setCartItems(getCart());
  }, []);

  const handleRemove = (id) => {
    removeFromCart(id);
    setCartItems(getCart());
  };

  const handleClear = () => {
    clearCart();
    setCartItems([]);
  };

  const total = getCartTotal();

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">🛒 Tu Carrito</h2>

      {cartItems.length === 0 ? (
        <div className="text-center">
          <p className="text-muted fs-5">Tu carrito está vacío.</p>
          <a href="/" className="btn btn-primary mt-3">
            Ir a comprar
          </a>
        </div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table table-bordered align-middle">
              <thead className="table-light">
                <tr>
                  <th>Imagen</th>
                  <th>Producto</th>
                  <th>Precio</th>
                  <th>Cantidad</th>
                  <th>Subtotal</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.id}>
                    <td className="text-center">
                      {item.image ? (
                        <img
                          src={`http://localhost:5000${item.image}`}
                          alt={item.name}
                          style={{
                            width: "80px",
                            height: "80px",
                            objectFit: "cover",
                            borderRadius: "8px",
                          }}
                        />
                      ) : (
                        <span className="text-muted">Sin imagen</span>
                      )}
                    </td>
                    <td>{item.name}</td>
                    <td>S/. {item.price}</td>
                    <td>{item.quantity}</td>
                    <td>S/. {(item.price * item.quantity).toFixed(2)}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleRemove(item.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="d-flex justify-content-between align-items-center mt-4">
            <button className="btn btn-outline-danger" onClick={handleClear}>
              Vaciar carrito
            </button>

            <h4 className="mb-0">
              Total:{" "}
              <span className="text-success">S/. {total.toFixed(2)}</span>
            </h4>
          </div>

          <div className="text-end mt-4">
            <button className="btn btn-success">Proceder al pago 💳</button>
          </div>
        </>
      )}
    </div>
  );
}
