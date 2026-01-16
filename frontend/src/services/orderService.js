import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const orderService = {
  getMyOrders: async () => {
    const response = await axios.get(`${API_BASE_URL}/api/orders`);
    return response.data;
  },
  getAllOrders: async () => {
    const response = await axios.get(`${API_BASE_URL}/api/admin/orders`);
    return response.data;
  }
};
