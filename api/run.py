#!/usr/bin/env python3
"""
Main entry point for the Agilopedia API
"""
import os
import sys

# Add the current directory to Python path so we can import the app module
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app.run import run

if __name__ == '__main__':
    run.run(host='0.0.0.0', port=5000, debug=run.config['DEBUG']) 