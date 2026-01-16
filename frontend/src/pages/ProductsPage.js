import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { productService } from '../services/productService';
import { formatCurrencyJPY, resolveImageUrl } from '../utils/format';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    minPrice: '',
    maxPrice: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filterError, setFilterError] = useState('');

  const loadCategories = async () => {
    const data = await productService.getCategories();
    setCategories(data);
  };

  const buildFilters = (activeFilters) => {
    const params = {};
    if (activeFilters.search) params.search = activeFilters.search;
    if (activeFilters.category) params.category = activeFilters.category;
    if (activeFilters.minPrice !== '') params.minPrice = activeFilters.minPrice;
    if (activeFilters.maxPrice !== '') params.maxPrice = activeFilters.maxPrice;
    return params;
  };

  const loadProducts = async (activeFilters = filters) => {
    setLoading(true);
    setError('');
    try {
      const params = buildFilters(activeFilters);
      const data = await productService.getProducts(params);
      setProducts(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const init = async () => {
      try {
        await loadCategories();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load products');
      }
    };
    init();
  }, []);

  useEffect(() => {
    const initialFilters = {
      search: searchParams.get('search') || '',
      category: searchParams.get('category') || '',
      minPrice: searchParams.get('minPrice') || '',
      maxPrice: searchParams.get('maxPrice') || ''
    };
    setFilters(initialFilters);
    loadProducts(initialFilters);
  }, [searchParams]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setFilterError('');

    const minValue = filters.minPrice === '' ? null : Number(filters.minPrice);
    const maxValue = filters.maxPrice === '' ? null : Number(filters.maxPrice);
    if (minValue !== null && maxValue !== null && minValue > maxValue) {
      setFilterError('Min price cannot be greater than max price');
      return;
    }

    const params = buildFilters(filters);
    setSearchParams(params);
  };

  const handleReset = () => {
    const reset = { search: '', category: '', minPrice: '', maxPrice: '' };
    setFilters(reset);
    setSearchParams({});
    setFilterError('');
  };

  return (
    <div className="container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <h1 className="admin-title">Product Listing</h1>
        <span className="text-muted">Browse and filter by category</span>
      </div>

      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body d-flex flex-wrap justify-content-between align-items-center">
          <div>
            <span className="badge bg-amazon text-warning mb-2">Deal Window</span>
            <h4 className="mb-1">Amazon-inspired picks, priced in JPY</h4>
            <p className="text-muted mb-0">
              Filter by category or search by name to find the best offers.
            </p>
          </div>
          <Link className="btn btn-amazon mt-3 mt-md-0" to="/cart">
            View Cart
          </Link>
        </div>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <form className="row g-3 align-items-end" onSubmit={handleSubmit}>
            <div className="col-lg-4">
              <label className="form-label">Search</label>
              <input
                className="form-control"
                name="search"
                value={filters.search}
                onChange={handleChange}
                placeholder="Search by product name"
              />
            </div>
            <div className="col-lg-3">
              <label className="form-label">Category</label>
              <select
                className="form-select"
                name="category"
                value={filters.category}
                onChange={handleChange}
              >
                <option value="">All categories</option>
                {categories.map((category) => (
                  <option key={category._id} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-lg-2 col-6">
              <label className="form-label">Min Price</label>
              <input
                type="number"
                min="0"
                className="form-control"
                name="minPrice"
                value={filters.minPrice}
                onChange={handleChange}
              />
            </div>
            <div className="col-lg-2 col-6">
              <label className="form-label">Max Price</label>
              <input
                type="number"
                min="0"
                className="form-control"
                name="maxPrice"
                value={filters.maxPrice}
                onChange={handleChange}
              />
            </div>
            <div className="col-lg-1 d-grid">
              <button className="btn btn-amazon" type="submit">
                Go
              </button>
            </div>
            <div className="col-lg-1 d-grid">
              <button
                className="btn btn-outline-secondary"
                type="button"
                onClick={handleReset}
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {filterError && <div className="alert alert-warning">{filterError}</div>}
      {loading && <div className="text-muted">Loading products...</div>}

      <div className="row g-4">
        {products.length ? (
          products.map((product) => (
            <div key={product._id} className="col-md-6 col-lg-3">
                <div className="card h-100 shadow-sm border-0">
                  <div className="ratio ratio-4x3 product-image-frame product-zoom rounded-top">
                    {product.image ? (
                      <img
                        src={resolveImageUrl(product.image)}
                        alt={product.name}
                        className="img-fluid object-fit-contain p-2 rounded-top"
                      />
                    ) : (
                      <div className="d-flex align-items-center justify-content-center text-white-50">
                        No image
                      </div>
                    )}
                  </div>
                <div className="card-body d-flex flex-column">
                  <span className="text-muted small">{product.category}</span>
                  <h6 className="card-title">{product.name}</h6>
                  <div className="fw-semibold mb-2">
                    {formatCurrencyJPY(product.price)}
                  </div>
                  {product.offer && (
                    <span className="badge text-bg-warning mb-3">
                      {product.offer}
                    </span>
                  )}
                  <Link
                    className="btn btn-outline-dark mt-auto"
                    to={`/products/${product._id}`}
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          !loading && (
            <div className="text-muted">No products match your filters.</div>
          )
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
