import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Header = () => {
  const { user, logout, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar navbar-expand-lg navbar-dark bg-amazon sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold text-warning" to="/">
          e-Shop
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <nav className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
            <Link className="nav-link" to="/">
              Home
            </Link>
            <Link className="nav-link" to="/products">
              Products
            </Link>
            {isAuthenticated && (
              <>
                <Link className="nav-link" to="/cart">
                  Cart
                </Link>
                <Link className="nav-link" to="/orders">
                  Orders
                </Link>
              </>
            )}
            {user?.role === 'admin' && (
              <Link className="nav-link" to="/admin">
                Admin
              </Link>
            )}
            {isAuthenticated ? (
              <div className="d-flex align-items-center gap-2">
                <span className="text-white small">Hi, {user?.name}</span>
                {user?.isBlocked && (
                  <span className="badge text-bg-danger">Blocked</span>
                )}
                <button className="btn btn-sm btn-outline-light" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            ) : (
              <div className="d-flex align-items-center gap-2">
                <Link className="btn btn-sm btn-outline-light" to="/login">
                  Login
                </Link>
                <Link className="btn btn-sm btn-amazon" to="/register">
                  Register
                </Link>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
