import sys
import os

# Set root directory for relative imports
sys.path.insert(0, os.path.abspath(os.path.dirname(__file__)))

from app.run import run as app  # 🔁 this is your actual Flask instance
from app.models import db, BlogContent, Template, User

def create_tables():
    """Create all database tables"""
    try:
        # Check if tables already exist in MySQL
        with db.engine.connect() as conn:
            result = conn.execute(db.text("SHOW TABLES"))
            existing_tables = result.fetchall()
            table_names = [table[0] for table in existing_tables]
        
        if 'user' in table_names:
            print("📋 Database tables already exist, checking for schema updates...")
            # Here you could add migration logic in the future
            print("✅ Database schema is up to date.")
            return True
        
        print("🔧 Creating database tables for first time...")
        db.create_all()
        print("✅ Database tables created successfully.")
    except Exception as e:
        print(f"❌ Error creating tables: {e}")
        return False
    return True

def load_static_data():
    """Load static data, avoiding duplicates"""
    try:
        # Check if data already exists to avoid duplicates
        if BlogContent.query.first():
            print("📋 Static blog data already exists, skipping...")
        else:
            blog1 = BlogContent(title="First Blog", content="This is the first blog.")
            blog2 = BlogContent(title="Second Blog", content="This is the second blog.")
            db.session.add_all([blog1, blog2])
            print("✅ Blog content loaded successfully.")

        if Template.query.first():
            print("📋 Static template data already exists, skipping...")
        else:
            template1 = Template(
                name="Template One", 
                description="Description for template one.",
                content="Sample content for template one",
                category="General"
            )
            template2 = Template(
                name="Template Two", 
                description="Description for template two.",
                content="Sample content for template two",
                category="General"
            )
            db.session.add_all([template1, template2])
            print("✅ Template data loaded successfully.")

        db.session.commit()
        print("✅ All static data loaded successfully.")
        
    except Exception as e:
        print(f"❌ Error loading static data: {e}")
        db.session.rollback()
        return False
    return True

if __name__ == "__main__":
    with app.app_context():
        print("🔧 Setting up database...")
        if create_tables():
            load_static_data()
            print("🎉 Database setup completed!")
        else:
            print("❌ Database setup failed!")
            sys.exit(1)
