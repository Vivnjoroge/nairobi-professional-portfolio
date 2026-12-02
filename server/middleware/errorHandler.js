export function errorHandler(err, req, res, next) {
  console.error(err);
  res.status(err.status || 500).json({ error: err.publicMessage || 'Something went wrong' });
}
