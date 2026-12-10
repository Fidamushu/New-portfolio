
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const https = require('https');
const { body, validationResult } = require('express-validator');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Allowed website origins
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:3001',
  'https://darling-pony-c7720a.netlify.app',
  ...(process.env.CORS_ORIGINS || '')
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean)
];

const netlifyPreviewRegex =
  /^https:\/\/(?:deploy-preview-\d+|[a-z0-9-]+)--darling-pony-c7720a\.netlify\.app$/;

// CORS middleware
app.use(cors({
  origin: (origin, callback) => {
    if (
      !origin ||
      allowedOrigins.includes(origin) ||
      netlifyPreviewRegex.test(origin)
    ) {
      return callback(null, true);
    }

    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Escape HTML characters in submitted form values
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

// Send email using Resend API
function sendEmail(emailData) {
  return new Promise((resolve, reject) => {
    const request = https.request({
      hostname: 'api.resend.com',
      path: '/emails',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      }
    }, response => {
      let responseData = '';

      response.on('data', chunk => {
        responseData += chunk;
      });

      response.on('end', () => {
        let result;

        try {
          result = JSON.parse(responseData);
        } catch {
          return reject(new Error('Invalid response from Resend'));
        }

        if (response.statusCode < 200 || response.statusCode >= 300) {
          return reject(new Error(
            result.message || result.name || 'Resend email failed'
          ));
        }

        resolve(result);
      });
    });

    request.on('error', reject);

    request.setTimeout(20000, () => {
      request.destroy(new Error('Resend request timed out'));
    });

    request.write(JSON.stringify(emailData));
    request.end();
  });
}

// Health check
app.get('/', (req, res) => {
  res.json({
    message: 'Fida Fathima Portfolio API is running!',
    status: 'OK'
  });
});

// Contact form endpoint
app.post(
  '/api/contact',
  [
    body('name')
      .trim()
      .notEmpty()
      .withMessage('Name is required')
      .isLength({ min: 2 })
      .withMessage('Name must be at least 2 characters'),

    body('email')
      .isEmail()
      .withMessage('Valid email is required')
      .normalizeEmail(),

    body('subject')
      .trim()
      .notEmpty()
      .withMessage('Subject is required'),

    body('message')
      .trim()
      .notEmpty()
      .withMessage('Message is required')
      .isLength({ min: 10 })
      .withMessage('Message must be at least 10 characters')
  ],
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { name, email, subject, message } = req.body;

    try {
      if (!process.env.RESEND_API_KEY) {
        throw new Error('RESEND_API_KEY is missing');
      }

      if (!process.env.EMAIL_USER) {
        throw new Error('EMAIL_USER is missing');
      }

      await sendEmail({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [process.env.EMAIL_USER],
        reply_to: email,
        subject: `New Portfolio Contact: ${subject}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${escapeHTML(name)}</p>
          <p><strong>Email:</strong> ${escapeHTML(email)}</p>
          <p><strong>Subject:</strong> ${escapeHTML(subject)}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHTML(message).replace(/\n/g, '<br>')}</p>
        `
      });

      console.log('Email sent successfully through Resend');

      return res.status(200).json({
        success: true,
        message: 'Your message has been received! I will get back to you soon.'
      });

    } catch (emailError) {
      console.error('Resend email error:', emailError.message);

      return res.status(500).json({
        success: false,
        message: 'Failed to send email. Please try again.'
      });
    }
  }
);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


