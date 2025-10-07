// Service Worker básico para recibir push y mostrar notificaciones

self.addEventListener('push', function(event) {
  // Valores por defecto actualizados
  let data = { title: 'Restaurant Orders', body: 'Su pedido ha sido recibido.', icon: '/icono/notificacion.svg' };
  try {
    if (event.data) {
      data = event.data.json();
    }
  } catch (e) {
    console.error('Error parseando payload push', e);
  }

  const options = {
    body: data.body,
    icon: data.icon || '/icono/notificacion.svg',
    badge: data.badge || '/icono/notificacion.svg',
    requireInteraction: data.requireInteraction || false,
    // Guardamos la url (puede ser string) o el objeto completo dependiendo de quien llame
    data: data.url || data,
  };

  event.waitUntil(self.registration.showNotification(data.title, options));
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  // event.notification.data puede ser una string (url) o un objeto con { url }
  let urlToOpen = '/';
  if (event.notification.data) {
    if (typeof event.notification.data === 'string') urlToOpen = event.notification.data;
    else if (event.notification.data.url) urlToOpen = event.notification.data.url;
  }
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(clientList) {
      for (const client of clientList) {
        try {
          if (client.url === urlToOpen && 'focus' in client) {
            return client.focus();
          }
        } catch (e) {
          // algunos navegadores pueden lanzar si client.url no es accesible
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(urlToOpen);
      }
    })
  );
});
