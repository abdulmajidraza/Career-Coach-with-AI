# Career Coach Backend

Express.js API server for the Career Coach interview preparation platform with MongoDB integration.

## Features

- RESTful API for interview kit generation
- OpenAI GPT-4 integration
- MongoDB database for user data
- JWT authentication
- User profiles and progress tracking
- Resume analysis storage

## Setup

### 1. Install MongoDB

**Windows:**
- Download MongoDB Community Server from: https://www.mongodb.com/try/download/community
- Install MongoDB Compass (GUI tool)
- MongoDB will run on default port: 27017

**Or use MongoDB Atlas (Cloud):**
- Sign up at: https://www.mongodb.com/cloud/atlas
- Create a free cluster
- Get connection string

### 2. Install Dependencies

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

Update `.env` with your credentials:
```
OPENAI_API_KEY=your_openai_api_key_here
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/careercoach
JWT_SECRET=your_jwt_secret_key_here
```

### 4. Start MongoDB

**Local MongoDB:**
```bash
# MongoDB should start automatically after installation
# Or manually start:
mongod
```

**MongoDB Compass:**
- Open MongoDB Compass
- Connect to: `mongodb://localhost:27017`
- Database `careercoach` will be created automatically

### 5. Start the Server

```bash
npm run dev
```

Server will start on http://localhost:3001

## Database Structure

### Collections:

**users**
- User authentication and profile data
- Progress tracking (interview readiness, scores)
- Created automatically on first signup

**resumes**
- Uploaded resume data
- ATS analysis results
- Historical resume versions

**interviewsessions**
- Mock interview records
- Practice session data
- Performance tracking

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Career Coach
- `POST /api/career-coach/analyze` - Analyze job description and resume

### Health Check
- `GET /health` - Check API and database status

## MongoDB Connection

The app connects to MongoDB using the connection string in `.env`:

**Local:**
```
MONGODB_URI=mongodb://localhost:27017/careercoach
```

**MongoDB Atlas (Cloud):**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/careercoach
```

## Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- OpenAI API (GPT-4)
- JWT Authentication
- bcryptjs for password hashing

## Port

Default: 3001 (configurable via .env)

## Database Name

`careercoach` - Created automatically on first connection
