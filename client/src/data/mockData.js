// client/src/data/mockData.js
export const mockUsers = [
  { _id: "u1", name: "Aditi Sharma", email: "aditi@student.com", role: "student" },
  { _id: "u2", name: "Prof. Rao",   email: "rao@instructor.com", role: "instructor" },
  { _id: "u3", name: "Admin User",  email: "admin@edu.com",      role: "admin" },
];

export const mockCourses = [
  {
    _id: "c1",
    title: "Data Structures & Algorithms",
    description: "Core DSA concepts with problem solving.",
    instructorId: "u2",
    enrolledStudentIds: ["u1"],
    createdAt: "2025-01-10",
  },
  {
    _id: "c2",  
    title: "Web Development Basics",
    description: "HTML, CSS, JS fundamentals.",
    instructorId: "u2",
    enrolledStudentIds: [],
    createdAt: "2025-02-01",
  },
];

export const mockModules = [
  { _id: "m1", courseId: "c1", title: "Arrays & Strings", order: 1 },
  { _id: "m2", courseId: "c1", title: "Linked Lists",      order: 2 },
];

export const mockLectures = [
  { _id: "l1", moduleId: "m1", title: "Intro to Arrays", youtubeId: "dQw4w9WgXcQ", order: 1 },
  { _id: "l2", moduleId: "m1", title: "Two Pointer Technique", youtubeId: "dQw4w9WgXcQ", order: 2 },
];

export const mockAssignments = [
  {
    _id: "a1",
    courseId: "c1",
    title: "Assignment 1: Array Problems",
    description: "Solve the 5 problems on arrays.",
    dueDate: "2025-12-01",
    maxScore: 100,
  },
  {
    _id: "a2",
    courseId: "c1",
    title: "Assignment 2: Linked List Problems",
    description: "Solve the 5 problems on linked lists.",
    dueDate: "2025-12-15",
    maxScore: 100,
  },
];


export const mockSubmissions = [
  { _id: "s1", assignmentId: "a1", studentId: "u1", fileUrl: null, score: null, submittedAt: null },
  { _id: "s2", assignmentId: "a2", studentId: "u1", fileUrl: null, score: null, submittedAt: null },
];