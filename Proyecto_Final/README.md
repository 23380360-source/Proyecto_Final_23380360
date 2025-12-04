# Taquería El Buen Sabor — Sitio estático

Este pequeño proyecto es una página estática (HTML/CSS/JS) para la Taquería El Buen Sabor.

Qué cambié en esta sesión:
- Corregí el enlace a la hoja de estilos: ahora `index.html` carga `Estilo.css`.
- Añadí una meta description y `preconnect` a Google Fonts para mejorar SEO y rendimiento.
- Mejoré la accesibilidad: atributos `aria-label`, `role` y `title` en elementos relevantes.
- Añadí `script.js` con: toggle del menú hamburguesa (incluye soporte por teclado), smooth scroll y cierre del menú al seleccionar un enlace.

Cómo ver el proyecto localmente
1. Abrir `index.html` en tu navegador (doble clic o "Abrir con" -> navegador).
2. Para desarrollo, usa un servidor local simple si quieres rutas relativas correctas y evitar bloqueos de CORS, por ejemplo con Python:

```powershell
# En Windows PowerShell, desde la carpeta del proyecto
python -m http.server 8000
# Luego abre http://localhost:8000
```

Siguientes mejoras recomendadas
- Optimizar y añadir imágenes reales (y `alt` si son `<img>` en lugar de `div` con background).
- Minificar CSS/JS y añadir cache busting.
- Añadir favicon y meta tags para redes sociales (Open Graph).
- Ejecutar Lighthouse para accesibilidad/SEO/performance y ajustar según resultados.

Si quieres, puedo:
- generar un `favicon.ico` y las meta tags OG automáticamente,
- convertir el site en una PWA básica (manifest + service worker),
- o preparar un flujo de build con npm (minificación, autoprefixer).
