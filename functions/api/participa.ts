interface Env {
  TURNSTILE_SECRET_KEY: string;
  PARTICIPATION_DB?: D1Database;
  WCC_INGEST_URL?: string;
  WCC_INGEST_TOKEN?: string;
  ALLOW_DEMO_SUBMISSIONS?: string;
  ALLOWED_ORIGIN?: string;
}

interface TurnstileResponse {
  success: boolean;
  hostname?: string;
  'error-codes'?: string[];
}

interface ParticipationPayload {
  type: 'participation';
  submittedAt: string;
  source: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  province: string;
  municipality: string;
  participationType: string;
  message: string;
  consent: boolean;
  conduct: boolean;
}

const json = (
  data: unknown,
  status = 200,
  origin = '*'
) => new Response(
  JSON.stringify(data),
  {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'access-control-allow-origin': origin,
      'vary': 'Origin',
      'cache-control': 'no-store'
    }
  }
);

export const onRequestOptions: PagesFunction<Env> = async ({
  env,
  request
}) => {
  const origin = request.headers.get('Origin') || '';
  const allowed =
    env.ALLOWED_ORIGIN ||
    'https://www.wellington.com.do';

  return new Response(
    null,
    {
      status: 204,
      headers: {
        'access-control-allow-origin':
          origin === allowed ? origin : allowed,
        'access-control-allow-methods': 'POST, OPTIONS',
        'access-control-allow-headers': 'content-type',
        'access-control-max-age': '86400'
      }
    }
  );
};

export const onRequestPost: PagesFunction<Env> = async ({
  env,
  request
}) => {
  const origin = request.headers.get('Origin') || '';
  const allowed =
    env.ALLOWED_ORIGIN ||
    'https://www.wellington.com.do';

  if (
    origin &&
    origin !== allowed &&
    !origin.startsWith('http://localhost:')
  ) {
    return json(
      { message: 'Origen no autorizado.' },
      403,
      allowed
    );
  }

  let body: Record<string, unknown>;

  try {
    body = await request.json() as Record<string, unknown>;
  }
  catch {
    return json(
      { message: 'Solicitud inválida.' },
      400,
      allowed
    );
  }

  // Honeypot: responder sin registrar información.
  if (body.website) {
    return json({ ok: true }, 200, allowed);
  }

  const required = [
    'firstName',
    'lastName',
    'phone',
    'province',
    'municipality',
    'participationType',
    'consent',
    'conduct'
  ];

  const missing = required.filter(
    (field) =>
      typeof body[field] !== 'string' ||
      !String(body[field]).trim()
  );

  if (missing.length) {
    return json(
      { message: 'Completa los campos obligatorios.' },
      422,
      allowed
    );
  }

  if (
    body.consent !== 'yes' ||
    body.conduct !== 'yes'
  ) {
    return json(
      {
        message:
          'Debes aceptar el tratamiento de datos y el código de conducta.'
      },
      422,
      allowed
    );
  }

  const token = String(
    body['cf-turnstile-response'] || ''
  );

  if (!token) {
    return json(
      { message: 'Completa la verificación de seguridad.' },
      422,
      allowed
    );
  }

  if (!env.TURNSTILE_SECRET_KEY) {
    return json(
      {
        message:
          'La verificación de seguridad no está disponible temporalmente.'
      },
      503,
      allowed
    );
  }

  const verifyBody = new FormData();

  verifyBody.set(
    'secret',
    env.TURNSTILE_SECRET_KEY
  );

  verifyBody.set(
    'response',
    token
  );

  const remoteIp = request.headers.get(
    'CF-Connecting-IP'
  );

  if (remoteIp) {
    verifyBody.set('remoteip', remoteIp);
  }

  let result: TurnstileResponse;

  try {
    const verification = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        body: verifyBody
      }
    );

    if (!verification.ok) {
      return json(
        {
          message:
            'La verificación de seguridad no respondió correctamente.'
        },
        502,
        allowed
      );
    }

    result =
      await verification.json() as TurnstileResponse;
  }
  catch {
    return json(
      {
        message:
          'No fue posible contactar el servicio de verificación.'
      },
      502,
      allowed
    );
  }

  if (!result.success) {
    return json(
      {
        message:
          'No fue posible validar la verificación de seguridad.'
      },
      403,
      allowed
    );
  }

  const payload: ParticipationPayload = {
    type: 'participation',
    submittedAt: new Date().toISOString(),
    source: 'www.wellington.com.do',
    firstName: String(body.firstName)
      .trim()
      .slice(0, 80),
    lastName: String(body.lastName)
      .trim()
      .slice(0, 80),
    phone: String(body.phone)
      .trim()
      .slice(0, 40),
    email: String(body.email || '')
      .trim()
      .slice(0, 160),
    province: String(body.province)
      .trim()
      .slice(0, 100),
    municipality: String(body.municipality)
      .trim()
      .slice(0, 100),
    participationType: String(
      body.participationType
    )
      .trim()
      .slice(0, 120),
    message: String(body.message || '')
      .trim()
      .slice(0, 2000),
    consent: true,
    conduct: true
  };

  const submissionId = crypto.randomUUID();

  if (env.PARTICIPATION_DB) {
    try {
      const insertion = await env.PARTICIPATION_DB
        .prepare(`
          INSERT INTO participation_submissions (
            id,
            submitted_at,
            source,
            first_name,
            last_name,
            phone,
            email,
            province,
            municipality,
            participation_type,
            message,
            consent,
            conduct,
            status
          )
          VALUES (
            ?,
            ?,
            ?,
            ?,
            ?,
            ?,
            ?,
            ?,
            ?,
            ?,
            ?,
            ?,
            ?,
            'new'
          )
        `)
        .bind(
          submissionId,
          payload.submittedAt,
          payload.source,
          payload.firstName,
          payload.lastName,
          payload.phone,
          payload.email,
          payload.province,
          payload.municipality,
          payload.participationType,
          payload.message,
          payload.consent ? 1 : 0,
          payload.conduct ? 1 : 0
        )
        .run();

      if (!insertion.success) {
        return json(
          {
            message:
              'La solicitud fue validada, pero no pudo registrarse. Intenta nuevamente.'
          },
          500,
          allowed
        );
      }
    }
    catch {
      return json(
        {
          message:
            'La solicitud fue validada, pero no pudo registrarse. Intenta nuevamente.'
        },
        500,
        allowed
      );
    }
  }
  else if (
    env.WCC_INGEST_URL &&
    env.WCC_INGEST_TOKEN
  ) {
    try {
      const forwarded = await fetch(
        env.WCC_INGEST_URL,
        {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            'authorization':
              `Bearer ${env.WCC_INGEST_TOKEN}`
          },
          body: JSON.stringify(payload)
        }
      );

      if (!forwarded.ok) {
        return json(
          {
            message:
              'La solicitud fue validada, pero no pudo registrarse. Intenta nuevamente.'
          },
          502,
          allowed
        );
      }
    }
    catch {
      return json(
        {
          message:
            'La solicitud fue validada, pero no pudo registrarse. Intenta nuevamente.'
        },
        502,
        allowed
      );
    }
  }
  else if (
    env.ALLOW_DEMO_SUBMISSIONS !== 'true'
  ) {
    return json(
      {
        message:
          'El canal de recepción todavía no está habilitado.'
      },
      503,
      allowed
    );
  }

  return json(
    { ok: true },
    201,
    allowed
  );
};