#!/bin/bash

# Agilopedia API Log Checker Script
# Usage: ./check_logs.sh [option]

echo "🔍 Agilopedia API Log Checker"
echo "=============================="

# Check if Docker Compose is available
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose not found. Please install Docker first."
    exit 1
fi

# Function to check if containers are running
check_containers() {
    echo "📋 Checking container status..."
    docker-compose ps
    echo ""
}

# Function to show recent API logs
show_recent_logs() {
    echo "📄 Recent API logs (last 50 lines):"
    echo "-----------------------------------"
    docker-compose logs --tail=50 api
    echo ""
}

# Function to follow logs in real-time
follow_logs() {
    echo "👁️  Following API logs in real-time (Ctrl+C to stop):"
    echo "---------------------------------------------------"
    docker-compose logs -f api
}

# Function to search for errors
search_errors() {
    echo "🚨 Searching for errors in API logs:"
    echo "-----------------------------------"
    docker-compose logs api | grep -i "error\|failed\|exception\|traceback" | tail -20
    echo ""
}

# Function to search for email issues
search_email_issues() {
    echo "📧 Searching for email-related logs:"
    echo "-----------------------------------"
    docker-compose logs api | grep -i "email\|mail\|smtp\|gmail" | tail -20
    echo ""
}

# Function to search for SMS issues
search_sms_issues() {
    echo "📱 Searching for SMS/Twilio logs:"
    echo "--------------------------------"
    docker-compose logs api | grep -i "sms\|twilio" | tail -20
    echo ""
}

# Function to search for database issues
search_db_issues() {
    echo "🗄️  Searching for database logs:"
    echo "-------------------------------"
    docker-compose logs api | grep -i "database\|mysql\|connection" | tail -20
    echo ""
    echo "🗄️  Database container logs:"
    echo "---------------------------"
    docker-compose logs --tail=20 db
    echo ""
}

# Function to show all service logs
show_all_logs() {
    echo "📊 All services logs (last 30 lines each):"
    echo "==========================================="
    echo ""
    echo "🔧 API Service:"
    docker-compose logs --tail=30 api
    echo ""
    echo "🗄️  Database Service:"
    docker-compose logs --tail=30 db
    echo ""
    echo "🌐 Nginx Service:"
    docker-compose logs --tail=30 nginx 2>/dev/null || echo "Nginx not running"
    echo ""
}

# Function to export logs to file
export_logs() {
    TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
    LOG_FILE="agilopedia_logs_${TIMESTAMP}.txt"
    
    echo "💾 Exporting logs to ${LOG_FILE}..."
    echo "Agilopedia API Logs - $(date)" > ${LOG_FILE}
    echo "===============================" >> ${LOG_FILE}
    echo "" >> ${LOG_FILE}
    
    echo "Container Status:" >> ${LOG_FILE}
    docker-compose ps >> ${LOG_FILE} 2>&1
    echo "" >> ${LOG_FILE}
    
    echo "API Logs:" >> ${LOG_FILE}
    docker-compose logs api >> ${LOG_FILE} 2>&1
    echo "" >> ${LOG_FILE}
    
    echo "Database Logs:" >> ${LOG_FILE}
    docker-compose logs db >> ${LOG_FILE} 2>&1
    echo "" >> ${LOG_FILE}
    
    echo "✅ Logs exported to ${LOG_FILE}"
}

# Main menu
case "${1:-menu}" in
    "status"|"s")
        check_containers
        ;;
    "recent"|"r")
        show_recent_logs
        ;;
    "follow"|"f")
        follow_logs
        ;;
    "errors"|"e")
        search_errors
        ;;
    "email")
        search_email_issues
        ;;
    "sms")
        search_sms_issues
        ;;
    "db"|"database")
        search_db_issues
        ;;
    "all"|"a")
        show_all_logs
        ;;
    "export"|"x")
        export_logs
        ;;
    "help"|"h")
        echo "Usage: $0 [option]"
        echo ""
        echo "Options:"
        echo "  status, s     - Check container status"
        echo "  recent, r     - Show recent API logs (50 lines)"
        echo "  follow, f     - Follow logs in real-time"
        echo "  errors, e     - Search for errors"
        echo "  email         - Search for email-related logs"
        echo "  sms           - Search for SMS/Twilio logs"
        echo "  db, database  - Search for database logs"
        echo "  all, a        - Show all services logs"
        echo "  export, x     - Export all logs to file"
        echo "  help, h       - Show this help"
        echo ""
        echo "Examples:"
        echo "  $0 errors     # Show recent errors"
        echo "  $0 email      # Show email-related logs"
        echo "  $0 follow     # Follow logs in real-time"
        ;;
    "menu"|*)
        echo "Select an option:"
        echo ""
        echo "1. Check container status"
        echo "2. Show recent logs (50 lines)"
        echo "3. Follow logs in real-time"
        echo "4. Search for errors"
        echo "5. Search email issues"
        echo "6. Search SMS issues" 
        echo "7. Search database issues"
        echo "8. Show all services logs"
        echo "9. Export logs to file"
        echo "0. Show help"
        echo ""
        read -p "Enter your choice (1-9, 0 for help): " choice
        
        case $choice in
            1) check_containers ;;
            2) show_recent_logs ;;
            3) follow_logs ;;
            4) search_errors ;;
            5) search_email_issues ;;
            6) search_sms_issues ;;
            7) search_db_issues ;;
            8) show_all_logs ;;
            9) export_logs ;;
            0) $0 help ;;
            *) echo "❌ Invalid choice" ;;
        esac
        ;;
esac 