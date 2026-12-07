import { getStore } from '@netlify/blobs';

export default async (req) => {
  if (req.method !== 'POST') return new Response('Method Not Allowed', { status: 405 });

  const data = await req.arrayBuffer();
  const store = getStore('photos');
  const nom = 'photo-' + Date.now() + '.jpg';

  await store.set(nom, data, { metadata: { type: 'image/jpeg' } });

  return new Response(JSON.stringify({ ok: true, nom }), {
    headers: { 'content-type': 'application/json' }
  });
};
