export function errorHandler(err, _req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }

  if (err?.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request payload too large' });
  }

  const rawStatus = Number(err?.status || err?.statusCode);
  const status = rawStatus >= 400 && rawStatus < 600 ? rawStatus : 500;
  const message =
    status >= 500
      ? 'Internal server error'
      : err?.message || 'Request failed';

  if (status >= 500) {
    console.error('[error]', err?.message || 'Unexpected error');
  }

  return res.status(status).json({ error: message });
}
