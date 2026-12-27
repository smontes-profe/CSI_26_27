# Actividad 4: interacción, carrito y formularios

## Organización del estado del carrito

Cada línea del carrito se representa con el tipo `LineaCarrito`, definido en
[`LineaCarrito.ts`](../frontend/src/types/LineaCarrito.ts). Contiene un producto
de tipo `Producto` y su cantidad.

El estado `carrito` vive en [`App.tsx`](../frontend/src/App.tsx), que puede
compartirlo con otros componentes. El contador visible se calcula a partir de
las cantidades de sus líneas; no es un estado independiente.

La función `agregarAlCarrito` se pasa mediante props tipadas desde `App` a
[`ListaProductos`](../frontend/src/components/ListaProductos.tsx) y, de ahí, a
cada [`TarjetaProducto`](../frontend/src/components/TarjetaProducto.tsx). Al
pulsar el botón de una tarjeta, se llama a la función con su producto.

La función de actualización de `setCarrito` recibe el estado anterior. Si el
producto ya está en el carrito, `map` crea un nuevo array y se copia la línea
modificada con su nueva cantidad. En caso contrario, se crea un nuevo array con
la línea añadida. No se modifican el array ni las líneas anteriores.

El carrito se mantiene en memoria y se vacía al recargar la página.

## Añadir y modificar productos

[`Carrito.tsx`](../frontend/src/components/Carrito.tsx) recibe las líneas y las
funciones de `App` mediante props. Recorre las líneas y utiliza un componente
[`ElementoCarrito`](../frontend/src/components/ElementoCarrito.tsx) para mostrar
cada producto, su precio unitario, cantidad, subtotal y botones. La imagen se
muestra desde el breakpoint
`tablet` y se oculta en móvil. El total se calcula a partir de las líneas
actuales, sin guardarlo como otro estado. Los importes se muestran en euros
mediante [`formatearPrecio.ts`](../frontend/src/utils/formatearPrecio.ts).

Los botones permiten aumentar, reducir o eliminar una línea. Al reducir una
cantidad de uno, se elimina la línea. Estas operaciones usan `map` y `filter`
para crear arrays nuevos. Si se elimina la línea enfocada, el foco vuelve al
título del carrito.

Los productos no disponibles conservan su botón deshabilitado y la función de
añadir también comprueba su disponibilidad. El cálculo de importes es una
simplificación didáctica, no una liquidación real.
