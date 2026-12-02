# Manual de usuario — AquaViva

**Tema:** Cuidado del agua y sostenibilidad  
**Versión:** 1.2

## 1. ¿Qué es AquaViva?

AquaViva es una aplicación educativa que ayuda a comprender por qué el agua es importante y cómo podemos cuidarla. Combina una sección de aprendizaje, tres juegos interactivos y una evaluación final.

Tu avance se guarda en el navegador del dispositivo mediante IndexedDB. No necesitas crear una cuenta.

## 2. Primera visita y bienvenida

Al abrir AquaViva aparece una pantalla de carga y después un carrusel de bienvenida con tres pasos. Pulsa **Continuar** para avanzar o **Saltar** para ir directamente al inicio. También puedes deslizar las pantallas hacia los lados en un dispositivo táctil.

## 3. Pantalla de inicio

En Inicio encontrarás cuatro accesos:

- **Aprende sobre el agua:** abre el módulo de información.
- **Aprende jugando:** muestra los tres juegos.
- **Evaluación final:** se habilita al completar los tres juegos.
- **Mi progreso:** muestra el avance, los resultados y el historial.

La barra inferior permite cambiar entre Inicio, Aprender, Juegos, Progreso y Ajustes.

## 4. Módulo de aprendizaje

La sección Aprender presenta cuatro temas:

1. El agua: origen de la vida.
2. El ciclo del agua.
3. Amenazas para el agua.
4. Hábitos para cuidarla.

Puedes leer las secciones en cualquier orden. Al terminar, pulsa **Marcar lección como vista** para registrar la actividad.

**Importante:** leer el módulo no es obligatorio para entrar a los juegos. Puedes practicar directamente.

## 5. Los tres juegos

### Juego 1: Gota al vaso

Un minijuego de física inspirado en rompecabezas de gravedad. La escena recrea un interior de cartón con una gota animada, cuerda, estrellas, plataformas y un vaso. Desliza sobre la cuerda para cortarla y utiliza la gravedad para dirigir la gota. Algunos niveles incorporan ventiladores con aspas giratorias y corriente visible, compuertas y obstáculos. Reúne estrellas y lleva la gota al vaso en cinco niveles.

### Juego 2: Plomería relámpago

Un tablero metálico de 5 × 5 con tuberías plateadas, conectores y abrazaderas doradas. Toca una tubería para girarla 90 grados. Conecta la toma IN con la salida OUT y pulsa **Probar flujo**. El agua recorre las conexiones válidas con un efecto animado e ilumina el trayecto. Incluye seis redes y un sistema de pistas.

### Juego 3: Guardianes del río

Un minijuego arcade de navegación. Mueve la canoa deslizando el dedo, con los controles laterales o con las flechas/WASD. Navega por un cauce animado, recoge 15 residuos y esquiva aceite, rocas y troncos. Puedes obtener un escudo temporal y encadenar combos. Tienes tres vidas y 82 segundos para completar la misión.

Los tres juegos se pueden repetir libremente. Al terminar cada desafío se guarda su resultado en IndexedDB y queda registrado en el historial.
 
## 6. Evaluación final

La evaluación se desbloquea después de completar los tres juegos. Contiene diez preguntas de opción múltiple, con retroalimentación al responder.

Al finalizar se muestra una calificación de 0 a 100. La puntuación de aprobación configurada es 70. Los intentos y la mejor calificación se guardan en el dispositivo.

## 7. Mi progreso

La sección Progreso muestra:

- Porcentaje de avance general.
- Estado de la lección.
- Cantidad de juegos completados.
- Intentos de evaluación.
- Historial de actividades y mejor calificación.

## 8. Ajustes

En Ajustes puedes:

- Seleccionar apariencia clara, oscura o del sistema.
- Activar o silenciar sonidos.
- Consultar un consejo de ahorro de agua.
- Restablecer el progreso y el historial.

La acción de restablecer elimina los datos locales de AquaViva y no se puede deshacer.

## 9. Instalar en computadora o Android

Abre AquaViva desde un navegador compatible. Cuando el navegador muestre la opción **Instalar aplicación** o **Añadir a pantalla de inicio**, selecciónala y confirma. La disponibilidad puede variar según el navegador y el dispositivo.

## 10. Instalar en iPhone o iPad

1. Abre el enlace de AquaViva en Safari.
2. Pulsa el botón **Compartir**.
3. Selecciona **Añadir a pantalla de inicio**.
4. Confirma el nombre y pulsa **Añadir**.
5. Abre AquaViva desde su icono en la pantalla de inicio.

La aplicación instalada utiliza una ventana tipo app. Safari mantiene su barra cuando se utiliza como pestaña normal; para la experiencia sin barra debe abrirse desde el icono instalado.

## 11. Uso sin conexión

La primera visita requiere conexión para descargar la aplicación. Después de que el Service Worker haya almacenado los recursos, puedes volver a abrir el shell de AquaViva sin conexión. El progreso local se conserva en IndexedDB mientras no borres los datos del sitio o restablezcas la aplicación.

## 12. Preguntas frecuentes

**¿Debo leer antes de jugar?**  
No. Los tres juegos son de acceso libre. La lectura es una preparación recomendada.

**¿Por qué no puedo abrir el examen?**  
Porque todavía falta completar uno o más de los tres juegos.

**¿Mi progreso aparece en otro dispositivo?**  
No. Los datos se guardan en el navegador del dispositivo actual; no existe sincronización en la nube.

**¿Qué pasa si borro los datos del navegador?**  
Se puede perder el progreso guardado localmente.

**¿Puedo repetir los juegos?**  
Sí. Puedes volver a jugar cuando quieras. El juego seguirá marcado como completado.
