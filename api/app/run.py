from flask import Flask, jsonify
from app.models import db
from app.routes import all_blueprints
from app.config import get_config
from app.extensions import mail, jwt
from flask_cors import CORS
import os

run = Flask(__name__)
run.config.from_object(get_config())

# Apply CORS only in development environment
env = os.environ.get("APP_ENV", "development").lower()
if env != "production":
    CORS(run,
         resources={r"/*": {"origins": [
             "http://localhost:5173",
             "http://localhost:5174",
             "http://localhost:5176",
             "http://localhost:3000",
             "http://localhost:3001"
         ]}},
         allow_headers=["Content-Type", "Authorization", "Accept", "X-Requested-With", "Origin"],
         methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
         supports_credentials=True,
         expose_headers=["Content-Type", "Authorization"])

# Initialize extensions
db.init_app(run)
mail.init_app(run)
jwt.init_app(run)

# Root route
@run.route('/')
def root():
    return jsonify({
        'message': 'Welcome to Agilopedia API',
        'version': '1.0.0',
        'api_prefix': '/api',
        'documentation': '/api/docs',
        'endpoints': {
            'authentication': [
                'POST /api/register',
                'POST /api/login',
                'POST /api/refresh',
                'GET /api/profile',
                'PUT /api/profile',
                'POST /api/validate-token'
            ],
            'blogs': [
                'GET /api/blogs',
                'POST /api/blogs (auth required)',
                'PUT /api/blogs/<id> (auth required)',
                'DELETE /api/blogs/<id> (auth required)'
            ],
            'contact': [
                'POST /api/contact',
                'POST /api/contact/sms',
                'POST /api/early-access'
            ],
            'templates': [
                'GET /api/templates',
                'POST /api/templates (auth required)',
                'PUT /api/templates/<id> (auth required)',
                'DELETE /api/templates/<id> (auth required)'
            ]
        }
    })

# API info route
@run.route('/api')
def api_info():
    return jsonify({
        'message': 'Agilopedia API v1.0.0',
        'status': 'active',
        'authentication': 'JWT Bearer Token',
        'documentation': 'Available endpoints listed at root /'
    })

# Global error handlers
@run.errorhandler(500)
def handle_500_error(error):
    response = jsonify({
        'status': 'error',
        'message': 'Internal server error occurred',
        'error_code': 500
    })
    response.status_code = 500
    if env == 'production':
        response.headers['X-Content-Type-Options'] = 'nosniff'
        response.headers['X-Frame-Options'] = 'DENY'
        response.headers['X-XSS-Protection'] = '1; mode=block'
    return response

@run.errorhandler(404)
def handle_404_error(error):
    response = jsonify({
        'status': 'error',
        'message': 'Endpoint not found',
        'error_code': 404
    })
    response.status_code = 404
    if env == 'production':
        response.headers['X-Content-Type-Options'] = 'nosniff'
        response.headers['X-Frame-Options'] = 'DENY'
        response.headers['X-XSS-Protection'] = '1; mode=block'
    return response

@run.errorhandler(403)
def handle_403_error(error):
    response = jsonify({
        'status': 'error',
        'message': 'Access forbidden',
        'error_code': 403
    })
    response.status_code = 403
    return response

# Add security headers to all responses in production
@run.after_request
def add_security_headers(response):
    if env == 'production':
        response.headers['X-Content-Type-Options'] = 'nosniff'
        response.headers['X-Frame-Options'] = 'DENY'
        response.headers['X-XSS-Protection'] = '1; mode=block'
        response.headers['Referrer-Policy'] = 'strict-origin-when-cross-origin'
        response.headers.pop('Server', None)
    return response

# Register blueprints with /api prefix
for bp in all_blueprints:
    run.register_blueprint(bp, url_prefix='/api')

if __name__ == '__main__':
    run.run(host='0.0.0.0', port=5000, debug=run.config['DEBUG'])
