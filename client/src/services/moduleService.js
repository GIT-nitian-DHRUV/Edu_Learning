// client/src/services/moduleService.js
import api from "./api";

export async function getModulesForCourse(courseId) {
  const res = await api.get(`/courses/${courseId}/modules`);
  return res.data;
}

export async function getModuleById(moduleId) {
  const res = await api.get(`/modules/${moduleId}`);
  return res.data;
}

export async function createModule(courseId, { title, order }) {
  const res = await api.post(`/courses/${courseId}/modules`, { title, order });
  return res.data;
}