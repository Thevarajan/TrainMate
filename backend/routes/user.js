const express = require('express');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 8);
  try {
    const user = await User.create({ name, email, password: hashedPassword });
    res.json({ msg: "User registered!", user });
  } catch (e) {
    res.status(400).json({ error: "Email already in use" });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(400).json({ error: "Invalid credentials" });
  
  const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, { expiresIn: "2h" });
  res.json({ token, user: { id: user._id, name: user.name } });
});

module.exports = router;
