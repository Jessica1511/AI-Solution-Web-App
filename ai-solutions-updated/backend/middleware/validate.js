const { body, validationResult } = require('express-validator');

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: errors.array().map(e => ({ field: e.path, message: e.msg }))
    });
  }
  next();
};

const validateLogin = [
  body('username').trim().notEmpty().withMessage('Username is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  handleValidation
];

const validateRegister = [
  body('username').trim().isLength({ min: 3, max: 30 }).withMessage('Username must be 3-30 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  handleValidation
];

const validateEnquiry = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('phone').trim().notEmpty().withMessage('Phone is required'),
  body('companyName').trim().notEmpty().withMessage('Company name is required'),
  body('country').trim().notEmpty().withMessage('Country is required'),
  body('jobTitle').trim().notEmpty().withMessage('Job title is required'),
  body('jobDetails').trim().isLength({ min: 10, max: 5000 }).withMessage('Job details must be 10-5000 characters'),
  handleValidation
];

const validateReply = [
  body('subject').trim().notEmpty().withMessage('Subject is required'),
  body('message').trim().isLength({ min: 1, max: 5000 }).withMessage('Message must be 1-5000 characters'),
  handleValidation
];

const validateEvent = [
  body('name').trim().notEmpty().withMessage('Event name is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('date').isISO8601().withMessage('Valid date is required'),
  body('time').optional().trim(),
  body('status').optional().isIn(['ongoing', 'upcoming', 'past']).withMessage('Invalid status'),
  body('location').optional().trim(),
  handleValidation
];

const validateService = [
  body('name').trim().notEmpty().withMessage('Service name is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('price').trim().notEmpty().withMessage('Price is required'),
  body('icon').optional().trim(),
  body('category').optional().isIn(['ai', 'web', 'mobile', 'security', 'cloud', 'data', 'other']),
  body('features').optional().isArray(),
  handleValidation
];

const validatePortfolio = [
  body('name').trim().notEmpty().withMessage('Project name is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('client').optional().trim(),
  body('category').optional().trim(),
  body('tags').optional().isArray(),
  body('stats').optional().isArray(),
  handleValidation
];

const validateGallery = [
  body('imageUrl').trim().isURL().withMessage('Valid image URL is required'),
  body('title').optional().trim(),
  body('description').optional().trim(),
  body('category').optional().trim(),
  handleValidation
];

const validateRegistration = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('phone').optional().trim(),
  body('program').trim().notEmpty().withMessage('Program is required'),
  handleValidation
];

const validateStatus = [
  body('status').isIn(['new', 'in-progress', 'resolved']).withMessage('Invalid status value'),
  handleValidation
];

module.exports = {
  handleValidation,
  validateLogin,
  validateRegister,
  validateEnquiry,
  validateReply,
  validateEvent,
  validateService,
  validatePortfolio,
  validateGallery,
  validateRegistration,
  validateStatus
};
