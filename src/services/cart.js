const KEY = 'eliteoptics_cart_v1'

export function loadCart() {
  try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] }
}

export function saveCart(cart) {
  localStorage.setItem(KEY, JSON.stringify(cart))
}

export function addToCart(item) {
  const cart = loadCart()
  const idx = cart.findIndex(p => p.id === item.id)
  if (idx >= 0) cart[idx].qty += 1
  else cart.push({ ...item, qty: 1 })
  saveCart(cart)
  return cart
}

export function removeFromCart(id) {
  const cart = loadCart().filter(p => p.id !== id)
  saveCart(cart)
  return cart
}

export function updateQty(id, qty) {
  const cart = loadCart().map(p => p.id === id ? { ...p, qty } : p)
  saveCart(cart)
  return cart
}

export function clearCart() { saveCart([]) }
