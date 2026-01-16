import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { orderService } from '../services/orderService';
import { formatCurrencyJPY } from '../utils/format';

const OrdersPage = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = user?.role === 'admin'
          ? await orderService.getAllOrders()
          : await orderService.getMyOrders();
        setOrders(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load orders');
      }
    };
    loadOrders();
  }, [user]);

  return (
    <div className="container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <h1 className="admin-title">Order History</h1>
        <Link className="text-decoration-none text-muted" to="/products">
          Continue shopping
        </Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {orders.length ? (
        <div className="card shadow-sm">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    {user?.role === 'admin' && (
                      <>
                        <th>User Name</th>
                        <th>User ID</th>
                      </>
                    )}
                    <th>Date</th>
                    <th>Items</th>
                    <th className="text-end">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.orderId}>
                      <td>{order.orderId}</td>
                      {user?.role === 'admin' && (
                        <>
                          <td>{order.userName || '--'}</td>
                          <td className="text-muted small">{order.userId || '--'}</td>
                        </>
                      )}
                      <td>
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleString('ja-JP')
                          : '--'}
                      </td>
                      <td>
                        {order.items?.length ? (
                          <ul className="list-unstyled mb-0">
                            {order.items.map((item) => (
                              <li key={`${order.orderId}-${item.productName}`}>
                                {item.productName} x {item.quantity}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <span className="text-muted">No items</span>
                        )}
                      </td>
                      <td className="text-end">{formatCurrencyJPY(order.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="card shadow-sm">
          <div className="card-body text-center">
            <p className="text-muted mb-3">No orders yet.</p>
            <Link className="btn btn-amazon" to="/products">
              Start shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
