// Path: frontend\src\components\ProductCard.jsx

import React from "react";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const imageUrl = product.images?.[0]
    ? `http://localhost:5000${product.images[0]}`
    : "https://via.placeholder.com/200x200?text=Sin+imagen";

  return (
    <div className="card shadow-sm h-100">
      <img
        src={imageUrl}
        className="card-img-top"
        alt={product.name}
        style={{ height: "200px", objectFit: "cover" }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text text-muted small flex-grow-1">
          {product.description?.slice(0, 60) || "Sin descripción..."}...
        </p>
        <p className="fw-bold mb-1">S/ {product.price}</p>
        <button
          onClick={() => navigate(`/product/${product._id}`)}
          className="btn btn-primary mt-auto"
        >
          Ver detalle
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
