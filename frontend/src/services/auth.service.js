import api from "../api/axios";

const register = async (userData) => {
  const response = await api.post(
    "/auth/register",
    userData
  );

  return response.data.data;
};

const login = async (credentials) => {
  const response = await api.post(
    "/auth/login",
    credentials
  );

  return response.data.data;
};

const getCurrentUser = async () => {
  const response = await api.get("/auth/me");

  return response.data.data;
};

export {
  register,
  login,
  getCurrentUser,
};