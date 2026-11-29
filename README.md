# EventHive

- A simple Event Booking REST AP built with Node.js, Express.js, TypeSctipt, and PostgreSQL.

## Technologies

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- JWT Authentication

## Features

- User registration and login
- JWT authentication
- Role-based access(Attendee and Organizer)
- Create and manage events
- Check ticket availability
- View personal bookings
- Cancel own bookings
- Prevent unauthorized booking cancellation
- Global response handiln
- optimized code

## Endpoint

- ### Authentication
/api/v1/auth/signup - post
/api/v1/auth/login  - post

- ### Event

/api/v1//events  - post
/api/v1//events/:id - get
/api/v1//events  - post
/api/v1//events/:id  - delete

- ### Bookings

/api/v1/bookings - post
/api/v1/bookings  - get
/api/v1/bookings/:id/cancel  patch