# Alumni Management System - Backend API Specification

## Overview
This document outlines the complete API specification for the Alumni Management System backend. The API should be implemented using FastAPI with PostgreSQL database.

## Base URL
```
http://192.168.5.113:8000
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <access_token>
```

## API Endpoints

### 1. Authentication & User Management

#### POST /users/register
Register a new user
```json
{
  "full_name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "alumni",
  "department": "Computer Science",
  "batch_year": 2020,
  "current_position": "Software Engineer",
  "company": "Google"
}
```

#### POST /users/login
Login user (OAuth2 form data)
```
username: john@example.com
password: password123
```

#### GET /users/me
Get current user profile

#### PUT /users/update
Update user profile
```json
{
  "bio": "Passionate about technology",
  "skills": ["Python", "React", "Node.js"],
  "interests": ["AI", "Web Development"],
  "current_position": "Senior Software Engineer",
  "company": "Google"
}
```

#### POST /users/upload-profile-pic
Upload profile picture (multipart/form-data)

#### POST /api/users/refresh-token
Refresh access token
```json
{
  "refresh_token": "refresh_token_here"
}
```

### 2. Alumni Directory

#### GET /api/alumni
Get alumni list with filters
Query parameters:
- `search`: Search term
- `department`: Filter by department
- `batch_year`: Filter by batch year
- `location`: Filter by location
- `page`: Page number
- `limit`: Items per page

#### GET /api/alumni/{alumnus_id}
Get specific alumnus profile

#### POST /api/alumni/{alumnus_id}/connect
Send connection request

#### GET /api/connections
Get connection requests

#### POST /api/connections/{request_id}/accept
Accept connection request

#### POST /api/connections/{request_id}/reject
Reject connection request

### 3. Messaging System

#### GET /api/messages/chats
Get user's chats

#### GET /api/messages/chats/{chat_id}/messages
Get messages for a specific chat

#### POST /api/messages/chats/{chat_id}/messages
Send message
```json
{
  "content": "Hello!",
  "type": "text"
}
```

#### POST /api/messages/chats
Create new chat
```json
{
  "participant_id": 123,
  "type": "direct"
}
```

#### POST /api/messages/groups
Create group chat
```json
{
  "name": "CS Alumni 2020",
  "description": "Computer Science graduates from 2020",
  "members": [123, 456, 789]
}
```

### 4. Discussion Forums

#### GET /api/forums
Get forums list
Query parameters:
- `category`: Filter by category (technology, career, academic, etc.)

#### GET /api/forums/{forum_id}
Get forum details

#### POST /api/forums/{forum_id}/join
Join a forum

#### GET /api/forums/{forum_id}/posts
Get forum posts

#### POST /api/forums/{forum_id}/posts
Create new post
```json
{
  "title": "New AI breakthrough",
  "content": "Exciting news about AI...",
  "tags": ["AI", "Technology"]
}
```

#### POST /api/forums/posts/{post_id}/like
Like/unlike a post

#### POST /api/forums/posts/{post_id}/comment
Add comment to post
```json
{
  "content": "Great post!"
}
```

### 5. Job Board

#### GET /api/jobs
Get jobs list
Query parameters:
- `type`: Job type (full_time, part_time, internship, etc.)
- `location`: Filter by location
- `experience`: Experience level
- `search`: Search term

#### GET /api/jobs/{job_id}
Get job details

#### POST /api/jobs
Post new job
```json
{
  "title": "Senior Software Engineer",
  "company": "Google",
  "location": "Mountain View, CA",
  "type": "Full Time",
  "experience": "Senior Level",
  "description": "We are looking for...",
  "requirements": ["5+ years experience", "Python knowledge"],
  "salary": "$150,000 - $200,000",
  "contact_email": "jobs@google.com"
}
```

#### POST /api/jobs/{job_id}/apply
Apply to job
```json
{
  "cover_letter": "I am interested in this position..."
}
```

### 6. Donation System

#### GET /api/donations/stats
Get user's donation statistics

#### GET /api/donations/causes
Get donation causes

#### POST /api/donations
Make donation
```json
{
  "cause_id": 1,
  "amount": 100.00,
  "message": "Supporting education"
}
```

#### GET /api/donations/leaderboard
Get donation leaderboard

#### GET /api/donations/history
Get user's donation history

### 7. Newsfeed

#### GET /api/newsfeed
Get newsfeed posts
Query parameters:
- `type`: Post type (alumni, institution, events, etc.)
- `page`: Page number
- `limit`: Items per page

#### POST /api/newsfeed/posts
Create new post
```json
{
  "content": "Exciting news!",
  "image": "base64_image_data",
  "tags": ["achievement", "career"]
}
```

#### POST /api/newsfeed/posts/{post_id}/like
Like/unlike post

#### POST /api/newsfeed/posts/{post_id}/share
Share post

#### POST /api/newsfeed/posts/{post_id}/comment
Comment on post
```json
{
  "content": "Congratulations!"
}
```

### 8. Mentorship System

#### GET /api/mentorship/mentors
Get available mentors
Query parameters:
- `department`: Filter by department
- `expertise`: Filter by expertise area

#### POST /api/mentorship/requests
Request mentorship
```json
{
  "mentor_id": 123,
  "message": "I would like to learn about..."
}
```

#### GET /api/mentorship/sessions
Get mentorship sessions

#### POST /api/mentorship/sessions
Schedule mentorship session
```json
{
  "mentor_id": 123,
  "datetime": "2024-02-15T14:00:00Z",
  "duration": 60,
  "topic": "Career guidance"
}
```

### 9. Smart Recommendations

#### GET /api/recommendations
Get personalized recommendations
Query parameters:
- `type`: Recommendation type (connections, jobs, events, etc.)

### 10. Notifications

#### GET /api/notifications
Get user notifications

#### POST /api/notifications/{notification_id}/read
Mark notification as read

#### POST /api/notifications/mark-all-read
Mark all notifications as read

### 11. Events (Enhanced)

#### GET /api/events
Get events list
Query parameters:
- `type`: Event type
- `status`: Event status
- `date_from`: Start date filter
- `date_to`: End date filter

#### POST /api/events
Create new event
```json
{
  "title": "Alumni Meetup",
  "description": "Annual alumni gathering",
  "event_type": "COLLEGE_EVENT",
  "schedule": {
    "start_time": "2024-02-15T18:00:00Z",
    "end_time": "2024-02-15T22:00:00Z"
  },
  "location": {
    "type": "offline",
    "address": "123 Main St, City"
  },
  "max_attendees": 100
}
```

#### POST /api/events/{event_id}/rsvp
RSVP to event
```json
{
  "status": "GOING"
}
```

#### POST /api/events/{event_id}/remind
Set event reminder
```json
{
  "reminder_time": "2024-02-15T17:00:00Z"
}
```

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    department VARCHAR(100),
    batch_year INTEGER,
    bio TEXT,
    skills TEXT[],
    interests TEXT[],
    current_position VARCHAR(255),
    company VARCHAR(255),
    profile_picture_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Connections Table
```sql
CREATE TABLE connections (
    id SERIAL PRIMARY KEY,
    requester_id INTEGER REFERENCES users(id),
    addressee_id INTEGER REFERENCES users(id),
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Messages Table
```sql
CREATE TABLE messages (
    id SERIAL PRIMARY KEY,
    chat_id INTEGER NOT NULL,
    sender_id INTEGER REFERENCES users(id),
    content TEXT NOT NULL,
    type VARCHAR(20) DEFAULT 'text',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Forums Table
```sql
CREATE TABLE forums (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(50),
    created_by INTEGER REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Posts Table
```sql
CREATE TABLE posts (
    id SERIAL PRIMARY KEY,
    forum_id INTEGER REFERENCES forums(id),
    author_id INTEGER REFERENCES users(id),
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    tags TEXT[],
    likes_count INTEGER DEFAULT 0,
    comments_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Jobs Table
```sql
CREATE TABLE jobs (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    company VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    type VARCHAR(50),
    experience_level VARCHAR(50),
    description TEXT,
    requirements TEXT[],
    salary VARCHAR(100),
    contact_email VARCHAR(255),
    posted_by INTEGER REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Donations Table
```sql
CREATE TABLE donations (
    id SERIAL PRIMARY KEY,
    donor_id INTEGER REFERENCES users(id),
    cause_id INTEGER,
    amount DECIMAL(10,2) NOT NULL,
    message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Error Handling

All API responses follow this format:

### Success Response
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message",
  "details": { ... }
}
```

## Status Codes

- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 422: Validation Error
- 500: Internal Server Error

## Rate Limiting

- 100 requests per minute per user
- 1000 requests per hour per user

## CORS Configuration

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## File Upload

For file uploads (profile pictures, post images), use multipart/form-data with the following limits:
- Max file size: 10MB
- Allowed formats: JPEG, PNG, GIF
- Storage: Local filesystem or cloud storage (AWS S3, etc.)

## Real-time Features

For real-time messaging and notifications, consider implementing WebSocket connections:
- `/ws/messages/{chat_id}` - Real-time messaging
- `/ws/notifications/{user_id}` - Real-time notifications

## Security Considerations

1. Implement proper input validation
2. Use HTTPS in production
3. Implement rate limiting
4. Sanitize user inputs
5. Use prepared statements for database queries
6. Implement proper error handling without exposing sensitive information
7. Regular security audits and updates
