// client/src/services/submissionService.js
import api from "./api";

export async function submitAssignment(assignmentId, { fileUrl }) {
  const res = await api.post(`/assignments/${assignmentId}/submissions`, { fileUrl });
  return res.data;
}

export async function getMySubmission(assignmentId) {
  const res = await api.get(`/assignments/${assignmentId}/submissions/mine`);
  return res.data;
}

export async function getAllSubmissionsForAssignment(assignmentId) {
  const res = await api.get(`/assignments/${assignmentId}/submissions`);
  return res.data;
}

export async function gradeSubmission(submissionId, score) {
  const res = await api.patch(`/submissions/${submissionId}/grade`, { score });
  return res.data;
}