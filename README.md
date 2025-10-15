# Lunexa - Instagram Clone

A modern Instagram clone built with React, FastAPI, and MongoDB. Features include posts, stories, explore, direct messaging, and more.

## Features

- 📸 **Photo Posts**: Share images with captions, likes, and comments
- 📖 **Stories**: View and share temporary stories
- 🔍 **Search**: Find and follow other users
- 🧭 **Explore**: Discover new content
- 💬 **Direct Messages**: Private conversations with other users
- 👤 **User Profiles**: View and edit your profile, see followers/following
- ❤️ **Notifications**: Get notified about likes, comments, and new followers
- 🎨 **Modern UI**: Clean, responsive design with smooth animations

## Tech Stack

- **Frontend**: React, Tailwind CSS, shadcn/ui components
- **Backend**: FastAPI (Python)
- **Database**: MongoDB
- **Authentication**: Google OAuth 2.0, JWT

## Setup Instructions

### Prerequisites

- Node.js (v16+)
- Python (v3.8+)
- MongoDB

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   yarn install
   ```

3. The frontend is already configured to use `REACT_APP_BACKEND_URL` from the environment

4. Start the development server:
   ```bash
   yarn start
   ```

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

3. Configure your `.env` file with the required credentials (see below)

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Start the backend server:
   ```bash
   sudo supervisorctl restart backend
   ```

## API Keys & Configuration

### 1. Google OAuth Setup

To enable Google authentication:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to "APIs & Services" > "Credentials"
4. Click "Create Credentials" > "OAuth 2.0 Client ID"
5. Configure the OAuth consent screen if needed
6. Set application type to "Web application"
7. Add authorized redirect URIs:
   - `http://localhost:3000/auth/google/callback` (development)
   - Your production URL when deployed
8. Copy the Client ID and Client Secret to your `.env` file:
   ```
   GOOGLE_CLIENT_ID=your_client_id_here
   GOOGLE_CLIENT_SECRET=your_client_secret_here
   ```

**Note**: Google OAuth is **FREE** for most use cases. You only pay if you exceed the free tier limits, which are quite generous for development and small-scale applications.

### 2. JWT Configuration

Generate a secure secret key for JWT tokens:

```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

Add it to your `.env` file:
```
JWT_SECRET=your_generated_secret_here
```

### 3. Cloudinary Setup (Optional - for image uploads)

Cloudinary provides **FREE** tier for image storage and management:

1. Sign up at [Cloudinary](https://cloudinary.com/)
2. Go to your Dashboard
3. Copy your credentials:
   ```
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

**Free Tier Includes**:
- 25 GB storage
- 25 GB bandwidth per month
- 25,000 transformations per month

### 4. MongoDB

MongoDB is already configured in your environment. The connection URL is:
```
MONGO_URL=mongodb://localhost:27017
```

## Environment Variables Reference

### Backend (.env)

```env
# MongoDB
MONGO_URL=mongodb://localhost:27017
DB_NAME=lunexa_db

# Google OAuth (Get from Google Cloud Console)
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
GOOGLE_REDIRECT_URI=http://localhost:3000/auth/google/callback

# JWT (Generate a secure random string)
JWT_SECRET=your_super_secret_jwt_key_here
JWT_ALGORITHM=HS256
JWT_EXPIRATION_MINUTES=43200

# Cloudinary (Optional - for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

## Current Status

✅ **Frontend Complete** (with mock data):
- Feed with posts, likes, comments, save
- Stories
- Search users
- Explore page
- User profile
- Direct messages
- Notifications
- Create post modal
- Responsive design

⏳ **Backend** (Ready for integration):
- Basic FastAPI setup
- MongoDB connection
- API routes ready to be implemented

## Next Steps

1. **Add your API keys** to the `.env` file
2. **Backend Implementation**:
   - User authentication (Google OAuth + JWT)
   - Post CRUD operations
   - Comments and likes
   - Stories functionality
   - Direct messaging
   - User follow/unfollow
   - Image upload with Cloudinary
3. **Frontend-Backend Integration**:
   - Replace mock data with real API calls
   - Add authentication flow
   - Implement image upload

## Development Notes

- All data is currently **MOCKED** in `frontend/src/mock.js`
- The app is fully functional on the frontend
- Backend integration is ready to be implemented once you add API keys
- Google OAuth and Cloudinary are **FREE** services for development

## Copyright

© 2025 Lunexa by Apex Senpai

---

**Need help?** Check the individual service documentation:
- [Google OAuth Setup Guide](https://developers.google.com/identity/protocols/oauth2)
- [Cloudinary Documentation](https://cloudinary.com/documentation)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
