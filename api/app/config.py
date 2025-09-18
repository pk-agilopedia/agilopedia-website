import os
from dotenv import load_dotenv
from datetime import timedelta

# Load environment variables from .env file
load_dotenv()

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'dev-secret-key-change-in-production'
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL')
    if not SQLALCHEMY_DATABASE_URI:
        raise ValueError("DATABASE_URL environment variable must be set")
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    
    # JWT Configuration
    JWT_SECRET_KEY = os.environ.get('JWT_SECRET_KEY') or SECRET_KEY
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=1)
    JWT_REFRESH_TOKEN_EXPIRES = timedelta(days=30)
    
    # Mail Configuration
    MAIL_SERVER = 'smtp.gmail.com'
    MAIL_PORT = 587
    MAIL_USE_TLS = True
    MAIL_USERNAME = 'priyanka@agilopedia.com'
    MAIL_PASSWORD = os.environ.get('EMAIL_PASSWORD') # Use environment variables for security
    MAIL_DEFAULT_SENDER = 'priyanka@agilopedia.com'
    
    # Twilio Configuration
    TWILIO_ACCOUNT_SID = os.environ.get('TWILIO_ACCOUNT_SID')
    TWILIO_AUTH_TOKEN = os.environ.get('TWILIO_AUTH_TOKEN')
    TWILIO_PHONE_NUMBER = os.environ.get('TWILIO_PHONE_NUMBER')

class DevelopmentConfig(Config):
    DEBUG = True
    # DATABASE_URL is inherited from Config and required

class ProductionConfig(Config):
    DEBUG = False
    # Production database URL - should be set via environment variable
    SQLALCHEMY_DATABASE_URI = os.environ.get('PROD_DATABASE_URL') or os.environ.get('DATABASE_URL')
    
    # Production-specific settings
    SECRET_KEY = os.environ.get('SECRET_KEY')  # Must be set in production
    JWT_SECRET_KEY = os.environ.get('JWT_SECRET_KEY')  # Must be set in production
    
    # Ensure production has proper values
    if not SECRET_KEY:
        raise ValueError("SECRET_KEY environment variable must be set in production")
    if not SQLALCHEMY_DATABASE_URI:
        raise ValueError("DATABASE_URL or PROD_DATABASE_URL environment variable must be set in production")

class TestingConfig(Config):
    TESTING = True
    SQLALCHEMY_DATABASE_URI = os.environ.get('TEST_DATABASE_URL') or os.environ.get('DATABASE_URL')
    WTF_CSRF_ENABLED = False

def get_config():
    env = os.environ.get('APP_ENV', 'development').lower()
    if env == 'production':
        return ProductionConfig
    elif env == 'testing':
        return TestingConfig
    return DevelopmentConfig
