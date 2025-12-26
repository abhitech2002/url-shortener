# URL Shortener

Simple Node.js URL shortener with MongoDB persistence and Redis caching.

## Features
- Create short codes for long URLs
- Redirect short codes to original URLs
- Uses MongoDB for storage and Redis for caching

## Prerequisites
- Node.js 14+ or later
- MongoDB (connection URI)
- Redis (connection URI)

## Installation

Clone the repo and install dependencies:

```bash
git clone <repo-url> url-shortener
cd url-shortener
npm install
```

## Environment Variables
Create a `.env` file in the project root with the following (example):

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/url-shortener
REDIS_URL=redis://127.0.0.1:6379
BASE_URL=http://localhost:3000
```

## Run

Start the app:

```bash
npm start
# or for development with nodemon (if configured):
npx nodemon index.js
```

## API

1. Shorten a URL

POST /api/url/shorten

Request JSON body:

```json
{ "longUrl": "https://example.com/very/long/path" }
```

Response (example):

```json
{ "shortUrl": "http://localhost:3000/abc123", "code": "abc123" }
```

2. Redirect

GET /:code

Example: visiting `http://localhost:3000/abc123` will redirect to the original URL.

3. Get URL details

GET /api/url/:code

Response contains the original URL and metadata.

## Project Structure

- index.js - app entry
- config/
  - db.js - MongoDB connection
  - redis.js - Redis connection
- controllers/
  - url.controller.js - request handlers
- models/
  - url.model.js - Mongoose model
- routes/
  - url.routes.js - API routes
- utils/
  - generateCode.js - short code generator
