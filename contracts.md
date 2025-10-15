# Lunexa - Frontend-Backend Integration Contracts

## Overview
This document outlines the API contracts, data models, and integration strategy for connecting the Lunexa frontend with the backend.

## Current Mock Data Location
All mock data is located in `/app/frontend/src/mock.js` and needs to be replaced with real API calls.

---

## API Endpoints

### Authentication

#### 1. Google OAuth Login
```
POST /api/auth/google
Request Body: { code: string }
Response: {
  token: string,
  user: {
    id: string,
    username: string,
    email: string,
    fullName: string,
    avatar: string,
    bio: string
  }
}
```

#### 2. Verify Token
```
GET /api/auth/verify
Headers: { Authorization: Bearer <token> }
Response: { user: User }
```

#### 3. Logout
```
POST /api/auth/logout
Headers: { Authorization: Bearer <token> }
Response: { message: string }
```

---

### Users

#### 1. Get User Profile
```
GET /api/users/:userId
Response: {
  id: string,
  username: string,
  fullName: string,
  avatar: string,
  bio: string,
  followers: number,
  following: number,
  posts: number,
  isFollowing: boolean
}
```

#### 2. Update User Profile
```
PUT /api/users/:userId
Request Body: {
  fullName?: string,
  bio?: string,
  avatar?: string
}
Response: { user: User }
```

#### 3. Search Users
```
GET /api/users/search?q=<query>
Response: { users: User[] }
```

#### 4. Follow User
```
POST /api/users/:userId/follow
Response: { message: string, isFollowing: boolean }
```

#### 5. Unfollow User
```
DELETE /api/users/:userId/follow
Response: { message: string, isFollowing: boolean }
```

#### 6. Get Followers
```
GET /api/users/:userId/followers
Response: { followers: User[] }
```

#### 7. Get Following
```
GET /api/users/:userId/following
Response: { following: User[] }
```

#### 8. Get Suggested Users
```
GET /api/users/suggestions
Response: { users: User[] }
```

---

### Posts

#### 1. Get Feed Posts
```
GET /api/posts/feed?page=1&limit=10
Response: {
  posts: Post[],
  hasMore: boolean,
  page: number
}
```

#### 2. Create Post
```
POST /api/posts
Request Body: FormData {
  image: File,
  caption: string
}
Response: { post: Post }
```

#### 3. Get Post by ID
```
GET /api/posts/:postId
Response: { post: Post }
```

#### 4. Delete Post
```
DELETE /api/posts/:postId
Response: { message: string }
```

#### 5. Like Post
```
POST /api/posts/:postId/like
Response: {
  likes: number,
  isLiked: boolean
}
```

#### 6. Unlike Post
```
DELETE /api/posts/:postId/like
Response: {
  likes: number,
  isLiked: boolean
}
```

#### 7. Save Post
```
POST /api/posts/:postId/save
Response: { isSaved: boolean }
```

#### 8. Unsave Post
```
DELETE /api/posts/:postId/save
Response: { isSaved: boolean }
```

#### 9. Get Saved Posts
```
GET /api/posts/saved
Response: { posts: Post[] }
```

#### 10. Get User Posts
```
GET /api/users/:userId/posts
Response: { posts: Post[] }
```

#### 11. Get Explore Posts
```
GET /api/posts/explore?page=1&limit=20
Response: {
  posts: Post[],
  hasMore: boolean
}
```

---

### Comments

#### 1. Get Post Comments
```
GET /api/posts/:postId/comments
Response: { comments: Comment[] }
```

#### 2. Create Comment
```
POST /api/posts/:postId/comments
Request Body: { text: string }
Response: { comment: Comment }
```

#### 3. Delete Comment
```
DELETE /api/comments/:commentId
Response: { message: string }
```

---

### Stories

#### 1. Get Stories
```
GET /api/stories
Response: { stories: Story[] }
```

#### 2. Create Story
```
POST /api/stories
Request Body: FormData {
  image: File
}
Response: { story: Story }
```

#### 3. Delete Story
```
DELETE /api/stories/:storyId
Response: { message: string }
```

#### 4. View Story
```
POST /api/stories/:storyId/view
Response: { message: string }
```

---

### Messages

#### 1. Get Conversations
```
GET /api/messages/conversations
Response: { conversations: Conversation[] }
```

#### 2. Get Conversation Messages
```
GET /api/messages/conversations/:userId
Response: {
  messages: Message[],
  user: User
}
```

#### 3. Send Message
```
POST /api/messages
Request Body: {
  receiverId: string,
  text: string
}
Response: { message: Message }
```

#### 4. Mark as Read
```
PUT /api/messages/conversations/:userId/read
Response: { message: string }
```

---

### Notifications

#### 1. Get Notifications
```
GET /api/notifications
Response: { notifications: Notification[] }
```

#### 2. Mark as Read
```
PUT /api/notifications/:notificationId/read
Response: { message: string }
```

#### 3. Mark All as Read
```
PUT /api/notifications/read-all
Response: { message: string }
```

---

## Data Models

### User
```javascript
{
  id: string,
  username: string,
  email: string,
  fullName: string,
  avatar: string,
  bio: string,
  followers: number,
  following: number,
  posts: number,
  isFollowing: boolean,
  createdAt: datetime,
  updatedAt: datetime
}
```

### Post
```javascript
{
  id: string,
  userId: string,
  username: string,
  avatar: string,
  image: string,
  caption: string,
  likes: number,
  isLiked: boolean,
  isSaved: boolean,
  comments: Comment[],
  timestamp: string,
  createdAt: datetime
}
```

### Comment
```javascript
{
  id: string,
  postId: string,
  userId: string,
  username: string,
  avatar: string,
  text: string,
  createdAt: datetime
}
```

### Story
```javascript
{
  id: string,
  userId: string,
  username: string,
  avatar: string,
  image: string,
  views: number,
  createdAt: datetime,
  expiresAt: datetime
}
```

### Message
```javascript
{
  id: string,
  senderId: string,
  receiverId: string,
  text: string,
  read: boolean,
  createdAt: datetime
}
```

### Conversation
```javascript
{
  id: string,
  userId: string,
  username: string,
  avatar: string,
  lastMessage: string,
  timestamp: string,
  unread: number
}
```

### Notification
```javascript
{
  id: string,
  type: 'like' | 'comment' | 'follow',
  userId: string,
  username: string,
  avatar: string,
  text: string,
  image?: string,
  postId?: string,
  read: boolean,
  timestamp: string,
  createdAt: datetime
}
```

---

## Frontend Components to Update

### 1. Feed Component (`/app/frontend/src/pages/Feed.jsx`)
**Mock Data Used:**
- `mockPosts` - Replace with API call to `GET /api/posts/feed`
- `mockUsers` - Replace with API call to `GET /api/users/suggestions`

**Actions to Implement:**
- Like/Unlike: Replace with `POST/DELETE /api/posts/:postId/like`
- Save/Unsave: Replace with `POST/DELETE /api/posts/:postId/save`
- Comment: Replace with `POST /api/posts/:postId/comments`

### 2. Stories Component (`/app/frontend/src/components/Stories.jsx`)
**Mock Data Used:**
- `mockStories` - Replace with API call to `GET /api/stories`

### 3. Search Component (`/app/frontend/src/pages/Search.jsx`)
**Mock Data Used:**
- `mockUsers` - Replace with API call to `GET /api/users/search?q=<query>`

**Actions to Implement:**
- Follow/Unfollow: Replace with `POST/DELETE /api/users/:userId/follow`

### 4. Explore Component (`/app/frontend/src/pages/Explore.jsx`)
**Mock Data Used:**
- `mockExplorePosts` - Replace with API call to `GET /api/posts/explore`

### 5. Profile Component (`/app/frontend/src/pages/Profile.jsx`)
**Mock Data Used:**
- `currentUser` - Replace with API call to `GET /api/auth/verify`
- `mockPosts` - Replace with API call to `GET /api/users/:userId/posts`

**Actions to Implement:**
- Edit Profile: Implement `PUT /api/users/:userId`

### 6. Messages Component (`/app/frontend/src/pages/Messages.jsx`)
**Mock Data Used:**
- `mockMessages` - Replace with API call to `GET /api/messages/conversations`
- `mockConversation` - Replace with API call to `GET /api/messages/conversations/:userId`

**Actions to Implement:**
- Send Message: Replace with `POST /api/messages`

### 7. Notifications Component (`/app/frontend/src/pages/Notifications.jsx`)
**Mock Data Used:**
- Inline mock notifications - Replace with API call to `GET /api/notifications`

**Actions to Implement:**
- Follow from notification: Implement `POST /api/users/:userId/follow`

### 8. CreatePostModal Component (`/app/frontend/src/components/CreatePostModal.jsx`)
**Actions to Implement:**
- Create Post: Replace mock with `POST /api/posts` (FormData with image upload)

---

## MongoDB Collections Structure

### users
```javascript
{
  _id: ObjectId,
  username: string (unique, indexed),
  email: string (unique, indexed),
  fullName: string,
  avatar: string,
  bio: string,
  followers: ObjectId[] (references users),
  following: ObjectId[] (references users),
  googleId: string (unique),
  createdAt: datetime,
  updatedAt: datetime
}
```

### posts
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to users),
  image: string (Cloudinary URL),
  caption: string,
  likes: ObjectId[] (references users),
  createdAt: datetime,
  updatedAt: datetime
}
```

### comments
```javascript
{
  _id: ObjectId,
  postId: ObjectId (reference to posts),
  userId: ObjectId (reference to users),
  text: string,
  createdAt: datetime
}
```

### stories
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to users),
  image: string (Cloudinary URL),
  views: ObjectId[] (references users),
  createdAt: datetime,
  expiresAt: datetime (auto-delete after 24 hours)
}
```

### messages
```javascript
{
  _id: ObjectId,
  senderId: ObjectId (reference to users),
  receiverId: ObjectId (reference to users),
  text: string,
  read: boolean,
  createdAt: datetime
}
```

### notifications
```javascript
{
  _id: ObjectId,
  userId: ObjectId (recipient, reference to users),
  triggeredBy: ObjectId (reference to users),
  type: string ('like', 'comment', 'follow'),
  postId: ObjectId (optional, reference to posts),
  read: boolean,
  createdAt: datetime
}
```

### saved_posts
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to users),
  postId: ObjectId (reference to posts),
  createdAt: datetime
}
```

---

## Image Upload Strategy (Cloudinary)

### Configuration
```python
# backend/cloudinary_config.py
import cloudinary
import cloudinary.uploader

cloudinary.config(
  cloud_name = os.environ.get('CLOUDINARY_CLOUD_NAME'),
  api_key = os.environ.get('CLOUDINARY_API_KEY'),
  api_secret = os.environ.get('CLOUDINARY_API_SECRET')
)
```

### Upload Function
```python
def upload_image(file):
    result = cloudinary.uploader.upload(
        file,
        folder="lunexa/posts",
        transformation=[
            {'width': 1080, 'height': 1080, 'crop': 'limit'},
            {'quality': 'auto'}
        ]
    )
    return result['secure_url']
```

---

## Authentication Flow

### Google OAuth Implementation

1. **Frontend**: User clicks "Login with Google"
2. **Frontend**: Redirect to Google OAuth consent screen
3. **Frontend**: Receive authorization code from Google
4. **Frontend**: Send code to backend `POST /api/auth/google`
5. **Backend**: Exchange code for Google user info
6. **Backend**: Create or update user in database
7. **Backend**: Generate JWT token
8. **Backend**: Return token + user data to frontend
9. **Frontend**: Store token in localStorage
10. **Frontend**: Include token in all subsequent API requests

### JWT Token Management

```javascript
// Store token
localStorage.setItem('token', token);

// Include in API requests
axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

// Clear on logout
localStorage.removeItem('token');
```

---

## Next Steps for Backend Integration

1. **Create Authentication Service**
   - Implement Google OAuth flow
   - JWT token generation and verification
   - Auth middleware for protected routes

2. **Implement User Service**
   - User CRUD operations
   - Follow/unfollow logic
   - User search functionality

3. **Implement Post Service**
   - Post CRUD operations
   - Like/unlike functionality
   - Save/unsave functionality
   - Feed algorithm (chronological for MVP)

4. **Implement Comment Service**
   - Comment CRUD operations
   - Link comments to posts

5. **Implement Story Service**
   - Story CRUD with 24-hour expiration
   - View tracking

6. **Implement Message Service**
   - Real-time messaging (Socket.io or polling)
   - Conversation management

7. **Implement Notification Service**
   - Create notifications on actions (like, comment, follow)
   - Mark as read functionality

8. **Integrate Cloudinary**
   - Image upload for posts
   - Image upload for stories
   - Avatar upload

9. **Frontend Integration**
   - Create API utility functions
   - Replace all mock data with API calls
   - Implement authentication context
   - Add loading states
   - Add error handling

10. **Testing**
    - Test all API endpoints
    - Test frontend-backend integration
    - Test image uploads
    - Test real-time features

---

## Notes

- All timestamps should be in ISO 8601 format
- All API responses should include proper error handling
- Implement rate limiting on backend for security
- Use pagination for feed, explore, and other list endpoints
- Implement proper input validation on both frontend and backend
- Add proper authentication checks on all protected routes
- Consider implementing WebSocket for real-time messaging and notifications
