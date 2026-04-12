/**
 * Validates that required fields are present and non-empty in an object.
 * @param {Object} body - request body
 * @param {string[]} fields - required field names
 * @returns {string|null} error message or null if valid
 */
function requireFields(body, fields) {
  for (const field of fields) {
    if (body[field] === undefined || body[field] === null || body[field] === '') {
      return `'${field}' is required`;
    }
  }
  return null;
}

/**
 * Validates max string length.
 */
function maxLength(value, max, fieldName) {
  if (typeof value === 'string' && value.length > max) {
    return `'${fieldName}' must be ${max} characters or fewer`;
  }
  return null;
}

/**
 * Validates an email address format.
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

module.exports = { requireFields, maxLength, isValidEmail };
