# AquaViva — Cada gota cuenta 💧

Aplicación web progresiva educativa sobre el cuidado del agua y la sostenibilidad. Está desarrollada con HTML, CSS y JavaScript nativo; guarda el avance localmente con IndexedDB y puede instalarse en dispositivos compatibles.

## Incluye

- Vista de juego a pantalla completa con soporte progresivo de Fullscreen API.
- Arte vectorial local en Canvas/SVG, sin iconos emoji ni recursos remotos durante las partidas.
- Precache de los recursos del arcade mediante Service Worker para jugar sin conexión después de la primera carga.

- Onboarding de tres pantallas con carrusel y gesto de deslizamiento.
- Pantalla principal con acceso a Aprender, Juegos, Evaluación y Progreso.
- Módulo educativo con cuatro lecciones.
- Tres minijuegos inmersivos: Gota al vaso (física y corriente de aire), Plomería relámpago (puzle de tuberías metálicas) y Guardianes del río (arcade de navegación).
- Los tres juegos están disponibles sin leer la lección.
- Evaluación final de diez preguntas que se habilita después de completar los tres juegos.
- IndexedDB para el progreso, los intentos y el historial.
- Preferencia de apariencia clara, oscura o del sistema.
- Sonidos opcionales generados localmente con Web Audio API.
- Manifest, Service Worker y caché de recursos para uso offline después de la primera carga.
- Interfaz mobile-first con áreas seguras para iPhone, barra inferior flotante y adaptación a tablet/escritorio.
- Manual de usuario editable en `docs/MANUAL-USUARIO.md` y versión PDF en `docs/MANUAL-USUARIO.pdf`.
- Reglas de diseño y desarrollo en `PROJECT_GUIDE.md`.

## Ejecutar localmente

No abras `index.html` con `file://`, porque los módulos ES y el Service Worker requieren un servidor HTTP/HTTPS.

### Opción A: VS Code

1. Abre la carpeta `AquaViva_PWA` en Visual Studio Code.
2. Ejecuta la extensión Live Server sobre `index.html`.
3. Abre la dirección local que muestra Live Server.

### Opción B: Python

```bash
python -m http.server 5500
```

Después abre `http://localhost:5500`.

## Desplegar en Vercel

1. Sube la carpeta a un repositorio de GitHub.
2. En Vercel selecciona **Add New → Project**.
3. Importa el repositorio.
4. Framework Preset: **Other**.
5. Build Command: vacío.
6. Output Directory: `.` (raíz del proyecto).
7. Pulsa **Deploy**.

Es una aplicación estática: no necesita variables de entorno ni proceso de compilación.

## Instalar en iPhone

1. Abre la URL publicada en Safari.
2. Pulsa Compartir.
3. Selecciona **Añadir a pantalla de inicio**.
4. Activa la opción para abrir como app si iOS la muestra.
5. Abre AquaViva desde el icono de inicio.

La barra de direcciones de Safari no se puede ocultar desde una pestaña web normal. La presentación tipo app se obtiene al abrir la PWA instalada; el diseño contempla `viewport-fit=cover` y `safe-area-inset-*`.

## Tecnologías

- HTML5 semántico.
- CSS3 (custom properties, grid, flexbox, scroll snapping, animaciones y media queries).
- JavaScript ES Modules.
- IndexedDB.
- Web App Manifest.
- Service Worker / Cache API.
- Web Audio API (opcional).

## Privacidad y persistencia

El progreso se almacena localmente en el navegador. No hay cuentas, servidor de usuarios ni sincronización entre dispositivos. Borrar los datos del sitio o restablecer el progreso elimina la información local.
