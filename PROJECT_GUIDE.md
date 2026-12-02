# PROJECT GUIDE — AQUAVIVA PWA

> Este documento es la referencia obligatoria para cualquier ampliación o corrección futura. Antes de modificar la aplicación, leer este archivo y conservar su arquitectura, identidad visual y reglas de interacción.

## 1. Identidad del proyecto

- **Nombre:** AquaViva.
- **Lema:** Cada gota cuenta.
- **Tema educativo:** Cuidado del agua y sostenibilidad.
- **Propósito:** enseñar hábitos responsables con una experiencia didáctica breve, clara y basada en retos.
- **Personalidad:** amable, optimista, natural, juvenil y accesible; evitar una estética infantil excesiva.
- **Referencia visual:** tomar como inspiración la composición móvil de tarjetas grandes, contornos suaves, navegación flotante y jerarquía clara de la captura de referencia. No copiar marcas, logotipos, ilustraciones ni pantallas exactas.

## 2. Stack técnico (mantener simple)

- HTML5 semántico.
- CSS puro, sin Bootstrap ni Tailwind.
- JavaScript ES Modules nativo, sin frameworks obligatorios.
- IndexedDB como persistencia principal.
- Web App Manifest + Service Worker + Cache API.
- Web Audio API únicamente para sonidos opcionales.
- Vercel como hosting estático y GitHub como repositorio fuente.
- No introducir backend, autenticación o servicios de pago salvo petición expresa.

## 3. Identidad visual y tokens

### Paleta AquaViva

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#f5fbfa` | Fondo general claro |
| `--surface` | `#ffffff` | Tarjetas y paneles |
| `--surface-soft` | `#eaf6f4` | Superficies secundarias |
| `--surface-mint` | `#d7f1e9` | Éxitos, tarjetas verdes y resaltados |
| `--ink` | `#163c3a` | Texto principal |
| `--ink-soft` | `#42625e` | Texto de lectura |
| `--muted` | `#78908c` | Texto secundario |
| `--teal` | `#087f79` | Color de marca y CTA |
| `--teal-deep` | `#075d5b` | Estados activos y profundidad |
| `--aqua` | `#32b8a5` | Acento secundario |
| `--aqua-bright` | `#73d9c6` | Detalles luminosos |
| `--lime` | `#c8e86c` | Acento orgánico |
| `--sun` | `#f2bd57` | Acento cálido |
| `--coral` | `#f28d78` | Alertas suaves y detalles |
| `--lavender` | `#a8a3df` | Acento de progreso |

### Tema oscuro

El tema oscuro se deriva con atributos `data-theme="dark"` en `:root`. Cualquier color de texto, borde o superficie añadido debe utilizar variables, no colores fijos que rompan el contraste. Verificar cada nuevo componente en ambos temas.

### Tipografía

- **Display:** Outfit, pesos variables 400–900.
- **Interfaz y lectura:** Nunito Sans, pesos variables 400–900.
- Títulos principales: Outfit 800/900, tracking negativo y line-height compacto.
- Subtítulos: Nunito Sans 700/800.
- Cuerpo: Nunito Sans 500/600, 13–15px en móvil.
- Etiquetas: Nunito Sans 800/900, mayúsculas y tracking amplio.
- Fuentes web son mejora progresiva; conservar fallbacks del sistema para offline.

### Formas y profundidad

- Tarjetas: radios de 21–30px.
- Botones: radios de 14–16px, área táctil mínima de 44px.
- Navegación inferior: cápsula flotante, blur y safe-area inferior.
- CTA: profundidad por borde inferior o cambio de superficie; no abusar de sombras.
- Usar espacio en blanco y agrupación antes que líneas divisorias pesadas.

## 4. Jerarquía de navegación y flujo didáctico

1. Splash / pantalla de carga.
2. Onboarding carrusel de tres pantallas (solo primera visita; se puede omitir).
3. Inicio.
4. Módulo 1: Aprender (lecciones sobre el agua).
5. Módulo 2: Juegos (tres actividades disponibles libremente, sin exigir lectura previa).
6. Evaluación final: se desbloquea al completar los tres juegos.
7. Progreso e historial.
8. Ajustes.

**Regla pedagógica esencial:** la lectura es recomendada, no obligatoria para los juegos. El examen sí requiere completar los tres juegos. No añadir bloqueos a los juegos por no haber marcado la lección como vista.

## 5. Juegos actuales — AquaViva Arcade

Los tres desafíos son mecánicas originales en Canvas 2D/SVG/DOM, no cuestionarios de selección ni actividades de ordenar listas. La vista solicita Fullscreen API cuando está disponible y utiliza un fallback `100dvh` con áreas seguras para Safari/iOS y navegadores sin Fullscreen API. Los tres desafíos se ejecutan en una vista inmersiva a pantalla completa creada por `js/arcade.js`; el diálogo nativo se conserva únicamente para la evaluación final.

1. **Gota al vaso (física):** seis niveles de corte de cuerda, péndulo, gravedad, plataformas con rebote, interruptores, compuertas, ventiladores y obstáculos. El gesto de corte detecta el cruce de la cuerda entre el inicio y el final del movimiento táctil.
2. **Plomería relámpago (puzle):** seis redes de tuberías de cinco por cinco. Cada pieza rota 90 grados; una búsqueda de conexiones verifica si el agua puede viajar desde IN hasta OUT. Se iluminan las piezas alcanzadas por el flujo. El mensaje “Comprobando…” y los errores/éxitos viven dentro del diálogo nativo, nunca en un toast externo que quede detrás de la capa superior.
3. **Guardianes del río (arcade):** navegación de canoa con controles táctiles o teclado, 55 segundos, tres vidas, recolección de 12 residuos y obstáculos (aceite/rocas).

Cada juego:
- Está disponible sin leer el módulo educativo.
- Guarda resultado, puntuación y fecha en IndexedDB.
- Se considera completado al alcanzar su meta; se puede repetir.
- Detiene sus bucles de animación y eventos de teclado al terminar o cerrar el diálogo.
- Muestra los estados de carga, comprobación y guardado dentro de la vista inmersiva.
- Utiliza gráficos vectoriales locales en Canvas/SVG; no necesita emojis, imágenes remotas ni bibliotecas de iconos externas para jugar.
- Respeta los controles táctiles y el movimiento reducido cuando aplica.

Los identificadores de finalización vigentes son `drop`, `pipes` y `river`. Las marcas heredadas `sort`, `cycle` y `detective` no desbloquean el examen nuevo.
 
## 6. Examen final

- Diez reactivos aleatorios del banco de preguntas.
- Una respuesta por pregunta.
- Retroalimentación inmediata.
- Calificación de 0 a 100.
- Aprobación propuesta: 70/100.
- Guardar cada intento y conservar el mejor resultado.
- Solo puede abrirse cuando los tres juegos hayan sido completados.

## 7. Persistencia IndexedDB

Base: `aquaviva-db`, versión inicial 1.

- `app-state`: almacena el estado general bajo la llave `progress` (onboarding, lección, juegos, intentos, mejor puntuación, racha y ajustes).
- `activity-history`: almacena eventos con ID autoincremental e índice por fecha.
- No guardar contraseñas ni datos sensibles.
- Las operaciones de lectura/escritura deben mantenerse en `js/db.js`.
- No utilizar localStorage como almacenamiento principal del progreso.

## 8. Componentes e interacciones visuales

Mantener y reutilizar los siguientes recursos cuando sean pertinentes:

- Onboarding carousel 3D con swipe.
- Splash screen / loading.
- Skeleton loader para carga de secciones futuras.
- Marquee horizontal decorativo.
- Variable weight typography.
- Scramble text + split text en el titular destacado.
- Text mask en una palabra de marca.
- Tab bar / bottom navigation.
- Bottom sheet para consejos.
- Swipe cards / horizontal scroll snap.
- Floating action button.
- Toast con estados éxito/error.
- Modal nativo mediante `<dialog>`.
- Tooltip accesible.
- Badge con profundidad 3D.
- Pin-and-scroll con encabezado de aprendizaje sticky.
- Iconografía vectorial estilo Lucide integrada localmente en un SVG sprite; no depender de un CDN de iconos para el funcionamiento offline.

Los efectos son complementarios: no deben dificultar la lectura ni la interacción. Respetar `prefers-reduced-motion`.

## 9. Diseño responsive y iPhone

Mobile-first:
1. Teléfonos (320px–599px).
2. Tablets (600px–899px).
3. Escritorio (900px en adelante).

Requisitos:
- `meta viewport` con `width=device-width, initial-scale=1, viewport-fit=cover`.
- Utilizar `100svh`/`100dvh` con fallback, no depender exclusivamente de `100vh`.
- Respetar `env(safe-area-inset-top)`, `env(safe-area-inset-bottom)` y laterales cuando aplique.
- Mantener interacción táctil cómoda: controles de 44px o más.
- No usar hover como única forma de descubrir acciones.
- La PWA instalada en iPhone debe verse en modo standalone. Safari como pestaña normal conserva su barra de navegación; no intentar forzar su ocultamiento con CSS.
- Probar en Safari iOS, Chrome Android y al menos un navegador de escritorio.

## 10. PWA, caché y offline

- `manifest.webmanifest` declara nombre, short name, scope, start URL, display standalone, iconos y color de tema.
- `sw.js` precachea el shell mínimo y las rutas locales importantes.
- Al cambiar archivos del shell, incrementar `CACHE_NAME` para invalidar la caché anterior.
- IndexedDB funciona sin conexión dentro del mismo origen.
- La primera visita necesita conexión para descargar la aplicación y las fuentes externas; después el shell local debe abrir offline.
- No declarar como offline una función que requiera red.

## 11. Organización de carpetas

```text
AquaViva_PWA/
├── index.html
├── manifest.webmanifest
├── sw.js
├── README.md
├── PROJECT_GUIDE.md
├── vercel.json
├── css/
│   ├── styles.css
│   └── arcade.css
├── js/
│   ├── app.js
│   ├── arcade.js
│   └── db.js
├── assets/
│   ├── icons/
│   └── illustrations/
└── docs/
    ├── MANUAL-USUARIO.md
    └── MANUAL-USUARIO.pdf
```

Mantener HTML, CSS y JavaScript separados. Los datos de preguntas y juegos deben permanecer en módulos JS separados del DOM cuando el contenido crezca.

## 12. Accesibilidad y calidad

- Texto en español claro, con términos explicados.
- Contraste legible en ambos temas.
- Estados `disabled`, `focus-visible` y `aria-label` donde corresponda.
- Toast con `aria-live`.
- Diálogos cerrables y con foco coherente.
- No comunicar estados solo por color; acompañar con texto o iconos.
- Sanitizar contenido dinámico antes de insertarlo en HTML.
- Probar los flujos: primera visita, omitir onboarding, juegos antes de leer, examen bloqueado/desbloqueado, guardar/cargar, tema, restablecer y uso offline.

## 13. Reglas para futuras modificaciones

1. Leer este documento antes de modificar el código.
2. No eliminar IndexedDB, Manifest o Service Worker para simplificar.
3. No cambiar la regla de acceso libre a los juegos ni el desbloqueo del examen sin una decisión explícita.
4. Conservar el enfoque mobile-first.
5. Conservar la identidad visual AquaViva y los tokens centralizados.
6. Actualizar la versión del Service Worker al modificar archivos precargados.
7. Actualizar este documento si cambia la arquitectura o una regla funcional.
8. Probar ambos temas y distintos tamaños de pantalla después de cada cambio.
9. No afirmar que la aplicación está desplegada o probada en iPhone si no se ha verificado realmente.
