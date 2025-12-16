import { api } from './api';

export const PostFetch = (url, params) => api.post(url, params);
export const GetFetch = (url, params) => api.get(url, { params });
export const DeleteFetch = (url) => api.delete(url);

export const urls = {
  LOGIN: '/login',
  USER_CREATE: '/users',
};
