import api from "../api/axios";

export const summarizeNote = async (noteId) => {
  const response = await api.post("/ai/summarize", {
    noteId,
  });
  return response.data.data;
};

export const chatWithNote = async (
  noteId,
  question
) => {
  const response = await api.post("/ai/chat", {
    noteId,
    question,
  });
  return response.data.data;
};

export const getChatHistory = async (
  noteId
) => {
  const response = await api.get(
    `/ai/history/${noteId}`
  );
  return response.data.data;
};