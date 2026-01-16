import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const cartService = {
  getCart: async () => {
    const response = await axios.get(`${API_BASE_URL}/api/cart`);
    return response.data;
  },
  addToCart: async (productId, quantity = 1) => {
    const response = await axios.post(`${API_BASE_URL}/api/cart/add`, {
      productId,
      quantity
    });
    return response.data;
  },
  removeFromCart: async (productId) => {
    const response = await axios.post(`${API_BASE_URL}/api/cart/remove`, {
      productId
    });
    return response.data;
  },
  removeItemById: async (itemId) => {
    const response = await axios.post(`${API_BASE_URL}/api/cart/remove-item`, {
      itemId
    });
    return response.data;
  },
  updateQuantity: async (productId, quantity) => {
    const response = await axios.put(`${API_BASE_URL}/api/cart/update`, {
      productId,
      quantity
    });
    return response.data;
  },
  clearCart: async () => {
    const response = await axios.delete(`${API_BASE_URL}/api/cart/clear`);
    return response.data;
  },
  checkout: async (shippingAddress) => {
    const response = await axios.post(`${API_BASE_URL}/api/checkout`, {
      shippingAddress
    });
    return response.data;
  }
};
