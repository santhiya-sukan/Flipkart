const express = require("express");
const router = express.Router();
const generateOtp = require("../utils/generateOtp");

// Temporary storage (use DB in real project)
let otpStore = {};

// Request OTP
router.post("/request-otp", (req, res) => {
  const { emailOrPhone } = req.body;

  if (!emailOrPhone) {
    return res.status(400).json({ message: "Email or phone is required" });
  }

  const otp = generateOtp();
  otpStore[emailOrPhone] = otp;

  console.log(`📩 OTP for ${emailOrPhone}: ${otp}`); // simulate sending SMS/Email

  res.json({ message: "OTP sent successfully!" });
});

// Verify OTP
router.post("/verify-otp", (req, res) => {
  const { emailOrPhone, otp } = req.body;

  if (otpStore[emailOrPhone] && otpStore[emailOrPhone] === otp) {
    delete otpStore[emailOrPhone]; // clear after verification
    return res.json({ success: true, message: "OTP verified successfully!" });
  }

  res.status(400).json({ success: false, message: "Invalid OTP" });
});

module.exports = router;
