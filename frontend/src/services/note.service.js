// note service placeholder
import api from "../api/axios";

export const createNote = async (noteData) => {
  const response = await api.post(
    "/notes",
    noteData
  );

  return response.data.data;
};

export const getNotesByNotebook = async (
  notebookId
) => {
  const response = await api.get(
    `/notebooks/${notebookId}/notes`
  );

  return response.data.data;
};

export const getNote = async (id) => {
  const response = await api.get(
    `/notes/${id}`
  );

  return response.data.data;
};

export const updateNote = async (
  id,
  noteData
) => {
  const response = await api.put(
    `/notes/${id}`,
    noteData
  );

  return response.data.data;
};

export const deleteNote = async (id) => {
  const response = await api.delete(
    `/notes/${id}`
  );

  return response.data.data;
};

export const pinNote = async (id) => {
  const response = await api.patch(
    `/notes/${id}/pin`
  );

  return response.data.data;
};

export const unpinNote = async (id) => {
  const response = await api.patch(
    `/notes/${id}/unpin`
  );

  return response.data.data;
};

export const searchNotes = async (
  query
) => {
  const response = await api.get(
    `/notes/search?q=${query}`
  );

  return response.data.data;
};