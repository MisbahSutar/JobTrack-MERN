
const allowedStatuses = ['Applied', 'Interview', 'Selected', 'Rejected'];

export function validateApplication(input = {}) {
  const errors = [];

  // Ensure input is a valid object
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return {
      valid: false,
      errors: ['Invalid application data.']
    };
  }

  const company = typeof input.company === 'string' ? input.company.trim() : '';
  const role = typeof input.role === 'string' ? input.role.trim() : '';
  const status = input.status || 'Applied';
  const jobLink = typeof input.jobLink === 'string' ? input.jobLink.trim() : '';

  if (!company) errors.push('Company name is required.');
  if (company.length > 80) errors.push('Company name must be 80 characters or fewer.');

  if (!role) errors.push('Job role is required.');
  if (role.length > 100) errors.push('Job role must be 100 characters or fewer.');

  if (!allowedStatuses.includes(status)) {
    errors.push('Please select a valid application status.');
  }

  // Validate job link
  if (jobLink) {
    try {
      const url = new URL(jobLink);

      if (!['http:', 'https:'].includes(url.protocol)) {
        errors.push('Job link must use http:// or https://.');
      }
    } catch {
      errors.push('Please enter a valid job link using http:// or https://.');
    }
  }

  // Validate application date when provided
  if (input.appliedDate) {
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;
    const date = new Date(`${input.appliedDate}T00:00:00Z`);

    if (
      typeof input.appliedDate !== 'string' ||
      !datePattern.test(input.appliedDate) ||
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== input.appliedDate
    ) {
      errors.push('Please enter a valid application date.');
    }
  }

  return { valid: errors.length === 0, errors };
}
