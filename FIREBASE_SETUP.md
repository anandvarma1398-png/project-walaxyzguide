# Firebase Setup & Deployment Guide

## Step-by-Step Firebase Configuration

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create a project"
3. Enter project name: `project-wala`
4. Accept terms and create

### 2. Enable Authentication

1. In Firebase Console, go to **Authentication**
2. Click "Get Started"
3. Enable **Email/Password** sign-in method
4. Click **Enable** and Save

### 3. Create Firestore Database

1. Go to **Firestore Database**
2. Click "Create database"
3. Select production mode
4. Choose your location
5. Create database

### 4. Setup Security Rules

In Firestore, go to **Rules** tab and replace with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow users to read/write their own document
    match /users/{uid} {
      allow read, write: if request.auth.uid == uid;
    }
    
    // Allow authenticated users to read students (for students to see others? or restrict to self)
    match /students/{uid} {
      allow read, write: if request.auth.uid == uid;
      allow write: if request.auth.token.email == 'admin@projectwala.com';
    }
    
    // Courses readable by all authenticated users
    match /courses/{courseId} {
      allow read: if request.auth != null;
      allow create, update, delete: if request.auth.token.email == 'admin@projectwala.com';
      
      // Subcollection: videos
      match /videos/{videoId} {
        allow read: if request.auth != null;
        allow create, update, delete: if request.auth.token.email == 'admin@projectwala.com';
      }
    }
    
    // Products readable by all, writable by admin
    match /products/{productId} {
      allow read: if true;
      allow create, update, delete: if request.auth.token.email == 'admin@projectwala.com';
    }
    
    // Orders - users can read/write their own, admin can read all
    match /orders/{orderId} {
      allow read: if request.auth != null && (
        request.auth.uid == resource.data.customerId || 
        request.auth.token.email == 'admin@projectwala.com'
      );
      allow create: if request.auth != null;
      allow update, delete: if request.auth.token.email == 'admin@projectwala.com';
    }
    
    // Announcements readable by all
    match /announcements/{announcementId} {
      allow read: if true;
      allow create, update, delete: if request.auth.token.email == 'admin@projectwala.com';
    }
  }
}
```

### 5. Get Firebase Config

1. In Firebase Console, go to **Project Settings**
2. Under "Your apps", click the web app icon (</> )
3. Copy the config object
4. Fill in `.env.local` with these values:
   - apiKey
   - authDomain
   - projectId
   - storageBucket
   - messagingSenderId
   - appId

### 6. Create Admin User

1. In **Authentication** > **Users**, click "Add user"
2. Email: `admin@projectwala.com`
3. Password: `Admin@123456` (change this!)
4. Create user

### 7. Initialize Data (First Time Setup)

In your app, run initialization once:

```javascript
import { studentService, courseService } from './services/dataService';

// Add initial course
await courseService.addCourse({
  courseName: 'Science',
  subject: 'Science',
  description: 'Complete Science Course',
  teacher: 'Guide Classes',
  thumbnail: 'https://via.placeholder.com/300x200?text=Science'
});
```

## Environment Variables

Create `.env.local`:
```
VITE_FIREBASE_API_KEY=AIzaSyxxxxxxxx
VITE_FIREBASE_AUTH_DOMAIN=project-wala.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=project-wala
VITE_FIREBASE_STORAGE_BUCKET=project-wala.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdefg
```

## Deploy to Vercel

### 1. Push to GitHub (Optional but recommended)

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/project-wala
git push -u origin main
```

### 2. Deploy to Vercel

Option A: Using Vercel CLI
```bash
npm install -g vercel
vercel
```

Option B: Connect GitHub to Vercel
1. Go to [Vercel](https://vercel.com)
2. Click "Import Project"
3. Select your GitHub repo
4. Add environment variables
5. Deploy

### 3. Configure Vercel Environment Variables

In Vercel project settings, add:
- VITE_FIREBASE_API_KEY
- VITE_FIREBASE_AUTH_DOMAIN
- VITE_FIREBASE_PROJECT_ID
- VITE_FIREBASE_STORAGE_BUCKET
- VITE_FIREBASE_MESSAGING_SENDER_ID
- VITE_FIREBASE_APP_ID

## Firebase Storage Setup (Optional - for file uploads)

1. Go to **Storage** in Firebase
2. Click "Get Started"
3. Set security rules:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      // Allow admin uploads
      allow write: if request.auth.token.email == 'admin@projectwala.com';
      // Allow public read
      allow read: if true;
    }
  }
}
```

## Testing the Setup

### 1. Test Student Registration
```
Navigate to /signup
- Name: Test Student
- Phone: 9876543210
- Email: test@email.com
- Get WhatsApp message ✓
```

### 2. Test Admin Login
```
Navigate to /admin/login
- Username: ANAND
- Password: anand@varma
- Should see Admin Dashboard ✓
```

### 3. Test Data Operations
- Add student ✓
- Add course ✓
- Add video ✓
- Add product ✓
- Create order ✓

## Monitoring & Maintenance

### View Real-time Data
- Firestore Database: Monitor collections
- Authentication: View user accounts
- Storage: Manage uploaded files

### Performance Optimization
- Create indexes for frequently queried fields
- Enable caching
- Monitor read/write operations

### Backup
- Enable automated backups in Firestore
- Export data regularly

## Troubleshooting

### Connection Issues
- Verify Firebase config in `.env.local`
- Check internet connection
- Review browser console

### Authentication Errors
- Ensure email/password auth is enabled
- Check user exists in Firebase
- Clear browser localStorage

### Permission Denied Errors
- Review Firestore security rules
- Ensure user email matches rules
- Check custom claims if using

## Production Checklist

- [ ] Change admin credentials
- [ ] Update security rules
- [ ] Enable production-grade authentication
- [ ] Setup backup strategy
- [ ] Configure Firebase monitoring
- [ ] Setup error tracking (Sentry, etc.)
- [ ] Test all user flows
- [ ] Configure custom domain
- [ ] Setup SSL/TLS
- [ ] Monitor costs and set billing alerts
- [ ] Create admin documentation
- [ ] Train support team
