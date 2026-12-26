/* API wrapper - Grupo SIBRÜ */
const API_URL   = 'https://script.google.com/macros/s/AKfycbxc2-ZmlBJi1JqZbOFbRebwu6eh_r_tR5E0nHzq5tTEB-Sz4L4Vfrp1gEtUhV_GNUEH/exec'
const API_TOKEN = 'mEDIOSSIBRU2026';   // Debe coincidir con AppsScript

async function apiGet(accion, params = {}) {
  const url = new URL(API_URL);
  url.searchParams.set('accion', accion);
  url.searchParams.set('token', API_TOKEN);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function apiPost(payload) {
  const url = new URL(API_URL);
  url.searchParams.set('token', API_TOKEN);
  const res = await fetch(url.toString(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
