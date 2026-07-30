# CLAUDE.md - AI Collaboration Guidelines

> Instructions and conventions for AI-assisted development on this project

## 📖 Project Overview

This is a Node.js/Express.js backend application with MongoDB integration, following modern JavaScript practices and professional development standards. The project emphasizes clean architecture, maintainability, and effective human-AI collaboration.

### Project Context
- **Type**: Backend REST API
- **Stack**: Node.js, Express.js, MongoDB, Docker
- **Purpose**: Capstone project demonstrating AI-assisted development
- **Target**: Production-ready, portfolio-quality code

## 🎨 Coding Conventions

### General Principles
1. **Clarity over Cleverness**: Write code that is easy to understand and maintain
2. **DRY (Don't Repeat Yourself)**: Extract reusable logic into functions/modules
3. **SOLID Principles**: Follow object-oriented design principles
4. **Consistent Style**: Maintain uniform code style throughout the project
5. **Meaningful Comments**: Comment the "why", not the "what"

### Code Style
- Use **2 spaces** for indentation
- Use **semicolons** at the end of statements
- Use **single quotes** for strings (except when avoiding escapes)
- Maximum line length: **100 characters**
- Use **trailing commas** in multi-line arrays and objects

## 📝 Naming Conventions

### Variables & Functions
```javascript
// Use camelCase for variables and functions
const userName = 'John';
const userId = 123;

function getUserById(id) {
  // Function implementation
}

function calculateTotalPrice(items) {
  // Function implementation
}
```

### Constants
```javascript
// Use UPPER_SNAKE_CASE for constants
const MAX_RETRY_ATTEMPTS = 3;
const API_BASE_URL = 'https://api.example.com';
const DEFAULT_TIMEOUT = 5000;
```

### Classes
```javascript
// Use PascalCase for classes
class UserService {
  constructor() {
    // Constructor
  }
}

class DatabaseConnection {
  // Class implementation
}
```

### Files & Folders
- **Files**: Use camelCase for JavaScript files: `userController.js`, `authMiddleware.js`
- **Folders**: Use lowercase kebab-case: `user-service/`, `api-routes/`
- **Test files**: Add `.test.js` or `.spec.js` suffix: `userController.test.js`

### MongoDB Models
```javascript
// Use PascalCase for model names (singular)
const User = mongoose.model('User', userSchema);
const Product = mongoose.model('Product', productSchema);
```

### Routes
```javascript
// Use RESTful conventions
GET    /api/users          // Get all users
GET    /api/users/:id      // Get user by ID
POST   /api/users          // Create new user
PUT    /api/users/:id      // Update user
PATCH  /api/users/:id      // Partial update
DELETE /api/users/:id      // Delete user
```

## 📂 Folder Organization

### src/ Structure
```
src/
├── config/          # Configuration files (database, env, etc.)
│   ├── database.js
│   └── environment.js
├── controllers/     # Request handlers
│   └── userController.js
├── models/          # Mongoose models
│   └── User.js
├── routes/          # Route definitions
│   └── userRoutes.js
├── middleware/      # Custom middleware
│   ├── authMiddleware.js
│   ├── errorHandler.js
│   └── validation.js
├── services/        # Business logic
│   └── userService.js
├── utils/           # Helper functions
│   ├── logger.js
│   └── validator.js
└── app.js          # Express app setup
```

### Separation of Concerns
- **Controllers**: Handle HTTP requests/responses only
- **Services**: Contain business logic
- **Models**: Define data structure and database schema
- **Middleware**: Handle cross-cutting concerns (auth, logging, validation)
- **Utils**: Reusable utility functions

## 🔧 JavaScript Standards

### ES6+ Features
```javascript
// Use arrow functions for callbacks
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);

// Use destructuring
const { name, email } = user;
const [first, second] = array;

// Use template literals
const greeting = `Hello, ${userName}!`;

// Use const/let, never var
const API_KEY = 'abc123';
let counter = 0;

// Use async/await instead of callbacks
async function fetchUser(id) {
  try {
    const user = await User.findById(id);
    return user;
  } catch (error) {
    throw new Error(`Failed to fetch user: ${error.message}`);
  }
}

// Use spread operator
const newUser = { ...existingUser, verified: true };

// Use optional chaining
const city = user?.address?.city;
```

### Async Patterns
```javascript
// Prefer async/await
async function createUser(userData) {
  try {
    const user = await User.create(userData);
    return user;
  } catch (error) {
    throw error;
  }
}

// Handle multiple async operations
async function getUserWithPosts(userId) {
  const [user, posts] = await Promise.all([
    User.findById(userId),
    Post.find({ userId })
  ]);
  return { user, posts };
}
```

### Error Handling
```javascript
// Always use try-catch with async/await
async function handler(req, res, next) {
  try {
    const result = await someAsyncOperation();
    res.json(result);
  } catch (error) {
    next(error); // Pass to error middleware
  }
}

// Create custom error classes
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
    this.statusCode = 400;
  }
}
```

## 🔀 Git Workflow

### Branch Naming
```
feature/user-authentication
fix/memory-leak-in-logger
docs/api-documentation
refactor/database-connection
test/user-service-coverage
```

### Commit Message Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Commit Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Formatting, missing semicolons, etc.
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `perf`: Performance improvement
- `test`: Adding tests
- `chore`: Maintenance, dependencies, configuration

### Commit Examples
```bash
feat(auth): add JWT authentication middleware

Implement JWT-based authentication with refresh tokens.
Includes middleware for protected routes and token validation.

Closes #15

---

fix(database): resolve connection pool exhaustion

Properly close database connections after operations.
Prevents memory leaks in long-running processes.

---

docs(api): add OpenAPI specification

Complete API documentation with request/response examples
for all endpoints.
```

### Commit Frequency
- Commit **small, logical chunks** of work
- Each commit should be **self-contained** and **functional**
- Don't commit broken code to shared branches
- Commit message should explain **why**, not just **what**

## 📚 Documentation Rules

### Code Comments
```javascript
/**
 * Retrieves a user by their unique identifier
 * 
 * @param {string} userId - The unique user identifier
 * @returns {Promise<Object>} The user object
 * @throws {NotFoundError} When user doesn't exist
 */
async function getUserById(userId) {
  // Validate UUID format before querying
  if (!isValidUUID(userId)) {
    throw new ValidationError('Invalid user ID format');
  }
  
  const user = await User.findById(userId);
  
  if (!user) {
    throw new NotFoundError(`User ${userId} not found`);
  }
  
  return user;
}

// Complex logic deserves explanation
// Calculate discount based on user tier and purchase history
// Premium users get 20%, regular users get 10%
const discount = user.tier === 'premium' ? 0.20 : 0.10;
```

### JSDoc Standards
Use JSDoc for all public functions, especially in services and utilities:

```javascript
/**
 * @typedef {Object} UserData
 * @property {string} email - User email address
 * @property {string} password - User password (hashed)
 * @property {string} name - User full name
 */

/**
 * Creates a new user account
 * 
 * @param {UserData} userData - The user information
 * @returns {Promise<Object>} The created user object
 * @throws {ValidationError} When user data is invalid
 * @throws {DuplicateError} When email already exists
 */
async function createUser(userData) {
  // Implementation
}
```

### README Updates
- Keep README.md updated with new features
- Document environment variables in `.env.example`
- Update installation instructions when dependencies change
- Maintain accurate folder structure documentation

## ⚠️ Error Handling Guidelines

### Controller Level
```javascript
// Use try-catch and pass errors to middleware
const createUser = async (req, res, next) => {
  try {
    const user = await userService.createUser(req.body);
    res.status(201).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};
```

### Service Level
```javascript
// Throw descriptive errors
async function createUser(userData) {
  if (!userData.email) {
    throw new ValidationError('Email is required');
  }
  
  const existingUser = await User.findOne({ email: userData.email });
  if (existingUser) {
    throw new DuplicateError('Email already registered');
  }
  
  return await User.create(userData);
}
```

### Error Middleware
```javascript
// Central error handler
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  
  // Log error details
  logger.error({
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method
  });
  
  res.status(statusCode).json({
    success: false,
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};
```

### Input Validation
```javascript
// Validate all user inputs
const validateUserInput = (data) => {
  const errors = [];
  
  if (!data.email || !isValidEmail(data.email)) {
    errors.push('Valid email is required');
  }
  
  if (!data.password || data.password.length < 8) {
    errors.push('Password must be at least 8 characters');
  }
  
  if (errors.length > 0) {
    throw new ValidationError(errors.join(', '));
  }
};
```

## 🤖 AI Collaboration Instructions

### When Working With Claude/AI Assistants

1. **Provide Context**: Always reference this CLAUDE.md file when starting new features
2. **Be Specific**: Clearly describe what you want to build
3. **Review AI Code**: Always review generated code before committing
4. **Ask Questions**: Request explanations for complex implementations
5. **Iterate**: Refine AI-generated code through conversation

### Effective Prompts
```
Good: "Create a user authentication middleware that verifies JWT tokens 
and attaches user data to req.user. Follow our error handling conventions 
in CLAUDE.md"

Bad: "Make auth"
```

### Code Review Checklist for AI-Generated Code
- [ ] Follows naming conventions
- [ ] Includes proper error handling
- [ ] Has JSDoc comments for public functions
- [ ] Uses async/await correctly
- [ ] Validates user inputs
- [ ] No hardcoded credentials or secrets
- [ ] Follows folder structure conventions
- [ ] Includes appropriate logging
- [ ] Handles edge cases
- [ ] Is testable

### AI Assistant Guidelines
When Claude or another AI assistant is helping with this project:

1. **Read this file first** before generating code
2. **Follow all conventions** specified above
3. **Generate complete implementations**, not pseudocode
4. **Include error handling** in all async functions
5. **Add JSDoc comments** to all functions
6. **Suggest tests** when implementing new features
7. **Explain trade-offs** when multiple approaches exist
8. **Ask clarifying questions** before making assumptions
9. **Reference relevant documentation** when suggesting libraries
10. **Provide commit messages** following conventional commits

## 🧪 Testing Guidelines

### Test Structure
```javascript
describe('UserService', () => {
  describe('createUser', () => {
    it('should create a new user with valid data', async () => {
      const userData = { email: 'test@example.com', password: 'password123' };
      const user = await userService.createUser(userData);
      
      expect(user.email).toBe(userData.email);
      expect(user.password).not.toBe(userData.password); // Should be hashed
    });
    
    it('should throw ValidationError when email is missing', async () => {
      const userData = { password: 'password123' };
      
      await expect(userService.createUser(userData))
        .rejects
        .toThrow(ValidationError);
    });
  });
});
```

### Testing Priorities
1. **Unit Tests**: Test individual functions in isolation
2. **Integration Tests**: Test API endpoints with database
3. **Coverage Goal**: Aim for 80%+ code coverage
4. **Test Naming**: Use descriptive test names that explain behavior

## 🔒 Security Best Practices

### Never Commit
- API keys, tokens, or credentials
- `.env` files (use `.env.example` instead)
- Database connection strings with credentials
- Private keys or certificates

### Always
- Validate and sanitize user inputs
- Use parameterized queries (Mongoose handles this)
- Hash passwords with bcrypt
- Use environment variables for configuration
- Implement rate limiting on API endpoints
- Keep dependencies updated
- Use HTTPS in production

## 📦 Dependency Management

### Adding Dependencies
```bash
# Production dependencies
npm install express mongoose dotenv

# Development dependencies
npm install --save-dev jest eslint prettier
```

### Updating Dependencies
```bash
# Check for outdated packages
npm outdated

# Update packages
npm update

# For major updates, review breaking changes first
```

---

## 🎯 Quick Reference

### File Template: Controller
```javascript
const userService = require('../services/userService');

/**
 * Get all users
 */
const getAllUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    res.json({ success: true, data: users });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllUsers };
```

### File Template: Service
```javascript
const User = require('../models/User');
const { ValidationError } = require('../utils/errors');

/**
 * Retrieve all users from database
 * @returns {Promise<Array>} Array of user objects
 */
async function getAllUsers() {
  return await User.find().select('-password');
}

module.exports = { getAllUsers };
```

### File Template: Model
```javascript
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 8
  },
  name: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);
```

---

*This document should be referenced by all AI assistants working on this project. Update it as conventions evolve.*

**Last Updated: 2026-07-30**
