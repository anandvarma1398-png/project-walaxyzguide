# PROJECT WALA - Installation & Setup Guide

## Overview
PROJECT WALA is a comprehensive educational + e-commerce platform built with React, Vite, and Firebase.

## Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Firebase account (for backend)

## Installation Steps

### 1. Install Node.js
Download and install Node.js from [https://nodejs.org](https://nodejs.org). Choose the LTS version.

### 2. Navigate to Project Directory
```bash
cd "c:\Users\Admin\OneDrive\Documents\guide classes\project-wala"
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Setup Firebase
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project named "project-wala"
3. Enable these services:
   - Authentication (Email/Password)
   - Firestore Database
   - Storage
4. Get your Firebase config from Project Settings

### 5. Configure Environment Variables
1. Copy `.env.example` to `.env.local`
2. Fill in your Firebase credentials:
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 6. Start Development Server
```bash
npm run dev
```
The app will open at `http://localhost:3000`

### 7. Build for Production
```bash
npm run build
```

## Project Structure

```
project-wala/
├── src/
│   ├── components/          # Reusable components
│   ├── context/            # React Context (Auth)
│   ├── pages/
│   │   ├── user/          # User pages
│   │   └── admin/         # Admin pages
│   ├── services/          # Firebase services
│   ├── styles/            # CSS files
│   ├── utils/             # Utility functions
│   ├── App.jsx            # Main app with routing
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── public/                # Static assets
├── package.json           # Dependencies
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS config
└── README.md
```

## Features Implemented

### User Panel
- ✅ Login with email/password
- ✅ Sign up with phone & email
- ✅ Forgot password with WhatsApp recovery
- ✅ Home page with announcements
- ✅ My Courses section
- ✅ E-commerce marketplace
- ✅ Contact page
- ✅ Mobile-responsive navigation

### Admin Panel
- ✅ Secure admin login
- ✅ Dashboard with statistics
- ✅ Student management (CRUD)
- ✅ Course and video management
- ✅ Product management with pricing
- ✅ Order management with status tracking
- ✅ Customer management

### Security
- Firebase Authentication
- Protected routes
- Admin role verification
- Password hashing (Firebase)
- Environment variables for secrets

## Default Admin Credentials

**For Testing Only - Change After Deployment**
```
Username: ANAND
Password: anand@varma
```

⚠️ **IMPORTANT**: Change these credentials after your first login and never hardcode them in production.

## Database Structure

### Collections (Firestore)
- **users**: User accounts and roles
- **students**: Student profiles
- **courses**: Course information
- **videos**: Course videos
- **products**: Store products
- **orders**: Customer orders
- **announcements**: Scrolling announcements

## Testing Flows

### Student Registration
1. Click "Create Account"
2. Enter name, phone, email
3. Get WhatsApp pre-filled message
4. Accept and account is created

### Student Login
1. Use registered email and password
2. See personalized dashboard
3. Browse courses and products

### Admin Access
1. Go to `/admin/login`
2. Enter admin credentials
3. Manage students, courses, products, orders

## Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

Follow prompts to deploy.

### Firebase Rules Setup
Make sure to set proper Firestore Security Rules:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // User can read/write their own data
    match /users/{uid} {
      allow read, write: if request.auth.uid == uid;
    }
    
    // Students can read courses
    match /courses/{document=**} {
      allow read: if request.auth != null;
    }
    
    // Only admin can write products
    match /products/{document=**} {
      allow read: if true;
      allow write: if request.auth.uid == 'admin_uid';
    }
  }
}
```

## Troubleshooting

### Firebase Connection Error
- Check internet connection
- Verify Firebase credentials in `.env.local`
- Ensure Firebase project is active

### Authentication Fails
- Verify email/password are correct
- Check if account was created
- Clear browser cache

### Admin Access Denied
- Verify admin credentials
- Check browser console for errors
- Ensure admin session is valid

## Support & Contact
For issues or support, use the Contact page or WhatsApp feature in the app.

**PROJECT WALA**
Powered by Anand Varma
