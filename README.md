# Job Portal Web Application

## 📋 Final Year Project - MERN Stack

A complete, production-ready job portal application with role-based access control for Job Seekers, Employers, and Admins.

---

## 🚀 Tech Stack

### Frontend

- **React.js** 18.2.0
- **React Router DOM** 6.20.0
- **Axios** for API calls
- **CSS3** for styling

### Backend

- **Node.js** & **Express.js** 4.18.2
- **MongoDB** with **Mongoose** 8.0.3
- **JWT** for authentication
- **Bcrypt.js** for password hashing
- **Multer** for file uploads
- **CORS** enabled

### Tools

- **VS Code** - Development
- **Postman** - API Testing
- **MongoDB Compass** - Database Management
- **Git** - Version Control

---

## 📁 Project Structure

```
job-portal-mern/
│
├── server/                      # Backend
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # Register, Login
│   │   ├── userController.js   # Profile management
│   │   ├── jobController.js    # Job CRUD operations
│   │   ├── applicationController.js  # Job applications
│   │   └── adminController.js  # Admin operations
│   ├── middleware/
│   │   ├── auth.js             # JWT authentication & authorization
│   │   ├── errorHandler.js     # Global error handling
│   │   └── upload.js           # Multer configuration
│   ├── models/
│   │   ├── User.js             # User schema
│   │   ├── Job.js              # Job schema
│   │   └── Application.js      # Application schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── jobRoutes.js
│   │   ├── applicationRoutes.js
│   │   └── adminRoutes.js
│   ├── uploads/
│   │   └── resumes/            # Uploaded resume files
│   ├── utils/
│   │   └── jwt.js              # JWT utility functions
│   ├── .env                     # Environment variables
│   ├── .env.example
│   ├── package.json
│   └── server.js               # Main entry point
│
└── client/                      # Frontend
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── Navbar.css
    │   │   └── ProtectedRoute.js
    │   ├── context/
    │   │   └── AuthContext.js  # Global auth state
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── Register.js
    │   │   ├── Login.js
    │   │   ├── Jobs.js
    │   │   ├── JobDetails.js
    │   │   ├── Profile.js
    │   │   ├── MyApplications.js
    │   │   ├── EmployerDashboard.js
    │   │   ├── PostJob.js
    │   │   ├── AdminDashboard.js
    │   │   ├── Unauthorized.js
    │   │   └── NotFound.js
    │   ├── App.js              # Main app with routing
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    ├── package.json
    └── README.md
```

---

## 🔧 Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- MongoDB installed and running
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd job-portal-mern
```

### 2. Backend Setup

```bash
cd server
npm install
```

Or (recommended) install everything from the project root:

```bash
cd ..
npm install
```

Create `.env` file in server directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/job-portal
JWT_SECRET=your_secret_key_here_change_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

Start the backend:

```bash
npm run dev   # Development mode with nodemon
# OR
npm start     # Production mode
```

Server will run on: `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal:

```bash
cd client
npm install
npm start
```

Or run both client + server together from the root:

```bash
cd ..
npm run dev
```

React app will run on: `http://localhost:3000`

---

## 📊 Database Schema (ER Diagram)

### **User Model**

```
User {
  _id: ObjectId
  name: String (required)
  email: String (unique, required)
  password: String (hashed, required)
  role: String (enum: jobseeker, employer, admin)
  phone: String

  // Job Seeker fields
  skills: [String]
  experience: Number
  education: String
  resume: String (file path)
  bio: String
  location: String
  expectedSalary: Number

  // Employer fields
  companyName: String
  companyDescription: String
  companyWebsite: String
  companySize: String

  isBlocked: Boolean
  isVerified: Boolean
  timestamps: true
}
```

### **Job Model**

```
Job {
  _id: ObjectId
  title: String (required)
  description: String (required)
  requirements: String (required)
  responsibilities: String
  skills: [String]
  category: String (enum)
  jobType: String (Full-time, Part-time, etc.)
  experienceLevel: String
  salary: {
    min: Number
    max: Number
    currency: String
  }
  location: String (required)
  remote: Boolean
  companyName: String (required)
  numberOfOpenings: Number
  applicationDeadline: Date
  postedBy: ObjectId (ref: User)
  status: String (active, closed, pending, rejected)
  isApproved: Boolean
  applicationsCount: Number
  timestamps: true
}
```

### **Application Model**

```
Application {
  _id: ObjectId
  job: ObjectId (ref: Job)
  applicant: ObjectId (ref: User)
  employer: ObjectId (ref: User)
  coverLetter: String
  resume: String (required)
  status: String (pending, reviewing, shortlisted, rejected, accepted)
  appliedAt: Date
  reviewedAt: Date
  notes: String
  timestamps: true
}
```

**Relationships:**

- User (1) → (M) Jobs (posted by employer)
- User (1) → (M) Applications (job seeker)
- Job (1) → (M) Applications
- Application references both Job and User

---

## 🎯 Features

### 1. **Authentication & Authorization**

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control (Job Seeker, Employer, Admin)
- Protected routes

### 2. **Job Seeker Module**

- User registration and login
- Profile creation and editing
- Resume upload (PDF only, max 5MB)
- Search jobs by:
  - Keywords
  - Location
  - Skills
  - Salary range
  - Job type
  - Category
- Apply for jobs with cover letter
- Track application status
- View application history

### 3. **Employer Module**

- Employer registration with company details
- Post new job listings
- Edit and delete own job postings
- View all applicants for each job
- Filter applications by status
- Update application status (pending, shortlisted, rejected, accepted)
- Dashboard with job statistics
- Manage multiple job postings

### 4. **Admin Module**

- Admin dashboard with analytics
- View all users (Job Seekers & Employers)
- Block/Unblock users
- Delete users
- Approve/Reject job postings
- Delete any job posting
- View platform statistics:
  - Total users by role
  - Total active jobs
  - Total applications
  - Pending approvals
- Recent activity tracking

### 5. **Additional Features**

- Pagination for listings
- Advanced search and filters
- Responsive design
- Error handling & validation
- File upload with type/size validation
- Duplicate application prevention
- Email notifications (optional)

---

## 🔐 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint    | Access  | Description       |
| ------ | ----------- | ------- | ----------------- |
| POST   | `/register` | Public  | Register new user |
| POST   | `/login`    | Public  | Login user        |
| GET    | `/me`       | Private | Get current user  |

### User Routes (`/api/users`)

| Method | Endpoint         | Access               | Description      |
| ------ | ---------------- | -------------------- | ---------------- |
| GET    | `/profile`       | Private              | Get user profile |
| PUT    | `/profile`       | Private              | Update profile   |
| POST   | `/upload-resume` | Private (Job Seeker) | Upload resume    |
| GET    | `/:id`           | Private              | Get user by ID   |

### Job Routes (`/api/jobs`)

| Method | Endpoint            | Access             | Description                 |
| ------ | ------------------- | ------------------ | --------------------------- |
| GET    | `/`                 | Public             | Get all jobs (with filters) |
| GET    | `/:id`              | Public             | Get job by ID               |
| POST   | `/`                 | Private (Employer) | Create new job              |
| PUT    | `/:id`              | Private (Employer) | Update job                  |
| DELETE | `/:id`              | Private (Employer) | Delete job                  |
| GET    | `/employer/my-jobs` | Private (Employer) | Get employer's jobs         |

### Application Routes (`/api/applications`)

| Method | Endpoint           | Access               | Description               |
| ------ | ------------------ | -------------------- | ------------------------- |
| POST   | `/`                | Private (Job Seeker) | Apply for job             |
| GET    | `/my-applications` | Private (Job Seeker) | Get user's applications   |
| GET    | `/job/:jobId`      | Private (Employer)   | Get job applications      |
| GET    | `/employer/all`    | Private (Employer)   | Get all applications      |
| PUT    | `/:id/status`      | Private (Employer)   | Update application status |
| DELETE | `/:id`             | Private (Job Seeker) | Delete application        |
| GET    | `/:id`             | Private              | Get application by ID     |

### Admin Routes (`/api/admin`)

| Method | Endpoint            | Access          | Description             |
| ------ | ------------------- | --------------- | ----------------------- |
| GET    | `/analytics`        | Private (Admin) | Get dashboard analytics |
| GET    | `/users`            | Private (Admin) | Get all users           |
| PUT    | `/users/:id/block`  | Private (Admin) | Block/Unblock user      |
| DELETE | `/users/:id`        | Private (Admin) | Delete user             |
| GET    | `/jobs`             | Private (Admin) | Get all jobs            |
| PUT    | `/jobs/:id/approve` | Private (Admin) | Approve/Reject job      |
| DELETE | `/jobs/:id`         | Private (Admin) | Delete job              |

---

## 🧪 Testing with Postman

### 1. Register a User

```
POST http://localhost:5000/api/auth/register
Body (JSON):
{
  "name": "test",
  "email": "test@gmail.com",
  "password": "test",
  "role": "jobseeker",
  "phone": "1234567890"
}
```

### 2. Login

```
POST http://localhost:5000/api/auth/login
Body (JSON):
{
  "email": "john@example.com",
  "password": "password123"
}

Response: { token: "jwt_token_here", user: {...} }
```

### 3. Access Protected Route

```
GET http://localhost:5000/api/users/profile
Headers:
Authorization: Bearer <your_jwt_token>
```

---

## 🎨 Module Descriptions

### 1. **Authentication Module**

Handles user registration, login, and session management using JWT tokens. Passwords are hashed using bcrypt before storage.

### 2. **User Management Module**

Manages user profiles, allows updates to personal information, skills, experience, and resume uploads.

### 3. **Job Management Module**

Employers can create, read, update, and delete job postings. Includes advanced filtering and search capabilities.

### 4. **Application Module**

Job seekers can apply for jobs. Employers can review applications and update their status through the application lifecycle.

### 5. **Admin Module**

Provides administrative oversight including user management, job approval workflows, and platform analytics.

### 6. **File Upload Module**

Secure file upload system using Multer, restricted to PDF files with size validation.

---

## ✅ Advantages

1. **Scalability**: Modular architecture allows easy feature additions
2. **Security**: JWT authentication, password hashing, role-based access
3. **User Experience**: Intuitive interfaces for all user types
4. **Performance**: Efficient MongoDB queries with indexing
5. **Maintainability**: Clear separation of concerns (MVC pattern)
6. **Real-world Application**: Solves actual recruitment challenges
7. **Modern Stack**: Uses industry-standard technologies
8. **API-first Design**: Backend can serve multiple frontends

## ⚠️ Disadvantages

1. **Single Database**: No data redundancy (can implement replication)
2. **No Real-time Features**: WebSockets not implemented
3. **Basic Email**: Email notifications are optional/basic
4. **File Storage**: Local file storage (could use cloud storage)
5. **No Payment Integration**: Doesn't handle premium listings
6. **Limited Analytics**: Basic analytics (could add more insights)
7. **No Chat Feature**: No direct employer-candidate messaging

---

## 🎓 Viva Questions & Answers

### Q1: What is JWT and how does it work?

**A:** JWT (JSON Web Token) is a compact, URL-safe token for securely transmitting information between parties. It contains three parts: Header, Payload, and Signature. When a user logs in, the server generates a JWT containing user info (without password), signs it with a secret key, and sends it to the client. The client stores it and sends it with each request. The server verifies the signature to authenticate requests.

### Q2: Why did you choose MongoDB over SQL databases?

**A:** MongoDB is chosen for its:

- Flexible schema (JSON-like documents)
- Easy to scale horizontally
- Fast read/write operations
- Natural fit with JavaScript (MERN stack)
- Ability to handle nested data structures
- Good for rapid development and changing requirements

### Q3: Explain the role-based authorization in your project.

**A:** The application has three roles: jobseeker, employer, and admin. Authorization is implemented using middleware that checks the user's role from the JWT token. Routes are protected based on allowed roles. For example, only employers can post jobs, only job seekers can apply, and only admins can approve jobs.

### Q4: How do you prevent duplicate job applications?

**A:** The Application model has a compound unique index on `job` and `applicant` fields. This prevents the same user from applying to the same job multiple times. Additionally, backend validation checks for existing applications before creating new ones.

### Q5: How is password security maintained?

**A:** Passwords are hashed using bcrypt with a salt round of 10 before storing in the database. The password field is marked with `select: false` in the schema, preventing it from being returned in queries. During login, bcrypt's compare method verifies the entered password against the hashed password.

### Q6: What is the purpose of middleware in Express?

**A:** Middleware are functions that execute during the request-response cycle. In this project:

- `auth.js`: Verifies JWT tokens and adds user info to request
- `errorHandler.js`: Catches and formats errors
- `upload.js`: Handles file uploads with validation
- They help keep code modular and reusable.

### Q7: How does file upload work with Multer?

**A:** Multer is a middleware for handling `multipart/form-data` (file uploads). Configuration includes:

- Storage: Defines where and how files are saved
- File filter: Restricts to PDF files only
- Size limit: 5MB maximum
- Files are saved to `uploads/resumes/` with unique names

### Q8: Explain the difference between Authentication and Authorization.

**A:**

- **Authentication**: Verifying who the user is (login with credentials)
- **Authorization**: Verifying what the user can access (checking roles/permissions)
  In the project, JWT handles authentication, while role-checking middleware handles authorization.

### Q9: What is CORS and why is it needed?

**A:** CORS (Cross-Origin Resource Sharing) is a security feature that restricts web pages from making requests to a different domain. Since our frontend (port 3000) and backend (port 5000) run on different ports, CORS is enabled to allow the frontend to communicate with the backend.

### Q10: How would you scale this application?

**A:**

- Use cloud storage (AWS S3) for files instead of local storage
- Implement caching (Redis) for frequently accessed data
- Use load balancers for multiple server instances
- Implement database replication and sharding
- Add CDN for static assets
- Implement microservices architecture for large-scale

### Q11: What is the MVC pattern?

**A:** MVC (Model-View-Controller) separates application into three components:

- **Model**: Data structure and database (Mongoose models)
- **View**: User interface (React components)
- **Controller**: Business logic (Controller functions)
  This separation makes code organized, testable, and maintainable.

### Q12: How do you handle errors in the application?

**A:** Error handling includes:

- Try-catch blocks in async functions
- Custom error handler middleware
- Validation at both frontend and backend
- Meaningful error messages
- HTTP status codes (400, 401, 403, 404, 500)
- Mongoose validation errors are caught and formatted

---

## 🔮 Future Enhancements

1. **Email Notifications**: Implement nodemailer for application updates
2. **Chat System**: Add real-time messaging between employers and candidates
3. **Video Interviews**: Integrate video call functionality
4. **AI Resume Parser**: Auto-extract skills from resumes
5. **Job Recommendations**: ML-based job suggestions
6. **Payment Gateway**: Premium job postings
7. **Social Login**: Google, LinkedIn OAuth
8. **Mobile App**: React Native version
9. **Advanced Analytics**: Dashboard with charts
10. **Resume Builder**: In-app resume creation tool

---

## 📝 Conclusion

This Job Portal application demonstrates a complete, production-ready system built with the MERN stack. It successfully implements role-based access control, file uploads, authentication, and comprehensive CRUD operations. The project showcases modern web development practices including RESTful API design, JWT authentication, and responsive UI development.

The application solves real-world problems in the recruitment industry by connecting job seekers with employers efficiently while providing administrative oversight. The modular architecture ensures scalability and maintainability for future enhancements.

---

## 👨‍💻 Developer

**Project Type**: Final Year Project  
**Technology Stack**: MERN (MongoDB, Express.js, React.js, Node.js)  
**Development Period**: 2024

---

## 📄 License

This project is created for educational purposes as a final year project.

---

## 🙏 Acknowledgments

- MongoDB documentation
- Express.js documentation
- React.js documentation
- Node.js documentation
- Stack Overflow community

---

**For any queries or support, please refer to the documentation above or create an issue in the repository.**
