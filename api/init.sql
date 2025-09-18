-- MySQL Database initialization script
-- This runs when MySQL container starts for the first time

-- Set timezone
SET time_zone = '+00:00';

-- Set character set and collation for proper UTF-8 support
SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create database with proper character set (if not created by environment variables)
-- CREATE DATABASE IF NOT EXISTS agilopedia_prod CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Additional MySQL-specific configurations
SET sql_mode = 'STRICT_TRANS_TABLES,NO_ZERO_DATE,NO_ZERO_IN_DATE,ERROR_FOR_DIVISION_BY_ZERO';

-- Database and user are created by environment variables
-- This script is for any additional setup needed 