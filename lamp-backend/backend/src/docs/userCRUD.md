# User CRUD Operations Documentation

## Overview
This document describes the complete CRUD (Create, Read, Update, Delete) operations for the User model.

## User Model Schema
```javascript
{
    userName: String (required),
    companyName: String,
    email: String (required, unique),
    password: String (required),
    accessToken: String,
    status: String,
    stores: [ObjectId],
    role: String (default: 'customer'),
    roleName: String,
    phone: String,
    profilePicture: String,
    recoveryPasscode: String,
    store: ObjectId,
    storeCount: Number (default: 0),
    planId: ObjectId (ref: Plan),
    createdBy: ObjectId (ref: User),
    createdAt: Date (default: Date.now),
    lastActiveAt: Date,
    updatedDate: Date
}
```

## API Endpoints

### 1. CREATE Operations

#### Create User (Public)
- **Endpoint**: `POST /api/public/new-user`
- **Description**: Create a new user account
- **Body**:
  ```json
  {
    "fullName": "string",
    "email": "string",
    "password": "string",
    "zipcode": "string"
  }
  ```
- **Response**: `201` - User created successfully

#### Create User by Admin (Private)
- **Endpoint**: `POST /api/private/createUserByAdmin`
- **Description**: Admin creates a new user account
- **Body**:
  ```json
  {
    "userName": "string",
    "companyName": "string",
    "email": "string",
    "phone": "string",
    "storeCount": "string",
    "planId": "string",
    "status": "string"
  }
  ```
- **Response**: `201` - User created successfully

### 2. READ Operations

#### Get All Users (Admin)
- **Endpoint**: `GET /api/private/getUsersByAdmin`
- **Description**: Get paginated list of users with filtering and sorting
- **Query Parameters**:
  - `planId`: Filter by plan ID
  - `name`: Search by company name or user name
  - `status`: Filter by status
  - `page`: Page number (default: 1)
  - `limit`: Items per page (default: 10)
  - `sortBy`: Sort field (default: 'createdAt')
  - `sortOrder`: Sort direction 'asc' or 'desc' (default: 'desc')
- **Response**:
  ```json
  {
    "users": [...],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "totalUsers": 50,
      "hasNextPage": true,
      "hasPrevPage": false
    }
  }
  ```

#### Get User Details
- **Endpoint**: `GET /api/public/:userId`
- **Description**: Get specific user details
- **Response**: `200` - User object with populated plan data

#### Get Current User
- **Endpoint**: `GET /api/public/me`
- **Description**: Get current authenticated user details
- **Response**: `200` - User object with permissions

#### Get User Statistics
- **Endpoint**: `GET /api/private/getUserStats`
- **Description**: Get user statistics for dashboard
- **Response**:
  ```json
  {
    "nonAdminUsers": 45,
    "newUsersThisMonth": 12,
    "activeUsers": 23
  }
  ```

### 3. UPDATE Operations

#### Update User Details
- **Endpoint**: `PUT /api/public/updateUserByAdmin/:userId`
- **Description**: Update user information
- **Body**: Any user fields to update
- **Response**: `200` - Updated user object

#### Bulk Update Users
- **Endpoint**: `PUT /api/private/bulkUpdateUsers`
- **Description**: Update multiple users at once
- **Body**:
  ```json
  {
    "userIds": ["id1", "id2", "id3"],
    "updateData": {
      "status": "active",
      "role": "customer"
    }
  }
  ```
- **Response**:
  ```json
  {
    "message": "Users updated successfully",
    "modifiedCount": 3,
    "totalRequested": 3
  }
  ```

### 4. DELETE Operations

#### Delete User
- **Endpoint**: `DELETE /api/public/deleteUserByAdmin/:userId`
- **Description**: Delete a user account
- **Response**: `200` - User deleted successfully

## Error Handling

### Common Error Responses

#### 400 Bad Request
- Invalid ObjectId format
- Missing required fields
- Invalid data format

#### 404 Not Found
- User not found

#### 409 Conflict
- Email already exists

#### 403 Forbidden
- Cannot delete admin users

#### 500 Internal Server Error
- Database errors
- Server errors

## Validation Rules

### User Creation
- Email must be unique
- Required fields: userName, email, password
- planId must be valid ObjectId (if provided)

### User Updates
- Email uniqueness is checked if being updated
- planId validation if being updated
- updatedDate is automatically set

### User Deletion
- Admin users cannot be deleted
- User must exist before deletion

## Security Features

### Data Protection
- Passwords are hashed using bcrypt
- Sensitive fields (password, accessToken, recoveryPasscode) are excluded from responses
- Input validation and sanitization

### Access Control
- Admin-only endpoints are protected
- User can only access their own data (except admin operations)

## Usage Examples

### Frontend Integration

```javascript
// Get all users with pagination
const response = await fetch('/api/private/getUsersByAdmin?page=1&limit=10&sortBy=createdAt&sortOrder=desc');

// Create user
const response = await fetch('/api/private/createUserByAdmin', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    userName: 'John Doe',
    companyName: 'ABC Corp',
    email: 'john@abc.com',
    phone: '123-456-7890',
    storeCount: '5',
    planId: '507f1f77bcf86cd799439011',
    status: 'active'
  })
});

// Update user
const response = await fetch('/api/public/updateUserByAdmin/507f1f77bcf86cd799439011', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    status: 'inactive',
    storeCount: 10
  })
});
```

## Best Practices

1. **Always validate input data** before processing
2. **Use pagination** for large datasets
3. **Implement proper error handling** on both frontend and backend
4. **Use appropriate HTTP status codes**
5. **Log errors** for debugging
6. **Sanitize user inputs** to prevent injection attacks
7. **Use transactions** for critical operations
8. **Implement rate limiting** for public endpoints 