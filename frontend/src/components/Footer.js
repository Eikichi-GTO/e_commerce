import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-amazon text-white mt-auto">
      <div className="container py-3">
        <div className="row align-items-center g-3">
          <div className="col-md-4">
            <div className="fw-semibold text-warning">e-Shop</div>
            <div className="small text-white-50">
              Amazon-inspired store.
            </div>
          </div>
          <div className="col-md-5">
            <div className="d-flex flex-wrap gap-3 small">
              <Link className="text-white-50 text-decoration-none" to="/">
                Home
              </Link>
              <Link className="text-white-50 text-decoration-none" to="/products">
                Products
              </Link>
              <Link className="text-white-50 text-decoration-none" to="/cart">
                Cart
              </Link>
              <Link className="text-white-50 text-decoration-none" to="/admin">
                Admin
              </Link>
            </div>
          </div>
          <div className="col-md-3 text-md-end small text-white-50">
            Built with React, Node, MongoDB.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
