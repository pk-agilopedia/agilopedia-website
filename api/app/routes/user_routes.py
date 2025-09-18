from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity, create_access_token
from app.services.user_service import register_user, authenticate_user, generate_tokens, get_user_by_id, update_user_profile
from app.utils.auth import token_required, get_current_user
import traceback

user_bp = Blueprint('user', __name__)

@user_bp.route('/register', methods=['POST'])
def register_user_route():
    print("🔥 /register endpoint hit")
    try:
        print("🔍 Getting JSON data from request...")
        data = request.get_json()
        print("📥 Register payload received:", data)
        
        if data is None:
            print("❌ No JSON data received")
            return jsonify({'message': 'No JSON data provided'}), 400
        
        # Validate required fields
        required_fields = ['username', 'email', 'password']
        print(f"🔎 Checking required fields: {required_fields}")
        
        missing_fields = [field for field in required_fields if field not in data]
        if missing_fields:
            print(f"❌ Missing fields: {missing_fields}")
            return jsonify({'message': f'Missing required fields: {", ".join(missing_fields)}'}), 400
        
        print("✅ All required fields present")
        print(f"📊 Data summary: username='{data['username']}', email='{data['email']}', password_length={len(data['password'])}")
        
        print("🔄 Calling register_user service...")
        new_user, error = register_user(data)
        
        if error:
            print(f"❌ Registration service returned error: {error}")
            return jsonify({'message': error}), 400
        
        print(f"✅ User created successfully: ID={new_user.id}, username='{new_user.username}'")
        
        print("🎫 Generating tokens...")
        tokens = generate_tokens(new_user)
        print("✅ Tokens generated successfully")
        
        response_data = {
            'message': 'User registered successfully',
            **tokens
        }
        print(f"📤 Sending response: {list(response_data.keys())}")
        
        return jsonify(response_data), 201
        
    except Exception as e:
        print("❌ Exception in register_user_route:")
        print(f"Exception type: {type(e).__name__}")
        print(f"Exception message: {str(e)}")
        traceback.print_exc()

        # Handle specific database errors
        error_message = 'Registration failed'
        if 'IntegrityError' in str(type(e)):
            if 'Duplicate entry' in str(e):
                if 'username' in str(e):
                    error_message = 'Username already exists'
                elif 'email' in str(e):
                    error_message = 'Email already registered'
                else:
                    error_message = 'Account with this information already exists'
            elif 'cannot be null' in str(e):
                error_message = 'Missing required information'
        elif 'DatabaseError' in str(type(e)):
            error_message = 'Database connection error'
        elif 'ValidationError' in str(type(e)):
            error_message = 'Invalid input data'

        return jsonify({
            'message': error_message,
            'error': str(e) if 'dev' in str(request.environ.get('APP_ENV', '')).lower() else None
        }), 500

@user_bp.route('/login', methods=['POST'])
def login_user_route():
    try:
        data = request.get_json()
        
        # Validate required fields
        if not data.get('username') or not data.get('password'):
            return jsonify({'message': 'Username and password are required'}), 400
        
        user, error = authenticate_user(data)
        if error:
            return jsonify({'message': error}), 401
        
        # Generate tokens
        tokens = generate_tokens(user)
        return jsonify({
            'message': 'Login successful',
            **tokens
        }), 200
        
    except Exception as e:
        return jsonify({'message': 'Login failed', 'error': str(e)}), 500

@user_bp.route('/refresh', methods=['POST'])
@jwt_required(refresh=True)
def refresh_token():
    try:
        current_user_id = get_jwt_identity()
        user = get_user_by_id(current_user_id)
        
        if not user:
            return jsonify({'message': 'User not found'}), 404
        
        new_access_token = create_access_token(identity=current_user_id)
        return jsonify({
            'access_token': new_access_token,
            'message': 'Token refreshed successfully'
        }), 200
        
    except Exception as e:
        return jsonify({'message': 'Token refresh failed', 'error': str(e)}), 500

@user_bp.route('/profile', methods=['GET'])
@token_required
def get_profile():
    try:
        current_user = get_current_user()
        if not current_user:
            return jsonify({'message': 'User not found'}), 404
        
        return jsonify({
            'user': {
                'id': current_user.id,
                'username': current_user.username,
                'email': current_user.email
            }
        }), 200
        
    except Exception as e:
        return jsonify({'message': 'Failed to get profile', 'error': str(e)}), 500

@user_bp.route('/profile', methods=['PUT'])
@token_required
def update_profile():
    try:
        current_user = get_current_user()
        if not current_user:
            return jsonify({'message': 'User not found'}), 404
        
        data = request.get_json()
        updated_user, error = update_user_profile(current_user.id, data)
        
        if error:
            return jsonify({'message': error}), 400
        
        return jsonify({
            'message': 'Profile updated successfully',
            'user': {
                'id': updated_user.id,
                'username': updated_user.username,
                'email': updated_user.email
            }
        }), 200
        
    except Exception as e:
        return jsonify({'message': 'Profile update failed', 'error': str(e)}), 500

@user_bp.route('/validate-token', methods=['POST'])
@token_required
def validate_token():
    try:
        current_user = get_current_user()
        return jsonify({
            'valid': True,
            'message': 'Token is valid',
            'user': {
                'id': current_user.id,
                'username': current_user.username,
                'email': current_user.email
            }
        }), 200
    except Exception as e:
        return jsonify({'valid': False, 'message': 'Invalid token'}), 401 