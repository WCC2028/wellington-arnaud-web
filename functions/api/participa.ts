interface Env {
  TURNSTILE_SECRET_KEY: string;
  WCC_INGEST_URL?: string;
  WCC_INGEST_TOKEN?: string;
  ALLOW_DEMO_SUBMISSIONS?: string;
  ALLOWED_ORIGIN?: string;
}

interface TurnstileResponse {
  success: boolean;
  'error-codes'?: string[];
}

const json = (data: unknown, status = 200, origin = '*') => new Response(JSON.stringify(data), {
  status,
  headers: {
    'content-type': 'application/json; charset=utf-8',
    'access-control-allow-origin': origin,
    'vary': 'Origin',
    'cache-control': 'no-store'
  }
});

export const onRequestOptions: PagesFunction<Env> = async ({ env, request }) => {
  const origin = request.headers.get('Origin') || '';
  const allowed = env.ALLOWED_ORIGIN || 'https://www.wellington.com.do';
  return new Response(null, { status: 204, headers: {
    'access-control-allow-origin': origin === allowed ? origin : allowed,
    'access-control-allow-methods': 'POST, OPTIONS',
    'access-control-allow-headers': 'content-type',
    'access-control-max-age': '86400'
  }});
};

export const onRequestPost: PagesFunction<Env> = async ({ env, request }) => {
  const origin = request.headers.get('Origin') || '';
  const allowed = env.ALLOWED_ORIGIN || 'https://www.wellington.com.do';
  if (origin && origin !== allowed && !origin.startsWith('http://localhost:')) {
    return json({ message: 'Origen no autorizado.' }, 403, allowed);
  }

  let body: Record<string, unknown>;
  try { body = await request.json() as Record<string, unknown>; }
  catch { return json({ message: 'Solicitud inválida.' }, 400, allowed); }

  if (body.website) return json({ ok: true }, 200, allowed);

  const required = ['firstName','lastName','phone','province','municipality','participationType','consent','conduct'];
  const missing = required.filter((field) => typeof body[field] !== 'string' || !String(body[field]).trim());
  if (missing.length) return json({ message: 'Completa los campos obligatorios.' }, 422, allowed);

  const token = String(body['cf-turnstile-response'] || '');
  if (!token) return json({ message: 'Completa la verificación de seguridad.' }, 422, allowed);

  const verifyBody = new FormData();
  verifyBody.set('secret', env.TURNSTILE_SECRET_KEY);
  verifyBody.set('response', token);
  verifyBody.set('remoteip', request.headers.get('CF-Connecting-IP') || '');
  const verification = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: verifyBody });
  const result = await verification.json() as TurnstileResponse;
  if (!result.success) return json({ message: 'No fue posible validar la verificación de seguridad.' }, 403, allowed);

  const payload = {
    type: 'participation',
    submittedAt: new Date().toISOString(),
    source: 'www.wellington.com.do',
    firstName: String(body.firstName).trim().slice(0, 80),
    lastName: String(body.lastName).trim().slice(0, 80),
    phone: String(body.phone).trim().slice(0, 40),
    email: String(body.email || '').trim().slice(0, 160),
    province: String(body.province).trim().slice(0, 100),
    municipality: String(body.municipality).trim().slice(0, 100),
    participationType: String(body.participationType).trim().slice(0, 120),
    message: String(body.message || '').trim().slice(0, 2000),
    consent: body.consent === 'yes',
    conduct: body.conduct === 'yes'
  };

  if (env.WCC_INGEST_URL && env.WCC_INGEST_TOKEN) {
    const forwarded = await fetch(env.WCC_INGEST_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'authorization': `Bearer ${env.WCC_INGEST_TOKEN}` },
      body: JSON.stringify(payload)
    });
    if (!forwarded.ok) return json({ message: 'La solicitud fue validada, pero no pudo registrarse. Intenta nuevamente.' }, 502, allowed);
  } else if (env.ALLOW_DEMO_SUBMISSIONS !== 'true') {
    return json({ message: 'El canal de recepción todavía no está habilitado.' }, 503, allowed);
  }

  return json({ ok: true }, 201, allowed);
};
