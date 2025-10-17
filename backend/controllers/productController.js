// Path: backend/controllers/productController.js

import Product from "../models/Product.js";

// Obtener todos los productos
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("category");
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener productos" });
  }
};

// Crear un nuevo producto con imagen opcional
export const createProduct = async (req, res) => {
  try {
    console.log("📦 Datos recibidos:", req.body);

    const { name, description, price, stock, category, brand } = req.body;
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    const product = new Product({
      name,
      description,
      price,
      stock,
      category,
      brand,
      images: imagePath ? [imagePath] : [],
    });

    await product.save();

    res.status(201).json(product);
  } catch (error) {
    console.error("❌ Error al guardar producto:", error.message);
    res
      .status(400)
      .json({ message: "Error al crear producto", error: error.message });
  }
};

// Obtener un producto por ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("category");
    if (!product) return res.status(404).json({ message: "No encontrado" });
    res.json(product);
  } catch {
    res.status(400).json({ message: "Error al obtener producto" });
  }
};

// Actualizar un producto por ID, con manejo de imagen opcional
export const updateProduct = async (req, res) => {
  try {
    const { name, description, price, stock, category, brand } = req.body;

    // Si se subió una nueva imagen
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    // Buscar el producto
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    // Actualizar los campos
    product.name = name || product.name;
    product.description = description || product.description;
    product.price = price || product.price;
    product.stock = stock || product.stock;
    product.category = category || product.category;
    product.brand = brand || product.brand;

    // Si hay nueva imagen, reemplazarla
    if (imagePath) {
      product.images = [imagePath];
    }

    await product.save();

    res.json(product);
  } catch (error) {
    res.status(400).json({ message: "Error al actualizar producto", error });
  }
};

// Eliminar un producto por ID
export const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Producto eliminado" });
  } catch {
    res.status(400).json({ message: "Error al eliminar producto" });
  }
};
