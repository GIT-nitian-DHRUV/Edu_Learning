// client/src/services/courseService.js
import api from "./api";

export async function getAllCourses() {
  const res = await api.get("/courses");
  return res.data;
}

export async function getCourseById(courseId) {
  const res = await api.get(`/courses/${courseId}`);
  return res.data;
}

export async function createCourse({ title, description }) {
  const res = await api.post("/courses", { title, description });
  return res.data;
}

export async function enrollInCourse(courseId) {
  const res = await api.post(`/courses/${courseId}/enroll`);
  return res.data;
}