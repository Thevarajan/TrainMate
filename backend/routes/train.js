const express = require('express');
const Train = require('../models/Train');
const router = express.Router();

router.get('/', async (req, res) => {
  const trains = await Train.find();
  res.json(trains);
});

// Add new train (for admin: you can add a simple POST endpoint)
router.post('/', async (req, res) => {
  const train = await Train.create(req.body);
  res.json(train);
});

module.exports = router;
