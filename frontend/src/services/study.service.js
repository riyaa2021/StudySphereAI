import api from "../api/axios";

export const startSession = async (payload) => {
  const res = await api.post("/study/start", payload);
  return res.data.data;
};

export const pauseSession = async (sessionId) => {
  const res = await api.post("/study/pause", { sessionId });
  return res.data.data;
};

export const resumeSession = async (sessionId) => {
  const res = await api.post("/study/resume", { sessionId });
  return res.data.data;
};

export const stopSession = async (sessionId, interrupted = false) => {
  const res = await api.post("/study/stop", { sessionId, interrupted });
  return res.data.data;
};

export const getCurrentSession = async (notebookId) => {
  const res = await api.get(`/study/current?notebookId=${notebookId}`);
  return res.data.data;
};

export const getHistory = async (params) => {
  const query = new URLSearchParams(params).toString();
  const res = await api.get(`/study/history?${query}`);
  return res.data.data;
};

export const completePomodoro = async (sessionId) => {
  const res = await api.post(`/study/complete-pomodoro`, { sessionId });
  return res.data.data;
};

export const getNotebookStatistics = async (notebookId) => {
  const res = await api.get(`/study/notebook/${notebookId}/statistics`);
  return res.data.data;
};

export const getDashboardStats = async () => {
  const res = await api.get(`/study/dashboard`);
  return res.data.data;
};
