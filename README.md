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
- **Framework**: Express 5.2.1
- **Database**: MongoDB with Mongoose 9.3.3
- **Authentication**: JWT (JSON Web Tokens)
- **Utilities**: 
  - bcryptjs - Password hashing
  - CORS - Cross-origin resource sharing
  - dotenv - Environment variables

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
   - Copy `.env.example` to `.env` (if it exists) or create `.env`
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

### Environment Variables Required

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/shaadihaat` |
| `JWT_SECRET` | Secret key for JWT signing | `your_secret_key` |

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

## Database Schema

### User
- Email (unique)
- Password (hashed)
- Name
- Role (customer/vendor)
- Phone

### Vendor
- Name
- Category
- Description
- Price
- Rating
- Location
- Images (array of URLs)
- Owner (reference to User)
- Packages

### Booking
- Vendor
- Customer
- Date
- Location
- Status
- Amount

## Authentication Flow

1. User registers with email/password (role: customer or vendor)
2. Password is hashed using bcryptjs
3. Login returns JWT token valid for 7 days
4. Token is included in Authorization header for protected routes
5. `auth.js` middleware verifies token on each request

## Development Tips

- All API responses follow standard format with status codes
- Error messages are descriptive and include error codes
- Database is automatically initialized on first seed
- CORS is enabled for frontend communication on port 5173

## Database Connection

The backend requires MongoDB:

**Local MongoDB**:
```env
MONGODB_URI=mongodb://localhost:27017/shaadihaat
```

**MongoDB Atlas** (Cloud):
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/shaadihaat
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Server won't start | Check PORT is not in use, MONGODB_URI is valid |
| MongoDB connection error | Verify MongoDB is running and connection string is correct |
| JWT_SECRET error | Ensure JWT_SECRET is set in .env file |
| CORS errors | Frontend should be on `http://localhost:5173` |

## License

ISC
