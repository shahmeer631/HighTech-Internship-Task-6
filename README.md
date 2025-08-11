# Role-Based Authentication System

A secure web application that implements role-based authentication using Node.js, Express, and MongoDB. The system allows users to register, log in, and access specific routes based on their assigned roles (Admin, Editor, Viewer).

## Features

- User registration and login with secure password hashing
- Role-based access control (Admin, Editor, Viewer)
- JWT authentication with access and refresh tokens
- Token expiration and refresh mechanism
- Secure logout functionality
- Protected routes based on user roles
- Admin dashboard for user management

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Postman (for testing API endpoints)

## Installation

1. Clone the repository or extract the ZIP file

2. Install dependencies
   ```
   npm install
   ```

3. Configure environment variables
   - Rename `.env.example` to `.env` (if needed)
   - Update the MongoDB connection string and JWT secrets in the `.env` file

4. Start the server
   ```
   npm start
   ```
   
   For development with auto-restart:
   ```
   npm run dev
   ```

5. The server will start on port 5000 (or the port specified in your .env file)

## API Endpoints

### Authentication

- **POST /api/auth/register** - Register a new user
- **POST /api/auth/login** - Login and get tokens
- **POST /api/auth/refresh-token** - Refresh access token
- **POST /api/auth/logout** - Logout (invalidate refresh token)
- **GET /api/auth/me** - Get current user profile

### Admin Routes (requires admin role)

- **GET /api/admin/users** - Get all users
- **GET /api/admin/users/:id** - Get user by ID
- **PUT /api/admin/users/:id/role** - Update user role
- **DELETE /api/admin/users/:id** - Delete user
- **GET /api/admin/dashboard** - Get admin dashboard data

### Editor Routes (requires editor or admin role)

- **GET /api/editor/content** - Get content for editing
- **POST /api/editor/content** - Create new content
- **PUT /api/editor/content/:id** - Update content
- **DELETE /api/editor/content/:id** - Delete content

### Viewer Routes (requires any authenticated user)

- **GET /api/viewer/content** - Get content for viewing
- **GET /api/viewer/content/:id** - Get specific content item
- **GET /api/viewer/profile** - Get viewer profile and preferences

### User Routes (requires authentication)

- **GET /api/users** - Get user profile
- **PUT /api/users** - Update user profile

## Testing with Postman

1. Import the included Postman collection (`Role-Based-Auth-API.postman_collection.json`)
2. Create a Postman environment and add the following variables:
   - `accessToken`
   - `refreshToken`
   - `userId`
3. The collection includes scripts to automatically save tokens from login/register responses

### Testing Workflow

1. Register users with different roles (admin, editor, viewer)
2. Login with each user to get their tokens
3. Test access to different routes based on user roles
4. Test token refresh mechanism
5. Test logout functionality

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Token expiration and refresh mechanism
- Role-based access control
- Input validation with express-validator

## Project Structure

```
├── models/             # Database models
│   ├── User.js         # User model with role support
│   └── RefreshToken.js # Refresh token model
├── routes/             # API routes
│   ├── auth.js         # Authentication routes
│   ├── admin.js        # Admin-only routes
│   ├── editor.js       # Editor routes
│   ├── viewer.js       # Viewer routes
│   └── users.js        # User profile routes
├── middleware/         # Custom middleware
│   └── auth.js         # Authentication and role verification
├── utils/              # Utility functions
│   └── tokenUtils.js   # JWT token generation and verification
├── .env                # Environment variables
├── server.js           # Express server setup
└── package.json        # Project dependencies
```

## Uploading to GitHub

1. Create a new repository on GitHub

2. Initialize the local repository and push to GitHub
   ```
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/role-based-auth-system.git
   git push -u origin main
   ```

3. Make sure to replace `yourusername` with your actual GitHub username

4. Note that the `.env` file is included in `.gitignore` to prevent exposing sensitive information. You should create environment variables on your deployment platform.

## License

This project is licensed under the MIT License."# HighTech-Internship-Task-6" 
