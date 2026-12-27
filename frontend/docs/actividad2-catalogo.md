# Actividad 2: catálogo de productos

## Capturas

Pendientes de incorporar.

## Decisiones de diseño y estructura

- Los datos están en `src/data/productos.ts` y el tipo compartido en `src/types/Producto.ts`.
- `App` organiza la cabecera, el contenido principal y el pie de página.
- `ListaProductos` recibe los productos y utiliza `map` y el identificador de cada producto como clave.
- `TarjetaProducto` recibe un producto mediante props tipadas y muestra su información, imagen y disponibilidad.
- Tailwind CSS define los colores, la tipografía, el espaciado y los bordes. La cuadrícula pasa de una columna a dos y después a tres según el ancho de pantalla.
- Las imágenes son ilustrativas y proceden de Wikimedia Commons. El precio se formatea en euros con la configuración regional española.
- Se utilizan etiquetas semánticas y texto alternativo para las imágenes. La disponibilidad también se expresa con texto, no solo con color.

## Problemas encontrados

- En el ejemplo previo, dos componentes JSX estaban situados uno junto a otro sin un elemento padre. Se agruparon dentro de un contenedor.
- Algunos estilos globales de la plantilla sobrescribían las clases de Tailwind. Se retiraron esos estilos y se aplicaron las clases directamente a los componentes.

## Resultado de la compilación

Se ejecutó `npm run build` desde `frontend/`. TypeScript y Vite completaron la compilación sin errores:

```text
> tsc -b && vite build
✓ 21 modules transformed.
✓ built in 144ms
```
