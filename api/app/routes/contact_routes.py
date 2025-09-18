from flask import Blueprint, request, jsonify
from app.services.contact_service import process_contact_form, process_sms_contact, process_early_access

contact_bp = Blueprint('contact', __name__)

@contact_bp.route('/contact', methods=['POST'])
def contact_us():
    data = request.get_json()
    result = process_contact_form(data)
    
    # Return appropriate status code based on result
    if result['status'] == 'success':
        return jsonify(result), 200
    else:
        return jsonify(result), 400

@contact_bp.route('/contact/sms', methods=['POST'])
def sms_contact():
    data = request.get_json()
    result = process_sms_contact(data)
    
    # Return appropriate status code based on result
    if result['status'] == 'success':
        return jsonify(result), 200
    else:
        return jsonify(result), 400

@contact_bp.route('/early-access', methods=['POST'])
def early_access_signup():
    """Handle early access/waitlist signup submissions"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({
                'status': 'error',
                'message': 'No data provided'
            }), 400
        
        result = process_early_access(data)
        
        # Return appropriate status code based on result
        if result['status'] == 'success':
            return jsonify(result), 201  # 201 for created
        else:
            return jsonify(result), 400
            
    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': 'Failed to process early access signup'
        }), 500
    

    