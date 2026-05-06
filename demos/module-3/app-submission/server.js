const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const winston = require('winston');
const path = require('path');

// Configure logging
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
    new winston.transports.Console({
      format: winston.format.simple()
    })
  ]
});

const app = express();
const PORT = process.env.PORT || 3002;

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'", "https://api.openai.com"]
    }
  }
}));

app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://chat.openai.com', 'https://apps.openai.com']
    : ['http://localhost:3000', 'http://localhost:8030']
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: require('./package.json').version,
    uptime: process.uptime()
  });
});

// App metadata endpoint
app.get('/api/app-info', (req, res) => {
  try {
    const manifest = require('./manifest.json');
    res.json({
      success: true,
      data: manifest
    });
  } catch (error) {
    logger.error('Error reading manifest:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to load app information'
    });
  }
});

// Submission validation endpoint
app.post('/api/validate-submission', (req, res) => {
  const { manifest, assets, compliance } = req.body;
  
  const validationResults = {
    metadata: validateMetadata(manifest),
    assets: validateAssets(assets),
    compliance: validateCompliance(compliance),
    technical: validateTechnicalRequirements(manifest)
  };

  const isValid = Object.values(validationResults).every(result => result.valid);
  
  logger.info('Submission validation', { 
    results: validationResults, 
    isValid 
  });

  res.json({
    success: true,
    valid: isValid,
    results: validationResults,
    recommendations: generateRecommendations(validationResults)
  });
});

// Review feedback endpoint
app.post('/api/submit-review-feedback', (req, res) => {
  const { feedback, fixes } = req.body;
  
  logger.info('Review feedback received', { feedback, fixes });
  
  // Simulate processing feedback
  setTimeout(() => {
    res.json({
      success: true,
      message: 'Feedback processed successfully',
      nextSteps: [
        'Narrow permission wording to explicit user-visible purpose',
        'Ensure screenshots show live time-left values',
        'Document get_time_remaining response-time evidence'
      ]
    });
  }, 1000);
});

// Maintenance update endpoint
app.post('/api/maintenance-update', (req, res) => {
  const { version, changes, changelog } = req.body;
  
  logger.info('Maintenance update', { version, changes, changelog });
  
  res.json({
    success: true,
    message: 'Maintenance update queued',
    deploymentId: `deploy-${Date.now()}`,
    estimatedTime: '5-10 minutes'
  });
});

// Validation functions
function validateMetadata(manifest) {
  const required = ['name', 'description', 'version', 'author', 'category'];
  const missing = required.filter(field => !manifest[field]);
  
  return {
    valid: missing.length === 0,
    missing,
    score: Math.max(0, 100 - (missing.length * 25))
  };
}

function validateAssets(assets) {
  const required = ['icon', 'screenshots'];
  const missing = required.filter(asset => !assets[asset]);
  
  return {
    valid: missing.length === 0,
    missing,
    score: Math.max(0, 100 - (missing.length * 30))
  };
}

function validateCompliance(compliance) {
  const required = ['privacy_policy', 'terms_of_service', 'data_minimization'];
  const missing = required.filter(field => !compliance[field]);
  
  return {
    valid: missing.length === 0,
    missing,
    score: Math.max(0, 100 - (missing.length * 20))
  };
}

function validateTechnicalRequirements(manifest) {
  const issues = [];
  
  if (!manifest.technical_requirements) {
    return { valid: false, issues: ['Missing technical requirements'], score: 0 };
  }

  const responseTarget = manifest.technical_requirements.response_time_target;
  if (!responseTarget) {
    issues.push('Missing response time target');
  }

  const uptimeRequirement = manifest.technical_requirements.uptime_requirement;
  if (!uptimeRequirement) {
    issues.push('Missing uptime requirement');
  }
  
  return {
    valid: issues.length === 0,
    issues,
    score: Math.max(0, 100 - (issues.length * 15))
  };
}

function generateRecommendations(validationResults) {
  const recommendations = [];
  
  if (!validationResults.metadata.valid) {
    recommendations.push('Complete all required metadata fields');
  }
  
  if (!validationResults.assets.valid) {
    recommendations.push('Upload all required assets (icon and screenshots)');
  }
  
  if (!validationResults.compliance.valid) {
    recommendations.push('Add missing compliance documentation');
  }
  
  if (validationResults.technical.score < 80) {
    recommendations.push('Review and optimize technical requirements');
  }
  
  return recommendations;
}

// Error handling
app.use((error, req, res, next) => {
  logger.error('Unhandled error:', error);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found'
  });
});

app.listen(PORT, () => {
  logger.info(`Time Left listing demo server running on port ${PORT}`);
  console.log(`Time Left listing demo server running on http://localhost:${PORT}`);
});
