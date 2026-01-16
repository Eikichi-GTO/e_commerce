import React, { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { adminService } from '../../services/adminService';
import { formatCurrencyJPY } from '../../utils/format';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await adminService.getStats();
        setStats(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load dashboard stats');
      }
    };
    loadStats();
  }, []);

  return (
    <AdminLayout title="Dashboard">
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card card-stat p-4">
            <div className="text-muted small">Total Products</div>
            <div className="display-6 fw-bold">
              {stats?.totalProducts ?? '--'}
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card card-stat p-4">
            <div className="text-muted small">Total Categories</div>
            <div className="display-6 fw-bold">
              {stats?.totalCategories ?? '--'}
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card card-stat p-4">
            <div className="text-muted small">Total Users</div>
            <div className="display-6 fw-bold">
              {stats?.totalUsers ?? '--'}
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Top Selling Products</h5>
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Category</th>
                      <th className="text-end">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats?.topProducts?.length ? (
                      stats.topProducts.map((product) => (
                        <tr key={product._id}>
                          <td>{product.name}</td>
                          <td>{product.category}</td>
                          <td className="text-end">{formatCurrencyJPY(product.price)}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3" className="text-muted text-center py-4">
                          No top-selling products yet
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Recent Users</h5>
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats?.recentUsers?.length ? (
                      stats.recentUsers.map((user) => (
                        <tr key={user._id}>
                          <td>{user.name}</td>
                          <td>{user.email}</td>
                          <td className="text-capitalize">{user.role}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3" className="text-muted text-center py-4">
                          No recent users yet
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
