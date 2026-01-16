import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const productService = {
  getProducts: async (filters = {}) => {
    const response = await axios.get(`${API_BASE_URL}/api/products`, {
      params: filters
    });
    return response.data;
  },
  getProductById: async (id) => {
    const response = await axios.get(`${API_BASE_URL}/api/products/${id}`);
    return response.data;
  },
  getTopSelling: async () => {
    const response = await axios.get(`${API_BASE_URL}/api/products/filter/top-selling`);
    return response.data;
  },
  getOffers: async () => {
    const response = await axios.get(`${API_BASE_URL}/api/products/filter/offers`);
    return response.data;
  },
  getCategories: async () => {
    const response = await axios.get(`${API_BASE_URL}/api/categories`);
    return response.data;
  }
};
