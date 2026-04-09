# Tools Hub Backend

Laravel backend skeleton for Tools Hub. This backend includes customer management APIs and authentication flow for the admin portal.

## Setup

1. Install dependencies:
   - `composer install`
2. Copy environment file:
   - `cp .env.example .env`
3. Configure database settings in `.env`
4. Generate app key:
   - `php artisan key:generate`
5. Run migrations:
   - `php artisan migrate`

## API endpoints

- `POST /api/auth/login`
- `GET /api/customers`
- `GET /api/customers/{id}`
- `POST /api/customers`
- `PUT /api/customers/{id}`
- `DELETE /api/customers/{id}`

## Notes

- This backend skeleton assumes Sanctum authentication for protected API routes.
- To enable user login, add an admin user record in the `users` table or register through Laravel's default auth scaffolding.
