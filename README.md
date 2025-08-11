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

## Descripción Completa de Funcionalidades

A continuación se detallan todas las funcionalidades implementadas en la aplicación, diseñadas para servir como base para la creación de manuales de usuario y técnicos.

### 1. Módulo de Navegación y Estructura General

*   **Encabezado (Header):**
    *   **Identidad de la Marca:** Muestra el logo (un ícono de `SprayCan`) y el nombre "CleanCart Express". Es un enlace directo a la página principal.
    *   **Navegación de Usuario:** Contiene botones para "Iniciar Sesión" y "Regístrate", que dirigen a sus respectivas páginas.
    *   **Acceso al Carrito de Compras:** Un ícono de carrito de compras que, al ser presionado, despliega el panel lateral del carrito. Incluye un indicador numérico (badge) que muestra la cantidad total de artículos en el carrito.
    *   **Diseño Fijo (Sticky):** El encabezado permanece visible en la parte superior de la página al hacer scroll, garantizando un acceso rápido a la navegación y al carrito.

*   **Página Principal (Catálogo de Productos):**
    *   **Presentación:** Muestra un título principal y un subtítulo que describen la tienda.
    *   **Listado de Productos:** Los productos se muestran en un formato de cuadrícula (grid) que se adapta a diferentes tamaños de pantalla (diseño responsivo).
    *   **Tarjeta de Producto (`ProductCard`):** Cada producto tiene su propia "tarjeta" que contiene:
        *   Nombre del producto.
        *   Descripción breve.
        *   Precio formateado en Pesos Colombianos (COP).
        *   Botón de "Agregar al Carrito".

### 2. Módulo de Carrito de Compras

*   **Panel del Carrito (`ShoppingCart`):**
    *   **Visualización:** Se activa como un panel lateral deslizable desde la derecha.
    *   **Estado Vacío:** Si no hay productos, muestra un mensaje amigable ("Tu carrito está vacío") y un ícono.
    *   **Listado de Artículos:** Cuando hay productos, muestra una lista con cada artículo, incluyendo su nombre, precio unitario y la cantidad seleccionada.
    *   **Subtotal:** Calcula y muestra en tiempo real el subtotal de la compra (suma del precio de los artículos por su cantidad).
*   **Gestión de Artículos en el Carrito:**
    *   **Agregar Artículo:** Al hacer clic en el botón "Agregar al Carrito" de un producto, este se añade al carrito. Si el producto ya existe en el carrito, su cantidad aumenta en 1.
    *   **Notificación:** Al agregar un artículo, aparece una notificación emergente (toast) que confirma la acción.
    *   **Actualizar Cantidad:** Dentro del panel del carrito, cada artículo tiene botones `+` y `-` para modificar la cantidad. El subtotal se actualiza automáticamente.
    *   **Eliminar Artículo:** Si la cantidad de un artículo se reduce a 0, se elimina automáticamente. También se puede eliminar directamente con un botón de papelera.
*   **Proceso de Pago:**
    *   **Botón "Proceder al Pago":** Un botón claramente visible en el pie del panel del carrito que redirige al usuario a la página de facturación (`/invoice`).

### 3. Módulo de Facturación

*   **Página de Factura (`/invoice`):**
    *   **Estado de Carrito Vacío:** Si se accede a esta página sin artículos en el carrito, muestra un mensaje indicando que no hay nada para facturar.
    *   **Información del Vendedor:** Muestra los datos estáticos de "CleanCart Express" (dirección, NIT, teléfono).
    *   **Detalles de la Factura:** Genera y muestra un número de factura único (basado en la fecha y hora) y la fecha de la compra.
*   **Datos del Comprador:**
    *   **Campos Editables:** Proporciona campos de formulario para que el usuario ingrese su Nombre, Email y Teléfono. Estos campos son solo para la visualización y no se guardan permanentemente.
    *   **Visualización para Impresión:** La información introducida se muestra como texto plano en la versión impresa de la factura.
*   **Detalle de la Compra:**
    *   **Tabla de Productos:** Muestra una tabla con el desglose de los productos comprados: nombre, cantidad, precio unitario y subtotal por artículo.
    *   **Cálculo de Totales:** En el pie de la tabla, calcula y muestra:
        *   **Subtotal:** El costo total antes de impuestos.
        *   **IVA (19%):** El monto del impuesto calculado sobre el subtotal.
        *   **Total a Pagar:** La suma del subtotal y el IVA.
*   **Finalización e Impresión:**
    *   **Botón "Finalizar e Imprimir Factura":** Un botón que, al ser presionado:
        1.  Activa la función de impresión del navegador.
        2.  Limpia el carrito de compras después de la acción de imprimir.
    *   **Formato de Impresión:** La página utiliza estilos CSS especiales para que, al imprimir, se oculten los elementos no deseados (botones, campos de formulario) y solo se muestre la factura con un formato limpio.

### 4. Módulo de Autenticación (UI)

*   **Página de Registro (`/register`):**
    *   Proporciona un formulario con campos para Nombre, Apellido, Correo Electrónico y Contraseña.
    *   Incluye un enlace para redirigir a los usuarios que ya tienen una cuenta a la página de inicio de sesión.
    *   Actualmente, el formulario no tiene lógica de envío; es una interfaz preparada.
*   **Página de Inicio de Sesión (`/login`):**
    *   Proporciona un formulario con campos para Correo Electrónico y Contraseña.
    *   Incluye un enlace para registrarse y otro para una hipotética recuperación de contraseña.
    *   Al hacer clic en el botón "Iniciar Sesión", el usuario es redirigido a la página principal del catálogo de productos.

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
