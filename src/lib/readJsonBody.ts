export type JsonBodyResult<T> =
  | { ok: true; body: T }
  | { ok: false; status: 400 | 413; error: string };

export async function readJsonBody<T = unknown>(
  request: Request,
  maxBytes: number
): Promise<JsonBodyResult<T>> {
  const contentLength = Number(request.headers.get('content-length') || '0');
  if (Number.isFinite(contentLength) && contentLength > maxBytes) {
    return { ok: false, status: 413, error: 'Request body is too large' };
  }

  let text: string;
  try {
    text = await request.text();
  } catch {
    return { ok: false, status: 400, error: 'Could not read request body' };
  }

  if (new TextEncoder().encode(text).byteLength > maxBytes) {
    return { ok: false, status: 413, error: 'Request body is too large' };
  }

  try {
    return { ok: true, body: JSON.parse(text) as T };
  } catch {
    return { ok: false, status: 400, error: 'Invalid JSON body' };
  }
}
