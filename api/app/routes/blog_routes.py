from flask import Blueprint, request, jsonify
from app.services.blog_service import get_all_blogs, create_blog, update_blog, delete_blog
from app.utils.auth import token_required, get_current_user

blog_bp = Blueprint('blog', __name__)

@blog_bp.route('/blogs', methods=['GET'])
def get_blogs():
    """Public endpoint to get all blogs"""
    blogs = get_all_blogs()
    return jsonify([{'id': blog.id, 'title': blog.title, 'content': blog.content} for blog in blogs])

@blog_bp.route('/blogs', methods=['POST'])
@token_required
def create_blog_route():
    """Protected endpoint to create a blog"""
    try:
        current_user = get_current_user()
        if not current_user:
            return jsonify({'message': 'Authentication required'}), 401
        
        data = request.get_json()
        
        # Validate required fields
        if not data.get('title') or not data.get('content'):
            return jsonify({'message': 'Title and content are required'}), 400
        
        new_blog = create_blog(data)
        return jsonify({
            'message': 'Blog created successfully',
            'blog': {
                'id': new_blog.id,
                'title': new_blog.title,
                'content': new_blog.content
            }
        }), 201
        
    except Exception as e:
        return jsonify({'message': 'Failed to create blog', 'error': str(e)}), 500

@blog_bp.route('/blogs/<int:blog_id>', methods=['PUT'])
@token_required
def update_blog_route(blog_id):
    """Protected endpoint to update a blog"""
    try:
        current_user = get_current_user()
        if not current_user:
            return jsonify({'message': 'Authentication required'}), 401
        
        data = request.get_json()
        updated_blog = update_blog(blog_id, data)
        
        if not updated_blog:
            return jsonify({'message': 'Blog not found'}), 404
        
        return jsonify({
            'message': 'Blog updated successfully',
            'blog': {
                'id': updated_blog.id,
                'title': updated_blog.title,
                'content': updated_blog.content
            }
        }), 200
        
    except Exception as e:
        return jsonify({'message': 'Failed to update blog', 'error': str(e)}), 500

@blog_bp.route('/blogs/<int:blog_id>', methods=['DELETE'])
@token_required
def delete_blog_route(blog_id):
    """Protected endpoint to delete a blog"""
    try:
        current_user = get_current_user()
        if not current_user:
            return jsonify({'message': 'Authentication required'}), 401
        
        success = delete_blog(blog_id)
        
        if not success:
            return jsonify({'message': 'Blog not found'}), 404
        
        return jsonify({'message': 'Blog deleted successfully'}), 200
        
    except Exception as e:
        return jsonify({'message': 'Failed to delete blog', 'error': str(e)}), 500 