// client/src/services/assignmentService.js
import api from "./api";

export async function getAssignmentsForCourse(courseId) {
  const res = await api.get(`/courses/${courseId}/assignments`);
  return res.data;
}

export async function getAssignmentById(assignmentId) {
  const res = await api.get(`/assignments/${assignmentId}`);
  return res.data;
}

export async function createAssignment(courseId, { title, description, dueDate, maxScore }) {
  const res = await api.post(`/courses/${courseId}/assignments`, { title, description, dueDate, maxScore });
  return res.data;
}