const express = require("express");
const router = express.Router();
const User = require("../model/User");
const { body, validationResult } = require('express-validator');


router.post(
  "/loginUser",
  [
    body("email").isEmail().withMessage("Invalid email"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    let email = req.body.email;
    try {
      let userEmail = await User.findOne({ email });
      if (!userEmail) {
        return res
          .status(400)
          .json({ errors: "Try logging in with correct credentials" });
      }

      if (userEmail.password !== req.body.password) {
        return res
          .status(400)
          .json({ errors: "Try logging in with correct Password" });
      }

      res.json({ success: true });
    } catch (error) {
      console.log(error);
      res.json({ success: false });
    }
  }
);

module.exports = router;
