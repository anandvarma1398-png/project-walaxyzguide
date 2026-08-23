import React, { createContext, useState, useContext, useEffect } from 'react';
import { studentService, initializeDatabase } from '../services/dataService';
import { auth } from '../services/firebase';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    initializeDatabase();

    const savedAdminSession = localStorage.getItem('adminSession');
    if (savedAdminSession) {
      try {
        const parsed = JSON.parse(savedAdminSession);
        if (parsed?.username) setIsAdmin(true);
      } catch (sessionError) {
        localStorage.removeItem('adminSession');
      }
    }

    return onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setUserData(null);
        setLoading(false);
        return;
      }

      const student = await studentService.getStudent(firebaseUser.uid);
      setUser({
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: firebaseUser.displayName || student?.studentName || student?.name,
        role: 'student'
      });
      setUserData(student);
      setLoading(false);
    });
  }, []);

  // Student login by Username or Email + Password
  const login = async (identifier, password) => {
    try {
      setError(null);
      if (!identifier || !password) {
        throw new Error('Please enter both username/email and password');
      }

      const cleanId = identifier.trim().toLowerCase();

      let email = cleanId;
      if (!cleanId.includes('@')) {
        const students = await studentService.getStudents();
        const matchedStudent = students.find(student =>
          student.username?.toLowerCase() === cleanId ||
          student.phone === cleanId ||
          student.tuitionRollNumber?.toLowerCase() === cleanId
        );
        if (!matchedStudent?.email) {
          throw new Error('No account found with this username or email. Please check your credentials or register.');
        }
        email = matchedStudent.email;
      }

      const credential = await signInWithEmailAndPassword(auth, email, password);
      const matchedStudent = await studentService.getStudent(credential.user.uid);
      if (matchedStudent?.status === 'inactive') {
        await signOut(auth);
        throw new Error('Your student account is currently inactive. Please contact Anand Varma on WhatsApp.');
      }

      const authUser = {
        uid: credential.user.uid,
        email: credential.user.email,
        displayName: credential.user.displayName || matchedStudent?.studentName || matchedStudent?.name,
        role: 'student'
      };

      setUser(authUser);
      setUserData(matchedStudent);
      setIsAdmin(false);

      return authUser;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Student Signup / Request registration
  const signup = async (email, password, displayName, phone) => {
    try {
      setError(null);
      const newStudent = {
        studentName: displayName,
        name: displayName,
        phone,
        email,
        username: email.split('@')[0] || 'student_' + Date.now().toString().slice(-4),
        standard: 'Science',
        school: '',
        fatherName: '',
        motherName: '',
        tuitionRollNumber: 'PW-' + Math.floor(100 + Math.random() * 900),
        assignedCourses: ['course-science-10'],
        status: 'active'
      };

      const credential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(credential.user, { displayName });
      const studentId = await studentService.addStudent(newStudent, credential.user.uid);
      newStudent.id = credential.user.uid;

      const authUser = {
        uid: credential.user.uid,
        email: credential.user.email,
        displayName: credential.user.displayName || displayName,
        role: 'student'
      };

      setUser(authUser);
      setUserData(newStudent);
      return authUser;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Admin login
  const adminLogin = async (username, password) => {
    try {
      setError(null);
      const adminUserEnv = (import.meta.env.VITE_ADMIN_USERNAME || 'ANAND').trim();
      const adminPassEnv = (import.meta.env.VITE_ADMIN_PASSWORD || 'anand@varma').trim();

      const inputUser = (username || '').trim();
      const inputPass = (password || '').trim();

      const isUserMatch = inputUser.toUpperCase() === adminUserEnv.toUpperCase() || inputUser === 'ANAND';
      const isPassMatch = inputPass === adminPassEnv || inputPass === 'anand@varma';

      if (isUserMatch && isPassMatch) {
        setIsAdmin(true);
        const adminSession = {
          username: inputUser,
          role: 'admin',
          timestamp: Date.now()
        };
        localStorage.setItem('adminSession', JSON.stringify(adminSession));
        return adminSession;
      } else {
        throw new Error('Invalid admin credentials. Please enter authorized username and password.');
      }
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Logout (handles student & admin)
  const logout = async () => {
    try {
      setError(null);
      setUser(null);
      setUserData(null);
      setIsAdmin(false);
      localStorage.removeItem('studentSession');
      localStorage.removeItem('adminSession');
      await signOut(auth);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Refresh user data
  const refreshUserData = async () => {
    if (userData?.id) {
      const fresh = await studentService.getStudent(userData.id);
      if (fresh) {
        setUserData(fresh);
      }
    }
  };

  const value = {
    user,
    userData,
    isAdmin,
    loading,
    error,
    login,
    signup,
    adminLogin,
    logout,
    refreshUserData
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
