import React, { useContext, useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { adminService } from '../../services/adminService';
import { AuthContext } from '../../context/AuthContext';

const AdminUsersPage = () => {
  const { user: currentUser } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const loadUsers = async () => {
    const data = await adminService.getUsers();
    setUsers(data);
  };

  useEffect(() => {
    const loadAll = async () => {
      try {
        await loadUsers();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load users');
      }
    };
    loadAll();
  }, []);

  const handleRoleChange = async (userId, role) => {
    setError('');
    setMessage('');
    try {
      await adminService.updateUserRole(userId, role);
      setMessage('User role updated');
      await loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update role');
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('Delete this user?')) return;
    setError('');
    setMessage('');
    try {
      await adminService.deleteUser(userId);
      setMessage('User deleted');
      await loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete user');
    }
  };

  const handleBlockToggle = async (userId, isBlocked) => {
    setError('');
    setMessage('');
    try {
      await adminService.updateUserBlock(userId, isBlocked);
      setMessage(isBlocked ? 'User blocked' : 'User unblocked');
      await loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update block status');
    }
  };

  return (
    <AdminLayout title="Manage Users">
      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title">Users List</h5>
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.length ? (
                  users.map((user) => (
                    <tr key={user._id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <select
                          className="form-select form-select-sm"
                          value={user.role}
                          onChange={(event) =>
                            handleRoleChange(user._id, event.target.value)
                          }
                          disabled={user._id === currentUser?.id}
                        >
                          <option value="customer">Customer</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                      <td>
                        <span className={`badge ${user.isBlocked ? 'text-bg-danger' : 'text-bg-success'}`}>
                          {user.isBlocked ? 'Blocked' : 'Active'}
                        </span>
                      </td>
                      <td className="text-end">
                        <button
                          className={`btn btn-sm ${user.isBlocked ? 'btn-outline-success' : 'btn-outline-warning'} me-2`}
                          onClick={() => handleBlockToggle(user._id, !user.isBlocked)}
                          disabled={user._id === currentUser?.id}
                        >
                          {user.isBlocked ? 'Unblock' : 'Block'}
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(user._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-muted text-center py-4">
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminUsersPage;
