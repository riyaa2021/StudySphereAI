// notebook service placeholder
import api from "../api/axios";

export const getNotebooks = async () => {
  const response = await api.get(
    "/notebooks"
  );

  return response.data.data;
};

export const getNotebook = async (id) => {
  const response = await api.get(`/notebooks/${id}`);
  return response.data.data;
};

export const createNotebook = async (
  notebookData
) => {
  const response = await api.post(
    "/notebooks",
    notebookData
  );
  return response.data.data;
};

export const updateNotebook = async (
  id,
  notebookData
) => {
  const response = await api.put(
    `/notebooks/${id}`,
    notebookData
  );
  return response.data.data;
};

export const deleteNotebook = async (
  id
) => {
  const response = await api.delete(
    `/notebooks/${id}`
  );
  return response.data.data;
};