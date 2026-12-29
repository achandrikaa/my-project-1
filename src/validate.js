const FIELDS = ['fullName', 'email', 'phone', 'dob', 'qualification', 'position'];

function validateCandidate(body = {}) {
  const data = {};
  const errors = {};

  for (const field of FIELDS) {
    const value = typeof body[field] === 'string' ? body[field].trim() : '';
    if (!value) errors[field] = `${field} is required`;
    else if (value.length > 100) errors[field] = `${field} is too long`;
    data[field] = value;
  }

  data.email = data.email.toLowerCase();

  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Invalid email address';
  }
  if (!errors.phone && !/^\d{10}$/.test(data.phone)) {
    errors.phone = 'Phone must be exactly 10 digits';
  }
  if (!errors.dob) {
    const date = new Date(`${data.dob}T00:00:00Z`);
    const valid =
      /^\d{4}-\d{2}-\d{2}$/.test(data.dob) &&
      !Number.isNaN(date.getTime()) &&
      date.toISOString().startsWith(data.dob) &&
      date < new Date();
    if (!valid) errors.dob = 'dob must be a valid past date (YYYY-MM-DD)';
  }

  return { data, errors };
}

module.exports = validateCandidate;
