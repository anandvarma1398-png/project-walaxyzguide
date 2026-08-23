import React, { createContext, useState, useContext, useEffect } from 'react';
import { studentService, initializeDatabase } from '../services/dataService';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Restore sessions from localStorage on load
  useEffect(() => {
    try {
      initializeDatabase();

      // Check admin session
      const savedAdminSession = localStorage.getItem('adminSession');
      if (savedAdminSession) {
        const parsed = JSON.parse(savedAdminSession);
        if (parsed && parsed.username) {
          setIsAdmin(true);
        }
      }

      // Check student session
      const savedStudentSession = localStorage.getItem('studentSession');
      if (savedStudentSession) {
        const student = JSON.parse(savedStudentSession);
        if (student && student.id) {
          setUser({ uid: student.id, email: student.email, displayName: student.studentName || student.name });
          setUserData(student);
        }
      }
    } catch (e) {
      console.error('Session restoration error:', e);
    } finally {
      setLoading(false);
    }
  }, []);

  // Student login by Username or Email + Password
  const login = async (identifier, password) => {
    try {
      setError(null);
      if (!identifier || !password) {
        throw new Error('Please enter both username/email and password');
      }

      const students = await studentService.getStudents();
      const cleanId = identifier.trim().toLowerCase();

      const matchedStudent = students.find(s => 
        (s.username && s.username.toLowerCase() === cleanId) ||
        (s.email && s.email.toLowerCase() === cleanId) ||
        (s.phone && s.phone === cleanId) ||
        (s.tuitionRollNumber && s.tuitionRollNumber.toLowerCase() === cleanId)
      );

      if (!matchedStudent) {
        throw new Error('No account found with this username or email. Please check your credentials or register.');
      }

      if (matchedStudent.status === 'inactive') {
        throw new Error('Your student account is currently inactive. Please contact Anand Varma on WhatsApp.');
      }

      // Verify password
      const storedPassword = matchedStudent.password || 'password123';
      if (storedPassword !== password) {
        throw new Error('Invalid password. Please try again or use Forgot Password.');
      }

      // Login success
      const authUser = {
        uid: matchedStudent.id,
        email: matchedStudent.email,
        displayName: matchedStudent.studentName || matchedStudent.name || matchedStudent.username,
        role: 'student'
      };

      setUser(authUser);
      setUserData(matchedStudent);
      setIsAdmin(false);
      localStorage.setItem('studentSession', JSON.stringify(matchedStudent));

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
        password: password || 'password123',
        standard: 'Science',
        school: '',
        fatherName: '',
        motherName: '',
        tuitionRollNumber: 'PW-' + Math.floor(100 + Math.random() * 900),
        assignedCourses: ['course-science-10'],
        status: 'active'
      };

      const studentId = await studentService.addStudent(newStudent);
      newStudent.id = studentId;

      const authUser = {
        uid: studentId,
        email,
        displayName,
        role: 'student'
      };

      setUser(authUser);
      setUserData(newStudent);
      localStorage.setItem('studentSession', JSON.stringify(newStudent));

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
        localStorage.setItem('studentSession', JSON.stringify(fresh));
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
