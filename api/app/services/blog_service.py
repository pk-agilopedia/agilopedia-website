from app.models import BlogContent
from app.models import db 

def get_all_blogs():
    return BlogContent.query.all()

def create_blog(data):
    new_blog = BlogContent(title=data['title'], content=data['content'])
    db.session.add(new_blog)
    db.session.commit()
    return new_blog

def update_blog(id, data):
    blog = BlogContent.query.get_or_404(id)
    blog.title = data['title']
    blog.content = data['content']
    db.session.commit()
    return blog

def delete_blog(id):
    blog = BlogContent.query.get_or_404(id)
    db.session.delete(blog)
    db.session.commit() 