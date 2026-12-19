export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(error, req, res, next) {
  console.error(error);
  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: Object.values(error.errors).map(item => item.message).join(' ') });
  }
  if (error.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid application ID.' });
  }
  res.status(500).json({ message: 'Server error. Please try again later.' });
}
