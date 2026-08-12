const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

/**
 * Validates settings form input fields.
 *
 * @param {string} name - The name value from the form
 * @param {string} email - The email value from the form
 * @returns {{ errors: Object, isValid: boolean }}
 */
function validateSettings(name, email) {
  const errors = {};

  // Name validation: required and minimum 2 characters
  const trimmedName = (name || '').trim();
  if (!trimmedName) {
    errors.name = 'Name is required.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  // Email validation: required and valid format
  const trimmedEmail = (email || '').trim();
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Email must be a valid email address.';
  }

  return { errors, isValid: Object.keys(errors).length === 0 };
}

// Serve the settings page
app.get('/settings', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/settings.html'));
});

/**
 * Handle settings form submission.
 * Returns 400 with field-level errors on invalid input,
 * or 200 with a success message on valid input.
 */
app.post('/settings', (req, res) => {
  const { name, email } = req.body;
  const { errors, isValid } = validateSettings(name, email);

  if (!isValid) {
    return res.status(400).json({ success: false, errors });
  }

  res.status(200).json({
    success: true,
    message: 'Settings saved successfully.',
  });
});

module.exports = { app, validateSettings };
