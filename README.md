# CleanCart Express

Esta es una aplicación de e-commerce para la venta de productos de limpieza, construida con Next.js y Firebase.

## Proceso de Desarrollo

La aplicación ha sido desarrollada siguiendo un enfoque iterativo, comenzando con una base sólida y añadiendo funcionalidades progresivamente.

1.  **Configuración Inicial:**
    *   **Stack Tecnológico:** Next.js, React, TypeScript, Tailwind CSS.
    *   **UI:** Componentes de ShadCN para una interfaz moderna y personalizable.

2.  **Funcionalidades Clave Implementadas:**
    *   **Catálogo de Productos:** Visualización de productos con detalles y precios.
    *   **Carrito de Compras:** Gestión completa del estado del carrito (añadir, eliminar, actualizar cantidad) usando React Context.
    *   **Generación de Facturas:** Creación de una página de factura imprimible con cálculo de impuestos.
    *   **Localización:** Interfaz en español y precios en pesos colombianos (COP).
    *   **Autenticación (UI):** Páginas de inicio de sesión y registro (funcionalidad simulada).

## Requerimientos de la Aplicación

### Requerimientos Funcionales

1.  **Gestión de Autenticación de Usuarios:** El sistema debe permitir a los usuarios registrarse con un correo y contraseña, e iniciar sesión para acceder a su cuenta.
2.  **Visualización del Catálogo de Productos:** La aplicación debe mostrar a los usuarios la lista de productos de limpieza disponibles, presentando claramente el nombre, la descripción y el precio de cada uno.
3.  **Administración del Carrito de Compras:** Los usuarios deben poder agregar productos a su carrito, ver el contenido del mismo, modificar la cantidad de cada artículo y eliminar productos del carrito.
4.  **Proceso de Pago (Checkout):** El sistema debe guiar al usuario desde el carrito de compras hasta una página final para formalizar la compra (actualmente la página de factura).
5.  **Generación de Facturas:** La aplicación debe ser capaz de generar una factura detallada a partir de los artículos del carrito, calculando el subtotal, el IVA (19%) y el total a pagar. La factura debe ser imprimible.
6.  **Edición de Datos para Facturación:** Los usuarios deben poder introducir y modificar su nombre, email y teléfono directamente en la página de la factura antes de finalizar la compra.

### Requerimientos No Funcionales

1.  **Rendimiento:** Las páginas de la aplicación, especialmente el catálogo de productos, deben cargar en menos de 3 segundos en una conexión a internet estándar.
2.  **Usabilidad y Accesibilidad:** La interfaz debe ser intuitiva y fácil de usar. Debe ser accesible, cumpliendo con las pautas básicas de la WCAG (Web Content Accessibility Guidelines), como el uso de texto alternativo y navegación por teclado.
3.  **Compatibilidad:** La aplicación debe ser compatible y funcionar correctamente en las últimas dos versiones de los navegadores web más populares (Chrome, Firefox, Safari y Edge).
4.  **Diseño Responsivo (Responsive Design):** La interfaz de la aplicación debe adaptarse fluidamente a diferentes tamaños de pantalla, garantizando una experiencia de usuario óptima tanto en dispositivos de escritorio como en móviles y tabletas.
