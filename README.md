# BabyLog — PWA optimizada para móvil

Esta es una versión mejorada y enfocada a móvil de **BabyLog**, con:
- Instalable como app (PWA) en iOS/Android.
- Acciones rápidas desde el icono (shortcuts).
- Botón flotante de **“Añadir rápido”** y vibración háptica.
- Mejor manejo de *safe areas* (notch/barra de gestos).
- Service Worker con *stale‑while‑revalidate* y aviso de actualización.
- `manifest.webmanifest` ampliado con `orientation`, `categories`, `share_target`.
- Flujo de despliegue automático a **GitHub Pages**.

## Estructura

```
/
├─ index.html
├─ manifest.webmanifest
├─ service-worker.js
├─ sw-register.js
├─ icons/
└─ .github/workflows/deploy.yml
```

## Desarrollo local

Basta con abrir `index.html` con un servidor local (necesario para PWA y SW). Por ejemplo con Python:

```bash
# Python 3
python -m http.server 8080
# Abre http://localhost:8080
```

> Tip: en Chrome puedes emular dispositivos en DevTools → Toggle device toolbar.

## Despliegue en GitHub Pages

1. Crea un repositorio y sube estos archivos a la rama `main`.
2. En **Settings → Pages**, elige **GitHub Actions** como fuente.
3. Haz un commit a `main`. El flujo `Deploy to GitHub Pages` publicará automáticamente.
4. La app quedará disponible en `https://<tu-usuario>.github.io/<repo>/`.

## Notas móviles

- **iOS**: pulsa *Compartir → Añadir a pantalla de inicio*.
- **Android/Chrome**: aparecerá el *prompt* de instalación o el icono en la barra de URL.
- Si publicas bajo una subcarpeta, revisa rutas relativas en `manifest.webmanifest` y en `service-worker.js`.

---

> Si quieres, podemos empaquetarla como app nativa con Capacitor (Android/iOS) sin reescribir la lógica.