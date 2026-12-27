const formatoEuro = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
})

export function formatearPrecio(precio: number) {
  return formatoEuro.format(precio)
}
