import { createContext, useEffect, useState } from "react";

// The context object itself. Pages/components read from it with useContext.
export const StudentContext = createContext(null);

// Pretend this is a call to a backend. We fake latency with setTimeout so
// the useEffect below has something real to demonstrate (loading state,
// cleanup on unmount, etc).
function fetchInitialStudents() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: "STU-1001",
          name: "Aryan Upadhyay",
          grade: "10th",
          email: "aryan9044@example.com",
          phone: "+91 98765 43210",
          guardian: "Rakesh Sharma",
          enrolled: "2023-06-12",
        },
        {
          id: "STU-1002",
          name: "Rohan Mehta",
          grade: "9th",
          email: "rohan.mehta@example.com",
          phone: "+91 98123 45678",
          guardian: "Sunita Mehta",
          enrolled: "2024-04-01",
        },
        {
          id: "STU-1003",
          name: "Priya Nair",
          grade: "12th",
          email: "priya.nair@example.com",
          phone: "+91 90000 11223",
          guardian: "Suresh Nair",
          enrolled: "2021-06-20",
        },
        {
          id: "STU-1004",
          name: "Kabir Singh",
          grade: "11th",
          email: "kabir.singh@example.com",
          phone: "+91 99887 66554",
          guardian: "Harpreet Singh",
          enrolled: "2022-06-15",
        },
      ]);
    }, 400);
  });
}

let nextId = 1005;

export function StudentProvider({ children }) {
  // useState: the single source of truth for the roster + loading flag.
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect: runs once on mount to "load" the roster, with a cleanup
  // guard so we never call setState after the provider has unmounted.
  useEffect(() => {
    let cancelled = false;

    fetchInitialStudents().then((data) => {
      if (!cancelled) {
        setStudents(data);
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  function addStudent(student) {
    const newStudent = {
      ...student,
      id: `STU-${nextId++}`,
      enrolled: new Date().toISOString().slice(0, 10),
    };
    setStudents((prev) => [newStudent, ...prev]);
    return newStudent;
  }

  function deleteStudent(id) {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }

  function getStudentById(id) {
    return students.find((s) => s.id === id);
  }

  const value = {
    students,
    loading,
    addStudent,
    deleteStudent,
    getStudentById,
  };

  return (
    <StudentContext.Provider value={value}>
      {children}
    </StudentContext.Provider>
  );
}
