# WEB.LAB — Branding Studio

## V1.7 · The Armillary Awakening

Esta versión introduce una nueva experiencia de bienvenida cinematográfica construida directamente con HTML, CSS 3D y JavaScript, sin depender de Blender, After Effects ni librerías externas.

### Archivos nuevos
- `armillary.css`: esfera armilar, planeta, órbitas, iluminación, tipografía y coreografía de letras.
- `armillary.js`: partículas Canvas, ajuste responsive y transición a `inicio.html`.

### Secuencia
1. Despertar de la esfera armilar.
2. Rotación independiente de planeta y anillos.
3. Ensamblaje secuencial de las letras WEB.LAB.
4. Aparición de BRANDING STUDIO y manifiesto.
5. Entrada al sitio mediante el botón o «Omitir introducción».

### Publicación en GitHub Pages
1. Descomprime el ZIP.
2. Sube el contenido de `WEB_LAB_BRANDING_SITE` a la raíz del repositorio `weblab`, reemplazando los archivos anteriores.
3. Conserva la carpeta `assets` completa y todos los HTML existentes.
4. Confirma los cambios con **Commit changes**.
5. Espera el despliegue de GitHub Pages y abre `https://experiences822-code.github.io/weblab/`.
6. Si el navegador muestra la versión anterior, realiza una recarga forzada (`Ctrl + F5`). El nombre de caché del Service Worker cambió a `weblab-pwa-v2-armillary` para renovar los recursos.

### Compatibilidad
- Diseño adaptable a escritorio y móvil.
- Respeta `prefers-reduced-motion`.
- No requiere dependencias JavaScript externas.
- La animación se genera en tiempo real con CSS y Canvas.

La navegación comercial existente se conserva. El botón de entrada conduce a `inicio.html`.


## Bienvenida cinematográfica de referencia
La portada utiliza `assets/armillary-cinematic-entrance.webp` como escena visual principal, con movimiento Ken Burns sutil y transición al estudio.


## V1.9 — Digital Luxury
- Identidad visual extendida a todas las páginas: negro mate, grafito y oro champagne.
- Nuevas imágenes originales en `assets/` para servicios, portafolio, estudio y contenido editorial.
- Secciones visuales cinematográficas añadidas a Servicios, Proyectos, El estudio y Contacto.
- Se conserva la navegación, enlaces, estructura multipágina y acceso a WhatsApp.


## V2.0 — Universe Entry
- Entrada con movimiento orbital dorado en capas CSS.
- Partículas y respiración cinematográfica sutil.
- Botón de acceso circular tipo portal/universo con anillos giratorios.
- Respeta `prefers-reduced-motion` y mantiene navegación a `inicio.html`.


## V2.1 — Gold Showcase
- Botón portal circular más pequeño, refinado y ubicado más abajo para despejar el logotipo.
- Nueva sección de ejemplos de páginas web corporativas, gastronomía y bienestar en Inicio.
- Nuevas imágenes conceptuales en `assets/` y estilos responsive.


## V2.2 — Editorial Gold Interface
- Se actualizó la interfaz interna con negro mate, gris cálido y oro antiguo.
- Tarjetas y módulos con bordes dorados finos, fondos profundos y radios amplios.
- Se incorporó una tarjeta destacada “Digital Interface” siguiendo la referencia visual compartida.
- Se conserva la estructura multipágina y la experiencia de entrada cinematográfica.


## V2.3 — Full Editorial Interface
- Se extendió la interfaz de referencia negro mate, gris cálido y oro antiguo a Inicio, Servicios, Proyectos, El estudio, Blog y Contacto.
- Se unificaron navegación, encabezados, tarjetas, filtros, módulos visuales, paneles de contacto y pie de página.
- Se optimizaron las composiciones para escritorio y móvil.


## V2.4 — Reference Homepage
- Se conserva la entrada cinematográfica original con esfera armilar dorada y botón circular de acceso (index.html / armillary.css).
- Después de entrar, Inicio adopta la composición de la referencia: hero panorámico, cuatro tarjetas de servicios, proceso horizontal, proyectos destacados y bloque El Estudio.
- Se conserva la navegación hacia Servicios, Proyectos, El estudio, Proceso, Blog y Contacto.
- Se adapta la composición a escritorio y móvil.


## V2.6 — iPhone Safari Entry Fix
- Refuerza la visibilidad y el área táctil del botón circular en pantallas móviles.
- Ajusta el encuadre y las posiciones usando safe-area de iOS.
- Añade fallback si Web Animations no está disponible.
- Actualiza caché del service worker e incluye las imágenes de entrada y responsive.
- Conserva la entrada armilar dorada y el enlace hacia inicio.html.
