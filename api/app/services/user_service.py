from app.models import User
from app.models import db 
from werkzeug.security import generate_password_hash, check_password_hash
from flask_jwt_extended import create_access_token, create_refresh_token
from datetime import timedelta

def register_user(data):
    print("🚀 register_user() received data:", data, flush=True)
    print(f"🔄 register_user called with: username='{data['username']}', email='{data['email']}'")
    
    try:
        print("🔍 Checking if username already exists...")
        existing_username = User.query.filter_by(username=data['username']).first()
        if existing_username is not None:
            print(f"❌ Username '{data['username']}' already exists")
            return None, 'User already exists'
        print("✅ Username is available")
        
        print("🔍 Checking if email already exists...")
        existing_email = User.query.filter_by(email=data['email']).first()
        if existing_email is not None:
            print(f"❌ Email '{data['email']}' already registered")
            return None, 'Email already registered'
        print("✅ Email is available")
        
        print("👤 Creating new user object...")
        new_user = User(username=data['username'], email=data['email'])
        
        print("🔐 Setting user password...")
        new_user.set_password(data['password'])
        
        print("💾 Adding user to database session...")
        db.session.add(new_user)
        
        print("💽 Committing to database...")
        db.session.commit()
        
        print(f"✅ User created successfully with ID: {new_user.id}")
        return new_user, None
        
    except Exception as e:
        import traceback
        print("❌ Exception in register_user():", flush=True)
        traceback.print_exc()
        return None, str(e)

def authenticate_user(data):
    user = User.query.filter_by(username=data['username']).first()
    if user is None or not user.check_password(data['password']):
        return None, 'Invalid username or password'
    return user, None

def generate_tokens(user):
    """Generate access and refresh tokens for user"""
    print(f"🎫 Generating tokens for user ID: {user.id}")
    try:
        print("🔑 Creating access token...")
        access_token = create_access_token(identity=user.id)
        
        print("🔄 Creating refresh token...")
        refresh_token = create_refresh_token(identity=user.id)
        
        token_data = {
            'access_token': access_token,
            'refresh_token': refresh_token,
            'user': {
                'id': user.id,
                'username': user.username,
                'email': user.email
            }
        }
        print("✅ Tokens generated successfully")
        return token_data
        
    except Exception as e:
        print(f"❌ Error generating tokens: {type(e).__name__}: {str(e)}")
        raise e

def get_user_by_id(user_id):
    """Get user by ID"""
    return User.query.get(user_id)

def update_user_profile(user_id, data):
    """Update user profile"""
    user = User.query.get(user_id)
    if not user:
        return None, 'User not found'
    
    # Check if username is being changed and if it's already taken
    if 'username' in data and data['username'] != user.username:
        if User.query.filter_by(username=data['username']).first():
            return None, 'Username already taken'
        user.username = data['username']
    
    # Check if email is being changed and if it's already taken
    if 'email' in data and data['email'] != user.email:
        if User.query.filter_by(email=data['email']).first():
            return None, 'Email already registered'
        user.email = data['email']
    
    # Update password if provided
    if 'password' in data:
        user.set_password(data['password'])
    
    db.session.commit()
    return user, None 