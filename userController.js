const mongoose = require('mongoose');
require('../models/userModel'); // ✅ THIS IS REQUIRED
const User = mongoose.model('User');
const bcrypt = require('bcrypt');

exports.register = async (req, res) => {
  try {
    const hashed = await bcrypt.hash(req.body.password, 10);
    const newUser = new User({ username: req.body.username, password: hashed });
    await newUser.save();
    res.json({ success: true, message: "User registered" });
  } catch (err) {
    console.error("Registration error:", err);
    let message = err.message;

    if (err.code === 11000) {
      message = "Username already exists";
    }

    res.status(400).json({ success: false, message });
  }
};

exports.login = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.body.username });
    if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }
    res.json({ success: true, message: "Login successful" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
