#!/bin/bash

# Entrypoint script for Agilopedia API Docker container
set -e

echo "🚀 Starting Agilopedia API..."

# Function to wait for database to be ready
# --- entrypoint.sh (replace wait_for_db) ---
wait_for_db() {
  echo "⏳ Waiting for database to be ready..."

  # DATABASE_URL like: mysql+pymysql://user:pass@host:3306/dbname
  local url="$DATABASE_URL"

  # host:port/db
  local after_at="${url#*@}"          # -> host:port/db
  local hostport="${after_at%%/*}"    # -> host:port
  local DB_HOST="${hostport%%:*}"     # -> host
  local DB_PORT="${hostport##*:}"     # -> port if present
  [ "$DB_PORT" = "$hostport" ] && DB_PORT=3306

  echo "→ Waiting on $DB_HOST:$DB_PORT"
  # Don’t use credentials for readiness; force TCP
  until mysqladmin --protocol=TCP --host="$DB_HOST" --port="$DB_PORT" --connect-timeout=5 --silent ping; do
    echo "Database not ready yet, waiting 5 seconds..."
    sleep 5
  done
  echo "✅ Database is ready!"
}

validate_db_auth() {
  # Extract user & password from DATABASE_URL
  local url="$DATABASE_URL"
  local creds="${url#*//}"           # user:pass@host:port/db
  creds="${creds%%@*}"               # user:pass
  local DB_USER="${creds%%:*}"
  local DB_PASS="${creds#*:}"

  local after_at="${url#*@}"
  local hostport="${after_at%%/*}"
  local DB_HOST="${hostport%%:*}"
  local DB_PORT="${hostport##*:}"
  [ "$DB_PORT" = "$hostport" ] && DB_PORT=3306

  if ! mysql --protocol=TCP -h"$DB_HOST" -P"$DB_PORT" -u"$DB_USER" -p"$DB_PASS" -e "SELECT 1" >/dev/null 2>&1; then
    echo "❌ Cannot authenticate to MySQL with provided credentials (user=$DB_USER host=$DB_HOST port=$DB_PORT)."
    echo "   Check DB password and/or clear old volume (see Fix 3)."
    exit 1
  fi
  echo "🔐 DB auth looks good."
}


# Function to initialize database
init_database() {
    echo "🗄️ Initializing database..."
    
    # Run database setup script
    python setup_db.py
    
    echo "✅ Database initialization completed!"
}

# Function to start the application
start_app() {
    echo "🌟 Starting Flask API with Gunicorn..."
    
    # Start Gunicorn with production settings
    exec gunicorn \
        --bind 0.0.0.0:5000 \
        --workers 3 \
        --timeout 120 \
        --worker-class sync \
        --access-logfile - \
        --error-logfile - \
        --log-level info \
        "run:run"
}

# Main execution flow
main() {
    # Wait for database to be ready
    wait_for_db

    validate_db_auth 
    
    # Initialize database if needed
    init_database
    
    # Start the application
    start_app
}

# Handle different commands
case "${1:-}" in
    "dev")
        echo "🔧 Starting in development mode..."
        python run.py
        ;;
    "bash"|"sh")
        echo "🐚 Starting bash shell..."
        exec /bin/bash
        ;;
    "test")
        echo "🧪 Running tests..."
        python -m pytest
        ;;
    *)
        main
        ;;
esac 