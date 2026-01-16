# GrievX - Civic Complaint Management System

A full-stack web application for managing civic complaint with role-based access for citizens, chiefs, and administrators.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd GriveX
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Configure environment variables**
   
   Backend (`backend/config/config.env`):
   ```env
   PORT=3000
   NODE_ENV=development
   DB_LOCAL_URI=your_mongodb_connection_string
   DB_URI=your_mongodb_connection_string
   FRONTEND_URL=http://localhost:5173
   
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRES_TIME=7d
   COOKIE_EXPIRES_TIME=7
   
   # Email configuration (optional)
   SMTP_HOST=your_smtp_host
   SMTP_PORT=587
   SMTP_EMAIL=your_email
   SMTP_PASSWORD=your_password
   SMTP_FROM_EMAIL=noreply@grievx.com
   SMTP_FROM_NAME=GrievX
   ```
   
   Frontend (`frontend/.env`):
   ```env
   VITE_API_URL=http://localhost:3000
   ```

4. **Start the development servers**
   ```bash
   npm run dev
   ```
   
   This will start both:
   - Backend server on http://localhost:3000
   - Frontend server on http://localhost:5173

## 📁 Project Structure

```
GriveX/
├── backend/                 # Express.js API server
│   ├── config/             # Configuration files
│   ├── controllers/        # Route controllers
│   ├── middlewares/        # Custom middlewares
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── utils/             # Utility functions
│   └── app.js             # Main server file
├── frontend/               # React.js client
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── Context/       # React contexts
│   │   ├── pages/         # Page components
│   │   └── services/      # API service layer
│   └── public/            # Static assets
└── package.json           # Root package.json
```

## 🛠 Available Scripts

### Root Level
- `npm run dev` - Start both frontend and backend
- `npm run install:all` - Install dependencies for all packages
- `npm run build` - Build frontend for production
- `npm start` - Start backend in production mode

### Backend Only
- `cd backend && npm run dev` - Start backend in development mode
- `cd backend && npm start` - Start backend in production mode

### Frontend Only
- `cd frontend && npm run dev` - Start frontend development server
- `cd frontend && npm run build` - Build frontend for production

## 🔧 API Integration

The frontend communicates with the backend through a centralized API service (`frontend/src/services/api.js`). Key features:

- **Automatic cookie handling** for authentication
- **Error handling** with user-friendly messages
- **Request/response interceptors** for consistent behavior
- **Proxy configuration** in Vite for seamless development

### API Endpoints

#### Authentication
- `POST /api/v1/login` - User login
- `POST /api/v1/register` - User registration
- `POST /api/v1/logout` - User logout
- `GET /api/v1/me` - Get current user profile

#### Complaints
- `POST /api/v1/complaints` - Create new complaint
- `GET /api/v1/complaints/me` - Get user's complaints
- `GET /api/v1/complaints` - Get all complaints (admin/chief)
- `PUT /api/v1/complaints/:id/status` - Update complaint status

## 🔐 Authentication & Authorization

The app uses JWT-based authentication with role-based access control:

- **Citizens**: Can create and view their own complaints
- **Chiefs**: Can view and update complaint statuses in their area
- **Admins**: Full access to all complaints and user management

## 🎨 Frontend Features

- **Responsive design** with Tailwind CSS
- **React Router** for client-side routing
- **Protected routes** based on user roles
- **Toast notifications** for user feedback
- **Loading states** and error handling
- **Form validation** and file uploads

## 🔧 Development Tips

1. **Hot Reload**: Both frontend and backend support hot reload during development
2. **CORS**: Properly configured for cross-origin requests
3. **Proxy**: Vite proxy handles API calls seamlessly
4. **Error Handling**: Comprehensive error handling on both client and server
5. **Authentication**: Persistent login state with automatic token refresh

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Build the frontend: `cd frontend && npm run build`
2. Deploy the `dist` folder
3. Set environment variable: `VITE_API_URL=your_backend_url`

### Backend (Heroku/Railway)
1. Deploy the backend folder
2. Set all required environment variables
3. Ensure MongoDB connection is configured

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.