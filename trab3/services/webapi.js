import { urls, GetFetch, PostFetch, DeleteFetch } from './apiBase';

const login = (data) => {
  return PostFetch(urls.LOGIN, data);
};

const register = (data) => {
  return PostFetch(urls.USER_CREATE, data);
};

const getUsers = (page = 1, limit = 10) => {
  return GetFetch(`/users`, { page, limit });
};

const getPosts = (page = 1, limit = 10) => {
  return GetFetch(`/posts`, { page, limit });
};

const createPost = (data) => {
  return PostFetch(`/posts`, data);
};

const deletePost = (id) => {
  return DeleteFetch(`/posts/${id}`);
};

export const apiDefault = {
  login,
  register,
  getUsers,
  getPosts,
  createPost,
  deletePost,
};
