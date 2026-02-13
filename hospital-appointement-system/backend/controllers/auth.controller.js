/*
 *   Copyright (c) 2026 
 *   All rights reserved.
 */
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;
  const hash = await bcrypt.hash(password, 10);

  const user = await User.create({ name, email, password: hash, role });
  res.json(user);
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user) return res.status(400).json("User not found");

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json("Invalid password");

  const token = jwt.sign({ id: user._id }, "secret");
  res.json({ token, user });
};

exports.getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};
