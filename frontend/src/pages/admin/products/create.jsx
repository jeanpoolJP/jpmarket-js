import { useState, useEffect } from "react";
import { createProduct } from "@/api/productsApi";
import { getCategories } from "@/api/categoriesApi";

export default function CreateProductPage() {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: "",
    category: "",
    brand: "",
    description: "",
    image: null,
  });

  useEffect(() => {
    const fetchCategories = async () => {
      const data = await getCategories();
      setCategories(data);
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const form = new FormData();
      form.append("name", formData.name);
      form.append("price", formData.price);
      form.append("stock", formData.stock);
      form.append("category", formData.category);
      form.append("brand", formData.brand);
      form.append("description", formData.description);

      if (formData.image) {
        form.append("image", formData.image);
      }

      for (let pair of form.entries()) {
        console.log(pair[0] + ": " + pair[1]);
      }

      await createProduct(form); // esto ya envía correctamente multipart/form-data
      alert("✅ Producto creado correctamente");
    } catch (error) {
      console.error("Error al crear producto:", error);
      alert("❌ Error al crear producto");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-sm mx-auto" style={{ maxWidth: "600px" }}>
        <div className="card-body">
          <h1 className="h4 fw-bold mb-4 text-primary text-center">
            🆕 Crear Producto
          </h1>

          <form onSubmit={handleSubmit}>
            {/* Nombre */}
            <div className="mb-3">
              <label className="form-label">Nombre</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Precio */}
            <div className="mb-3">
              <label className="form-label">Precio (S/)</label>
              <input
                type="number"
                name="price"
                className="form-control"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>

            {/* Stock */}
            <div className="mb-3">
              <label className="form-label">Stock</label>
              <input
                type="number"
                name="stock"
                className="form-control"
                value={formData.stock}
                onChange={handleChange}
                required
              />
            </div>

            {/* Categoría */}
            <div className="mb-3">
              <label className="form-label">Categoría</label>
              <select
                name="category"
                className="form-select"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Selecciona una categoría</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Marca */}
            <div className="mb-3">
              <label className="form-label">Marca</label>
              <input
                type="text"
                name="brand"
                className="form-control"
                value={formData.brand}
                onChange={handleChange}
              />
            </div>

            {/* Descripción */}
            <div className="mb-3">
              <label className="form-label">Descripción</label>
              <textarea
                name="description"
                className="form-control"
                rows="4"
                value={formData.description}
                onChange={handleChange}
              ></textarea>
            </div>

            {/* Imagen */}
            <div className="mb-4">
              <label className="form-label">Imagen del producto</label>
              <input
                type="file"
                name="image"
                accept="image/*"
                className="form-control"
                onChange={handleChange}
              />
            </div>

            {/* Botón */}
            <div className="d-grid">
              <button type="submit" className="btn btn-primary">
                Crear Producto
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
