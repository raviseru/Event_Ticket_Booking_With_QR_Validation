const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { protect } = require("../middleware/authMiddleware");
const sendEmail = require("../utils/sendEmail");

const router = express.Router();

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "secret", {
    expiresIn: "30d",
  });
};

// Register
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "user"
    });

    if (user) {
      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        try {
          const emailHtml = `
            <div style="font-family: sans-serif; text-align: center; color: #333; padding: 20px;">
              <h1 style="color: #4F46E5;">Welcome to SmartTix, ${user.name}! 🎉</h1>
              <p style="font-size: 16px;">We are absolutely thrilled to have you on board.</p>
              <p style="font-size: 16px;">SmartTix is your premier destination for discovering and booking the best local events securely and seamlessly.</p>
              <div style="margin: 40px 0;">
                <a href="${process.env.CLIENT_URL || 'http://localhost:5173'}" style="background-color: #4F46E5; color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px;">Explore Events Now</a>
              </div>
              <p style="font-size: 16px;">See you at the next event!</p>
              <p style="color: #888; font-size: 12px; margin-top: 50px;">&copy; ${new Date().getFullYear()} SmartTix Events. All rights reserved.</p>
            </div>
          `;
          await sendEmail({
            email: user.email,
            subject: "Welcome to SmartTix Events! 🎉",
            html: emailHtml
          });
        } catch (emailErr) {
          console.error("Welcome email failed to send:", emailErr);
        }
      }

      res.status(201).json({
        _id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: "Invalid user data" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get current user profile
router.get("/me", protect, async (req, res) => {
  res.json({
    _id: req.user.id,
    name: req.user.name,
    email: req.user.email,
    role: req.user.role,
  });
});

module.exports = router;
