const btn = document.querySelector('#btnNotificacion');

// Registrar el Service Worker para poder mostrar notificaciones desde el contexto del SW
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js')
    .then(reg => {
      console.log('Service Worker registrado:', reg);
    })
    .catch(err => console.error('Error registrando Service Worker:', err));
}

btn.addEventListener('click', async () => {
  if (!('Notification' in window)) {
    alert('Este navegador no soporta las notificaciones');
    return;
  }

  (Notification.permission === 'granted') ? crearNotificacion() : obtenerPermiso();

});

async function obtenerPermiso() {
  const respuesta = await Notification.requestPermission();
  (respuesta == 'granted') && crearNotificacion();
}

// Intenta mostrar la notificación preferentemente desde el Service Worker
async function crearNotificacion() {
  const title = 'Restaurant Orders';
  const options = {
    body: 'Su pedido ha sido recibido. En breve nos pondremos en contacto con usted.',
    icon: 'https://play-lh.googleusercontent.com/NpT1iLpCAtxFb7NGFTtS1eMMkF0Gb7lZNCErbigTCqWaYI8H9WZhy-T4o2ov1-ik5vTe',
    requireInteraction: true,
    data: {
      url: '/',
    },
  };

  // Si el Service Worker está listo, usar registration.showNotification (mejor integración con el SO)
  try {
    const reg = await navigator.serviceWorker.getRegistration();
    if (reg) {
      // Esto mostrará la notificación desde el Service Worker (aparece en el escritorio)
      reg.showNotification(title, options);
      return;
    }
  } catch (e) {
    console.warn('No se pudo mostrar la notificación desde el SW, fallback a Notification API', e);
  }

  // Fallback: crear notificación desde la página (funciona mientras la página esté abierta)
  const n = new Notification(title, options);
  n.addEventListener('click', () => {
    // Por ejemplo, abrir la web
    window.open('/', '_blank');
  });
}

// --- Opcional: suscripción Push (necesita VAPID key y backend que envíe push)
// Método utilitario para convertir la clave VAPID
function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

// Llamar subscribeUserToPush(vapidPublicKey) para subscribir al PushManager desde el cliente
async function subscribeUserToPush(vapidPublicKey) {
  if (!('serviceWorker' in navigator)) return;
  const registration = await navigator.serviceWorker.ready;
  try {
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
    });
    console.log('Suscripción Push:', JSON.stringify(subscription));
    // Enviar la suscripción a tu servidor para almacenar y enviar push later
    return subscription;
  } catch (err) {
    console.error('No se pudo subscribir al push:', err);
  }
}

// Exportar funciones al scope global si quieres llamarlas desde consola
window.subscribeUserToPush = subscribeUserToPush;
window.crearNotificacion = crearNotificacion;
window.obtenerPermiso = obtenerPermiso;