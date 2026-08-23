// PROJECT WALA — Centralized Data Engine (Hybrid LocalStorage + Firebase Firestore)
// Powered by Anand Varma / Guide Classes

import { db } from './firebase';
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  setDoc
} from 'firebase/firestore';

const STORAGE_KEYS = {
  STUDENTS: 'projectwala_students',
  COURSES: 'projectwala_courses',
  VIDEOS: 'projectwala_videos',
  PRODUCTS: 'projectwala_products',
  ORDERS: 'projectwala_orders',
  ANNOUNCEMENTS: 'projectwala_announcements',
  SETTINGS: 'projectwala_settings',
  USERS: 'projectwala_users'
};

// Initial Seed Data
const DEFAULT_COURSES = [
  {
    id: 'course-science-10',
    courseName: 'Class 10 Science Masterclass',
    subject: 'Science',
    teacher: 'Anand Varma',
    description: 'Comprehensive preparation for Class 10 Board Exams covering Physics, Chemistry, and Biology with high-scoring revision notes and video lectures.',
    thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80',
    status: 'active',
    createdAt: new Date('2024-01-01').toISOString(),
    studentsCount: 48,
    videosCount: 6
  },
  {
    id: 'course-physics-11-12',
    courseName: 'Physics Fundamentals & Advanced',
    subject: 'Physics',
    teacher: 'Anand Varma',
    description: 'Conceptual clarity and problem solving techniques for Kinematics, Dynamics, Thermodynamics, and Electromagnetism for CBSE & NEET/JEE.',
    thumbnail: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?auto=format&fit=crop&w=600&q=80',
    status: 'active',
    createdAt: new Date('2024-01-05').toISOString(),
    studentsCount: 36,
    videosCount: 5
  },
  {
    id: 'course-chemistry-prep',
    courseName: 'Chemistry Essentials & Reactions',
    subject: 'Chemistry',
    teacher: 'Anand Varma',
    description: 'Master Physical, Inorganic, and Organic chemistry with real-life reaction mechanisms, balanced equations, and structured test series.',
    thumbnail: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?auto=format&fit=crop&w=600&q=80',
    status: 'active',
    createdAt: new Date('2024-01-10').toISOString(),
    studentsCount: 29,
    videosCount: 4
  },
  {
    id: 'course-biology-diagrams',
    courseName: 'Biology & Life Processes Complete',
    subject: 'Biology',
    teacher: 'Anand Varma',
    description: 'In-depth diagrams, genetic concepts, human physiology, and plant biology explained with interactive visual aids.',
    thumbnail: 'https://images.unsplash.com/photo-1530210124550-912dc1381cb8?auto=format&fit=crop&w=600&q=80',
    status: 'active',
    createdAt: new Date('2024-01-15').toISOString(),
    studentsCount: 42,
    videosCount: 4
  }
];

const DEFAULT_VIDEOS = [
  {
    id: 'vid-1',
    courseId: 'course-science-10',
    course: 'Class 10 Science Masterclass',
    title: 'Lesson 01: Chemical Reactions and Equations',
    videoLink: 'https://www.youtube-nocookie.com/embed/ScMzIvxBSi4',
    googleVideoLink: 'https://drive.google.com/file/d/1demoChemicalReactions/preview',
    teacherName: 'Anand Varma',
    videoDescription: 'Detailed explanation of combination, decomposition, displacement, and redox reactions with balanced chemical formulas.',
    thumbnail: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?auto=format&fit=crop&w=600&q=80',
    order: 1,
    duration: '42 mins',
    createdAt: new Date('2024-01-02').toISOString()
  },
  {
    id: 'vid-2',
    courseId: 'course-science-10',
    course: 'Class 10 Science Masterclass',
    title: 'Lesson 02: Acids, Bases and Salts',
    videoLink: 'https://www.youtube-nocookie.com/embed/ScMzIvxBSi4',
    googleVideoLink: 'https://drive.google.com/file/d/1demoAcidsBases/preview',
    teacherName: 'Anand Varma',
    videoDescription: 'Understanding pH indicators, neutralization reactions, and preparation of bleaching powder & baking soda.',
    thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80',
    order: 2,
    duration: '38 mins',
    createdAt: new Date('2024-01-04').toISOString()
  },
  {
    id: 'vid-3',
    courseId: 'course-science-10',
    course: 'Class 10 Science Masterclass',
    title: 'Lesson 03: Life Processes - Nutrition & Respiration',
    videoLink: 'https://www.youtube-nocookie.com/embed/ScMzIvxBSi4',
    googleVideoLink: 'https://drive.google.com/file/d/1demoLifeProcesses/preview',
    teacherName: 'Anand Varma',
    videoDescription: 'Autotrophic vs heterotrophic nutrition, human digestive system, and cellular respiration mechanisms.',
    thumbnail: 'https://images.unsplash.com/photo-1530210124550-912dc1381cb8?auto=format&fit=crop&w=600&q=80',
    order: 3,
    duration: '50 mins',
    createdAt: new Date('2024-01-06').toISOString()
  },
  {
    id: 'vid-4',
    courseId: 'course-science-10',
    course: 'Class 10 Science Masterclass',
    title: 'Lesson 04: Light - Reflection and Refraction',
    videoLink: 'https://www.youtube-nocookie.com/embed/ScMzIvxBSi4',
    googleVideoLink: 'https://drive.google.com/file/d/1demoLightReflection/preview',
    teacherName: 'Anand Varma',
    videoDescription: 'Spherical mirror ray diagrams, mirror formula, refractive index, and lens numericals solved step-by-step.',
    thumbnail: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?auto=format&fit=crop&w=600&q=80',
    order: 4,
    duration: '46 mins',
    createdAt: new Date('2024-01-08').toISOString()
  },
  {
    id: 'vid-5',
    courseId: 'course-physics-11-12',
    course: 'Physics Fundamentals & Advanced',
    title: 'Lesson 01: Vectors & Kinematics 1D',
    videoLink: 'https://www.youtube-nocookie.com/embed/ScMzIvxBSi4',
    googleVideoLink: 'https://drive.google.com/file/d/1demoVectors/preview',
    teacherName: 'Anand Varma',
    videoDescription: 'Vector algebra, dot & cross products, displacement-time graphs, and projectile motion fundamentals.',
    thumbnail: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?auto=format&fit=crop&w=600&q=80',
    order: 1,
    duration: '55 mins',
    createdAt: new Date('2024-01-12').toISOString()
  }
];

const DEFAULT_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Class 10 Science Formula Handbook & Notes',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    googleDriveLink: 'https://drive.google.com/file/d/1ScienceFormulaBookletGuideClasses/view?usp=sharing',
    gstPercentage: 18,
    taxPercentage: 0,
    mrp: 599,
    sellingPrice: 349,
    description: 'Complete high-yield science revision booklet with mind maps, chapter summaries, formula sheets, and past 10-year solved questions.',
    stock: 65,
    category: 'Study Materials',
    rating: 4.9,
    createdAt: new Date('2024-01-10').toISOString()
  },
  {
    id: 'prod-2',
    name: 'Physics Numerical Problem Solver & Formula Bank',
    image: 'https://images.unsplash.com/photo-1532012164546-f432f2e3edd3?auto=format&fit=crop&w=600&q=80',
    googleDriveLink: 'https://drive.google.com/file/d/1PhysicsSolverGuideClasses/view?usp=sharing',
    gstPercentage: 18,
    taxPercentage: 0,
    mrp: 699,
    sellingPrice: 429,
    description: 'Step-by-step solutions to 500+ standard numericals in Mechanics, Waves, Electromagnetism, and Optics with shortcut methods.',
    stock: 40,
    category: 'Books',
    rating: 4.8,
    createdAt: new Date('2024-01-12').toISOString()
  },
  {
    id: 'prod-3',
    name: 'Chemistry Reaction Mechanism & Periodic Chart Kit',
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80',
    googleDriveLink: 'https://drive.google.com/file/d/1ChemReactionKitGuideClasses/view?usp=sharing',
    gstPercentage: 12,
    taxPercentage: 0,
    mrp: 499,
    sellingPrice: 299,
    description: 'Laminated full-color periodic table with electronic configurations, IUPAC naming flowcharts, and organic conversion roadmaps.',
    stock: 80,
    category: 'Study Materials',
    rating: 4.7,
    createdAt: new Date('2024-01-15').toISOString()
  },
  {
    id: 'prod-4',
    name: 'Biology 3D High-Res Diagrams Digital Pack',
    image: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=600&q=80',
    googleDriveLink: 'https://drive.google.com/file/d/1BiologyDiagramsGuideClasses/view?usp=sharing',
    gstPercentage: 18,
    taxPercentage: 0,
    mrp: 399,
    sellingPrice: 199,
    description: 'Over 120+ labeled anatomical and plant diagrams formatted in ultra HD for instant review, printable posters, and exam preparation.',
    stock: 120,
    category: 'Digital',
    rating: 4.9,
    createdAt: new Date('2024-01-18').toISOString()
  },
  {
    id: 'prod-5',
    name: 'PROJECT WALA Premium Student Study Station Kit',
    image: 'https://images.unsplash.com/photo-1585336261026-786d70172bf4?auto=format&fit=crop&w=600&q=80',
    googleDriveLink: 'https://drive.google.com/file/d/1StudentKitGuideClasses/view?usp=sharing',
    gstPercentage: 18,
    taxPercentage: 0,
    mrp: 999,
    sellingPrice: 649,
    description: 'Guide Classes branded study notebook, exam pen kit, highlighter set, formula bookmarks, and study planner.',
    stock: 25,
    category: 'Accessories',
    rating: 4.9,
    createdAt: new Date('2024-01-20').toISOString()
  }
];

const DEFAULT_STUDENTS = [
  {
    id: 'std-1',
    studentName: 'Rahul Verma',
    fatherName: 'Sanjay Verma',
    motherName: 'Sunita Verma',
    standard: '10th',
    school: 'St. Xavier High School',
    tuitionRollNumber: 'PW-101',
    phone: '9876543210',
    additionalPhone: '9876543219',
    email: 'rahul@projectwala.com',
    username: 'rahul10',
    password: 'password123',
    assignedCourses: ['course-science-10', 'course-physics-11-12'],
    status: 'active',
    joinedDate: '2024-01-15',
    createdAt: new Date('2024-01-15').toISOString()
  },
  {
    id: 'std-2',
    studentName: 'Priya Sharma',
    fatherName: 'Ramesh Sharma',
    motherName: 'Geeta Sharma',
    standard: '12th',
    school: 'Delhi Public School',
    tuitionRollNumber: 'PW-102',
    phone: '9876543211',
    additionalPhone: '',
    email: 'priya@projectwala.com',
    username: 'priya12',
    password: 'password123',
    assignedCourses: ['course-science-10', 'course-chemistry-prep', 'course-biology-diagrams'],
    status: 'active',
    joinedDate: '2024-01-20',
    createdAt: new Date('2024-01-20').toISOString()
  },
  {
    id: 'std-3',
    studentName: 'Amit Patel',
    fatherName: 'Dinesh Patel',
    motherName: 'Meena Patel',
    standard: '11th',
    school: 'Kendriya Vidyalaya',
    tuitionRollNumber: 'PW-103',
    phone: '9876543212',
    additionalPhone: '9876543220',
    email: 'amit@projectwala.com',
    username: 'amit11',
    password: 'password123',
    assignedCourses: ['course-physics-11-12'],
    status: 'active',
    joinedDate: '2024-02-01',
    createdAt: new Date('2024-02-01').toISOString()
  }
];

const DEFAULT_ORDERS = [
  {
    id: 'ORD-8921',
    customerId: 'std-1',
    customerName: 'Rahul Verma',
    phone: '9876543210',
    email: 'rahul@projectwala.com',
    deliveryAddress: 'House 42, Civil Lines, Near Guide Classes Center',
    items: [
      { id: 'prod-1', name: 'Class 10 Science Formula Handbook & Notes', quantity: 1, sellingPrice: 349, mrp: 599, gst: 18 }
    ],
    subtotal: 349,
    gstAmount: 62.82,
    total: 411.82,
    status: 'Delivered',
    paymentMode: 'UPI / Online',
    createdAt: new Date('2024-02-10T11:30:00').toISOString()
  },
  {
    id: 'ORD-8922',
    customerId: 'std-2',
    customerName: 'Priya Sharma',
    phone: '9876543211',
    email: 'priya@projectwala.com',
    deliveryAddress: 'Flat 304, Green Heights, Station Road',
    items: [
      { id: 'prod-2', name: 'Physics Numerical Problem Solver', quantity: 1, sellingPrice: 429, mrp: 699, gst: 18 },
      { id: 'prod-4', name: 'Biology 3D High-Res Diagrams Digital Pack', quantity: 1, sellingPrice: 199, mrp: 399, gst: 18 }
    ],
    subtotal: 628,
    gstAmount: 113.04,
    total: 741.04,
    status: 'Out for Delivery',
    paymentMode: 'Cash on Delivery',
    createdAt: new Date('2024-02-14T15:20:00').toISOString()
  },
  {
    id: 'ORD-8923',
    customerId: 'std-3',
    customerName: 'Amit Patel',
    phone: '9876543212',
    email: 'amit@projectwala.com',
    deliveryAddress: 'Tuition Center Pickup (Guide Classes)',
    items: [
      { id: 'prod-5', name: 'PROJECT WALA Premium Student Study Station Kit', quantity: 1, sellingPrice: 649, mrp: 999, gst: 18 }
    ],
    subtotal: 649,
    gstAmount: 116.82,
    total: 765.82,
    status: 'Processing',
    paymentMode: 'UPI / QR Scan',
    createdAt: new Date('2024-02-18T09:45:00').toISOString()
  }
];

const DEFAULT_ANNOUNCEMENTS = [
  {
    id: 'ann-1',
    title: 'Daily Motivation',
    message: 'Believe in yourself and keep learning. Consistency is the key to mastering Science!',
    type: 'Thought',
    active: true,
    createdAt: new Date('2024-01-01').toISOString()
  },
  {
    id: 'ann-2',
    title: 'Guide Classes Notice',
    message: 'New Weekly Test Series for Science Chapter 1 & 2 is now live in My Courses!',
    type: 'Notice',
    active: true,
    createdAt: new Date('2024-01-10').toISOString()
  },
  {
    id: 'ann-3',
    title: 'Excellence Thought',
    message: 'Excellence is not a skill, it is an attitude. Powered by Anand Varma.',
    type: 'Thought',
    active: true,
    createdAt: new Date('2024-01-15').toISOString()
  },
  {
    id: 'ann-4',
    title: 'Special Study Materials',
    message: 'Check out the Marketplace for the latest Science Formula & Numerical problem solvers!',
    type: 'Announcement',
    active: true,
    createdAt: new Date('2024-01-20').toISOString()
  }
];

const DEFAULT_SETTINGS = {
  companyName: 'PROJECT WALA',
  tagline: 'Learn & Shop Online',
  poweredBy: 'Anand Varma',
  tuitionName: 'Guide Classes',
  whatsappNumber: '919657060806',
  supportEmail: 'support@projectwala.com',
  address: 'Guide Classes Center, Near City Tower, India',
  defaultGST: 18,
  defaultTax: 0,
  maintenanceMode: false,
  emailNotifications: true,
  smsNotifications: false
};

// Helper for LocalStorage CRUD
const getLocal = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error(`Error reading ${key} from storage:`, e);
    return fallback;
  }
};

const setLocal = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    window.dispatchEvent(new Event('projectwala_data_updated'));
  } catch (e) {
    console.error(`Error writing ${key} to storage:`, e);
  }
};

// Initialize default data if not present
export const initializeDatabase = () => {
  getLocal(STORAGE_KEYS.COURSES, DEFAULT_COURSES);
  getLocal(STORAGE_KEYS.VIDEOS, DEFAULT_VIDEOS);
  getLocal(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
  getLocal(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS);
  getLocal(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);
  getLocal(STORAGE_KEYS.ANNOUNCEMENTS, DEFAULT_ANNOUNCEMENTS);
  getLocal(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
};

initializeDatabase();

// ============ STUDENTS SERVICE ============
export const studentService = {
  async getStudents() {
    try {
      const snapshot = await getDocs(collection(db, 'students'));
      if (snapshot.empty) {
        return getLocal(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS);
      }
      return snapshot.docs.map(studentDoc => ({ id: studentDoc.id, ...studentDoc.data() }));
    } catch (error) {
      console.warn('Falling back to local students:', error.message);
      return getLocal(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS);
    }
  },

  async getStudent(id) {
    try {
      const studentSnapshot = await getDoc(doc(db, 'students', id));
      if (studentSnapshot.exists()) {
        return { id: studentSnapshot.id, ...studentSnapshot.data() };
      }
    } catch (error) {
      console.warn('Unable to load student from Firebase:', error.message);
    }

    const students = getLocal(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS);
    return students.find(s => s.id === id || s.userId === id || s.username === id) || null;
  },

  async addStudent(data, id = data.id || 'std-' + Date.now()) {
    const students = getLocal(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS);
    const newStudent = {
      id,
      status: 'active',
      joinedDate: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
      assignedCourses: data.course ? [data.course] : (data.assignedCourses || ['course-science-10']),
      ...data
    };

    try {
      const { id: _id, password: _password, ...studentData } = newStudent;
      await setDoc(doc(db, 'students', id), studentData);
    } catch (error) {
      console.warn('Firebase student write failed; saving locally:', error.message);
      students.unshift(newStudent);
      setLocal(STORAGE_KEYS.STUDENTS, students);
    }

    return id;
  },

  async updateStudent(id, data) {
    const students = getLocal(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS);
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
      students[index] = { ...students[index], ...data, updatedAt: new Date().toISOString() };
      setLocal(STORAGE_KEYS.STUDENTS, students);
    }
  },

  async deleteStudent(id) {
    const students = getLocal(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS);
    const filtered = students.filter(s => s.id !== id);
    setLocal(STORAGE_KEYS.STUDENTS, filtered);
  },

  async toggleStatus(id) {
    const students = getLocal(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS);
    const student = students.find(s => s.id === id);
    if (student) {
      student.status = student.status === 'active' ? 'inactive' : 'active';
      setLocal(STORAGE_KEYS.STUDENTS, students);
    }
  },

  async resetPassword(id, newPassword) {
    const students = getLocal(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS);
    const student = students.find(s => s.id === id);
    if (student) {
      student.password = newPassword;
      setLocal(STORAGE_KEYS.STUDENTS, students);
    }
  }
};

// ============ COURSES SERVICE ============
export const courseService = {
  async getCourses() {
    const courses = getLocal(STORAGE_KEYS.COURSES, DEFAULT_COURSES);
    const videos = getLocal(STORAGE_KEYS.VIDEOS, DEFAULT_VIDEOS);
    const students = getLocal(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS);

    return courses.map(course => {
      const courseVideos = videos.filter(v => v.courseId === course.id || v.course === course.courseName);
      const enrolledStudents = students.filter(s => s.assignedCourses && (s.assignedCourses.includes(course.id) || s.assignedCourses.includes(course.courseName) || s.assignedCourses.includes(course.subject)));
      return {
        ...course,
        videosCount: courseVideos.length,
        studentsCount: enrolledStudents.length || course.studentsCount || 0
      };
    });
  },

  async getCourse(id) {
    const courses = await this.getCourses();
    return courses.find(c => c.id === id || c.courseName === id) || null;
  },

  async addCourse(data) {
    const courses = getLocal(STORAGE_KEYS.COURSES, DEFAULT_COURSES);
    const newCourse = {
      id: 'course-' + Date.now(),
      status: 'active',
      createdAt: new Date().toISOString(),
      thumbnail: data.thumbnail || 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80',
      ...data
    };
    courses.unshift(newCourse);
    setLocal(STORAGE_KEYS.COURSES, courses);
    return newCourse.id;
  },

  async updateCourse(id, data) {
    const courses = getLocal(STORAGE_KEYS.COURSES, DEFAULT_COURSES);
    const index = courses.findIndex(c => c.id === id);
    if (index !== -1) {
      courses[index] = { ...courses[index], ...data };
      setLocal(STORAGE_KEYS.COURSES, courses);
    }
  },

  async deleteCourse(id) {
    const courses = getLocal(STORAGE_KEYS.COURSES, DEFAULT_COURSES);
    const filtered = courses.filter(c => c.id !== id);
    setLocal(STORAGE_KEYS.COURSES, filtered);
  }
};

// ============ VIDEOS SERVICE ============
export const videoService = {
  async getVideos(courseId) {
    const videos = getLocal(STORAGE_KEYS.VIDEOS, DEFAULT_VIDEOS);
    if (courseId) {
      return videos
        .filter(v => v.courseId === courseId || v.course === courseId)
        .sort((a, b) => (a.order || 0) - (b.order || 0));
    }
    return videos.sort((a, b) => (a.order || 0) - (b.order || 0));
  },

  async addVideo(courseId, data) {
    const videos = getLocal(STORAGE_KEYS.VIDEOS, DEFAULT_VIDEOS);
    const newVideo = {
      id: 'vid-' + Date.now(),
      courseId: courseId || data.courseId,
      createdAt: new Date().toISOString(),
      ...data
    };
    videos.push(newVideo);
    setLocal(STORAGE_KEYS.VIDEOS, videos);
    return newVideo.id;
  },

  async updateVideo(videoId, data) {
    const videos = getLocal(STORAGE_KEYS.VIDEOS, DEFAULT_VIDEOS);
    const index = videos.findIndex(v => v.id === videoId);
    if (index !== -1) {
      videos[index] = { ...videos[index], ...data };
      setLocal(STORAGE_KEYS.VIDEOS, videos);
    }
  },

  async deleteVideo(videoId) {
    const videos = getLocal(STORAGE_KEYS.VIDEOS, DEFAULT_VIDEOS);
    const filtered = videos.filter(v => v.id !== videoId);
    setLocal(STORAGE_KEYS.VIDEOS, filtered);
  }
};

// ============ PRODUCTS SERVICE ============
export const productService = {
  async getProducts() {
    return getLocal(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
  },

  async getProduct(id) {
    const products = getLocal(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
    return products.find(p => p.id === id) || null;
  },

  async addProduct(data) {
    const products = getLocal(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
    const newProduct = {
      id: 'prod-' + Date.now(),
      rating: 4.8,
      createdAt: new Date().toISOString(),
      image: data.image || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
      ...data,
      mrp: Number(data.mrp) || 0,
      sellingPrice: Number(data.sellingPrice) || 0,
      gstPercentage: Number(data.gstPercentage) || 18,
      taxPercentage: Number(data.taxPercentage) || 0,
      stock: Number(data.stock) || 0
    };
    products.unshift(newProduct);
    setLocal(STORAGE_KEYS.PRODUCTS, products);
    return newProduct.id;
  },

  async updateProduct(id, data) {
    const products = getLocal(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
      products[index] = {
        ...products[index],
        ...data,
        mrp: Number(data.mrp !== undefined ? data.mrp : products[index].mrp),
        sellingPrice: Number(data.sellingPrice !== undefined ? data.sellingPrice : products[index].sellingPrice),
        gstPercentage: Number(data.gstPercentage !== undefined ? data.gstPercentage : products[index].gstPercentage),
        taxPercentage: Number(data.taxPercentage !== undefined ? data.taxPercentage : products[index].taxPercentage),
        stock: Number(data.stock !== undefined ? data.stock : products[index].stock)
      };
      setLocal(STORAGE_KEYS.PRODUCTS, products);
    }
  },

  async deleteProduct(id) {
    const products = getLocal(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
    const filtered = products.filter(p => p.id !== id);
    setLocal(STORAGE_KEYS.PRODUCTS, filtered);
  }
};

// ============ ORDERS SERVICE ============
export const orderService = {
  async getOrders() {
    return getLocal(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);
  },

  async getOrder(id) {
    const orders = getLocal(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);
    return orders.find(o => o.id === id) || null;
  },

  async createOrder(data) {
    const orders = getLocal(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);
    const newOrder = {
      id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
      status: 'Pending Order',
      createdAt: new Date().toISOString(),
      ...data
    };
    orders.unshift(newOrder);
    setLocal(STORAGE_KEYS.ORDERS, orders);
    return newOrder;
  },

  async updateOrderStatus(id, status) {
    const orders = getLocal(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);
    const order = orders.find(o => o.id === id);
    if (order) {
      order.status = status;
      setLocal(STORAGE_KEYS.ORDERS, orders);
    }
  },

  async getCustomerOrders(customerId) {
    const orders = getLocal(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);
    return orders.filter(o => o.customerId === customerId || o.email === customerId);
  }
};

// ============ ANNOUNCEMENTS SERVICE ============
export const announcementService = {
  async getAnnouncements() {
    return getLocal(STORAGE_KEYS.ANNOUNCEMENTS, DEFAULT_ANNOUNCEMENTS);
  },

  async getActiveAnnouncements() {
    const announcements = getLocal(STORAGE_KEYS.ANNOUNCEMENTS, DEFAULT_ANNOUNCEMENTS);
    return announcements.filter(a => a.active !== false);
  },

  async addAnnouncement(data) {
    const announcements = getLocal(STORAGE_KEYS.ANNOUNCEMENTS, DEFAULT_ANNOUNCEMENTS);
    const newAnnouncement = {
      id: 'ann-' + Date.now(),
      active: true,
      createdAt: new Date().toISOString(),
      ...data
    };
    announcements.unshift(newAnnouncement);
    setLocal(STORAGE_KEYS.ANNOUNCEMENTS, announcements);
    return newAnnouncement.id;
  },

  async updateAnnouncement(id, data) {
    const announcements = getLocal(STORAGE_KEYS.ANNOUNCEMENTS, DEFAULT_ANNOUNCEMENTS);
    const index = announcements.findIndex(a => a.id === id);
    if (index !== -1) {
      announcements[index] = { ...announcements[index], ...data };
      setLocal(STORAGE_KEYS.ANNOUNCEMENTS, announcements);
    }
  },

  async toggleAnnouncement(id) {
    const announcements = getLocal(STORAGE_KEYS.ANNOUNCEMENTS, DEFAULT_ANNOUNCEMENTS);
    const item = announcements.find(a => a.id === id);
    if (item) {
      item.active = !item.active;
      setLocal(STORAGE_KEYS.ANNOUNCEMENTS, announcements);
    }
  },

  async deleteAnnouncement(id) {
    const announcements = getLocal(STORAGE_KEYS.ANNOUNCEMENTS, DEFAULT_ANNOUNCEMENTS);
    const filtered = announcements.filter(a => a.id !== id);
    setLocal(STORAGE_KEYS.ANNOUNCEMENTS, filtered);
  }
};

// ============ CUSTOMERS SERVICE ============
export const customerService = {
  async getCustomers() {
    const students = getLocal(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS);
    const orders = getLocal(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);

    return students.map(student => {
      const studentOrders = orders.filter(o => o.customerId === student.id || o.email === student.email || o.phone === student.phone);
      const totalSpent = studentOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
      const lastOrder = studentOrders.length > 0 ? studentOrders[0].createdAt.split('T')[0] : 'N/A';

      return {
        id: student.id,
        name: student.studentName || student.name,
        email: student.email || 'N/A',
        phone: student.phone || 'N/A',
        orders: studentOrders.length,
        totalSpent: `₹${totalSpent.toFixed(2)}`,
        lastOrder: lastOrder,
        status: student.status || 'active',
        standard: student.standard || 'Science'
      };
    });
  }
};

// ============ SETTINGS SERVICE ============
export const settingsService = {
  getSettings() {
    return getLocal(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
  },

  saveSettings(settings) {
    setLocal(STORAGE_KEYS.SETTINGS, settings);
  },

  resetAllData() {
    localStorage.removeItem(STORAGE_KEYS.STUDENTS);
    localStorage.removeItem(STORAGE_KEYS.COURSES);
    localStorage.removeItem(STORAGE_KEYS.VIDEOS);
    localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
    localStorage.removeItem(STORAGE_KEYS.ORDERS);
    localStorage.removeItem(STORAGE_KEYS.ANNOUNCEMENTS);
    localStorage.removeItem(STORAGE_KEYS.SETTINGS);
    initializeDatabase();
  }
};
