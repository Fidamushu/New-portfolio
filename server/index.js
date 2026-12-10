
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { body, validationResult } = require('express-validator');
const nodemailer = require('nodemailer');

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

// Allow only this Netlify site's deploy previews
const netlifyPreviewRegex =
  /^https:\/\/(?:deploy-preview-\d+|[a-z0-9-]+)--darling-pony-c7720a\.netlify\.app$/;

// Middleware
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

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
          }
        });

        await transporter.sendMail({
          from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
          to: process.env.EMAIL_USER,
          replyTo: email,
          subject: 'New Portfolio Contact Message',
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Message:</strong></p>
            <p>${message}</p>
          `
        });

        console.log('Email sent successfully');

      } catch (emailError) {
        console.log('Email error:', emailError.message);

        return res.status(500).json({
          success: false,
          message: 'Failed to send email. Please try again.'
        });
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Your message has been received! I will get back to you soon.'
    });
  }
);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

