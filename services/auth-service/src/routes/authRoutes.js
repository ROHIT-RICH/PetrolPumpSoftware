const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getCurrentUser
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

/*
========================
Public Routes
========================
*/

router.post("/register", register);
router.post("/login", login);

/*
========================
Protected Routes
========================
*/

router.get("/me", authMiddleware, getCurrentUser);

/*
========================
Admin Routes
========================
*/

router.get(
  "/admin-test",
  authMiddleware,
  roleMiddleware("owner"),
  (req, res) => {
    res.json({
      message: "Owner access granted",
      user: req.user
    });
  }
);

module.exports = router;