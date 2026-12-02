
const API_URL = 'https://script.google.com/macros/s/AKfycbwWLeZuKzAm-UngWslMgS70RGAEB46tajG4bIXLS0Bj21JpgZp5MFtIJJhxN0od5wYgVw/exec';

// Contoh GET
async function fetchKaryawan() {
  const res = await fetch(`${API_URL}?action=getKaryawan`);
  return res.json();
}

// Contoh POST
async function postAction(action, payload) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action, ...payload })
  });
  return res.json();
}
