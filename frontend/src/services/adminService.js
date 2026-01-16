import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const adminService = {
  getStats: async () => {
    const response = await axios.get(`${API_BASE_URL}/api/admin/stats`);
    return response.data;
  },
  getProducts: async () => {
    const response = await axios.get(`${API_BASE_URL}/api/products`);
    return response.data;
  },
  createProduct: async (payload) => {
    const response = await axios.post(`${API_BASE_URL}/api/admin/products`, payload);
    return response.data;
  },
  updateProduct: async (id, payload) => {
    const response = await axios.put(`${API_BASE_URL}/api/admin/products/${id}`, payload);
    return response.data;
  },
  deleteProduct: async (id) => {
    const response = await axios.delete(`${API_BASE_URL}/api/admin/products/${id}`);
    return response.data;
  },
  getCategories: async () => {
    const response = await axios.get(`${API_BASE_URL}/api/categories`);
    return response.data;
  },
  getAdminCategories: async () => {
    const response = await axios.get(`${API_BASE_URL}/api/admin/categories`);
    return response.data;
  },
  createCategory: async (payload) => {
    const response = await axios.post(`${API_BASE_URL}/api/admin/categories`, payload);
    return response.data;
  },
  updateCategory: async (id, payload) => {
    const response = await axios.put(`${API_BASE_URL}/api/admin/categories/${id}`, payload);
    return response.data;
  },
  deleteCategory: async (id) => {
    const response = await axios.delete(`${API_BASE_URL}/api/admin/categories/${id}`);
    return response.data;
  },
  getUsers: async () => {
    const response = await axios.get(`${API_BASE_URL}/api/admin/users`);
    return response.data;
  },
  deleteUser: async (id) => {
    const response = await axios.delete(`${API_BASE_URL}/api/admin/users/${id}`);
    return response.data;
  },
  updateUserRole: async (id, role) => {
    const response = await axios.put(`${API_BASE_URL}/api/admin/users/${id}/role`, { role });
    return response.data;
  },
  updateUserBlock: async (id, isBlocked) => {
    const response = await axios.put(`${API_BASE_URL}/api/admin/users/${id}/block`, {
      isBlocked
    });
    return response.data;
  },
  uploadImage: async (file) => {
    const formData = new FormData();
    formData.append('image', file);
    const response = await axios.post(`${API_BASE_URL}/api/upload`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  }
};
