import axios from 'axios';

let authToken = null;

export const api = axios.create({
  baseURL: 'https://simple-api-ngvw.onrender.com',
  timeout: 5000,
});

api.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
});

export const setAuthToken = (token) => {
  authToken = token;
};
