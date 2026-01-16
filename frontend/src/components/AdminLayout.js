import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const links = [
  { to: '/admin', label: 'Dashboard' },
  { to: '/admin/products', label: 'Products' },
  { to: '/admin/categories', label: 'Categories' },
  { to: '/admin/users', label: 'Users' }
];

const AdminLayout = ({ title, children }) => {
  const location = useLocation();

  return (
    <div className="admin-shell">
      <div className="container-fluid">
        <div className="row g-0">
          <aside className="col-lg-2 col-md-3 admin-sidebar p-4">
            <div className="mb-4">
              <div className="text-uppercase fw-semibold text-warning">Admin Panel</div>
              <div className="brand-serif fs-5">Ecommerce Control</div>
            </div>
            <nav className="nav flex-column gap-2">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`nav-link rounded px-3 py-2 ${
                    location.pathname === link.to ? 'active' : ''
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </aside>
          <main className="col-lg-10 col-md-9 p-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
              <h1 className="admin-title mb-0">{title}</h1>
              <div className="text-muted small">
                Manage products, categories, and users in one place.
              </div>
            </div>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
