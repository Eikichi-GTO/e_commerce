import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { productService } from '../services/productService';
import { formatCurrencyJPY, resolveImageUrl } from '../utils/format';

const HomePage = () => {
  const { user, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();
  const [topSelling, setTopSelling] = useState([]);
  const [offers, setOffers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [highlightIndex, setHighlightIndex] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        const [topData, offerData, categoryData] = await Promise.all([
          productService.getTopSelling(),
          productService.getOffers(),
          productService.getCategories()
        ]);
        setTopSelling(topData.slice(0, 4));
        setOffers(offerData.slice(0, 4));
        setCategories(categoryData.slice(0, 6));
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load homepage data');
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    if (topSelling.length <= 1) {
      return undefined;
    }

    const interval = setInterval(() => {
      setHighlightIndex((prev) => (prev + 1) % topSelling.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [topSelling.length]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchTerm.trim();
    if (trimmed) {
      navigate(`/products?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/products');
    }
  };

  return (
    <div>
      <section className="py-5" style={{ background: 'linear-gradient(120deg, #1f2933, #3b4b5c)' }}>
        <div className="container text-white">
          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <p className="text-warning text-uppercase fw-semibold mb-2">
                Tokyo Market Week
              </p>
              <h1 className="display-5 fw-bold">
                Shop smart essentials with a great value
              </h1>
              <p className="lead text-light">
                Curated tech, daily offers, and fast checkout. Everything you need for
                the semester, now priced in yen.
              </p>
              <div className="d-flex gap-3">
                <Link className="btn btn-amazon btn-lg" to="/products">
                  Start Shopping
                </Link>
                {!isAuthenticated && (
                  <Link className="btn btn-outline-light btn-lg" to="/login">
                    Sign In
                  </Link>
                )}
              </div>
              {isAuthenticated && (
                <div className="mt-4 text-light">
                  Welcome back, <strong>{user?.name}</strong>!
                </div>
              )}
            </div>
            <div className="col-lg-6">
              <div className="card shadow-lg border-0 p-4">
                <h5 className="admin-title">Today's Highlight</h5>
                <p className="text-muted">
                  Explore deals on mobile, laptops, and accessories.
                </p>
                {topSelling.length ? (
                  <div
                    className="simple-carousel"
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      setHighlightIndex((prev) => (prev + 1) % topSelling.length)
                    }
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        setHighlightIndex((prev) => (prev + 1) % topSelling.length);
                      }
                    }}
                  >
                    {topSelling[highlightIndex] && (
                      <div className="d-flex align-items-center gap-3 highlight-fade">
                        <div
                          className="ratio ratio-1x1 product-image-frame product-zoom rounded"
                          style={{ width: '120px' }}
                        >
                          {topSelling[highlightIndex].image ? (
                            <img
                              src={resolveImageUrl(topSelling[highlightIndex].image)}
                              alt={topSelling[highlightIndex].name}
                              className="img-fluid object-fit-contain p-2 rounded"
                            />
                          ) : (
                            <div className="d-flex align-items-center justify-content-center text-white-50 small">
                              No image
                            </div>
                          )}
                        </div>
                        <div>
                          <div className="fw-semibold">{topSelling[highlightIndex].name}</div>
                          <div className="text-muted small">
                            {topSelling[highlightIndex].category}
                          </div>
                          <div className="fw-semibold">
                            {formatCurrencyJPY(topSelling[highlightIndex].price)}
                          </div>
                          <Link
                            className="btn btn-sm btn-outline-dark mt-2"
                            to={`/products/${topSelling[highlightIndex]._id}`}
                          >
                            View Details
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-muted">No top-selling products yet.</div>
                )}
                <div className="mt-4 p-3 bg-light rounded-3 border">
                  <form onSubmit={handleSearchSubmit}>
                    <label className="form-label fw-semibold">Quick search</label>
                    <div className="input-group">
                      <input
                        className="form-control"
                        placeholder="Search iPhone, laptop, headphone..."
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                      />
                      <button className="btn btn-amazon" type="submit">
                        Search
                      </button>
                    </div>
                  </form>
                </div>
                <div className="d-flex align-items-center justify-content-between mt-3">
                  <span className="badge bg-amazon text-warning px-3 py-2">
                    Prime Picks
                  </span>
                  <span className="text-muted small">Updated daily</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container py-5">
        {error && <div className="alert alert-danger">{error}</div>}

        <section className="mb-5">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="admin-title">Shop by Category</h2>
            <Link className="text-decoration-none text-muted" to="/products">
              All categories
            </Link>
          </div>
          <div className="row g-3">
            {categories.length ? (
              categories.map((category) => (
                <div key={category._id} className="col-6 col-md-4 col-lg-2">
                  <Link
                    to={`/products?category=${encodeURIComponent(category.name)}`}
                    className="card shadow-sm border-0 text-decoration-none h-100"
                  >
                    <div className="card-body text-center">
                      <div className="fw-semibold">{category.name}</div>
                      <div className="text-muted small">
                        {category.description || 'Explore now'}
                      </div>
                    </div>
                  </Link>
                </div>
              ))
            ) : (
              <div className="text-muted">No categories available.</div>
            )}
          </div>
        </section>

        <section className="mb-5">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="admin-title">Top Selling</h2>
            <Link className="text-decoration-none text-muted" to="/products">
              View all
            </Link>
          </div>
          <div className="row g-4">
            {topSelling.length ? (
              topSelling.map((product) => (
                <div key={product._id} className="col-md-6 col-lg-3">
                  <div className="card shadow-sm h-100 border-0">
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
                    <div className="card-body">
                      <h6 className="card-title">{product.name}</h6>
                      <p className="text-muted small mb-1">{product.category}</p>
                      <div className="fw-semibold">
                        {formatCurrencyJPY(product.price)}
                      </div>
                      <Link className="stretched-link" to={`/products/${product._id}`} />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-muted">No top-selling products yet.</div>
            )}
          </div>
        </section>

        <section>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="admin-title">Limited Offers</h2>
            <Link className="text-decoration-none text-muted" to="/products">
              View all
            </Link>
          </div>
          <div className="row g-4">
            {offers.length ? (
              offers.map((product) => (
                <div key={product._id} className="col-md-6 col-lg-3">
                  <div className="card shadow-sm h-100 border-0">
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
                    <div className="card-body">
                      <h6 className="card-title">{product.name}</h6>
                      <p className="text-muted small mb-1">{product.offer}</p>
                      <div className="fw-semibold">
                        {formatCurrencyJPY(product.price)}
                      </div>
                      <Link className="stretched-link" to={`/products/${product._id}`} />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-muted">No offers right now.</div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;
