import React, { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { adminService } from '../../services/adminService';
import { formatCurrencyJPY, resolveImageUrl } from '../../utils/format';

const emptyForm = {
  name: '',
  category: '',
  price: '',
  stock: '',
  rating: '',
  offer: '',
  topSelling: false,
  description: '',
  image: ''
};

const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const loadProducts = async () => {
    const data = await adminService.getProducts();
    setProducts(data);
  };

  const loadCategories = async () => {
    const data = await adminService.getCategories();
    setCategories(data);
  };

  useEffect(() => {
    const loadAll = async () => {
      try {
        await Promise.all([loadProducts(), loadCategories()]);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load products');
      }
    };
    loadAll();
  }, []);

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setImagePreview('');
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const result = await adminService.uploadImage(file);
      setFormData((prev) => ({ ...prev, image: result.imageUrl }));
      setImagePreview(result.imageUrl);
    } catch (err) {
      setError(err.response?.data?.message || 'Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!formData.name || !formData.category || formData.price === '') {
      setError('Name, category, and price are required');
      return;
    }

    const payload = {
      name: formData.name.trim(),
      category: formData.category,
      price: Number(formData.price),
      stock: formData.stock === '' ? 0 : Number(formData.stock),
      rating: formData.rating === '' ? 0 : Number(formData.rating),
      topSelling: !!formData.topSelling,
      offer: formData.offer.trim(),
      description: formData.description.trim(),
      image: formData.image
    };

    try {
      if (editingId) {
        await adminService.updateProduct(editingId, payload);
        setMessage('Product updated successfully');
      } else {
        await adminService.createProduct(payload);
        setMessage('Product created successfully');
      }
      resetForm();
      await loadProducts();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save product');
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setFormData({
      name: product.name || '',
      category: product.category || '',
      price: product.price ?? '',
      stock: product.stock ?? '',
      rating: product.rating ?? '',
      offer: product.offer || '',
      topSelling: !!product.topSelling,
      description: product.description || '',
      image: product.image || ''
    });
    setImagePreview(product.image || '');
  };

  const handleDelete = async (productId) => {
    if (!window.confirm('Delete this product?')) return;
    setError('');
    setMessage('');
    try {
      await adminService.deleteProduct(productId);
      setMessage('Product deleted');
      await loadProducts();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete product');
    }
  };

  const previewUrl = resolveImageUrl(imagePreview);

  return (
    <AdminLayout title="Manage Products">
      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="admin-sticky-form">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title mb-3">
                  {editingId ? 'Edit Product' : 'Add New Product'}
                </h5>
                <form onSubmit={handleSubmit} className="d-grid gap-3">
                  <div>
                    <label className="form-label">Product Name</label>
                    <input
                      className="form-control"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label className="form-label">Category</label>
                    <select
                      className="form-select"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select category</option>
                      {categories.map((category) => (
                        <option key={category._id} value={category.name}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <label className="form-label">Price</label>
                      <input
                        type="number"
                        min="0"
                        className="form-control"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-6">
                      <label className="form-label">Stock</label>
                      <input
                        type="number"
                        min="0"
                        className="form-control"
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <label className="form-label">Rating</label>
                      <input
                        type="number"
                        min="0"
                        max="5"
                        step="0.1"
                        className="form-control"
                        name="rating"
                        value={formData.rating}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col-6">
                      <label className="form-label">Offer</label>
                      <input
                        className="form-control"
                        name="offer"
                        value={formData.offer}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="topSelling"
                      checked={formData.topSelling}
                      onChange={handleChange}
                      id="topSelling"
                    />
                    <label className="form-check-label" htmlFor="topSelling">
                      Top Selling
                    </label>
                  </div>
                  <div>
                    <label className="form-label">Product Image</label>
                    <input
                      type="file"
                      className="form-control"
                      accept="image/*"
                      onChange={handleImageUpload}
                    />
                    {uploading && (
                      <div className="small text-muted mt-1">Uploading...</div>
                    )}
                    {imagePreview && (
                      <img
                        src={previewUrl}
                        alt="Preview"
                        className="img-fluid rounded mt-2"
                      />
                    )}
                  </div>
                  <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-amazon flex-grow-1">
                      {editingId ? 'Update Product' : 'Create Product'}
                    </button>
                    {editingId && (
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={resetForm}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Products List</h5>
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Category</th>
                      <th className="text-end">Price</th>
                      <th className="text-end">Stock</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.length ? (
                      products.map((product) => (
                        <tr
                          key={product._id}
                          className={product._id === editingId ? 'table-warning' : ''}
                        >
                          <td>{product.name}</td>
                          <td>{product.category}</td>
                          <td className="text-end">
                            {formatCurrencyJPY(product.price)}
                          </td>
                          <td className="text-end">{product.stock}</td>
                          <td className="text-end">
                            <button
                              className="btn btn-sm btn-outline-primary me-2"
                              onClick={() => handleEdit(product)}
                            >
                              Edit
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDelete(product._id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="text-muted text-center py-4">
                          No products found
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

export default AdminProductsPage;
