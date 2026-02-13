/*
 *   Copyright (c) 2026 
 *   All rights reserved.
 */
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://admin:admin123@cluster0.xbbx10t.mongodb.net/hospital?retryWrites=true&w=majority"
    );

    console.log("✅ MongoDB Atlas Connected Successfully");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
