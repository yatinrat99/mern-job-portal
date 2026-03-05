# 🚀 Complete Setup Guide - Job Portal MERN Application

## Table of Contents
1. [Prerequisites Installation](#prerequisites-installation)
2. [Project Setup](#project-setup)
3. [Database Setup](#database-setup)
4. [Backend Configuration](#backend-configuration)
5. [Frontend Configuration](#frontend-configuration)
6. [Running the Application](#running-the-application)
7. [Creating Admin User](#creating-admin-user)
8. [Testing the Application](#testing-the-application)
9. [Troubleshooting](#troubleshooting)

---

## 1. Prerequisites Installation

### Install Node.js
1. Download Node.js from https://nodejs.org/ (v16 or higher)
2. Install and verify:
```bash
node --version
npm --version
```

### Install MongoDB
#### Windows:
1. Download MongoDB Community Server from https://www.mongodb.com/try/download/community
2. Run the installer
3. Choose "Complete" installation
4. Install MongoDB as a Service
5. Install MongoDB Compass (GUI tool)

#### macOS:
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux (Ubuntu):
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod
```

### Verify MongoDB Installation
```bash
mongosh
# Should open MongoDB shell
```

---

## 2. Project Setup

### Clone or Download Project
```bash
cd C:\Users\LENOVO
# Project is already at: C:\Users\LENOVO\job-portal-mern
cd job-portal-mern
```

### Project Structure
```
job-portal-mern/
├── server/          # Backend API
├── client/          # React Frontend
└── README.md        # Documentation
```

---

## 3. Database Setup

### Option 1: Local MongoDB (Recommended for Development)

1. **Start MongoDB Service**
   ```bash
   # Windows (if not running as service)
   mongod
   
   # macOS/Linux
   sudo systemctl start mongod
   ```

2. **Create Database** (automatically created on first connection)
   - Database name: `job-portal`
   - MongoDB will create it when the application first connects

3. **Verify Connection**
   ```bash
   mongosh
   show dbs
   use job-portal
   ```

### Option 2: MongoDB Atlas (Cloud Database)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account and cluster
3. Create database user
4. Whitelist IP address (0.0.0.0/0 for development)
5. Get connection string:
   ```
   mongodb+srv://username:password@cluster.mongodb.net/job-portal
   ```
6. Replace `MONGO_URI` in `.env` file

---

## 4. Backend Configuration

### Install Dependencies
```bash
cd server
npm install
```

### Configure Environment Variables

1. **Copy example env file**
   ```bash
   copy .env.example .env    # Windows
   cp .env.example .env      # macOS/Linux
   ```

2. **Edit `.env` file**
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/job-portal
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
   JWT_EXPIRE=7d
   NODE_ENV=development
   
   # Optional: Email Configuration
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_specific_password
   EMAIL_FROM=noreply@jobportal.com
   ```

3. **Important Notes:**
   - Change `JWT_SECRET` to a random string (use password generator)
   - If using Gmail, enable "App Passwords" in Google Account settings
   - For production, use strong secrets and environment-specific values

### Create Required Directories
```bash
# From server directory
mkdir -p uploads/resumes
```

### Test Backend
```bash
npm run dev
```

You should see:
```
Server running in development mode on port 5000
MongoDB Connected: localhost
```

---

## 5. Frontend Configuration

### Install Dependencies
Open new terminal:
```bash
cd client
npm install
```

### Configure API Connection
The `package.json` already has proxy configured:
```json
"proxy": "http://localhost:5000"
```

This allows React to communicate with the backend.

### Test Frontend
```bash
npm start
```

Browser should automatically open: `http://localhost:3000`

---

## 6. Running the Application

### Development Mode (Recommended)

Option A (two terminals):

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

Option B (single command from project root):
```bash
cd ..
npm run dev
```

### Production Mode

**Build Frontend:**
```bash
cd client
npm run build
```

**Run Backend:**
```bash
cd server
npm start
```

---

## 7. Creating Admin User

### Method 1: Using MongoDB Shell

```bash
mongosh
use job-portal

db.users.insertOne({
  name: "Admin User",
  email: "admin@jobportal.com",
  password: "$2a$10$rIb8mYZ8qG7xZyxYq6YvXuV7n3GJHvZqXUJY6gK3D9rVJQXqFxfZC",
  role: "admin",
  isBlocked: false,
  isVerified: true,
  createdAt: new Date(),
  updatedAt: new Date()
})
```

**Default Password:** `admin123` (hashed value provided above)

### Method 2: Register via API then Update Role

1. Register normally through the app or Postman
2. Update role in database:
```bash
mongosh
use job-portal
db.users.updateOne(
  { email: "youremail@example.com" },
  { $set: { role: "admin" } }
)
```

### Method 3: Create Script

Create `server/scripts/createAdmin.js`:
```javascript
import mongoose from 'mongoose';
import User from '../models/User.js';
import dotenv from 'dotenv';

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@jobportal.com',
      password: 'admin123',
      role: 'admin',
    });
    console.log('Admin created:', admin.email);
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
```

Run (from server folder): `npm run seed:admin`
Or (from project root): `npm run seed:admin`

---

## 8. Testing the Application

### Using Postman

1. **Import Collection**
   - Create new collection: "Job Portal API"
   - Add base URL: `http://localhost:5000`

2. **Test Authentication**

   **Register Job Seeker:**
   ```
   POST http://localhost:5000/api/auth/register
   Body (JSON):
   {
     "name": "John Doe",
     "email": "john@example.com",
     "password": "password123",
     "role": "jobseeker",
     "phone": "1234567890"
   }
   ```

   **Register Employer:**
   ```
   POST http://localhost:5000/api/auth/register
   Body (JSON):
   {
     "name": "Jane Smith",
     "email": "jane@example.com",
     "password": "password123",
     "role": "employer",
     "phone": "0987654321",
     "companyName": "Tech Corp"
   }
   ```

   **Login:**
   ```
   POST http://localhost:5000/api/auth/login
   Body (JSON):
   {
     "email": "john@example.com",
     "password": "password123"
   }
   ```

   Save the `token` from response.

3. **Test Protected Routes**
   ```
   GET http://localhost:5000/api/users/profile
   Headers:
   Authorization: Bearer <your_token_here>
   ```

### Using the Web Interface

1. **Register as Job Seeker**
   - Go to http://localhost:3000/register
   - Fill form with job seeker role
   - Login and browse jobs

2. **Register as Employer**
   - Go to http://localhost:3000/register
   - Fill form with employer role
   - Login and post a job

3. **Login as Admin**
   - Go to http://localhost:3000/login
   - Email: admin@jobportal.com
   - Password: admin123
   - Access admin dashboard

---

## 9. Troubleshooting

### MongoDB Connection Issues

**Error:** `MongoServerError: connection refused`
**Solution:**
```bash
# Check if MongoDB is running
mongosh

# Start MongoDB service
# Windows:
net start MongoDB

# macOS:
brew services start mongodb-community

# Linux:
sudo systemctl start mongod
```

### Port Already in Use

**Error:** `Port 5000 is already in use`
**Solution:**
```bash
# Find process using port
# Windows:
netstat -ano | findstr :5000
taskkill /PID <process_id> /F

# macOS/Linux:
lsof -i :5000
kill -9 <PID>

# Or change port in .env file
```

### CORS Errors

**Error:** `CORS policy: No 'Access-Control-Allow-Origin' header`
**Solution:**
- Ensure backend is running on port 5000
- Check `proxy` in client/package.json
- Verify CORS is enabled in server.js

### React Module Not Found

**Error:** `Module not found: Can't resolve './pages/Home'`
**Solution:**
- Check if all page files exist
- Create missing files with basic component structure
```javascript
const Home = () => {
  return <div><h1>Home Page</h1></div>;
};
export default Home;
```

### JWT Token Invalid

**Error:** `JsonWebTokenError: invalid token`
**Solution:**
- Clear localStorage: `localStorage.clear()`
- Login again to get new token
- Check JWT_SECRET matches in .env

### File Upload Errors

**Error:** `MulterError: File too large`
**Solution:**
- Check file size (max 5MB for PDFs)
- Ensure file is PDF format
- Verify uploads/resumes directory exists

### Database Validation Errors

**Error:** `ValidationError: User validation failed`
**Solution:**
- Check required fields are provided
- Ensure email format is valid
- Verify phone number is 10 digits
- Check password is at least 6 characters

---

## 📌 Quick Start Checklist

- [ ] Node.js installed
- [ ] MongoDB installed and running
- [ ] Backend dependencies installed (`cd server && npm install`)
- [ ] Frontend dependencies installed (`cd client && npm install`)
- [ ] `.env` file created in server directory
- [ ] MongoDB connection successful
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Admin user created
- [ ] Test registration works
- [ ] Test login works
- [ ] Test job posting works (employer)
- [ ] Test job application works (job seeker)
- [ ] Test admin dashboard works

---

## 🎯 Next Steps

1. **Customize the Application**
   - Update company name and branding
   - Modify color scheme in CSS files
   - Add your logo

2. **Add Sample Data**
   - Create multiple employer accounts
   - Post various job listings
   - Apply to jobs as different users

3. **Prepare for Presentation**
   - Practice demo flow
   - Prepare viva answers
   - Document any custom features added

4. **Deploy** (Optional)
   - Frontend: Vercel, Netlify
   - Backend: Heroku, Render, Railway
   - Database: MongoDB Atlas

---

## 📞 Support

If you encounter issues:
1. Check this guide's troubleshooting section
2. Review error messages carefully
3. Check MongoDB and Node.js are running
4. Verify all environment variables are set
5. Ensure all dependencies are installed

For MongoDB help: https://docs.mongodb.com/
For React help: https://reactjs.org/docs/
For Express help: https://expressjs.com/

---

**Good luck with your final year project presentation! 🎓**
