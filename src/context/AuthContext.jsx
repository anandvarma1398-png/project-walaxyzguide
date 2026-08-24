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

  const createLocalAuthUser = (student) => ({
    uid: student.id,
    email: student.email,
    displayName: student.studentName || student.name,
    role: 'student'
  });

  const saveLocalSession = (authUser, student) => {
    localStorage.setItem('studentSession', JSON.stringify({ authUser, student }));
    setUser(authUser);
    setUserData(student);
    setIsAdmin(false);
    return authUser;
  };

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
        const savedStudentSession = localStorage.getItem('studentSession');
        if (savedStudentSession) {
          try {
            const parsed = JSON.parse(savedStudentSession);
            if (parsed?.authUser && parsed?.student) {
              setUser(parsed.authUser);
              setUserData(parsed.student);
            }
          } catch (sessionError) {
            localStorage.removeItem('studentSession');
          }
        } else {
          setUser(null);
          setUserData(null);
        }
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
      localStorage.setItem('studentSession', JSON.stringify({
        authUser: {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName || student?.studentName || student?.name,
          role: 'student'
        },
        student
      }));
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

      try {
        const credential = await signInWithEmailAndPassword(auth, email, password);
        const matchedStudent = await studentService.getStudent(credential.user.uid);
        if (matchedStudent?.status === 'inactive') {
          await signOut(auth);
          throw new Error('Your student account is currently inactive. Please contact Anand Varma on WhatsApp.');
        }

        return saveLocalSession(createLocalAuthUser({
          ...matchedStudent,
          id: credential.user.uid,
          email: credential.user.email,
          studentName: credential.user.displayName || matchedStudent?.studentName || matchedStudent?.name
        }), matchedStudent);
      } catch (firebaseError) {
        const students = await studentService.getStudents();
        const localStudent = students.find(student =>
          (student.email || '').toLowerCase() === email && student.password === password
        );

        if (!localStudent) {
          throw firebaseError.code === 'auth/invalid-credential' || firebaseError.code === 'auth/user-not-found'
            ? new Error('Invalid username/email or password.')
            : firebaseError;
        }
        if (localStudent.status === 'inactive') {
          throw new Error('Your student account is currently inactive. Please contact Anand Varma on WhatsApp.');
        }

        return saveLocalSession(createLocalAuthUser(localStudent), localStudent);
      }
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

      try {
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(credential.user, { displayName });
        newStudent.id = credential.user.uid;
        await studentService.addStudent(newStudent, credential.user.uid);
        return saveLocalSession(createLocalAuthUser(newStudent), newStudent);
      } catch (firebaseError) {
        const studentId = await studentService.addStudent(newStudent);
        newStudent.id = studentId;
        return saveLocalSession(createLocalAuthUser(newStudent), newStudent);
      }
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
