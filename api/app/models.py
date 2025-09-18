from werkzeug.security import generate_password_hash, check_password_hash
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class BlogContent(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    content = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, default=db.func.current_timestamp())
    seo_title = db.Column(db.String(255))
    seo_description = db.Column(db.String(255))
    seo_keywords = db.Column(db.String(255))
    image_url = db.Column(db.String(255))
    image_alt_text = db.Column(db.String(255))

class Template(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text)
    content = db.Column(db.Text, nullable=True)
    category = db.Column(db.String(50))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class Contact(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), nullable=True)
    phone_number = db.Column(db.String(20), nullable=True)
    company = db.Column(db.String(100), nullable=True)
    message = db.Column(db.Text, nullable=False)
    preferred_contact_time = db.Column(db.String(50), nullable=True)
    contact_method = db.Column(db.String(20), nullable=False, default='email')  # 'email' or 'phone call'
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    status = db.Column(db.String(20), default='new')  # 'new', 'contacted', 'resolved'

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    is_admin = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

class Blog(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    content = db.Column(db.Text, nullable=False)
    author_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    author = db.relationship('User', backref=db.backref('blogs', lazy=True))

class EarlyAccess(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    
    # Step 1: Basic Information
    full_name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), nullable=False)
    company = db.Column(db.String(100), nullable=False)
    role = db.Column(db.String(100), nullable=False)
    
    # Step 2: Qualification
    selected_tool = db.Column(db.String(100), nullable=False)
    team_size = db.Column(db.String(20), nullable=False)
    current_tools = db.Column(db.Text, nullable=True)  # JSON string of array
    primary_challenge = db.Column(db.Text, nullable=True)
    timeframe = db.Column(db.String(50), nullable=False)
    
    # Step 3: Preferences
    notification_preference = db.Column(db.String(20), nullable=False, default='email')  # 'email' or 'minimal'
    beta_testing = db.Column(db.Boolean, default=False)
    feedback = db.Column(db.Boolean, default=False)
    
    # Metadata
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    status = db.Column(db.String(20), default='waitlist')  # 'waitlist', 'invited', 'beta', 'active'
    priority_score = db.Column(db.Integer, default=0)  # Based on role, team size, timeframe etc.
    
    def __repr__(self):
        return f'<EarlyAccess {self.full_name} - {self.email}>' 