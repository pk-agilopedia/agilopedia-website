from app.models import Template
from app.models import db 

def get_all_templates():
    return Template.query.all()

def create_template(data):
    new_template = Template(name=data['name'], description=data.get('description'))
    db.session.add(new_template)
    db.session.commit()
    return new_template

def update_template(id, data):
    template = Template.query.get_or_404(id)
    template.name = data['name']
    template.description = data.get('description')
    db.session.commit()
    return template

def delete_template(id):
    template = Template.query.get_or_404(id)
    db.session.delete(template)
    db.session.commit() 