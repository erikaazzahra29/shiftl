# Deployment Setup Guide

This guide provides step-by-step instructions for setting up the environment configuration (`.env`) when deploying the **Shiftl** application to a production or staging server.

## Prerequisites

- PHP 8.4+
- MariaDB or MySQL 8.0+
- Node.js & NPM
- Composer

## Step-by-step Setup

### 1. Clone and Install Dependencies
After cloning the repository, install the backend and frontend dependencies:

```bash
composer install --optimize-autoloader --no-dev
npm install
npm run build
```

### 2. Create Environment File
Copy the provided template to create your active environment file:

```bash
cp .env.example .env
```

### 3. Generate Application Key
Generate a secure encryption key for your application:

```bash
php artisan key:generate --force
```

### 4. Configure Essential Variables
Open the `.env` file and update the following critical sections:

#### Application Settings
```ini
APP_NAME=Shiftl
APP_ENV=production
APP_DEBUG=false
APP_URL=https://your-domain.com
```

#### Database Configuration
Update these to match your production database credentials:
```ini
DB_CONNECTION=mariadb
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=shiftl
DB_USERNAME=your_db_user
DB_PASSWORD=your_db_password
```

#### Optimization Drivers
For production, it is recommended to use the `database` or `redis` drivers:
```ini
SESSION_DRIVER=database
CACHE_STORE=database
QUEUE_CONNECTION=database
```

### 5. Run Database Migrations
Run the migrations to set up your database schema:

```bash
php artisan migrate --force
```

### 6. Production Optimization
Run these commands to cache your configuration and routes for better performance:

```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

## Security Reminders
- **Never** commit your actual `.env` file to version control.
- Ensure `APP_DEBUG` is set to `false` in production to prevent leaking sensitive information.
- Use a strong, unique password for your database user.
