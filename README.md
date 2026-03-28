# Frontend repository link:
https://github.com/Toufeeqmir/Frontend

# Shaadihaat Backend

AI-powered wedding vendor booking platform backend API built with Node.js, Express, and MongoDB.

## Overview

The backend provides RESTful APIs for:
- **Authentication** - User registration, login, JWT token management
- **Vendor Management** - Browse, filter, and manage wedding vendors by category
- **Bookings** - Create and manage wedding service bookings
- **AI Recommendations** - Smart matching of vendors based on budget and preferences

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express 
- **Database**: MongoDB 
- **Authentication**: JWT 

## Project Structure

```
backend/
├── controllers/          # Request handlers
│   ├── authController.js
│   ├── bookingController.js
│   ├── budgetController.js
│   ├── smartMatchController.js
│   └── vendorController.js
├── middleware/          # Custom middleware
│   └── auth.js         # JWT authentication middleware
├── models/             # MongoDB schemas
│   ├── index.js
│   ├── User.js
│   ├── Booking.js
│   └── Vendor.js
├── routes/             # API endpoints
│   ├── authRoutes.js
│   ├── vendorRoutes.js
│   ├── bookingRoutes.js
│   ├── budgetRoutes.js
│   ├── smartMatchRoutes.js
│   └── aiRoutes.js
├── seed.js            # Database initialization script
├── server.js          # Express app & server setup
├── package.json
└── .env.example       # Environment variables template
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas connection string)
- npm or yarn

### Steps

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   - Copy `.env.example` to `.env`
   - Add the following variables:
     ```env
     PORT=5000
     MONGODB_URI=mongodb://localhost:27017/shaadihaat
     JWT_SECRET=your_jwt_secret_key_here
     ```

4. **Seed the database** (optional, for initial data)
   ```bash
   node seed.js
   ```

## Running the Server

### Development Mode
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Login and get JWT token
- `GET /profile` - Get current user profile (requires auth)

### Vendors (`/api/vendors`)
- `GET /` - Get all vendors (supports filtering by category)
- `GET /:id` - Get vendor details
- `POST /` - Create new vendor service (vendor role required)
- `PUT /:id` - Update vendor (vendor role required)
- `DELETE /:id` - Delete vendor (vendor role required)

### Bookings (`/api/booking`)
- `POST /` - Create new booking
- `GET /` - Get user bookings
- `GET /:id` - Get booking details
- `PUT /:id` - Update booking status

### AI Smart Match (`/api/ai`)
- `POST /smart-match` - Get AI vendor recommendations based on budget

## License

ISC
