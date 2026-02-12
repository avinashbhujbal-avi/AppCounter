// User model
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    password: String,
    steps: { type: Number, default: 0 },
    distance: { type: Number, default: 0 },
    calories: { type: Number, default: 0 },
    speed: { type: Number, default: 0 },
    lastUpdated: { type: Date, default: new Date() },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
