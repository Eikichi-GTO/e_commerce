const express = require('express');
const router = express.Router();
const { param } = require('express-validator');
const Category = require('../models/Category');
const validateRequest = require('../middleware/validate');

// Public: get all categories
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Public: get category by id
router.get(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid category id')],
  validateRequest,
  async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
