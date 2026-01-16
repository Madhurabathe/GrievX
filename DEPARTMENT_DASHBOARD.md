# Department Dashboard Features

## Overview
Each department admin has a comprehensive dashboard with dark theme styling, sidebar navigation, and full user management capabilities.

## Features

### 1. **Sidebar Navigation**
- Dark gradient theme (slate-800 to black)
- Three main tabs:
  - Dashboard
  - Reports
  - Manage Users
- Responsive mobile menu with overlay

### 2. **Dashboard Tab**
- **Stats Cards** with gradient backgrounds:
  - Total Complaints (Blue gradient)
  - Resolved (Green gradient)
  - Pending (Amber gradient)
  - In Progress (Violet gradient)
- **Complaints Table**:
  - Shows only complaints from admin's department
  - Columns: ID, Title, Status, Date
  - Export to CSV functionality
  - Dark theme with hover effects

### 3. **Reports Tab**
- **Pie Chart**: Status distribution (Resolved/Pending/In Progress)
- **Bar Chart**: Complaint statistics overview
- Real-time data visualization
- Dark theme charts with white labels

### 4. **Manage Users Tab**
- **User CRUD Operations**:
  - Create new users
  - Edit existing users
  - Delete users
  - View all users in table format
- **User Table**:
  - Columns: Name, Email, Role, Actions
  - Edit and Delete buttons for each user
- **User Modal**:
  - Add/Edit form with Name, Email, Role fields
  - Role options: Citizen, Chief, Admin
  - Dark theme modal with backdrop

## Styling
- **Dark Theme**: Slate-900/800 backgrounds with white/10 borders
- **Gradient Cards**: Blue-to-violet gradients for active states
- **Glassmorphism**: Backdrop blur effects
- **Hover Effects**: Scale and color transitions
- **Responsive**: Mobile-first design with sidebar toggle

## API Endpoints Used
- `GET /api/v1/complaints` - Fetch complaints (filtered by department)
- `GET /api/v1/users` - Fetch all users (admin only)
- `POST /api/v1/users` - Create user (admin only)
- `PUT /api/v1/users/:id` - Update user (admin only)
- `DELETE /api/v1/users/:id` - Delete user (admin only)

## Technologies
- React with hooks (useState, useEffect)
- Chart.js & react-chartjs-2 for visualizations
- Tailwind CSS for styling
- React Icons for UI icons
- React Toastify for notifications

## Department Filtering
Each admin only sees complaints where `complaint.category === user.department`:
- Sewage admin → Sewage complaints
- Electricity admin → Electricity complaints
- Road & Transport admin → Road & Transport complaints
- Disaster admin → Disaster complaints
- Miscellaneous admin → Miscellaneous complaints
