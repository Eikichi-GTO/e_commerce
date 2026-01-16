const express = require('express');
const router = express.Router();
const { body, param } = require('express-validator');
const Product = require('../models/Product');
const Category = require('../models/Category');
const User = require('../models/User');
const Order = require('../models/Order');
const { protect, admin } = require('../middleware/auth');
const validateRequest = require('../middleware/validate');

// all routes protected and admin only
router.use(protect);
router.use(admin);

// ***************** PRODUCT MANAGEMENT *************

// 1. Create Product (Admin)
router.post(
  '/products',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('category').trim().notEmpty().withMessage('Category is required'),
    body('price')
      .isFloat({ min: 0 })
      .withMessage('Price must be a number >= 0'),
    body('stock')
      .optional()
      .isInt({ min: 0 })
      .withMessage('Stock must be an integer >= 0'),
    body('rating')
      .optional()
      .isFloat({ min: 0, max: 5 })
      .withMessage('Rating must be between 0 and 5'),
    body('topSelling')
      .optional()
      .isBoolean()
      .withMessage('topSelling must be boolean'),
    body('offer').optional().isString(),
    body('description').optional().isString(),
    body('image').optional().isString()
  ],
  validateRequest,
  async (req, res) => {
  try {
    const {
      name,
      category,
      price,
      stock,
      rating,
      topSelling,
      offer,
      description,
      image
    } = req.body;

    const product = await Product.create({
      name,
      category,
      price,
      stock: stock || 0,
      rating: rating || 0,
      topSelling: topSelling || false,
      offer: offer || '',
      description: description || '',
      image: image || ''
    });

    res.status(201).json({
      message: 'Product created successfully',
      product
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 2. Update Product (Admin)
router.put(
  '/products/:id',
  [
    param('id').isMongoId().withMessage('Invalid product id'),
    body().custom((value, { req }) => {
      if (!Object.keys(req.body).length) {
        throw new Error('At least one field is required');
      }
      return true;
    }),
    body('name').optional().trim().notEmpty(),
    body('category').optional().trim().notEmpty(),
    body('price').optional().isFloat({ min: 0 }),
    body('stock').optional().isInt({ min: 0 }),
    body('rating').optional().isFloat({ min: 0, max: 5 }),
    body('topSelling').optional().isBoolean(),
    body('offer').optional().isString(),
    body('description').optional().isString(),
    body('image').optional().isString()
  ],
  validateRequest,
  async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Update fields
    Object.keys(req.body).forEach(key => {
      product[key] = req.body[key];
    });

    await product.save();

    res.json({
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 3. Delete Product (Admin)
router.delete(
  '/products/:id',
  [param('id').isMongoId().withMessage('Invalid product id')],
  validateRequest,
  async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// *********** CATEGORY MANAGEMENT ****************

// 4. Get All Categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 5. Create Category
router.post(
  '/categories',
  [
    body('name').trim().notEmpty().withMessage('Category name is required'),
    body('description').optional().isString()
  ],
  validateRequest,
  async (req, res) => {
  try {
    const { name, description } = req.body;

    // Check duplicate
    const categoryExists = await Category.findOne({ name });
    if (categoryExists) {
      return res.status(400).json({ message: 'Category already exists' });
    }

    const category = await Category.create({
      name,
      description: description || ''
    });

    res.status(201).json({
      message: 'Category created successfully',
      category
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 6. Update Category
router.put(
  '/categories/:id',
  [
    param('id').isMongoId().withMessage('Invalid category id'),
    body().custom((value, { req }) => {
      if (!Object.keys(req.body).length) {
        throw new Error('At least one field is required');
      }
      return true;
    }),
    body('name').optional().trim().notEmpty(),
    body('description').optional().isString()
  ],
  validateRequest,
  async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    category.name = req.body.name || category.name;
    category.description = req.body.description || category.description;

    await category.save();

    res.json({
      message: 'Category updated successfully',
      category
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 7. Delete Category
router.delete(
  '/categories/:id',
  [param('id').isMongoId().withMessage('Invalid category id')],
  validateRequest,
  async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    await Category.findByIdAndDelete(req.params.id);

    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ============= USER MANAGEMENT =============

// 8. Get All Users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 9. Delete User
router.delete(
  '/users/:id',
  [param('id').isMongoId().withMessage('Invalid user id')],
  validateRequest,
  async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Prevent admin from deleting themselves
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot delete yourself' });
    }

    await User.findByIdAndDelete(req.params.id);

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 10. Update User Role
router.put(
  '/users/:id/role',
  [
    param('id').isMongoId().withMessage('Invalid user id'),
    body('role')
      .isIn(['customer', 'admin'])
      .withMessage('Role must be customer or admin')
  ],
  validateRequest,
  async (req, res) => {
  try {
    const { role } = req.body;

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot change your own role' });
    }

    user.role = role;
    await user.save();

    res.json({
      message: 'User role updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 11. Block/Unblock User
router.put(
  '/users/:id/block',
  [
    param('id').isMongoId().withMessage('Invalid user id'),
    body('isBlocked')
      .isBoolean()
      .withMessage('isBlocked must be boolean')
  ],
  validateRequest,
  async (req, res) => {
    try {
      const { isBlocked } = req.body;

      const user = await User.findById(req.params.id);

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      if (user._id.toString() === req.user._id.toString()) {
        return res.status(400).json({ message: 'Cannot block yourself' });
      }

      user.isBlocked = isBlocked;
      await user.save();

      res.json({
        message: `User ${isBlocked ? 'blocked' : 'unblocked'} successfully`,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          isBlocked: user.isBlocked
        }
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

// ============= DASHBOARD STATS =============

// 12. Get Dashboard Statistics
router.get('/stats', async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalCategories = await Category.countDocuments();
    
    // Top selling products
    const topProducts = await Product.find({ topSelling: true }).limit(5);
    
    // Recent users
    const recentUsers = await User.find()
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      totalProducts,
      totalUsers,
      totalCategories,
      topProducts,
      recentUsers
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 13. Get All Orders
router.get('/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
