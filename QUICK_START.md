# ⚡ PROJECT WALA - Quick Start Guide (5 Minutes)

## 🚀 Start Here!

### Prerequisites
- ✅ Windows/Mac/Linux computer
- ✅ Internet connection
- ❌ Node.js (We'll install it)

---

## Step-by-Step (Takes ~60 minutes total)

### Step 1️⃣: Install Node.js (5 min)

1. Go to: https://nodejs.org
2. Download **LTS version** (e.g., v20.x)
3. Run installer and follow prompts
4. Open Command Prompt and verify:
```bash
node --version
```
Should show version number like `v20.x.x` ✓

---

### Step 2️⃣: Navigate to Project (1 min)

Open Command Prompt and run:
```bash
cd "c:\Users\Admin\OneDrive\Documents\guide classes\project-wala"
```

---

### Step 3️⃣: Install Dependencies (5 min)

```bash
npm install
```

This downloads all required packages. Wait for it to complete.

---

### Step 4️⃣: Setup Firebase (20 min)

**A. Create Firebase Project:**
1. Go to: https://console.firebase.google.com
2. Click "Add Project"
3. Name: `project-wala`
4. Click "Create Project"

**B. Get Your Firebase Config:**
1. Click ⚙️ Settings (top left)
2. Go to "Project settings"
3. Scroll to "Your apps"
4. Click web icon `</>`
5. Copy the config object (starts with `const firebaseConfig = {...}`)

**C. Create `.env.local` file:**
1. In project folder, create file: `.env.local`
2. Copy this template:
```
VITE_FIREBASE_API_KEY=YOUR_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=YOUR_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID=YOUR_APP_ID
```

3. Replace `YOUR_*` with values from Firebase config

**D. Enable Services in Firebase:**
1. In Firebase Console, go to **Authentication**
2. Click "Get Started"
3. Enable "Email/Password"
4. Go to **Firestore Database**
5. Click "Create Database"
6. Select "Production mode"
7. Choose location
8. Create

---

### Step 5️⃣: Test Locally (5 min)

Run this command:
```bash
npm run dev
```

It should show:
```
VITE v5.0.0  ready in 123 ms

➜  Local:   http://localhost:3000/
```

Open browser → http://localhost:3000 ✓

---

### Step 6️⃣: Try It Out (10 min)

**Student Registration:**
1. Click "Create Account"
2. Enter:
   - Name: Test Student
   - Phone: 9876543210
   - Email: test@email.com
3. Check WhatsApp message ✓
4. Redirect to login

**Student Login:**
1. Use your email & password
2. You'll see HOME page ✓

**Admin Login:**
1. Go to: http://localhost:3000/admin/login
2. Username: **ANAND**
3. Password: **anand@varma**
4. See Admin Dashboard ✓

---

### Step 7️⃣: Deploy to Vercel (10 min)

```bash
npm install -g vercel
vercel
```

Follow prompts:
- Link to GitHub repo (optional)
- Add environment variables (.env.local)
- Deploy!

Your site will be live at a Vercel URL ✓

---

## 📱 What You Have Now

### Pages (For Students)
| Page | URL | Features |
|------|-----|----------|
| Login | `/login` | Email/password login |
| Sign Up | `/signup` | Create account |
| Home | `/user/home` | Dashboard + announcements |
| My Courses | `/user/courses` | View enrolled courses |
| Store | `/user/store` | Buy products |
| Contact | `/user/contact` | Support page |

### Pages (For Admin)
| Page | URL | Features |
|------|-----|----------|
| Admin Login | `/admin/login` | Secure admin login |
| Dashboard | `/admin/home` | Stats + charts |
| Students | `/admin/students` | Manage students |
| Courses | `/admin/courses` | Manage courses |
| Videos | `/admin/add-video` | Manage videos |
| Products | `/admin/add-product` | Manage products |
| Orders | `/admin/orders` | Track orders |
| Customers | `/admin/customers` | View customers |
| Settings | `/admin/settings` | Configure platform |

---

## 🎯 Default Test Credentials

**Student:**
- Email: Any email you create on signup
- Password: Password you set during signup

**Admin:**
- Username: `ANAND`
- Password: `anand@varma`

⚠️ **Change these after first login!**

---

## 🔑 Key Features

✅ **Student Area:**
- Sign up with phone & email
- Forgot password recovery (WhatsApp)
- Home page with announcements
- Course enrollment
- Product marketplace
- Contact support
- Mobile-responsive

✅ **Admin Area:**
- Student management (add/edit/delete)
- Course management
- Video management
- Product management (with GST/tax calculations)
- Order tracking
- Customer management
- Platform settings

✅ **Technology:**
- React + Vite (fast loading)
- Firebase (secure)
- Firestore (database)
- Tailwind CSS (beautiful UI)
- Mobile-friendly

---

## 📚 Full Documentation

For more detailed information, see:

1. **README.md** - Project overview
2. **SETUP_GUIDE.md** - Detailed installation
3. **FIREBASE_SETUP.md** - Firebase configuration
4. **TESTING_GUIDE.md** - Quality assurance checklist
5. **IMPLEMENTATION_CHECKLIST.md** - Pre-launch checklist
6. **PROJECT_SUMMARY.md** - Complete feature summary

---

## ❓ Troubleshooting

**"npx is not recognized"**
→ Node.js not installed. Go back to Step 1.

**"Port 3000 already in use"**
→ Change port: `npm run dev -- --port 3001`

**Firebase not connecting**
→ Check `.env.local` has correct values
→ Verify internet connection

**Admin login fails**
→ Username: ANAND (all caps)
→ Password: anand@varma (lowercase v)

**Deployment fails**
→ Check `.env` variables are set in Vercel
→ Ensure all dependencies in package.json

---

## 🎉 You're Done!

PROJECT WALA is now:
- ✅ Fully built
- ✅ Ready to customize
- ✅ Ready to deploy
- ✅ Ready for production

**Next Steps:**
1. Customize branding (colors, logo, text)
2. Update WhatsApp number
3. Add initial courses/products
4. Invite users
5. Monitor and improve

---

## 📞 Support

- See documentation files in project folder
- Check Firebase console for data
- Review browser console for errors
- Test all flows before going live

---

**PROJECT WALA**
Learn Today. Lead Tomorrow.
Powered by Anand Varma

**Happy Learning! 🚀**
