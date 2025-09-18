from flask import Blueprint, request, jsonify
from app.models import Template, db
from app.services.template_service import get_all_templates, create_template, update_template, delete_template

template_bp = Blueprint('template', __name__)

@template_bp.route('/templates', methods=['GET'])
def get_templates():
    templates = get_all_templates()
    return jsonify([{'id': template.id, 'name': template.name, 'description': template.description} for template in templates])

@template_bp.route('/templates', methods=['POST'])
def create_template_route():
    data = request.get_json()
    new_template = create_template(data)
    return jsonify({'id': new_template.id}), 201

@template_bp.route('/templates/<int:id>', methods=['PUT'])
def update_template_route(id):
    data = request.get_json()
    template = update_template(id, data)
    return jsonify({'message': 'Template updated'})

@template_bp.route('/templates/<int:id>', methods=['DELETE'])
def delete_template_route(id):
    delete_template(id)
    return jsonify({'message': 'Template deleted'}) 