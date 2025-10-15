from pydantic import BaseModel, Field, EmailStr
from typing import Optional, List
from datetime import datetime
import uuid

# User Models
class UserBase(BaseModel):
    username: str
    email: EmailStr
    fullName: str
    avatar: Optional[str] = "https://i.pravatar.cc/150?img=68"
    bio: Optional[str] = ""
    isVerified: bool = False

class UserCreate(UserBase):
    password: Optional[str] = None
    googleId: Optional[str] = None

class UserLogin(BaseModel):
    username: str
    password: str

class User(UserBase):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    followers: List[str] = []
    following: List[str] = []
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class UserUpdate(BaseModel):
    fullName: Optional[str] = None
    bio: Optional[str] = None
    avatar: Optional[str] = None

class UserResponse(BaseModel):
    id: str
    username: str
    fullName: str
    avatar: str
    bio: str
    followers: int
    following: int
    posts: int
    isFollowing: bool = False
    isVerified: bool = False

# Post Models
class PostCreate(BaseModel):
    caption: str
    image: str

class Post(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    userId: str
    image: str
    caption: str
    likes: List[str] = []
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class PostResponse(BaseModel):
    id: str
    userId: str
    username: str
    avatar: str
    image: str
    caption: str
    likes: int
    isLiked: bool
    isSaved: bool
    comments: List = []
    timestamp: str
    isVerified: bool = False

# Comment Models
class CommentCreate(BaseModel):
    text: str

class Comment(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    postId: str
    userId: str
    text: str
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class CommentResponse(BaseModel):
    id: str
    userId: str
    username: str
    avatar: str
    text: str
    createdAt: str
    isVerified: bool = False

# Message Models
class MessageCreate(BaseModel):
    receiverId: str
    text: str

class Message(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    senderId: str
    receiverId: str
    text: str
    read: bool = False
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

# Story Models
class StoryCreate(BaseModel):
    image: str

class Story(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    userId: str
    image: str
    views: List[str] = []
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    expiresAt: datetime
    
    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

# Notification Models
class Notification(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    userId: str
    triggeredBy: str
    type: str  # 'like', 'comment', 'follow'
    postId: Optional[str] = None
    read: bool = False
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

# Token Models
class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

# Admin Models
class AdminVerifyUser(BaseModel):
    userId: str
    isVerified: bool

# Reel Models
class ReelCreate(BaseModel):
    video: str
    caption: str
    music: Optional[str] = None

class Reel(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    userId: str
    video: str
    caption: str
    music: Optional[str] = None
    likes: List[str] = []
    views: int = 0
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class ReelResponse(BaseModel):
    id: str
    userId: str
    username: str
    avatar: str
    video: str
    caption: str
    music: Optional[str] = None
    likes: int
    isLiked: bool
    views: int
    timestamp: str
    isVerified: bool = False