import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { cartService } from '../services/cartService';
import { formatCurrencyJPY } from '../utils/format';

const CheckoutPage = () => {
  const [cart, setCart] = useState({ items: [] });
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    addressLine: '',
    city: '',
    postalCode: '',
    country: 'Japan'
  });
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  const loadCart = async () => {
    const data = await cartService.getCart();
    setCart(data);
  };

  useEffect(() => {
    const init = async () => {
      try {
        await loadCart();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load cart');
      }
    };
    init();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    const phoneRegex = /^[0-9+\-()\s]{8,20}$/;
    const postalRegex = /^\d{3}-?\d{4}$/;
    const hasLetters = /[A-Za-z]/;

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      setError('Full name must be at least 2 characters');
      return;
    }
    if (!hasLetters.test(formData.fullName.trim())) {
      setError('Full name must include letters');
      return;
    }
    if (!phoneRegex.test(formData.phone.trim())) {
      setError('Phone must be 8-20 characters and digits only');
      return;
    }
    if (!formData.addressLine.trim() || formData.addressLine.trim().length < 5) {
      setError('Address must be at least 5 characters');
      return;
    }
    if (!hasLetters.test(formData.addressLine.trim())) {
      setError('Address must include letters');
      return;
    }
    if (!formData.city.trim() || formData.city.trim().length < 2) {
      setError('City must be at least 2 characters');
      return;
    }
    if (!hasLetters.test(formData.city.trim())) {
      setError('City must include letters');
      return;
    }
    if (formData.postalCode.trim() && !postalRegex.test(formData.postalCode.trim())) {
      setError('Postal code format: 150-0002 or 1500002');
      return;
    }

    try {
      const shippingAddress = {
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        addressLine: formData.addressLine.trim(),
        city: formData.city.trim(),
        postalCode: formData.postalCode.trim(),
        country: formData.country.trim()
      };
      const result = await cartService.checkout(shippingAddress);
      setOrder(result);
    } catch (err) {
      const apiErrors = err.response?.data?.errors;
      if (Array.isArray(apiErrors) && apiErrors.length > 0) {
        setError(apiErrors.map((item) => item.message).join(' | '));
      } else {
        setError(err.response?.data?.message || 'Checkout failed');
      }
    }
  };

  const total = cart.items?.reduce((sum, item) => {
    return sum + item.productId.price * item.quantity;
  }, 0);

  if (order) {
    return (
      <div className="container py-5">
        <div className="card shadow-sm">
          <div className="card-body text-center">
            <h2 className="admin-title mb-3">Order Confirmed</h2>
            <p className="text-muted">Order ID: {order.orderId}</p>
            <p className="fw-semibold">
              Total paid: {formatCurrencyJPY(order.amount)}
            </p>
            <p className="text-muted">Thank you for your purchase.</p>
            <div className="d-flex justify-content-center gap-2">
              <Link className="btn btn-amazon" to="/orders">
                View Orders
              </Link>
              <Link className="btn btn-outline-secondary" to="/products">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h1 className="admin-title mb-4">Checkout</h1>
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title mb-3">Shipping Details</h5>
              <form className="row g-3" onSubmit={handleSubmit}>
                <div className="col-md-6">
                  <label className="form-label">Full Name *</label>
                  <input
                    className="form-control"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    minLength={2}
                    maxLength={60}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Phone *</label>
                  <input
                    className="form-control"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    minLength={8}
                    maxLength={20}
                    pattern="[0-9+()\\s-]{8,20}"
                  />
                </div>
                <div className="col-12">
                  <label className="form-label">Address *</label>
                  <input
                    className="form-control"
                    name="addressLine"
                    value={formData.addressLine}
                    onChange={handleChange}
                    minLength={5}
                    maxLength={120}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">City *</label>
                  <input
                    className="form-control"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    minLength={2}
                    maxLength={60}
                  />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Postal Code</label>
                  <input
                    className="form-control"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    pattern="[0-9]{3}-?[0-9]{4}"
                  />
                  <div className="form-text">Format: 150-0002 or 1500002</div>
                </div>
                <div className="col-md-3">
                  <label className="form-label">Country</label>
                  <input
                    className="form-control"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-12">
                  <button type="submit" className="btn btn-amazon btn-lg w-100">
                    Place Order
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Order Summary</h5>
              {cart.items?.length ? (
                <>
                  <ul className="list-group list-group-flush mb-3">
                    {cart.items.map((item) => (
                      <li key={item.productId._id} className="list-group-item d-flex justify-content-between">
                        <span>
                          {item.productId.name} x {item.quantity}
                        </span>
                        <span>{formatCurrencyJPY(item.productId.price * item.quantity)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="d-flex justify-content-between">
                    <span>Total</span>
                    <strong>{formatCurrencyJPY(total)}</strong>
                  </div>
                </>
              ) : (
                <p className="text-muted">Your cart is empty.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
