from .blog_routes import blog_bp
from .template_routes import template_bp
from .user_routes import user_bp
from .status_routes import status_bp
from .contact_routes import contact_bp

all_blueprints = [status_bp, blog_bp, template_bp, user_bp, contact_bp]
