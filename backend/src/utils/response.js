/**
 * Send a standardized success response.
 */
function success(res, data, statusCode = 200) {
  return res.status(statusCode).json(data);
}

/**
 * Send a standardized error response.
 */
function error(res, message, statusCode = 400) {
  return res.status(statusCode).json({ error: message });
}

/**
 * Send a 404 not found response.
 */
function notFound(res, entity = 'Resource') {
  return res.status(404).json({ error: `${entity} not found` });
}

/**
 * Send a 403 forbidden response.
 */
function forbidden(res, message = 'Forbidden') {
  return res.status(403).json({ error: message });
}

module.exports = { success, error, notFound, forbidden };
