const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');
const validateRequest = require('../middleware/validate');

// all routes protected
router.use(protect);

// 1. Get cart details
router.get('/', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id })
      .populate('items.productId');

    if (!cart) {
      return res.json({ items: [] });
    }

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 2. Add to cart
router.post(
  '/add',
  [
    body('productId').isMongoId().withMessage('Invalid product id'),
    body('quantity')
      .isInt({ min: 1 })
      .withMessage('Quantity must be at least 1')
  ],
  validateRequest,
  async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    // Product existence check
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Cart update or create
    let cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) {
      // Stock check for new cart
      if (product.stock < quantity) {
        return res.status(400).json({ message: 'Insufficient stock' });
      }
      //new cart create
      cart = new Cart({
        userId: req.user._id,
        items: [{ productId, quantity }]
      });
    } else {
      // cart already exists, update it
      const itemIndex = cart.items.findIndex(
        item => item.productId.toString() === productId
      );

      if (itemIndex > -1) {
        // quantity update with stock check
        const nextQuantity = cart.items[itemIndex].quantity + quantity;
        if (product.stock < nextQuantity) {
          return res.status(400).json({ message: 'Insufficient stock' });
        }
        cart.items[itemIndex].quantity = nextQuantity;
      } else {
        // Stock check for new item
        if (product.stock < quantity) {
          return res.status(400).json({ message: 'Insufficient stock' });
        }
        // new item add
        cart.items.push({ productId, quantity });
      }
    }

    await cart.save();
    await cart.populate('items.productId');

    res.json({
      message: 'Product added to cart',
      cart
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ৩. Remove from cart
router.post(
  '/remove',
  [body('productId').isMongoId().withMessage('Invalid product id')],
  validateRequest,
  async (req, res) => {
  try {
    const { productId } = req.body;

    const cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = cart.items.filter(
      item => item.productId.toString() !== productId
    );

    await cart.save();
    await cart.populate('items.productId');

    res.json({
      message: 'Product removed from cart',
      cart
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ৩b. Remove cart item by item id (handles missing products)
router.post(
  '/remove-item',
  [body('itemId').isMongoId().withMessage('Invalid item id')],
  validateRequest,
  async (req, res) => {
    try {
      const { itemId } = req.body;

      const cart = await Cart.findOne({ userId: req.user._id });

      if (!cart) {
        return res.status(404).json({ message: 'Cart not found' });
      }

      const item = cart.items.id(itemId);
      if (!item) {
        return res.status(404).json({ message: 'Cart item not found' });
      }

      cart.items.pull({ _id: itemId });
      await cart.save();
      await cart.populate('items.productId');

      res.json({
        message: 'Cart item removed',
        cart
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

// ৪. Update quantity
router.put(
  '/update',
  [
    body('productId').isMongoId().withMessage('Invalid product id'),
    body('quantity')
      .isInt({ min: 1 })
      .withMessage('Quantity must be at least 1')
  ],
  validateRequest,
  async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (quantity < 1) {
      return res.status(400).json({ message: 'Quantity must be at least 1' });
    }

    const cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const itemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Product not in cart' });
    }

    // Stock check
    const product = await Product.findById(productId);
    if (product.stock < quantity) {
      return res.status(400).json({ message: 'Insufficient stock' });
    }

    cart.items[itemIndex].quantity = quantity;

    await cart.save();
    await cart.populate('items.productId');

    res.json({
      message: 'Cart updated',
      cart
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 5. Clear cart
router.delete('/clear', async (req, res) => {
  try {
    await Cart.findOneAndDelete({ userId: req.user._id });
    res.json({ message: 'Cart cleared' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
