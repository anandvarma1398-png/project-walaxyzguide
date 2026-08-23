# PROJECT WALA - Testing & Quality Assurance Guide

## Pre-Launch Testing Checklist

### Phase 1: Student Registration & Authentication

- [ ] **Sign Up Flow**
  - [ ] Enter full name, phone, email
  - [ ] Validate phone number (10 digits)
  - [ ] Validate email format
  - [ ] Show WhatsApp pre-filled message
  - [ ] Message contains: name, phone, email
  - [ ] Account creates in Firebase
  - [ ] Student profile created in Firestore
  - [ ] No password exposure in URL/frontend

- [ ] **Login Flow**
  - [ ] Enter email and password
  - [ ] Successful authentication
  - [ ] Redirect to /user/home
  - [ ] User data loaded (name, email)
  - [ ] Session persists on page refresh
  - [ ] Invalid credentials show error
  - [ ] Empty fields show validation

- [ ] **Forgot Password**
  - [ ] Enter registered email
  - [ ] WhatsApp recovery link generated
  - [ ] Link contains username/recovery info
  - [ ] Message pre-filled and ready to send
  - [ ] No password exposed in message

### Phase 2: User Dashboard

- [ ] **Home Page**
  - [ ] Welcome message with student name ✓
  - [ ] Announcement slider working
  - [ ] Auto-rotate announcements every 5 seconds
  - [ ] Manual navigation (prev/next) works
  - [ ] Stats cards display correctly
  - [ ] Featured courses show 3-4 cards
  - [ ] Course cards have: image, name, teacher, description, button
  - [ ] "View Course" button clickable

- [ ] **My Courses Page**
  - [ ] Shows all enrolled courses
  - [ ] Progress bars display correctly
  - [ ] Video count shows (e.g., 16/24)
  - [ ] "Continue Learning" button works
  - [ ] Course cards show: image, progress, stats
  - [ ] Last accessed time accurate
  - [ ] Can view multiple courses

- [ ] **Marketplace Page**
  - [ ] Product grid displays correctly
  - [ ] Search functionality works
  - [ ] Category filter works
  - [ ] Discount percentage calculated
  - [ ] MRP shows with strikethrough
  - [ ] GST/Tax calculated in final price
  - [ ] Stock status shows
  - [ ] "Add to Cart" button clickable
  - [ ] Rating stars display (1-5)

- [ ] **Contact Page**
  - [ ] All contact info displays
  - [ ] Contact form has: name, email, phone, subject, message
  - [ ] Form validation works
  - [ ] "Send Message" button works
  - [ ] "Contact on WhatsApp" generates pre-filled message
  - [ ] Success message shows after submission
  - [ ] Form clears after submission

### Phase 3: Navigation & UI

- [ ] **Mobile Navigation (Bottom)**
  - [ ] Shows: Home, My Courses, Buy, Contact
  - [ ] Icons visible and clear
  - [ ] Active state highlights current page
  - [ ] Logout button works
  - [ ] Persists at bottom on scroll
  - [ ] Doesn't overlap content

- [ ] **Desktop Navigation (Top)**
  - [ ] Logo and navigation visible
  - [ ] All menu items clickable
  - [ ] Current page highlighted
  - [ ] User info displays
  - [ ] Logout button prominent
  - [ ] Responsive on resize

- [ ] **Responsive Design**
  - [ ] Mobile (320px): All features visible, no horizontal scroll
  - [ ] Tablet (768px): Proper layout, readable
  - [ ] Desktop (1024px+): Full features, optimal layout
  - [ ] Images scale properly
  - [ ] Text readable on all sizes
  - [ ] Buttons clickable on mobile

### Phase 4: Admin Panel

- [ ] **Admin Login**
  - [ ] Navigate to /admin/login
  - [ ] Enter username: ANAND
  - [ ] Enter password: anand@varma
  - [ ] Successfully login
  - [ ] Redirect to /admin/home
  - [ ] Invalid credentials show error
  - [ ] Session persists

- [ ] **Admin Dashboard**
  - [ ] All stats cards display correctly
  - [ ] Total Students shows number
  - [ ] Active Students shows percentage
  - [ ] Total Courses shows count
  - [ ] Total Videos shows count
  - [ ] Pending Orders shows count
  - [ ] Charts render (if implemented)
  - [ ] Revenue/status breakdown visible

- [ ] **Student Management**
  - [ ] View all students in table
  - [ ] Search by name/email works
  - [ ] Add Student form has all fields:
    - [ ] Student Name
    - [ ] Father Name
    - [ ] Mother Name
    - [ ] Standard/Class
    - [ ] School
    - [ ] Roll Number
    - [ ] Username
    - [ ] Password
  - [ ] Add Student creates account in Firebase
  - [ ] Edit Student button works
  - [ ] Delete Student with confirmation
  - [ ] Status shows (active/inactive)
  - [ ] Can assign courses

- [ ] **Course Management**
  - [ ] View all courses
  - [ ] Add Course form works
  - [ ] Edit course details
  - [ ] Delete course with confirmation
  - [ ] Assign students to course
  - [ ] Remove students from course
  - [ ] Video count displays
  - [ ] Current courses: Science (expandable for more)

- [ ] **Video Management**
  - [ ] Add Video form has:
    - [ ] Course selection dropdown
    - [ ] Video Title
    - [ ] Google Drive Link
    - [ ] Teacher Name
    - [ ] Video Description
    - [ ] Thumbnail URL
    - [ ] Video Order/Position
  - [ ] Videos ordered by position (draggable if available)
  - [ ] Edit video details
  - [ ] Delete video with confirmation
  - [ ] Change course for video
  - [ ] Change teacher for video

- [ ] **Product Management**
  - [ ] Add Product form has:
    - [ ] Product Name
    - [ ] Product Image URL
    - [ ] Google Drive Link
    - [ ] GST Percentage
    - [ ] Tax Percentage
    - [ ] Selling Price
    - [ ] MRP
    - [ ] Product Description
    - [ ] Stock Quantity
    - [ ] Category dropdown
  - [ ] Price breakdown shows:
    - [ ] MRP
    - [ ] Selling Price
    - [ ] GST amount (calculated)
    - [ ] Final Price (calculated correctly)
  - [ ] Edit product details
  - [ ] Delete product with confirmation
  - [ ] View all products in table

- [ ] **Order Management**
  - [ ] View all orders in table
  - [ ] Filter by status works
  - [ ] Order statuses: Pending, Confirmed, Processing, Out for Delivery, Delivered, Cancelled
  - [ ] Change order status dropdown works
  - [ ] Order details show: ID, Customer, Date, Items, Total
  - [ ] Sort by date works
  - [ ] Search orders works

### Phase 5: Security & Permissions

- [ ] **Protected Routes**
  - [ ] Cannot access /user/home without login
  - [ ] Cannot access /admin/home without admin login
  - [ ] Logout clears session
  - [ ] Cannot access protected routes with invalid token

- [ ] **Admin Isolation**
  - [ ] Admin pages not accessible to students
  - [ ] Student pages not accessible to admin
  - [ ] Admin operations restricted to admin only
  - [ ] Student data cannot be modified by other students

- [ ] **Password Security**
  - [ ] Passwords not shown in frontend code
  - [ ] Admin credentials not in git history
  - [ ] Passwords hashed in Firebase
  - [ ] No password reset via email in code

- [ ] **Data Privacy**
  - [ ] Private Google Drive links not public
  - [ ] Student data only visible to that student + admin
  - [ ] Email addresses not exposed unnecessarily
  - [ ] No sensitive data in URLs

### Phase 6: Database & Data Integrity

- [ ] **Firestore Collections**
  - [ ] Users collection has: uid, email, displayName, phone, role, status, createdAt
  - [ ] Students collection has: userId, studentName, fatherName, motherName, standard, school, tuitionRollNumber, assignedCourses, status, createdAt
  - [ ] Courses collection has: courseName, subject, description, teacher, thumbnail, createdAt
  - [ ] Videos collection has: courseId, title, videoLink, teacher, description, thumbnail, order
  - [ ] Products collection has: name, image, googleDriveLink, gst, tax, price, mrp, description, stock, category, createdAt
  - [ ] Orders collection has: customerId, products, quantity, total, status, createdAt
  - [ ] Announcements collection has: title, message, active, createdAt

- [ ] **Data Validation**
  - [ ] Phone number: 10 digits, starts with 6-9
  - [ ] Email: Valid format
  - [ ] Prices: Positive numbers
  - [ ] Stock: Non-negative integers
  - [ ] GST/Tax: 0-100%
  - [ ] Required fields: Cannot be empty

- [ ] **Data Calculations**
  - [ ] Discount % = ((MRP - Price) / MRP) * 100
  - [ ] GST Amount = (Price * GST%) / 100
  - [ ] Tax Amount = (Price * Tax%) / 100
  - [ ] Final Price = Price + GST + Tax
  - [ ] Course progress = (Videos Watched / Total Videos) * 100

### Phase 7: WhatsApp Integration

- [ ] **Message Generation**
  - [ ] Registration message: "Hi, my name is [NAME]. My phone number is [PHONE]. My Gmail is [EMAIL]. I want to join Guide Classes."
  - [ ] Password reset message: "Hi, I need to reset my password. My username is: [USERNAME]..."
  - [ ] Contact message: Pre-filled with form data
  - [ ] No unnecessary information exposed

- [ ] **WhatsApp Link**
  - [ ] Link opens WhatsApp successfully
  - [ ] Message pre-filled in input
  - [ ] Phone number formatted correctly (91 prefix)
  - [ ] Message URL encoded properly

### Phase 8: Performance & UX

- [ ] **Loading States**
  - [ ] Loading indicators show while fetching
  - [ ] No duplicate submissions
  - [ ] Form buttons disabled during submission
  - [ ] Loading spinner visible

- [ ] **Error Handling**
  - [ ] Error messages display user-friendly text
  - [ ] Network errors caught and shown
  - [ ] Form errors highlighted
  - [ ] Validation errors prevent submission

- [ ] **Animations**
  - [ ] Smooth page transitions
  - [ ] Button hover effects
  - [ ] Announcement slider smooth
  - [ ] No jarring layout shifts

- [ ] **Empty States**
  - [ ] "No courses yet" when no courses
  - [ ] "No products" message in search
  - [ ] "No orders" when empty
  - [ ] Prompts user to take action

### Phase 9: Mobile Experience

- [ ] **Touch Interactions**
  - [ ] Buttons large enough to tap (48px+)
  - [ ] No unintended overlaps
  - [ ] Smooth scrolling
  - [ ] No console errors on mobile

- [ ] **Mobile Forms**
  - [ ] Input fields large enough
  - [ ] Keyboard appears for inputs
  - [ ] Form fills appropriately
  - [ ] No horizontal scroll needed

- [ ] **Mobile Navigation**
  - [ ] Bottom nav visible always
  - [ ] Easy to navigate between sections
  - [ ] No dropdown issues

### Phase 10: Browser & Compatibility

- [ ] **Browsers**
  - [ ] Chrome (latest)
  - [ ] Firefox (latest)
  - [ ] Safari (latest)
  - [ ] Edge (latest)

- [ ] **Devices**
  - [ ] iPhone/iOS
  - [ ] Android phones
  - [ ] Tablets
  - [ ] Desktop (Windows/Mac)

## Test Cases Template

### Test Case: Student Login
```
Precondition: User account exists
1. Navigate to /login
2. Enter valid email
3. Enter correct password
4. Click "Login"
Expected: Redirect to /user/home
Actual: [Test result]
Status: PASS/FAIL
```

### Test Case: Add Student (Admin)
```
Precondition: Admin logged in
1. Navigate to /admin/students
2. Click "Add Student"
3. Fill all form fields
4. Click "Create Student Account"
Expected: Student appears in list
Actual: [Test result]
Status: PASS/FAIL
```

## Performance Benchmarks

- [ ] Page load time < 3 seconds
- [ ] Image load < 2 seconds
- [ ] Form submission < 2 seconds
- [ ] Navigation response < 500ms
- [ ] Search results < 1 second

## Sign-Off

| Role | Name | Date | Signature |
|------|------|------|-----------|
| QA Lead | | | |
| Product Manager | | | |
| Development Lead | | | |

## Known Issues & Workarounds

(To be filled after testing)

| Issue | Severity | Workaround | Status |
|-------|----------|-----------|--------|
| | | | |

---

**Note**: Complete all checkboxes before marking project as production-ready.
