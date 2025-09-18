from flask_mail import Message
from flask import current_app
from app.extensions import mail  # Import mail from extensions
from app.models import db, Contact, EarlyAccess
from twilio.rest import Client
import os
import logging
import json

def process_contact_form(data):
    # Extract fields from the contact form data
    full_name = data.get('name')
    email_address = data.get('email')
    company_name = data.get('company')
    phone_number = data.get('phone')
    message_content = data.get('message')
    preferred_contact_time = data.get("preferred_contact_time")
    contact_mode = data.get('contact_mode', 'email')  # Default to email if not specified
    
    try:
        # Save to database first - this should always succeed
        contact = Contact(
            name=full_name,
            email=email_address,
            phone_number=phone_number,
            company=company_name,
            message=message_content,
            preferred_contact_time=preferred_contact_time,
            contact_method=contact_mode
        )
        db.session.add(contact)
        db.session.commit()
        
        # Try to send emails - but don't fail if this doesn't work
        email_sent = False
        email_error = None
        
        try:
            # Create the email message to agilopedia
            admin_msg = Message(
                subject=f"New Contact Form Submission from {full_name}",
                recipients=['contact-us@agilopedia.com'],
                body=f"Name: {full_name}\nEmail: {email_address}\nCompany: {company_name}\nPhone: {phone_number}\nPreferred Contact Time: {preferred_contact_time}\nPreferred Contact Method: {contact_mode.title()}\nMessage: {message_content}"
            )
            
            # Create acknowledgment email to the requestor with contact mode
            contact_method_text = "Phone Call" if contact_mode == "phone call" else "Email"
            user_msg = Message(
                subject="Thank you for contacting Agilopedia",
                recipients=[email_address],
                body=f"Dear {full_name},\n\nThank you for reaching out to us! We have received your message and will get back to you soon.\n\nHere are the details you provided:\nCompany: {company_name}\nPhone number: {phone_number}\nPreferred Contact Method: {contact_method_text}\nYour message: {message_content}\n\nBest regards,\nAgilopedia Team"
            )
            
            # Send both emails
            mail.send(admin_msg)
            mail.send(user_msg)
            email_sent = True
            
        except Exception as e:
            # Log the email error but don't fail the entire request
            email_error = str(e)
            current_app.logger.error(f"Failed to send email: {email_error}")
        
        # Return success even if email failed - contact was saved
        response_data = {
            'status': 'success',
            'message': 'Contact form submitted successfully',
            'contact_saved': True,
            'email_sent': email_sent
        }
        
        if not email_sent and email_error:
            response_data['email_error'] = 'Email notification failed - we will contact you manually'
            response_data['message'] = 'Contact form submitted successfully. Email notifications are temporarily unavailable.'
        
        return response_data
        
    except Exception as e:
        # If database save fails, that's a real error
        current_app.logger.error(f"Failed to save contact to database: {str(e)}")
        db.session.rollback()
        return {
            'status': 'error',
            'message': 'Failed to save contact information. Please try again.'
        }

def process_sms_contact(data):
    # Extract SMS-specific data
    phone_number = data.get('phone_number')
    message_content = data.get('message')
    name = data.get('name')
    company_name = data.get('company', '')
    preferred_contact_time = data.get('preferred_contact_time', '')
    contact_mode = data.get('contact_mode', 'phone call')  # Default to phone call for SMS
    
    try:
        # Save to database
        contact = Contact(
            name=name,
            phone_number=phone_number,
            company=company_name,
            message=message_content,
            preferred_contact_time=preferred_contact_time,
            contact_method=contact_mode
        )
        db.session.add(contact)
        db.session.commit()
        
        # Try to send SMS but handle missing credentials gracefully
        sms_sent = False
        sms_error = None

        # Get Twilio credentials from Flask config
        account_sid = current_app.config.get('TWILIO_ACCOUNT_SID')
        auth_token = current_app.config.get('TWILIO_AUTH_TOKEN')
        twilio_phone_number = current_app.config.get('TWILIO_PHONE_NUMBER')

        if not all([account_sid, auth_token, twilio_phone_number]):
            sms_error = 'Twilio credentials not configured properly'
            current_app.logger.warning(f"SMS sending failed: {sms_error}")
        else:
            try:
                client = Client(account_sid, auth_token)

                # Send SMS message
                message = client.messages.create(
                    body=f"Hello {name},\n\nThank you for contacting Agilopedia!\n\nYour message: {message_content}\n\nWe will get back to you soon.\n\nBest regards,\nAgilopedia Team",
                    from_=twilio_phone_number,
                    to=phone_number
                )
                sms_sent = True

            except Exception as e:
                sms_error = str(e)
                current_app.logger.error(f"Failed to send SMS: {sms_error}")

        # Return success even if SMS failed - contact was saved
        response_data = {
            'status': 'success',
            'message': 'Contact saved successfully',
            'contact_saved': True,
            'sms_sent': sms_sent
        }

        if sms_sent:
            response_data['message'] = f'SMS sent successfully to {phone_number}'
            response_data['data'] = {
                'phone_number': phone_number,
                'name': name,
                'message': message_content,
                'twilio_message_sid': message.sid if 'message' in locals() else None
            }
        else:
            response_data['sms_error'] = sms_error or 'SMS service temporarily unavailable'
            response_data['message'] = 'Contact saved successfully. SMS notifications are temporarily unavailable.'

        return response_data
        
    except Exception as e:
        # If database save fails, that's a real error
        current_app.logger.error(f"Failed to save SMS contact to database: {str(e)}")
        db.session.rollback()
        return {
            'status': 'error',
            'message': 'Failed to save contact information. Please try again.'
        } 

def calculate_priority_score(data):
    """Calculate priority score based on user profile"""
    score = 0
    
    # Role-based scoring
    role_scores = {
        'CTO/VP Engineering': 10,
        'Engineering Manager': 8,
        'Product Manager': 7,
        'Project Manager': 6,
        'Delivery Manager': 6,
        'Scrum Master': 5,
        'Other': 3
    }
    score += role_scores.get(data.get('role', ''), 0)
    
    # Team size scoring
    team_size_scores = {
        '100+': 10,
        '51-100': 8,
        '16-50': 6,
        '6-15': 4,
        '1-5': 2
    }
    score += team_size_scores.get(data.get('teamSize', ''), 0)
    
    # Timeframe urgency scoring
    timeframe_scores = {
        'Immediately': 10,
        '1-3 months': 7,
        '3-6 months': 4,
        '6+ months': 1
    }
    score += timeframe_scores.get(data.get('timeframe', ''), 0)
    
    # Beta testing and feedback willingness
    if data.get('betaTesting'):
        score += 5
    if data.get('feedback'):
        score += 3
    
    return score

def process_early_access(data):
    """Process early access/waitlist signup"""
    try:
        # Extract and validate required fields
        full_name = data.get('fullName')
        email = data.get('email')
        company = data.get('company')
        role = data.get('role')
        selected_tool = data.get('selectedTool')
        team_size = data.get('teamSize')
        timeframe = data.get('timeframe')

        # Extract additional optional fields
        current_tools = data.get('currentTools', [])  # Array of tools
        primary_challenge = data.get('primaryChallenge', '')
        notification_preference = data.get('notificationPreference', 'email')
        beta_testing = data.get('betaTesting', False)  # Boolean
        feedback_sessions = data.get('feedback', False)  # Boolean
        
        if not all([full_name, email, company, role, selected_tool, team_size, timeframe]):
            return {
                'status': 'error',
                'message': 'Missing required fields'
            }
        
        # Check if user already exists
        existing_user = EarlyAccess.query.filter_by(email=email).first()
        if existing_user:
            return {
                'status': 'error',
                'message': 'You have already signed up for early access with this email'
            }
        
        # Calculate priority score
        priority_score = calculate_priority_score(data)
        
        # Save to database
        early_access = EarlyAccess(
            full_name=full_name,
            email=email,
            company=company,
            role=role,
            selected_tool=selected_tool,
            team_size=team_size,
            current_tools=json.dumps(data.get('currentTools', [])),
            primary_challenge=data.get('primaryChallenge', ''),
            timeframe=timeframe,
            notification_preference=data.get('notificationPreference', 'email'),
            beta_testing=data.get('betaTesting', False),
            feedback=data.get('feedback', False),
            priority_score=priority_score
        )
        
        db.session.add(early_access)
        db.session.commit()
        
        # Try to send confirmation emails
        email_sent = False
        email_error = None
        
        try:
            # Admin notification email
            current_tools_text = ', '.join(current_tools) if current_tools else 'None specified'
            primary_challenge_text = primary_challenge if primary_challenge else 'None provided'
            beta_testing_text = 'Yes' if beta_testing else 'No'
            feedback_sessions_text = 'Yes' if feedback_sessions else 'No'
            
            admin_msg = Message(
                subject=f"New Early Access Signup: {full_name} ({company})",
                recipients=['contact-us@agilopedia.com'],
                body=f"""New Early Access Signup Details:

Name: {full_name}
Email: {email}
Company: {company}
Role: {role}
Selected Tool: {selected_tool}
Team Size: {team_size}
Timeframe: {timeframe}
Priority Score: {priority_score}

Additional Information:
Current Tools: {current_tools_text}
Primary Challenge: {primary_challenge_text}

User Preferences:
- Notification Preference: {notification_preference}
- Beta Testing Interest: {beta_testing_text}
- Feedback Sessions Interest: {feedback_sessions_text}

This signup was automatically prioritized with a score of {priority_score}.
"""
            )
            
            # User confirmation email
            beta_line = "✅ You'll be invited to our beta testing program\n" if beta_testing else ""
            feedback_line = "✅ You'll be contacted for product feedback sessions\n" if feedback_sessions else ""
            current_tools_line = f"- Current Tools: {current_tools_text}\n" if current_tools else ""
            challenge_line = f"- Primary Challenge: {primary_challenge_text}\n" if primary_challenge else ""
            
            user_msg = Message(
                subject="Welcome to Agilopedia Early Access! 🚀",
                recipients=[email],
                body=f"""Dear {full_name},

Welcome to the future of AI-powered project management! 

Thank you for joining our early access program for {selected_tool}. You're now part of an exclusive group that will shape the future of project automation.

What happens next:
✅ You're on our priority waitlist
✅ You'll receive updates about our development progress
✅ You'll get early access when we launch
{beta_line}{feedback_line}
Your signup details:
- Company: {company}
- Role: {role}
- Team Size: {team_size}
- Expected Timeline: {timeframe}
- Selected Tool: {selected_tool}
- Notification Preference: {notification_preference}
{current_tools_line}{challenge_line}
We're working hard to revolutionize project management with AI. Based on your profile, you'll be among the first to experience these powerful automation tools.

Questions? Simply reply to this email or contact us at contact-us@agilopedia.com

Best regards,
The Agilopedia Team

P.S. Keep an eye on your inbox - exciting updates are coming soon!
"""
            )
            
            # Send both emails
            mail.send(admin_msg)
            mail.send(user_msg)
            email_sent = True
            
        except Exception as e:
            email_error = str(e)
            current_app.logger.error(f"Failed to send early access emails: {email_error}")
        
        # Return success with additional info
        response_data = {
            'status': 'success',
            'message': 'Successfully joined the early access waitlist!',
            'data': {
                'priority_score': priority_score,
                'estimated_position': 'high' if priority_score >= 20 else 'medium' if priority_score >= 10 else 'standard',
                'selected_tool': selected_tool,
                'email_sent': email_sent
            }
        }
        
        if not email_sent and email_error:
            response_data['email_error'] = 'Confirmation email failed - but you are successfully registered'
        
        return response_data
        
    except Exception as e:
        current_app.logger.error(f"Failed to process early access signup: {str(e)}")
        db.session.rollback()
        return {
            'status': 'error',
            'message': 'Failed to process your signup. Please try again.'
        } 