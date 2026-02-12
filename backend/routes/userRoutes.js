const express = require("express");
const User = require("../models/User");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// Get Profile
router.get("/splash",auth, async (req, res) => {
    res.send("ok")
});
router.get("/profile", auth, async (req, res) => {
  const user = await User.findById(req.userId).select("-password");
  res.json(user);
});

// Add Steps
// Add/update steps for today
router.put("/add-step", auth, async (req, res) => {
  const { steps, distance, calories, speed } = req.body;
  try {
    const user = await User.findById(req.userId);

    // Reset daily stats if a new day
    const today = new Date().toDateString();
    const lastUpdated = user.lastUpdated ? new Date(user.lastUpdated).toDateString() : null;
    if (today !== lastUpdated) {
      user.steps = 0;
      user.distance = 0;
      user.calories = 0;
      user.speed = 0;
    }

    user.steps = steps;
    user.distance = distance;
    user.calories = calories;
    user.speed = speed; // latest speed
    user.lastUpdated = new Date();

    await user.save();
    res.json({
      steps: user.steps,
      distance: user.distance,
      calories: user.calories,
      speed: user.speed,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
