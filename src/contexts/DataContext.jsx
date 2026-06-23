import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  INITIAL_STUDENTS,
  INITIAL_TEACHERS,
  INITIAL_COURSES,
  INITIAL_PERIODS,
  INITIAL_GRADES,
  INITIAL_PAYMENTS,
  INITIAL_ATTENDANCE,
  INITIAL_ACADEMIC_HISTORY
} from '../data/mockData';

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  // Load initial states from localStorage if they exist, else load from mockData
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('utm_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [teachers, setTeachers] = useState(() => {
    const saved = localStorage.getItem('utm_teachers');
    return saved ? JSON.parse(saved) : INITIAL_TEACHERS;
  });

  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem('utm_courses');
    return saved ? JSON.parse(saved) : INITIAL_COURSES;
  });

  const [periods, setPeriods] = useState(() => {
    const saved = localStorage.getItem('utm_periods');
    return saved ? JSON.parse(saved) : INITIAL_PERIODS;
  });

  const [grades, setGrades] = useState(() => {
    const saved = localStorage.getItem('utm_grades');
    return saved ? JSON.parse(saved) : INITIAL_GRADES;
  });

  const [payments, setPayments] = useState(() => {
    const saved = localStorage.getItem('utm_payments');
    return saved ? JSON.parse(saved) : INITIAL_PAYMENTS;
  });

  const [attendance, setAttendance] = useState(() => {
    const saved = localStorage.getItem('utm_attendance');
    return saved ? JSON.parse(saved) : INITIAL_ATTENDANCE;
  });

  const [academicHistory, setAcademicHistory] = useState(() => {
    const saved = localStorage.getItem('utm_academic_history');
    return saved ? JSON.parse(saved) : INITIAL_ACADEMIC_HISTORY;
  });

  // Save states to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('utm_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('utm_teachers', JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    localStorage.setItem('utm_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('utm_periods', JSON.stringify(periods));
  }, [periods]);

  useEffect(() => {
    localStorage.setItem('utm_grades', JSON.stringify(grades));
  }, [grades]);

  useEffect(() => {
    localStorage.setItem('utm_payments', JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem('utm_attendance', JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    localStorage.setItem('utm_academic_history', JSON.stringify(academicHistory));
  }, [academicHistory]);

  // --- CRUD ACTIONS ---

  // Student Actions
  const addStudent = (student) => {
    const newStudent = {
      ...student,
      id: students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1,
      enrolledCourses: []
    };
    setStudents(prev => [...prev, newStudent]);
  };

  const updateStudent = (id, updatedData) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, ...updatedData } : s));
  };

  const deleteStudent = (id) => {
    setStudents(prev => prev.filter(s => s.id !== id));
    // Remove from grades, payments, etc if desired
  };

  const enrollCourse = (studentId, courseId) => {
    // 1. Check if course has slots
    const course = courses.find(c => c.id === courseId);
    if (!course) return { success: false, message: 'Curso no encontrado.' };
    if (course.available <= 0) return { success: false, message: 'No hay cupos disponibles.' };

    // 2. Check if student already enrolled
    const student = students.find(s => s.id === studentId);
    if (!student) return { success: false, message: 'Estudiante no encontrado.' };
    if (student.enrolledCourses.includes(courseId)) {
      return { success: false, message: 'El estudiante ya está matriculado en este curso.' };
    }

    // 3. Update student enrolled courses
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        return { ...s, enrolledCourses: [...s.enrolledCourses, courseId] };
      }
      return s;
    }));

    // 4. Update course available/enrolled slots
    setCourses(prev => prev.map(c => {
      if (c.id === courseId) {
        return {
          ...c,
          available: c.available - 1,
          enrolled: c.enrolled + 1,
          students: [...c.students, studentId]
        };
      }
      return c;
    }));

    // 5. Initialize grades for this course
    const newGrade = {
      id: grades.length > 0 ? Math.max(...grades.map(g => g.id)) + 1 : 1,
      studentId,
      courseId,
      parcial1: 0,
      parcial2: 0,
      final: 0,
      finalGrade: 0,
      status: 'Pendiente'
    };
    setGrades(prev => [...prev, newGrade]);

    return { success: true, message: 'Matrícula realizada con éxito.' };
  };

  const unenrollCourse = (studentId, courseId) => {
    // Update student
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        return { ...s, enrolledCourses: s.enrolledCourses.filter(cid => cid !== courseId) };
      }
      return s;
    }));

    // Update course
    setCourses(prev => prev.map(c => {
      if (c.id === courseId) {
        return {
          ...c,
          available: c.available + 1,
          enrolled: Math.max(0, c.enrolled - 1),
          students: c.students.filter(sid => sid !== studentId)
        };
      }
      return c;
    }));

    // Delete grades entry for this course
    setGrades(prev => prev.filter(g => !(g.studentId === studentId && g.courseId === courseId)));

    return { success: true, message: 'Curso desmatriculado con éxito.' };
  };

  // Teacher Actions
  const addTeacher = (teacher) => {
    const newTeacher = {
      ...teacher,
      id: teachers.length > 0 ? Math.max(...teachers.map(t => t.id)) + 1 : 1,
      courses: []
    };
    setTeachers(prev => [...prev, newTeacher]);
  };

  const updateTeacher = (id, updatedData) => {
    setTeachers(prev => prev.map(t => t.id === id ? { ...t, ...updatedData } : t));
  };

  const deleteTeacher = (id) => {
    setTeachers(prev => prev.filter(t => t.id !== id));
  };

  // Course Actions
  const addCourse = (course) => {
    const newCourse = {
      ...course,
      id: courses.length > 0 ? Math.max(...courses.map(c => c.id)) + 1 : 101,
      enrolled: 0,
      available: course.available || 30,
      students: []
    };
    setCourses(prev => [...prev, newCourse]);
  };

  const updateCourse = (id, updatedData) => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, ...updatedData } : c));
  };

  const deleteCourse = (id) => {
    setCourses(prev => prev.filter(c => c.id !== id));
    // Remove from students enrolled list
    setStudents(prev => prev.map(s => ({
      ...s,
      enrolledCourses: s.enrolledCourses.filter(cid => cid !== id)
    })));
  };

  // Period Actions
  const addPeriod = (period) => {
    const newPeriod = {
      ...period,
      id: periods.length > 0 ? Math.max(...periods.map(p => p.id)) + 1 : 1
    };
    // If activating this period, disable others
    if (newPeriod.isActive) {
      setPeriods(prev => prev.map(p => ({ ...p, isActive: false })).concat(newPeriod));
    } else {
      setPeriods(prev => [...prev, newPeriod]);
    }
  };

  const updatePeriod = (id, updatedData) => {
    setPeriods(prev => {
      const updated = prev.map(p => p.id === id ? { ...p, ...updatedData } : p);
      // Ensure only one is active
      if (updatedData.isActive) {
        return updated.map(p => p.id === id ? p : { ...p, isActive: false });
      }
      return updated;
    });
  };

  const deletePeriod = (id) => {
    setPeriods(prev => prev.filter(p => p.id !== id));
  };

  // Grade Actions (Teachers enter grades)
  const saveStudentGrade = (studentId, courseId, parcial1, parcial2, final) => {
    const p1 = parseFloat(parcial1) || 0;
    const p2 = parseFloat(parcial2) || 0;
    const fin = parseFloat(final) || 0;
    const finalGrade = Math.round((p1 * 0.3 + p2 * 0.3 + fin * 0.4) * 10) / 10;
    const status = finalGrade >= 70 ? 'Aprobado' : 'Reprobado';

    setGrades(prev => {
      const exists = prev.some(g => g.studentId === studentId && g.courseId === courseId);
      if (exists) {
        return prev.map(g => (g.studentId === studentId && g.courseId === courseId)
          ? { ...g, parcial1: p1, parcial2: p2, final: fin, finalGrade, status }
          : g
        );
      } else {
        const newGradeId = prev.length > 0 ? Math.max(...prev.map(g => g.id)) + 1 : 1;
        return [...prev, { id: newGradeId, studentId, courseId, parcial1: p1, parcial2: p2, final: fin, finalGrade, status }];
      }
    });
  };

  // Attendance Actions (Teachers record attendance)
  const saveAttendanceList = (courseId, date, attendanceRecords) => {
    // attendanceRecords: array of { studentId, status }
    setAttendance(prev => {
      // Filter out existing records for this course and date
      const filtered = prev.filter(a => !(a.courseId === courseId && a.date === date));
      
      const newRecords = attendanceRecords.map((record, index) => ({
        id: (prev.length > 0 ? Math.max(...prev.map(a => a.id)) : 0) + index + 1,
        studentId: record.studentId,
        courseId,
        date,
        status: record.status
      }));

      return [...filtered, ...newRecords];
    });
  };

  // Payment Actions (Finance registers a payment / Student simulated payment)
  const registerPayment = (studentId, concept, amount, method, status = 'Pagado') => {
    const newPayment = {
      id: payments.length > 0 ? Math.max(...payments.map(p => p.id)) + 1 : 1,
      studentId,
      concept,
      amount: parseFloat(amount),
      date: new Date().toISOString().split('T')[0],
      method,
      status
    };

    setPayments(prev => [newPayment, ...prev]);

    return { success: true, payment: newPayment };
  };

  // Pay a pending transaction (Student simulated payment)
  const payPendingTransaction = (paymentId) => {
    setPayments(prev => prev.map(p => p.id === paymentId ? { ...p, status: 'Pagado', date: new Date().toISOString().split('T')[0] } : p));
  };

  return (
    <DataContext.Provider value={{
      students,
      teachers,
      courses,
      periods,
      grades,
      payments,
      attendance,
      academicHistory,
      addStudent,
      updateStudent,
      deleteStudent,
      enrollCourse,
      unenrollCourse,
      addTeacher,
      updateTeacher,
      deleteTeacher,
      addCourse,
      updateCourse,
      deleteCourse,
      addPeriod,
      updatePeriod,
      deletePeriod,
      saveStudentGrade,
      saveAttendanceList,
      registerPayment,
      payPendingTransaction
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData debe usarse dentro de un DataProvider');
  }
  return context;
};
