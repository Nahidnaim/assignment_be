# HttpBin Ping Service

A Node.js backend service that pings httpbin.org/anything every 5 minutes with random JSON payload data, stores responses in MongoDB, and broadcasts real-time updates to connected clients via Socket.io.

## Features

- ✅ Automated pinging of httpbin.org every 5 minutes
- ✅ Random JSON payload generation using Faker
- ✅ MongoDB storage with structured schemas
- ✅ Real-time data broadcasting via Socket.io
- ✅ REST API for historical data with pagination
- ✅ Comprehensive logging with Winston
- ✅ Centralized error handling
- ✅ Rate limiting and security middleware
- ✅ Clean folder architecture

## Tech Stack

- **Backend:** Node.js, Express
- **Database:** MongoDB, Mongoose
- **Real-time:** Socket.io
- **Scheduler:** node-cron
- **Logging:** Winston
- **Fake Data:** Faker.js
- **Security:** Helmet, CORS, Rate Limiting
- **Utilities:** Compression, Axios

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

## Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Nahidnaim/homework_be.git
   cd homework_be
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment setup:**
   Create a `.env` file in the root directory with the following variables:
   ```env
   # Server Configuration
   PORT=3000
   NODE_ENV=development

   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/httpbin-ping-service

   # API Configuration
   HTTPBIN_URL=https://httpbin.org/anything
   PING_INTERVAL=300000

   # Logging
   LOG_LEVEL=info
   ```

## Usage

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on the specified port (default: 3000) and begin the automated pinging process.

## API Endpoints

### Health Check
- **GET** `/health` - Check service status
  ```json
  {
    "status": "healthy",
    "timestamp": "2025-10-08T10:00:00.000Z",
    "uptime": 3600,
    "database": "connected"
  }
  ```

### Data Endpoints
- **GET** `/api/data` - Retrieve paginated ping responses
  - Query parameters:
    - `page` (number): Page number (default: 1)
    - `limit` (number): Items per page (default: 10, max: 100)
    - `sortBy` (string): Sort field (default: 'timestamp')
    - `sortOrder` (string): 'asc' or 'desc' (default: 'desc')

  Example response:
  ```json
  {
    "data": [...],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "totalItems": 50,
      "hasNext": true,
      "hasPrev": false
    }
  }
  ```

## Real-time Updates

Connect to the Socket.io endpoint to receive real-time ping updates:

```javascript
const socket = io('http://localhost:3000');

socket.on('ping-response', (data) => {
  console.log('New ping response:', data);
});

socket.on('error', (error) => {
  console.error('Socket error:', error);
});
```

## Project Structure

```
├── server.js              # Main server entry point
├── src/
│   ├── app.js             # Express app configuration
│   ├── config/            # Configuration files
│   │   ├── cors.js        # CORS configuration
│   │   ├── database.js    # MongoDB connection
│   │   ├── envValidator.js# Environment validation
│   │   └── socket.js      # Socket.io configuration
│   ├── middleware/        # Custom middleware
│   │   ├── errorHandler.js# Global error handling
│   │   └── rateLimiter.js # Rate limiting middleware
│   ├── models/            # Mongoose schemas
│   │   ├── Product.js     # Product model
│   │   ├── Response.js    # HTTP response model
│   │   └── User.js        # User model
│   ├── routes/            # Express routes
│   │   ├── data.js        # Data API routes
│   │   └── health.js      # Health check routes
│   ├── services/          # Business logic
│   │   ├── cleanupService.js # Data cleanup service
│   │   ├── pingService.js    # HTTP ping service
│   │   └── scheduler.js      # Cron job scheduler
│   └── utils/             # Utility functions
│       ├── logger.js      # Winston logger configuration
│       └── payloadGenerator.js # Faker payload generation
```

## Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `PORT` | Server port | 3000 | No |
| `NODE_ENV` | Environment mode | development | No |
| `MONGODB_URI` | MongoDB connection string | - | Yes |
| `HTTPBIN_URL` | Target URL for pinging | https://httpbin.org/anything | No |
| `PING_INTERVAL` | Ping interval in milliseconds | 300000 (5 min) | No |
| `LOG_LEVEL` | Logging level | info | No |

## Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon

## Logging

The application uses Winston for comprehensive logging:
- **Console transport** for development
- **File transport** for production logs
- **Error logs** stored separately
- **Structured JSON format** for production

## Error Handling

- **Global error handler** catches all unhandled errors
- **Async error wrapper** for route handlers
- **Validation errors** with meaningful messages
- **Database connection errors** with retry logic

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions, please open an issue in the GitHub repository.

---

**Note:** This is a homework/learning project demonstrating backend development concepts including scheduled tasks, real-time communication, and data persistence.
