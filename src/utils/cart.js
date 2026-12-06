export function addUniqueProduct(cart, product) {
  if (cart.some((item) => item.id === product.id)) return cart
  return [...cart, product]
}

export function removeProduct(cart, productId) {
  return cart.filter((item) => item.id !== productId)
}

export function getCartTotals(cart) {
  return cart.reduce((totals, product) => {
    totals.count += 1
    totals[product.period] += product.price
    totals.listedTotal += product.price
    return totals
  }, { count: 0, 'one-time': 0, monthly: 0, yearly: 0, listedTotal: 0 })
}
