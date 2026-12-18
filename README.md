# Auto Inventory

A full-stack application for managing cars, dealers, and manufacturers.

## Tech Stack

- Frontend: React, Vite, DaisyUI
- Backend: Laravel 11
- Database: SQLite

## Features

- CRUD operations for cars, dealers, and manufacturers
- Entity relationships
- Live filtering for cars and dealers
- Manufacturer search
- Database seeding with sample data

## Installation

### Backend

Navigate to the backend directory:

```bash
composer install
cp .env.example .env
php artisan key:generate
touch database/auto_inventory.sqlite
php artisan migrate --seed
php artisan serve
```

Run migrations and seed the database:

```bash
php artisan migrate --seed
```

Start the backend server:

```bash
php artisan serve
```

The API will be available at http://localhost:8000.

### Frontend

Open a separate terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

The application will be available at http://localhost:5173.
