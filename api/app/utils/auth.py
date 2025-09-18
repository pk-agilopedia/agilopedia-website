from functools import wraps
from flask import jsonify, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity, verify_jwt_in_request, get_jwt
from app.models import User

def token_required(f):
    """Decorator to require valid JWT token"""
    @wraps(f)
    def decorated(*args, **kwargs):
        try:
            verify_jwt_in_request()
            return f(*args, **kwargs)
        except Exception as e:
            return jsonify({'message': 'Token is invalid or expired'}), 401
    return decorated

def admin_required(f):
    """Decorator to require admin access (you can extend User model to add roles)"""
    @wraps(f)
    def decorated(*args, **kwargs):
        try:
            verify_jwt_in_request()
            current_user_id = get_jwt_identity()
            user = User.query.get(current_user_id)
            if not user:
                return jsonify({'message': 'User not found'}), 404
            # You can add role checking here later
            return f(*args, **kwargs)
        except Exception as e:
            return jsonify({'message': 'Admin access required'}), 403
    return decorated

def get_current_user():
    """Get current authenticated user"""
    try:
        verify_jwt_in_request()
        current_user_id = get_jwt_identity()
        return User.query.get(current_user_id)
    except:
        return None

def is_token_revoked(jwt_header, jwt_payload):
    """Check if token is revoked (you can implement blacklist logic here)"""
    return False 