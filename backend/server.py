from fastapi import FastAPI, APIRouter, HTTPException, Depends, status, Form
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List, Optional
from datetime import datetime, timedelta
import uuid

from models import (
    User, UserCreate, UserLogin, UserUpdate, UserResponse,
    Post, PostCreate, PostResponse,
    Comment, CommentCreate, CommentResponse,
    Message, MessageCreate,
    Story, StoryCreate,
    Notification,
    Token,
    AdminVerifyUser,
    Reel, ReelCreate, ReelResponse
)
from auth import (
    get_password_hash, verify_password, create_access_token,
    get_current_user, check_admin, get_optional_user
)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI()
api_router = APIRouter(prefix="/api")

# Helper Functions
async def get_user_by_id(user_id: str):
    user = await db.users.find_one({"id": user_id})
    return user

async def get_user_by_username(username: str):
    user = await db.users.find_one({"username": username})
    return user

async def create_notification(user_id: str, triggered_by: str, notif_type: str, post_id: Optional[str] = None):
    notification = Notification(
        userId=user_id,
        triggeredBy=triggered_by,
        type=notif_type,
        postId=post_id
    )
    await db.notifications.insert_one(notification.dict())

def get_relative_time(dt: datetime) -> str:
    now = datetime.utcnow()
    diff = now - dt
    
    if diff.days > 0:
        return f"{diff.days}d ago"
    elif diff.seconds >= 3600:
        return f"{diff.seconds // 3600}h ago"
    elif diff.seconds >= 60:
        return f"{diff.seconds // 60}m ago"
    else:
        return "just now"

# Authentication Routes
@api_router.post("/auth/register", response_model=Token)
async def register(user_data: UserCreate):
    existing_user = await get_user_by_username(user_data.username)
    if existing_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    
    existing_email = await db.users.find_one({"email": user_data.email})
    if existing_email:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    user = User(**user_data.dict())
    if user_data.password:
        hashed_password = get_password_hash(user_data.password)
        user_dict = user.dict()
        user_dict["password"] = hashed_password
    else:
        user_dict = user.dict()
    
    await db.users.insert_one(user_dict)
    
    access_token = create_access_token(data={"sub": user.id})
    posts_count = await db.posts.count_documents({"userId": user.id})
    
    user_response = UserResponse(
        id=user.id,
        username=user.username,
        fullName=user.fullName,
        avatar=user.avatar,
        bio=user.bio,
        followers=0,
        following=0,
        posts=posts_count,
        isVerified=user.isVerified
    )
    
    return Token(access_token=access_token, user=user_response)

@api_router.post("/auth/login", response_model=Token)
async def login(credentials: UserLogin):
    user = await get_user_by_username(credentials.username)
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    if "password" not in user or not verify_password(credentials.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    access_token = create_access_token(data={"sub": user["id"]})
    posts_count = await db.posts.count_documents({"userId": user["id"]})
    
    user_response = UserResponse(
        id=user["id"],
        username=user["username"],
        fullName=user["fullName"],
        avatar=user["avatar"],
        bio=user["bio"],
        followers=len(user.get("followers", [])),
        following=len(user.get("following", [])),
        posts=posts_count,
        isVerified=user.get("isVerified", False)
    )
    
    return Token(access_token=access_token, user=user_response)

@api_router.get("/auth/verify", response_model=UserResponse)
async def verify_token(current_user_id: str = Depends(get_current_user)):
    user = await get_user_by_id(current_user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    posts_count = await db.posts.count_documents({"userId": user["id"]})
    
    return UserResponse(
        id=user["id"],
        username=user["username"],
        fullName=user["fullName"],
        avatar=user["avatar"],
        bio=user["bio"],
        followers=len(user.get("followers", [])),
        following=len(user.get("following", [])),
        posts=posts_count,
        isVerified=user.get("isVerified", False)
    )

# User Routes
@api_router.get("/users/search")
async def search_users(q: str, current_user_id: str = Depends(get_current_user)):
    users = await db.users.find({
        "$or": [
            {"username": {"$regex": q, "$options": "i"}},
            {"fullName": {"$regex": q, "$options": "i"}}
        ]
    }).to_list(20)
    
    current_user = await get_user_by_id(current_user_id)
    following = current_user.get("following", [])
    
    result = []
    for user in users:
        posts_count = await db.posts.count_documents({"userId": user["id"]})
        result.append(UserResponse(
            id=user["id"],
            username=user["username"],
            fullName=user["fullName"],
            avatar=user["avatar"],
            bio=user["bio"],
            followers=len(user.get("followers", [])),
            following=len(user.get("following", [])),
            posts=posts_count,
            isFollowing=user["id"] in following,
            isVerified=user.get("isVerified", False)
        ))
    
    return {"users": result}

@api_router.get("/users/suggestions")
async def get_suggestions(current_user_id: str = Depends(get_current_user)):
    current_user = await get_user_by_id(current_user_id)
    following = current_user.get("following", [])
    
    users = await db.users.find({
        "id": {"$nin": following + [current_user_id]}
    }).limit(5).to_list(5)
    
    result = []
    for user in users:
        posts_count = await db.posts.count_documents({"userId": user["id"]})
        result.append(UserResponse(
            id=user["id"],
            username=user["username"],
            fullName=user["fullName"],
            avatar=user["avatar"],
            bio=user["bio"],
            followers=len(user.get("followers", [])),
            following=len(user.get("following", [])),
            posts=posts_count,
            isFollowing=False,
            isVerified=user.get("isVerified", False)
        ))
    
    return {"users": result}

@api_router.post("/users/{user_id}/follow")
async def follow_user(user_id: str, current_user_id: str = Depends(get_current_user)):
    if user_id == current_user_id:
        raise HTTPException(status_code=400, detail="Cannot follow yourself")
    
    await db.users.update_one(
        {"id": current_user_id},
        {"$addToSet": {"following": user_id}}
    )
    
    await db.users.update_one(
        {"id": user_id},
        {"$addToSet": {"followers": current_user_id}}
    )
    
    await create_notification(user_id, current_user_id, "follow")
    
    return {"message": "Followed successfully", "isFollowing": True}

@api_router.delete("/users/{user_id}/follow")
async def unfollow_user(user_id: str, current_user_id: str = Depends(get_current_user)):
    await db.users.update_one(
        {"id": current_user_id},
        {"$pull": {"following": user_id}}
    )
    
    await db.users.update_one(
        {"id": user_id},
        {"$pull": {"followers": current_user_id}}
    )
    
    return {"message": "Unfollowed successfully", "isFollowing": False}

# Post Routes
@api_router.get("/posts/feed")
async def get_feed(
    page: int = 1,
    limit: int = 10,
    current_user_id: Optional[str] = None
):
    skip = (page - 1) * limit
    
    posts = await db.posts.find().sort("createdAt", -1).skip(skip).limit(limit).to_list(limit)
    
    saved_post_ids = []
    if current_user_id:
        saved_posts = await db.saved_posts.find({"userId": current_user_id}).to_list(1000)
        saved_post_ids = [sp["postId"] for sp in saved_posts]
    
    result = []
    for post in posts:
        user = await get_user_by_id(post["userId"])
        if not user:
            continue
        
        comments = await db.comments.find({"postId": post["id"]}).limit(5).to_list(5)
        comment_responses = []
        for comment in comments:
            comment_user = await get_user_by_id(comment["userId"])
            if comment_user:
                comment_responses.append(CommentResponse(
                    id=comment["id"],
                    userId=comment["userId"],
                    username=comment_user["username"],
                    avatar=comment_user["avatar"],
                    text=comment["text"],
                    createdAt=get_relative_time(comment["createdAt"]),
                    isVerified=comment_user.get("isVerified", False)
                ))
        
        is_liked = current_user_id in post.get("likes", []) if current_user_id else False
        is_saved = post["id"] in saved_post_ids if current_user_id else False
        
        result.append(PostResponse(
            id=post["id"],
            userId=post["userId"],
            username=user["username"],
            avatar=user["avatar"],
            image=post["image"],
            caption=post["caption"],
            likes=len(post.get("likes", [])),
            isLiked=is_liked,
            isSaved=is_saved,
            comments=comment_responses,
            timestamp=get_relative_time(post["createdAt"]),
            isVerified=user.get("isVerified", False)
        ))
    
    return {"posts": result, "hasMore": len(posts) == limit, "page": page}

@api_router.post("/posts")
async def create_post(
    caption: str = Form(...),
    image: str = Form(...),
    current_user_id: str = Depends(get_current_user)
):
    post = Post(
        userId=current_user_id,
        image=image,
        caption=caption
    )
    
    await db.posts.insert_one(post.dict())
    
    user = await get_user_by_id(current_user_id)
    
    return PostResponse(
        id=post.id,
        userId=post.userId,
        username=user["username"],
        avatar=user["avatar"],
        image=post.image,
        caption=post.caption,
        likes=0,
        isLiked=False,
        isSaved=False,
        comments=[],
        timestamp="just now",
        isVerified=user.get("isVerified", False)
    )

@api_router.get("/users/{user_id}/posts")
async def get_user_posts(user_id: str, current_user_id: str = Depends(get_current_user)):
    posts = await db.posts.find({"userId": user_id}).sort("createdAt", -1).to_list(100)
    
    user = await get_user_by_id(user_id)
    saved_posts = await db.saved_posts.find({"userId": current_user_id}).to_list(1000)
    saved_post_ids = [sp["postId"] for sp in saved_posts]
    
    result = []
    for post in posts:
        comments = await db.comments.find({"postId": post["id"]}).limit(5).to_list(5)
        comment_responses = []
        for comment in comments:
            comment_user = await get_user_by_id(comment["userId"])
            if comment_user:
                comment_responses.append(CommentResponse(
                    id=comment["id"],
                    userId=comment["userId"],
                    username=comment_user["username"],
                    avatar=comment_user["avatar"],
                    text=comment["text"],
                    createdAt=get_relative_time(comment["createdAt"]),
                    isVerified=comment_user.get("isVerified", False)
                ))
        
        result.append(PostResponse(
            id=post["id"],
            userId=post["userId"],
            username=user["username"],
            avatar=user["avatar"],
            image=post["image"],
            caption=post["caption"],
            likes=len(post.get("likes", [])),
            isLiked=current_user_id in post.get("likes", []),
            isSaved=post["id"] in saved_post_ids,
            comments=comment_responses,
            timestamp=get_relative_time(post["createdAt"]),
            isVerified=user.get("isVerified", False)
        ))
    
    return {"posts": result}

@api_router.post("/posts/{post_id}/like")
async def like_post(post_id: str, current_user_id: str = Depends(get_current_user)):
    post = await db.posts.find_one({"id": post_id})
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    await db.posts.update_one(
        {"id": post_id},
        {"$addToSet": {"likes": current_user_id}}
    )
    
    if post["userId"] != current_user_id:
        await create_notification(post["userId"], current_user_id, "like", post_id)
    
    post = await db.posts.find_one({"id": post_id})
    return {"likes": len(post.get("likes", [])), "isLiked": True}

@api_router.delete("/posts/{post_id}/like")
async def unlike_post(post_id: str, current_user_id: str = Depends(get_current_user)):
    await db.posts.update_one(
        {"id": post_id},
        {"$pull": {"likes": current_user_id}}
    )
    
    post = await db.posts.find_one({"id": post_id})
    return {"likes": len(post.get("likes", [])), "isLiked": False}

@api_router.post("/posts/{post_id}/save")
async def save_post(post_id: str, current_user_id: str = Depends(get_current_user)):
    existing = await db.saved_posts.find_one({"userId": current_user_id, "postId": post_id})
    if existing:
        return {"isSaved": True}
    
    await db.saved_posts.insert_one({
        "id": str(uuid.uuid4()),
        "userId": current_user_id,
        "postId": post_id,
        "createdAt": datetime.utcnow()
    })
    
    return {"isSaved": True}

@api_router.delete("/posts/{post_id}/save")
async def unsave_post(post_id: str, current_user_id: str = Depends(get_current_user)):
    await db.saved_posts.delete_one({"userId": current_user_id, "postId": post_id})
    return {"isSaved": False}

@api_router.get("/posts/explore")
async def get_explore_posts(page: int = 1, limit: int = 20, current_user_id: str = Depends(get_current_user)):
    skip = (page - 1) * limit
    posts = await db.posts.find().sort("createdAt", -1).skip(skip).limit(limit).to_list(limit)
    
    result = []
    for post in posts:
        result.append({
            "id": post["id"],
            "image": post["image"],
            "likes": len(post.get("likes", []))
        })
    
    return {"posts": result, "hasMore": len(posts) == limit}

# Comment Routes
@api_router.post("/posts/{post_id}/comments")
async def create_comment(
    post_id: str,
    comment_data: CommentCreate,
    current_user_id: str = Depends(get_current_user)
):
    post = await db.posts.find_one({"id": post_id})
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    comment = Comment(
        postId=post_id,
        userId=current_user_id,
        text=comment_data.text
    )
    
    await db.comments.insert_one(comment.dict())
    
    if post["userId"] != current_user_id:
        await create_notification(post["userId"], current_user_id, "comment", post_id)
    
    user = await get_user_by_id(current_user_id)
    
    return CommentResponse(
        id=comment.id,
        userId=current_user_id,
        username=user["username"],
        avatar=user["avatar"],
        text=comment.text,
        createdAt="just now",
        isVerified=user.get("isVerified", False)
    )

# Messages Routes
@api_router.get("/messages/conversations")
async def get_conversations(current_user_id: str = Depends(get_current_user)):
    messages = await db.messages.find({
        "$or": [
            {"senderId": current_user_id},
            {"receiverId": current_user_id}
        ]
    }).sort("createdAt", -1).to_list(1000)
    
    conversations = {}
    for msg in messages:
        partner_id = msg["receiverId"] if msg["senderId"] == current_user_id else msg["senderId"]
        if partner_id not in conversations:
            partner = await get_user_by_id(partner_id)
            if partner:
                unread = await db.messages.count_documents({
                    "senderId": partner_id,
                    "receiverId": current_user_id,
                    "read": False
                })
                conversations[partner_id] = {
                    "id": partner_id,
                    "userId": partner_id,
                    "username": partner["username"],
                    "avatar": partner["avatar"],
                    "lastMessage": msg["text"],
                    "timestamp": get_relative_time(msg["createdAt"]),
                    "unread": unread,
                    "isVerified": partner.get("isVerified", False)
                }
    
    return {"conversations": list(conversations.values())}

@api_router.post("/messages")
async def send_message(
    message_data: MessageCreate,
    current_user_id: str = Depends(get_current_user)
):
    message = Message(
        senderId=current_user_id,
        receiverId=message_data.receiverId,
        text=message_data.text
    )
    
    await db.messages.insert_one(message.dict())
    
    return {"message": message.dict()}

# Notifications Routes
@api_router.get("/notifications")
async def get_notifications(current_user_id: str = Depends(get_current_user)):
    notifications = await db.notifications.find(
        {"userId": current_user_id}
    ).sort("createdAt", -1).limit(50).to_list(50)
    
    result = []
    for notif in notifications:
        triggered_user = await get_user_by_id(notif["triggeredBy"])
        if not triggered_user:
            continue
        
        text = ""
        if notif["type"] == "like":
            text = "liked your photo"
        elif notif["type"] == "like_reel":
            text = "liked your reel"
        elif notif["type"] == "comment":
            text = "commented on your photo"
        elif notif["type"] == "follow":
            text = "started following you"
        
        image = None
        if notif.get("postId"):
            if notif["type"] == "like_reel":
                reel = await db.reels.find_one({"id": notif["postId"]})
                if reel:
                    image = reel["video"]  # Use video thumbnail or first frame
            else:
                post = await db.posts.find_one({"id": notif["postId"]})
                if post:
                    image = post["image"]
        
        result.append({
            "id": notif["id"],
            "type": notif["type"],
            "user": {
                "id": triggered_user["id"],
                "username": triggered_user["username"],
                "avatar": triggered_user["avatar"],
                "isVerified": triggered_user.get("isVerified", False)
            },
            "text": text,
            "image": image,
            "timestamp": get_relative_time(notif["createdAt"]),
            "read": notif.get("read", False)
        })
    
    return {"notifications": result}

# Reels Routes
@api_router.get("/reels")
async def get_reels(
    page: int = 1,
    limit: int = 10,
    current_user_id: Optional[str] = Depends(get_optional_user)
):
    skip = (page - 1) * limit
    reels = await db.reels.find().sort("createdAt", -1).skip(skip).limit(limit).to_list(limit)
    
    result = []
    for reel in reels:
        user = await get_user_by_id(reel["userId"])
        if not user:
            continue
        
        is_liked = current_user_id in reel.get("likes", []) if current_user_id else False
        
        result.append(ReelResponse(
            id=reel["id"],
            userId=reel["userId"],
            username=user["username"],
            avatar=user["avatar"],
            video=reel["video"],
            caption=reel["caption"],
            music=reel.get("music"),
            likes=len(reel.get("likes", [])),
            isLiked=is_liked,
            views=reel.get("views", 0),
            timestamp=get_relative_time(reel["createdAt"]),
            isVerified=user.get("isVerified", False)
        ))
    
    return {"reels": result, "hasMore": len(reels) == limit, "page": page}

@api_router.post("/reels")
async def create_reel(
    caption: str = Form(...),
    video: str = Form(...),
    music: Optional[str] = Form(None),
    current_user_id: str = Depends(get_current_user)
):
    reel = Reel(
        userId=current_user_id,
        video=video,
        caption=caption,
        music=music
    )
    
    await db.reels.insert_one(reel.dict())
    
    user = await get_user_by_id(current_user_id)
    
    return ReelResponse(
        id=reel.id,
        userId=reel.userId,
        username=user["username"],
        avatar=user["avatar"],
        video=reel.video,
        caption=reel.caption,
        music=reel.music,
        likes=0,
        isLiked=False,
        views=0,
        timestamp="just now",
        isVerified=user.get("isVerified", False)
    )

@api_router.post("/reels/{reel_id}/like")
async def like_reel(reel_id: str, current_user_id: str = Depends(get_current_user)):
    reel = await db.reels.find_one({"id": reel_id})
    if not reel:
        raise HTTPException(status_code=404, detail="Reel not found")
    
    await db.reels.update_one(
        {"id": reel_id},
        {"$addToSet": {"likes": current_user_id}}
    )
    
    if reel["userId"] != current_user_id:
        await create_notification(reel["userId"], current_user_id, "like_reel", reel_id)
    
    reel = await db.reels.find_one({"id": reel_id})
    return {"likes": len(reel.get("likes", [])), "isLiked": True}

@api_router.delete("/reels/{reel_id}/like")
async def unlike_reel(reel_id: str, current_user_id: str = Depends(get_current_user)):
    await db.reels.update_one(
        {"id": reel_id},
        {"$pull": {"likes": current_user_id}}
    )
    
    reel = await db.reels.find_one({"id": reel_id})
    return {"likes": len(reel.get("likes", [])), "isLiked": False}

@api_router.post("/reels/{reel_id}/view")
async def view_reel(reel_id: str, current_user_id: Optional[str] = Depends(get_optional_user)):
    reel = await db.reels.find_one({"id": reel_id})
    if not reel:
        raise HTTPException(status_code=404, detail="Reel not found")
    
    # Increment view count
    await db.reels.update_one(
        {"id": reel_id},
        {"$inc": {"views": 1}}
    )
    
    reel = await db.reels.find_one({"id": reel_id})
    return {"views": reel.get("views", 0)}

# Stories Routes
@api_router.get("/stories")
async def get_stories(current_user_id: str = Depends(get_current_user)):
    # Get stories from users that current user follows
    current_user = await get_user_by_id(current_user_id)
    following = current_user.get("following", [])
    
    # Include current user's stories
    user_ids = following + [current_user_id]
    
    # Get stories from last 24 hours
    yesterday = datetime.utcnow() - timedelta(hours=24)
    stories = await db.stories.find({
        "userId": {"$in": user_ids},
        "createdAt": {"$gte": yesterday}
    }).sort("createdAt", -1).to_list(100)
    
    # Group stories by user
    user_stories = {}
    for story in stories:
        user_id = story["userId"]
        if user_id not in user_stories:
            user = await get_user_by_id(user_id)
            if user:
                user_stories[user_id] = {
                    "userId": user_id,
                    "username": user["username"],
                    "avatar": user["avatar"],
                    "isVerified": user.get("isVerified", False),
                    "stories": []
                }
        
        if user_id in user_stories:
            user_stories[user_id]["stories"].append({
                "id": story["id"],
                "image": story["image"],
                "createdAt": story["createdAt"].isoformat()
            })
    
    return {"userStories": list(user_stories.values())}

@api_router.post("/stories")
async def create_story(
    image: str = Form(...),
    current_user_id: str = Depends(get_current_user)
):
    story = Story(
        userId=current_user_id,
        image=image
    )
    
    await db.stories.insert_one(story.dict())
    
    return {"id": story.id, "message": "Story created successfully"}

@api_router.get("/stories/{user_id}")
async def get_user_stories(user_id: str, current_user_id: str = Depends(get_current_user)):
    # Get stories from last 24 hours
    yesterday = datetime.utcnow() - timedelta(hours=24)
    stories = await db.stories.find({
        "userId": user_id,
        "createdAt": {"$gte": yesterday}
    }).sort("createdAt", 1).to_list(100)
    
    user = await get_user_by_id(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    story_list = []
    for story in stories:
        story_list.append({
            "id": story["id"],
            "image": story["image"],
            "createdAt": story["createdAt"].isoformat()
        })
    
    return {
        "user": {
            "id": user["id"],
            "username": user["username"],
            "avatar": user["avatar"],
            "isVerified": user.get("isVerified", False)
        },
        "stories": story_list
    }

# Admin Routes
@api_router.post("/admin/login")
async def admin_login(credentials: UserLogin):
    if not check_admin(credentials.username, credentials.password):
        raise HTTPException(status_code=401, detail="Invalid admin credentials")
    
    access_token = create_access_token(data={"sub": "admin", "role": "admin"})
    return {"access_token": access_token, "token_type": "bearer"}

@api_router.get("/admin/users")
async def get_all_users(current_user_id: str = Depends(get_current_user)):
    users = await db.users.find().sort("createdAt", -1).to_list(1000)
    
    result = []
    for user in users:
        posts_count = await db.posts.count_documents({"userId": user["id"]})
        result.append({
            "id": user["id"],
            "username": user["username"],
            "fullName": user["fullName"],
            "email": user["email"],
            "avatar": user["avatar"],
            "followers": len(user.get("followers", [])),
            "following": len(user.get("following", [])),
            "posts": posts_count,
            "isVerified": user.get("isVerified", False),
            "createdAt": user.get("createdAt", datetime.utcnow()).isoformat()
        })
    
    return {"users": result}

@api_router.post("/admin/verify-user")
async def verify_user(data: AdminVerifyUser, current_user_id: str = Depends(get_current_user)):
    await db.users.update_one(
        {"id": data.userId},
        {"$set": {"isVerified": data.isVerified}}
    )
    
    return {"message": f"User verification status updated to {data.isVerified}"}

# Include the router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
