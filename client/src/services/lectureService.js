// client/src/services/lectureService.js
import api from "./api";

export async function getLecturesForModule(moduleId) {
  const res = await api.get(`/modules/${moduleId}/lectures`);
  return res.data;
}

export async function getLectureById(lectureId) {
  const res = await api.get(`/lectures/${lectureId}`);
  return res.data;
}

export async function createLecture(moduleId, { title, youtubeId, order }) {
  const res = await api.post(`/modules/${moduleId}/lectures`, { title, youtubeId, order });
  return res.data;
}