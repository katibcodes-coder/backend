const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema({
  user_Id: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
  otpCode: { type: String, required: true },
  expiresAt: { type: Date, required: true }
});

module.exports = mongoose.model("OTP", otpSchema);
