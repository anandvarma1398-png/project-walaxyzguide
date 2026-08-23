# PROJECT WALA

A modern, professional, responsive Educational + E-Commerce Platform.

## 🎯 Overview

PROJECT WALA is a complete learning and shopping platform combining:
- **Educational Content**: Structured courses with videos
- **E-Commerce**: Online marketplace for study materials
- **Admin Dashboard**: Complete management system
- **Mobile-First Design**: Works perfectly on all devices

**Powered by Anand Varma**

## ✨ Key Features

### For Students
- 📚 Interactive course dashboard
- 🎥 Video learning with organized content
- 🛍️ Online marketplace for products
- 💬 WhatsApp integration for support
- 📱 Mobile-optimized experience
- 🔐 Secure authentication

### For Admins
- 👥 Complete student management
- 📊 Analytics dashboard
- 🎬 Video content management
- 📦 Product catalog management
- 📋 Order tracking system
- 💰 Pricing with GST/Tax calculations

## 🚀 Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Backend**: Firebase
- **Database**: Firestore
- **Auth**: Firebase Authentication
- **Hosting**: Vercel-ready

## 📦 Installation

1. **Clone/Download the project**
   ```bash
   cd project-wala
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup Firebase** (see SETUP_GUIDE.md)

4. **Configure environment**
   ```bash
   cp .env.example .env.local
   # Fill in your Firebase credentials
   ```

5. **Start development**
   ```bash
   npm run dev
   ```

## 🔐 Security

- Email/password authentication
- Role-based access control
- Protected admin routes
- Firebase Firestore security rules
- Environment variable for sensitive data
- Password hashing via Firebase

## 📱 Responsive Design

- ✅ Mobile (320px+)
- ✅ Tablet (768px+)
- ✅ Desktop (1024px+)
- ✅ Bottom navigation for mobile
- ✅ Sidebar for desktop admin

## 🗄️ Database Collections

```
users/
├── uid
├── email
├── displayName
├── phone
├── role
└── status

students/
├── userId
├── studentName
├── phone
├── email
├── assignedCourses
└── status

courses/
├── courseName
├── subject
├── description
├── teacher
└── videos[]

products/
├── name
├── price
├── mrp
├── gst
├── stock
└── category

orders/
├── customerId
├── products[]
├── status
└── total
```

## 🚀 Deployment

1. **Build for production**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel**
   ```bash
   vercel
   ```

3. **Configure Firestore Security Rules** (see SETUP_GUIDE.md)

## 📞 Features Highlights

### WhatsApp Integration
- Pre-filled messages for registration
- Password recovery via WhatsApp
- Quick contact support

### Smart Pricing
- Automatic GST calculation
- Tax calculations
- Discount percentages
- Final price display

### Admin Features
- Drag-and-drop video ordering
- Student profile management
- Order status tracking
- Real-time analytics

## 📖 Documentation

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed setup instructions.

## ⚙️ Configuration

### Admin Credentials (Change After Deployment)
```
Username: ANAND
Password: anand@varma
```

### WhatsApp Number
Update in `src/utils/whatsapp.js`:
```javascript
const whatsappNumber = '919000000000'; // Change to actual number
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize theme colors.

### Announcements
Update the `announcements` array in `AnnouncementSlider.jsx`.

### Navigation
Modify navigation items in `UserNavigation.jsx` and `AdminNavigation.jsx`.

## 📊 Performance

- ⚡ Optimized with Vite
- 🚀 Lazy loading for pages
- 📦 Code splitting
- 🎯 Optimized images

## 🔍 Testing

Test the following flows:

### User Flows
- [ ] Sign up → Receive credentials
- [ ] Login → Dashboard access
- [ ] Forgot password → WhatsApp recovery
- [ ] View courses → Stream videos
- [ ] Browse store → Add to cart
- [ ] Contact support → WhatsApp message

### Admin Flows
- [ ] Admin login → Dashboard
- [ ] Add student → Account creation
- [ ] Add course/video → Management
- [ ] Add product → Price calculation
- [ ] View orders → Status updates

## 🐛 Troubleshooting

**Firebase Connection Issues**
- Check internet connectivity
- Verify Firebase credentials
- Check browser console for errors

**Login Not Working**
- Ensure user account is created
- Verify email/password
- Check Firebase Authentication status

**Styling Issues**
- Run `npm install` to update dependencies
- Clear browser cache
- Check Tailwind configuration

## 📝 License

Built for Guide Classes by Anand Varma

## 🤝 Support

For issues:
1. Check SETUP_GUIDE.md
2. Review browser console
3. Use Contact page for support

---

**PROJECT WALA - Learn Today, Lead Tomorrow**
Powered by Anand Varma | Guide Classes
