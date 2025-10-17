// Path: frontend\src\context\cart.js

// Obtener carrito del localStorage
export function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// Guardar carrito en localStorage
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Agregar producto
export function addToCart(product) {
  const cart = getCart();
  const existingProduct = cart.find((item) => item.id === product.id);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
}

// Eliminar producto
export function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter((item) => item.id !== productId);
  saveCart(cart);
}

// Vaciar carrito
export function clearCart() {
  localStorage.removeItem("cart");
}

// Calcular el total
export function getCartTotal() {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}
