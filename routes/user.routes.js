const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const user = require("../controllers/user.controller");

// Multer storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

// File filter (optional)
const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extName = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimeType = allowedTypes.test(file.mimetype);

    if (extName && mimeType) {
        cb(null, true);
    } else {
        cb("Error: Only images are allowed!");
    }
};

// Multer init
const upload = multer({ storage: storage, fileFilter: fileFilter });

/* ---------------- ROUTES ---------------- */

// User signup → generate OTP + send email
router.post("/signup", upload.single("User_img"), user.creatUser);

// OTP verification
router.post("/verify-otp", user.verifyOTP);

// User login (only after verification)
router.post("/login", user.login);

// Get all users
router.get("/", user.getUser);

// Get user by ID
router.get("/:id", user.getUserbyid);

// Update user
router.put("/:id", user.updateUser);

// Delete user
router.delete("/:id", user.deletUser);

module.exports = router;
