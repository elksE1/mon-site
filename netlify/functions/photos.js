import { getStore } from '@netlify/blobs';

export default async (req) => {
  const store = getStore('photos');
  const url = new URL(req.url);
  const nom = url.searchParams.get('nom');

  if (nom) {
    const data = await store.get(nom, { type: 'arrayBuffer' });
    if (!data) return new Response('Introuvable', { status: 404 });
    return new Response(data, { headers: { 'content-type': 'image/jpeg' } });
  }

  const { blobs } = await store.list();
  blobs.sort((a, b) => (a.key < b.key ? 1 : -1));

  const imgs = blobs
    .map(b => '<img src="/.netlify/functions/photos?nom=' + encodeURIComponent(b.key) + '" style="width:200px;margin:4px;border-radius:8px">')
    .join('');

  return new Response(
    '<!doctype html><meta charset="utf-8"><title>Captures</title>' +
    '<body style="font-family:system-ui;margin:16px">' +
    '<h1>' + blobs.length + ' photo(s)</h1>' +
    (imgs || 'Aucune photo pour le moment.'),
    { headers: { 'content-type': 'text/html; charset=utf-8' } }
  );
};
