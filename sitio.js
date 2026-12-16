// Jela Fit · sitio público: configuración y funciones compartidas.
// ===== CONFIGURACIÓN =====
const CONFIG = {
  supabaseUrl: 'https://hkkszcffbxezkbkbbuqu.supabase.co',
  // Llave pública (anon): es seguro tenerla aquí, la seguridad la dan las reglas RLS.
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhra3N6Y2ZmYnhlemtia2JidXF1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk0OTgzNTAsImV4cCI6MjEwNTA3NDM1MH0.b2GMRXFvm7oqHIMVrEyzs_IDp1Zo5GVsk3pO34gh2Z8',
  responsable: 'Jela Fit',
  contacto: 'jelafit.app@gmail.com',
  // Enlaces de las tiendas. Déjalos vacíos hasta que la app esté publicada:
  // la ventana «Descarga la app» solo aparece si hay al menos uno.
  googlePlay: '',            // 'https://play.google.com/store/apps/details?id=com.jelafit.app'
  appStore: '',              // 'https://apps.apple.com/app/idXXXXXXXXXX'
  versionPolitica: '2026-12-14',
  redes: [
    { nombre: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61597822341774' },
    { nombre: 'Instagram', url: 'https://www.instagram.com/jelafit.app/' },
    { nombre: 'TikTok', url: 'https://www.tiktok.com/@jelafit.app' },
    { nombre: 'YouTube', url: 'https://www.youtube.com/@JelaFit_app' },
  ],
};
// =========================

for (const el of document.querySelectorAll('.contacto')) {
  el.innerHTML = `<a href="mailto:${CONFIG.contacto}">${CONFIG.contacto}</a>`;
}
for (const el of document.querySelectorAll('.responsable')) el.textContent = CONFIG.responsable;
for (const el of document.querySelectorAll('.anio')) el.textContent = new Date().getFullYear();
// Íconos de Simple Icons (CC0, simpleicons.org).
const ICONOS_REDES = {
  Facebook: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
  Instagram: 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077',
  TikTok: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
  YouTube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
};
for (const el of document.querySelectorAll('.redes')) {
  el.innerHTML = CONFIG.redes.map(r =>
    `<a href="${r.url}" target="_blank" rel="noopener" aria-label="Jela Fit en ${r.nombre}" title="${r.nombre}">` +
    `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONOS_REDES[r.nombre]}"/></svg></a>`).join('');
}
if (CONFIG.googlePlay) {
  for (const el of document.querySelectorAll('.btn-play')) { el.href = CONFIG.googlePlay; el.classList.remove('pronto'); el.textContent = 'Descargar en Google Play'; }
  for (const el of document.querySelectorAll('.nota-hero')) el.textContent = 'Disponible en Google Play. También puedes usarla desde tu navegador.';
}

// ===== Descarga la app =====
// iPhone, Android o computador (para mostrar el botón o el QR).
function dispositivo() {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'computador';
}
const ICONO_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5v17a.5.5 0 0 0 .77.42l13.5-8.5a.5.5 0 0 0 0-.84L5.77 3.08A.5.5 0 0 0 5 3.5Z"/></svg>';
const ICONO_APPLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.6s-2.5-1-2.5-3.8ZM14.1 5.8c.6-.8 1.1-1.9 1-3-1 0-2.1.6-2.8 1.4-.6.7-1.1 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.3Z"/></svg>';

function botonesTiendas(disp) {
  const b = [];
  const play = CONFIG.googlePlay
    ? `<a class="btn btn-tienda" href="${CONFIG.googlePlay}" target="_blank" rel="noopener">${ICONO_PLAY}<span><small>Disponible en</small>Google Play</span></a>`
    : `<span class="btn btn-tienda pronto">${ICONO_PLAY}<span><small>Próximamente en</small>Google Play</span></span>`;
  const ios = CONFIG.appStore
    ? `<a class="btn btn-tienda" href="${CONFIG.appStore}" target="_blank" rel="noopener">${ICONO_APPLE}<span><small>Descárgala en</small>App Store</span></a>`
    : `<span class="btn btn-tienda pronto">${ICONO_APPLE}<span><small>Próximamente en</small>App Store</span></span>`;
  // En el teléfono, primero la tienda de ese teléfono.
  if (disp === 'ios') b.push(ios, play); else b.push(play, ios);
  return b.join('');
}

function ventanaDescarga() {
  if (!CONFIG.googlePlay && !CONFIG.appStore) return;
  const CLAVE = 'jelafit_descarga_cerrada';
  try {
    const cerrada = Number(localStorage.getItem(CLAVE) || 0);
    if (Date.now() - cerrada < 7 * 864e5) return;   // no molestar por 7 días
  } catch (_) { /* sin almacenamiento: se muestra igual */ }
  const disp = dispositivo();
  const qr = disp === 'computador'
    ? `<div class="qr"><img src="/descargar/qr.svg" width="164" height="164" alt="Código QR para descargar Jela Fit"><p>Escanéalo con la cámara de tu teléfono</p></div>`
    : '';
  const fondo = document.createElement('div');
  fondo.className = 'ventana-fondo';
  fondo.innerHTML = `
    <div class="ventana" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="ventana-titulo">
      <button class="ventana-cerrar" type="button" aria-label="Cerrar">&times;</button>
      <img class="ventana-logo" src="/icon-192.png" width="64" height="64" alt="">
      <h3 id="ventana-titulo">Lleva Jela Fit en tu teléfono</h3>
      <p>Registra tus comidas en segundos, recibe recordatorios y usa tu plan donde estés. Es la misma cuenta que en la web.</p>
      <div class="ventana-cuerpo">${qr}<div class="tiendas">${botonesTiendas(disp)}</div></div>
      <button class="ventana-seguir" type="button">Seguir en la web</button>
    </div>`;
  const cerrar = () => {
    try { localStorage.setItem(CLAVE, String(Date.now())); } catch (_) { /* nada */ }
    fondo.classList.remove('visible');
    setTimeout(() => fondo.remove(), 250);
    document.removeEventListener('keydown', esc);
  };
  const esc = (e) => { if (e.key === 'Escape') cerrar(); };
  fondo.addEventListener('click', (e) => { if (e.target === fondo) cerrar(); });
  fondo.querySelector('.ventana-cerrar').addEventListener('click', cerrar);
  fondo.querySelector('.ventana-seguir').addEventListener('click', cerrar);
  for (const a of fondo.querySelectorAll('a.btn-tienda')) a.addEventListener('click', cerrar);
  document.addEventListener('keydown', esc);
  document.body.appendChild(fondo);
  requestAnimationFrame(() => fondo.classList.add('visible'));
  fondo.querySelector('.ventana').focus();
}

function clienteSupabase() {
  return window.supabase
    ? window.supabase.createClient(CONFIG.supabaseUrl, CONFIG.supabaseAnonKey,
        { auth: { persistSession: false, flowType: 'implicit', detectSessionInUrl: true } })
    : null;
}
function mostrar(id, texto, ok) {
  const m = document.getElementById(id);
  m.textContent = texto;
  m.className = 'msg ' + (ok ? 'ok' : 'err');
}
function traducir(e) {
  const t = String(e && e.message || e).toLowerCase();
  if (t.includes('invalid login')) return 'Correo o contraseña incorrectos.';
  if (t.includes('email not confirmed')) return 'Primero confirma tu correo con el enlace que te enviamos.';
  if (t.includes('rate limit')) return 'Hiciste varios intentos seguidos. Espera unos minutos y vuelve a intentarlo.';
  if (t.includes('password')) return 'La contraseña no cumple los requisitos (mínimo 8 caracteres).';
  return 'No pudimos completar la acción. Inténtalo de nuevo en unos minutos.';
}
