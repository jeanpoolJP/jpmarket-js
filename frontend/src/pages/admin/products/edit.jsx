import { useState, useEffect } from "react";
import { getProductById, updateProduct } from "@/api/productsApi";
import { getCategories } from "@/api/categoriesApi";
import { useParams, useNavigate } from "react-router-dom";

export default function EditProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();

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

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await getProductById(id);
        setFormData({
          name: data.name || "",
          price: data.price || "",
          stock: data.stock || "",
          category: data.category?._id || "",
          brand: data.brand || "",
          description: data.description || "",
          image: null,
        });
      } catch (error) {
        console.error("Error al cargar producto:", error);
      }
    };
    loadProduct();
  }, [id]);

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

      if (formData.image) form.append("image", formData.image);

      // Debug: ver qué se envía
      for (let pair of form.entries()) {
        console.log(pair[0], pair[1]);
      }

      await updateProduct(id, form);
      alert("✅ Producto actualizado correctamente");
      navigate("/admin/products");
    } catch (error) {
      console.error("Error al actualizar producto:", error);
      alert("❌ Error al actualizar producto");
    }
  };

  if (!formData) return <p className="p-6">Cargando producto...</p>;

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">✏️ Editar Producto</h1>
      <form
        onSubmit={handleSubmit}
        className="card p-4 shadow-sm mx-auto"
        style={{ maxWidth: "600px" }}
      >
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
        <div className="mb-3">
          <label className="form-label">Imagen del producto</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn btn-success w-100">
          Guardar Cambios
        </button>
      </form>
    </div>
  );
}
