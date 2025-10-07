# Web Push Notification

Descripción breve

Este proyecto es una demo mínima para mostrar notificaciones web (Web Notifications + Service Worker). Está configurado para mostrar una notificación que indica que "Su pedido ha sido recibido" con el título "Restaurant Orders". El objetivo es que la notificación aparezca en el escritorio (notification desde el Service Worker) cuando sea posible.

Qué contiene

- `index.html` — página simple con un botón para disparar la notificación.
- `index.css` — estilos básicos.
- `index.js` — lógica de cliente:
  # Web Push Notification

  Descripción

  Proyecto de ejemplo que demuestra notificaciones web usando la Notifications API y un Service Worker. Muestra cómo generar una notificación del tipo "Su pedido ha sido recibido" con el título "Restaurant Orders" y cómo preparar el cliente para recibir Push messages (requiere servidor para Push en segundo plano).

  Repositorio remoto

  - URL: https://github.com/JESULINJIMENEZ/web-push-notification.git

  Contenido del repositorio

  - `index.html` — página simple con un botón para disparar la notificación.
  - `index.css` — estilos básicos.
  - `index.js` — lógica de cliente:
    - Registra el `Service Worker` (`sw.js`).
    - Pide permiso de notificaciones y muestra notificaciones preferentemente desde el `Service Worker`.
    - Expone funciones útiles al `window`: `crearNotificacion()`, `obtenerPermiso()` y `subscribeUserToPush(vapidPublicKey)`.
  - `sw.js` — Service Worker que maneja eventos `push` y `notificationclick`.
  - `icono/` — iconos usados en la notificación.

  Requisitos

  - Navegador moderno (Chrome, Edge, Firefox). Nota: Safari en iOS puede tener restricciones en Push.
  - Entorno de desarrollo local: localhost o HTTPS (los Service Workers y Push requieren un contexto seguro). Localhost funciona sin HTTPS para desarrollo.

  Ejecución (local)

  1. Abrir una terminal y situarse en la carpeta del proyecto:

  ```bash
    git clone https://github.com/JESULINJIMENEZ/web-push-notification.git
    cd web-push-notification
  ```

  2. Servir los archivos desde `localhost` (opción sencilla con Python 3):

  ```bash
  python3 -m http.server 8080
  ```

  3. Abrir en el navegador:

  ```
  http://localhost:8080
  ```

  (Opcional) Exponer por internet usando `ngrok`:

  ```bash
  ngrok http 8080
  ```

  Qué probar

  - Ver en la consola del navegador el mensaje de registro del Service Worker: "Service Worker registrado: ...".
  - Haz clic en el botón de la página. Se pedirá permiso para notificaciones (si no lo has concedido). Si lo aceptas, la aplicación intentará mostrar la notificación desde el Service Worker con el título "Restaurant Orders" y el cuerpo "Su pedido ha sido recibido.".

  Debug / comprobaciones

  - Forzar notificación desde la consola (útil durante desarrollo):

  ```js
  crearNotificacion()

  // o
  navigator.serviceWorker.getRegistration().then(r => r.showNotification('Restaurant Orders', {
    body: 'Su pedido ha sido recibido.',
    icon: '/icono/notificacion.svg',
    data: '/',
  }))
  ```

  - Revisar en DevTools > Application > Service Workers para ver si `sw.js` está activo.

  Limitaciones

  - Si cargas `index.html` por `file://` verás errores (origin 'null'). Usa `http://localhost` o HTTPS.
  - Para notificaciones cuando la pestaña está cerrada necesitas Push API + servidor que envíe los mensajes (VAPID). Este repo incluye un helper cliente (`subscribeUserToPush`) pero no incluye el servidor.

  Enviar Push (resumen rápido)

  1. Generar claves VAPID en el servidor (ej. con `web-push`).
  2. Llamar desde el cliente `subscribeUserToPush(vapidPublicKey)` y enviar la suscripción al servidor.
  3. El servidor usa la suscripción y VAPID para enviar un push; `sw.js` recibirá el evento y mostrará la notificación.

  Comandos útiles

  ```bash
  # instalar web-push (si decides crear un servidor)
  npm install web-push

  # generar VAPID keys (ejemplo)
  npx web-push generate-vapid-keys
  ```

  Siguientes pasos sugeridos

  - Puedo añadir un servidor Node.js de ejemplo que genere VAPID keys, reciba la suscripción y envíe un push de prueba.
  - Puedo añadir UI para suscribirse/desuscribirse y mostrar la suscripción en pantalla.
