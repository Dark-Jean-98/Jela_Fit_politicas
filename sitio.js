// Jela Fit · sitio público: configuración y funciones compartidas.
// ===== CONFIGURACIÓN =====
const CONFIG = {
  supabaseUrl: 'https://hkkszcffbxezkbkbbuqu.supabase.co',
  // Llave pública (anon): es seguro tenerla aquí, la seguridad la dan las reglas RLS.
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhra3N6Y2ZmYnhlemtia2JidXF1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk0OTgzNTAsImV4cCI6MjEwNTA3NDM1MH0.b2GMRXFvm7oqHIMVrEyzs_IDp1Zo5GVsk3pO34gh2Z8',
  responsable: 'Jean Castillo',
  contacto: 'jelafit.app@gmail.com',
  googlePlay: '',            // enlace de la app cuando esté publicada en Google Play
  versionPolitica: '2026-12-14',
};
// =========================

for (const el of document.querySelectorAll('.contacto')) {
  el.innerHTML = `<a href="mailto:${CONFIG.contacto}">${CONFIG.contacto}</a>`;
}
for (const el of document.querySelectorAll('.responsable')) el.textContent = CONFIG.responsable;
for (const el of document.querySelectorAll('.anio')) el.textContent = new Date().getFullYear();
if (CONFIG.googlePlay) {
  for (const el of document.querySelectorAll('.btn-play')) { el.href = CONFIG.googlePlay; el.classList.remove('pronto'); }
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
