export const BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';
export async function api(path, { method = 'GET', body, form } = {}) {
  const t = localStorage.getItem('jobify_token');
  const r = await fetch(BASE + '/api' + path, {
    method,
    headers: {
      ...(t && { Authorization: 'Bearer ' + t }),
      ...(body && { 'Content-Type': 'application/json' }),
    },
    body: form || (body && JSON.stringify(body)),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'Request failed');
  return d;
}
export const cvUrl = (id) => `${BASE}/api/applications/${id}/cv`;
export async function downloadCv(id) {
  const r = await fetch(cvUrl(id), {
    headers: { Authorization: 'Bearer ' + localStorage.getItem('jobify_token') },
  });
  if (!r.ok) throw new Error('CV not found.');
  const b = await r.blob();
  const a = document.createElement('a');
  a.href = URL.createObjectURL(b);
  a.download = 'cv';
  a.click();
}
