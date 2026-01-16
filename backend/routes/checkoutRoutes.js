const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const Cart = require('../models/Cart');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');
const validateRequest = require('../middleware/validate');

router.post(
  '/',
  protect,
  [
    body('shippingAddress')
      .custom((value) => {
        if (!value || typeof value !== 'object') {
          throw new Error('Shipping address is required');
        }
        return true;
      }),
    body('shippingAddress.fullName')
      .trim()
      .isLength({ min: 2, max: 60 })
      .withMessage('Full name must be 2-60 characters')
      .matches(/[A-Za-z]/)
      .withMessage('Full name must include letters'),
    body('shippingAddress.phone')
      .trim()
      .matches(/^[0-9+()\s-]{8,20}$/)
      .withMessage('Phone must be 8-20 characters and digits only'),
    body('shippingAddress.addressLine')
      .trim()
      .isLength({ min: 5, max: 120 })
      .withMessage('Address must be 5-120 characters')
      .matches(/[A-Za-z]/)
      .withMessage('Address must include letters'),
    body('shippingAddress.city')
      .trim()
      .isLength({ min: 2, max: 60 })
      .withMessage('City must be 2-60 characters')
      .matches(/[A-Za-z]/)
      .withMessage('City must include letters'),
    body('shippingAddress.postalCode')
      .optional({ checkFalsy: true })
      .trim()
      .matches(/^\d{3}-?\d{4}$/)
      .withMessage('Postal code must be 7 digits (e.g., 150-0002)')
  ],
  validateRequest,
  async (req, res) => {
  try {
    const { shippingAddress } = req.body;

    const cart = await Cart.findOne({ userId: req.user._id })
      .populate('items.productId');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const items = cart.items
      .filter(item => item.productId)
      .map(item => ({
        productId: item.productId._id,
        productName: item.productId.name,
        price: item.productId.price,
        quantity: item.quantity
      }));

    if (items.length === 0) {
      return res.status(400).json({ message: 'Cart items are unavailable' });
    }

    const productIds = items.map(item => item.productId);
    const products = await Product.find({ _id: { $in: productIds } });
    const productMap = new Map(
      products.map(product => [product._id.toString(), product])
    );

    for (const item of items) {
      const product = productMap.get(item.productId.toString());
      if (!product) {
        return res.status(400).json({ message: 'Product unavailable' });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ message: 'Insufficient stock' });
      }
    }

    // Total calculate
    const totalAmount = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    // Order ID generate
    const orderId = `ORD${Date.now()}`;

    const order = await Order.create({
      userId: req.user._id,
      userName: req.user.name,
      orderId,
      items,
      amount: totalAmount,
      shippingAddress,
      status: 'success'
    });

    const stockUpdates = items.map(item => ({
      updateOne: {
        filter: { _id: item.productId },
        update: { $inc: { stock: -item.quantity } }
      }
    }));

    if (stockUpdates.length > 0) {
      await Product.bulkWrite(stockUpdates);
    }

    // Cart clear
    await Cart.findOneAndDelete({ userId: req.user._id });

    res.json({
      status: 'success',
      message: 'Order placed successfully',
      orderId: order.orderId,
      amount: order.amount,
      shippingAddress: order.shippingAddress,
      items: order.items
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
