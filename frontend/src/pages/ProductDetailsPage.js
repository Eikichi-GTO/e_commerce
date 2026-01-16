import React, { useContext, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { productService } from '../services/productService';
import { cartService } from '../services/cartService';
import { formatCurrencyJPY, resolveImageUrl } from '../utils/format';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const { isAuthenticated } = useContext(AuthContext);
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await productService.getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Product not found');
      }
    };
    loadProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      setError('Please login to add items to cart');
      return;
    }
    setError('');
    setMessage('');
    try {
      await cartService.addToCart(product._id, Number(quantity));
      setMessage('Added to cart');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add to cart');
    }
  };

  if (!product && !error) {
    return <div className="container py-5 text-muted">Loading product...</div>;
  }

  return (
    <div className="container py-5">
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb mb-2">
          <li className="breadcrumb-item">
            <Link to="/">Home</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/products">Products</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            Details
          </li>
        </ol>
        <Link className="text-decoration-none small" to="/products">
          Back to products
        </Link>
      </nav>

      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      {product && (
        <div className="row g-5 align-items-start">
          <div className="col-lg-6">
            <div className="card shadow-sm border-0">
              <div className="ratio ratio-4x3 product-image-frame">
                {product.image ? (
                  <img
                    src={resolveImageUrl(product.image)}
                    alt={product.name}
                    className="img-fluid object-fit-contain p-2"
                  />
                ) : (
                  <div className="d-flex align-items-center justify-content-center text-white-50">
                    No image
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <h1 className="admin-title mb-2">{product.name}</h1>
            <p className="text-muted mb-3">{product.category}</p>
            <h3 className="mb-3">{formatCurrencyJPY(product.price)}</h3>
            <p className="text-muted">{product.description || 'No description.'}</p>
            {product.offer && (
              <span className="badge text-bg-warning mb-3">{product.offer}</span>
            )}
            <div className="d-flex align-items-center gap-3 mb-4">
              <label className="form-label mb-0">Qty</label>
              <input
                type="number"
                min="1"
                max={product.stock || 1}
                className="form-control w-auto"
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
              />
              <span className="text-muted small">
                Stock: {product.stock ?? 0}
              </span>
            </div>
            {isAuthenticated ? (
              <button className="btn btn-amazon btn-lg" onClick={handleAddToCart}>
                Add to Cart
              </button>
            ) : (
              <Link className="btn btn-outline-dark btn-lg" to="/login">
                Login to buy
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailsPage;
