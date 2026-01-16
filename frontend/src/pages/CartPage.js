import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { cartService } from '../services/cartService';
import { formatCurrencyJPY, resolveImageUrl } from '../utils/format';

const CartPage = () => {
  const [cart, setCart] = useState({ items: [] });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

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

  const handleQuantityChange = async (productId, quantity) => {
    setError('');
    setMessage('');
    try {
      await cartService.updateQuantity(productId, Number(quantity));
      await loadCart();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update quantity');
    }
  };

  const handleRemove = async (productId) => {
    setError('');
    setMessage('');
    try {
      await cartService.removeFromCart(productId);
      setMessage('Item removed');
      await loadCart();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to remove item');
    }
  };

  const handleRemoveByItem = async (itemId) => {
    setError('');
    setMessage('');
    try {
      await cartService.removeItemById(itemId);
      setMessage('Item removed');
      await loadCart();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to remove item');
    }
  };

  const total = cart.items?.reduce((sum, item) => {
    if (!item.productId) {
      return sum;
    }
    return sum + item.productId.price * item.quantity;
  }, 0);

  return (
    <div className="container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <h1 className="admin-title">Your Cart</h1>
        <Link className="text-decoration-none text-muted" to="/products">
          Continue shopping
        </Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      {cart.items?.length ? (
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card shadow-sm">
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table align-middle">
                    <thead>
                      <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Qty</th>
                        <th className="text-end">Total</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {cart.items.map((item, index) => (
                        <tr key={item._id || item.productId?._id || `missing-${index}`}>
                          <td>
                            <div className="d-flex align-items-center gap-3">
                              <div className="ratio ratio-1x1 product-image-frame rounded" style={{ width: '64px' }}>
                                {item.productId?.image ? (
                                  <img
                                    src={resolveImageUrl(item.productId.image)}
                                    alt={item.productId.name}
                                    className="img-fluid object-fit-contain p-1 rounded"
                                  />
                                ) : (
                                  <div className="d-flex align-items-center justify-content-center text-white-50 small">
                                    No image
                                  </div>
                                )}
                              </div>
                              <div>
                                <div className="fw-semibold">
                                  {item.productId?.name || 'Product unavailable'}
                                </div>
                                <div className="text-muted small">
                                  {item.productId?.category || 'Removed from catalog'}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td>
                            {item.productId
                              ? formatCurrencyJPY(item.productId.price)
                              : '--'}
                          </td>
                          <td>
                            <input
                              type="number"
                              min="1"
                              className="form-control form-control-sm"
                              value={item.quantity}
                              onChange={(event) =>
                                item.productId &&
                                handleQuantityChange(item.productId._id, event.target.value)
                              }
                              disabled={!item.productId}
                            />
                          </td>
                          <td className="text-end">
                            {item.productId
                              ? formatCurrencyJPY(item.productId.price * item.quantity)
                              : '--'}
                          </td>
                          <td className="text-end">
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() =>
                                item.productId
                                  ? handleRemove(item.productId._id)
                                  : handleRemoveByItem(item._id)
                              }
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Order Summary</h5>
                <div className="d-flex justify-content-between mb-2">
                  <span>Items</span>
                  <span>{cart.items.length}</span>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <span>Total</span>
                  <strong>{formatCurrencyJPY(total)}</strong>
                </div>
                <button
                  className="btn btn-amazon w-100"
                  onClick={() => navigate('/checkout')}
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="card shadow-sm">
          <div className="card-body text-center">
            <p className="text-muted mb-3">Your cart is empty.</p>
            <Link className="btn btn-amazon" to="/products">
              Shop now
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
