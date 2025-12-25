const { user } = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const nodemailer = require("nodemailer");

const OTP = require('../models/Otp')

// exports.creatUser = async (req, res) => {
//   try {
//     const { Name, Email, Password, DOB, ContactNo } = req.body;

//     if (!Name || !Email || !Password) {
//       return res.status(400).json({ message: "Name, Email, and Password are required" });
//     }

//     // Check if user already exists
//     const existingUser = await user.findOne({ Email });
//     if (existingUser) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(Password, 10);

//     const newUser = new user({
//       Name,
//       Email,
//       Password: hashedPassword,
//       DOB,
//       ContactNo,
//       User_img: req.file ? req.file.filename : null
//     });

//     await newUser.save();

//     res.status(201).json({ message: "User created successfully", user: newUser });
//   } catch (error) {
//     console.error("Error creating user:", error);
//     res.status(500).json({ message: error.message });
//   }
// };


exports.creatUser = async (req, res) => {
  try {
    const { Name, Email, Password, DOB, ContactNo } = req.body;

    if (!Name || !Email || !Password) {
      return res.status(400).json({ message: "Name, Email, and Password are required" });
    }

    // Check if user already exists
    const existingUser = await user.findOne({ Email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(Password, 10);

    // Save user with isVerified = false
    const newUser = new user({
      Name,
      Email,
      Password: hashedPassword,
      DOB,
      ContactNo,
      User_img: req.file ? req.file.filename : null,
      isVerified: false
    });
    await newUser.save();

    // 🔑 Generate OTP
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 min expiry

    await OTP.create({
      user_Id: newUser._id,
      otpCode,
      expiresAt
    });

    // ✅ Setup Nodemailer Transporter
    const nodemailer = require("nodemailer");
    const transporter = nodemailer.createTransport({
      service: "gmail", // or "hotmail", "yahoo"
      auth: {
        user: process.env.EMAIL_USER, // your email
        pass: process.env.EMAIL_PASS, // your app password
      },
    });

    // Send OTP email
   await transporter.sendMail({
  from: `"PakClassified Team" <${process.env.EMAIL_USER}>`,
  to: Email,
  subject: "Verify your PakClassified Account",
  text: `Hello ${Name}, your OTP is ${otpCode}. It expires in 5 minutes.`, // fallback for email clients
  html: `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border-radius: 10px; border: 1px solid #ddd; background: #f9f9f9;">
    <h2 style="color: #2c3e50; text-align: center;">🚀 Welcome to PakClassified!</h2>
    <p style="font-size: 16px; color: #333;">Hi <b>${Name}</b>,</p>
    <p style="font-size: 16px; color: #555;">Thank you for signing up. Please use the following One-Time Password (OTP) to verify your email address:</p>

    <div style="text-align: center; margin: 20px 0;">
      <span style="display: inline-block; background: #3498db; color: white; font-size: 24px; font-weight: bold; padding: 12px 24px; border-radius: 8px; letter-spacing: 3px;">
        ${otpCode}
      </span>
    </div>

    <p style="font-size: 16px; color: #e74c3c; text-align: center;">
      ⚠️ This OTP will expire in <b>5 minutes</b>.
    </p>

    <p style="font-size: 15px; color: #555;">If you didn’t request this, please ignore this email.</p>

    <hr style="margin: 25px 0; border: none; border-top: 1px solid #ddd;" />
    <p style="font-size: 13px; color: #999; text-align: center;">
      &copy; ${new Date().getFullYear()} PakClassified. All rights reserved.
    </p>
  </div>
  `,
});


    res
      .status(201)
      .json({ message: "User created successfully. OTP sent to email.", userId: newUser._id });

  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({ message: error.message });
  }
};



//get request

exports.getUser = async (req, res) => {
    try {
        const User = await user.find().populate({
            path: "Role_id",
            select: "Name"
        });
        res.status(200).json(User);
    } catch (e) {
        res.status(400).json(e.message)
    }
}
//get request by id
exports.getUserbyid = async (req, res) => {
    try {
        const id = req.params.id;
        const User = await user.findById(id);
        res.status(200).json(User)
    } catch (e) {
        res.status(400).json(e.message)
    }
}

//update user 
exports.updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    const updateData = {
      Name: req.body.Name,
      Email: req.body.Email,
      DOB: req.body.DOB,
      ContactNo: req.body.ContactNo
    };


    const updatedUser = await user.findByIdAndUpdate(id, updateData, {
      new: true,
      upsert: false
    });

    if (!updatedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json(updatedUser);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

//delet user

exports.deletUser = async (req, res) => {
    try {
        const id = req.params.id;
        const User = await user.findByIdAndDelete(id);
        if (!User) {
            return res.status(404).json({ error: 'user not found' })
        }
        res.status(200).json(`${User} deleted successfuly`)
    } catch (e) {
        res.status(400).json(e.message)
    }
}

exports.login = async (req, res) => {
    try {
        const currentUser = await user.findOne({ Email: req.body.Email });
        if (!currentUser) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        // Compare passwords
        const isMatch = await bcrypt.compare(req.body.Password, currentUser.Password);
        if (isMatch) {
            let token = jwt.sign({Email : req.body.Email ,userid : currentUser._id } ,process.env.JWT_SECRET_KEY);
            res.cookie('token', token)
            res.status(200).json({ID : currentUser._id , UserName : currentUser.Name , ImgPath : currentUser.User_img});
            console.log(currentUser.User_img)
        } else {
            res.status(401).json({ message: "Invalid email or password" });
        }

    } catch (e) {
        res.status(400).json({ error: e.message });
    }
};

// controllers/user.controller.js
exports.verifyOTP = async (req, res) => {
  try {
    const { userId, otpCode } = req.body;

    const otpRecord = await OTP.findOne({ user_Id: userId, otpCode });
    if (!otpRecord) return res.status(400).json({ message: "Invalid OTP" });

    if (otpRecord.expiresAt < new Date()) {
      await OTP.deleteOne({ _id: otpRecord._id });
      return res.status(400).json({ message: "OTP expired" });
    }

    // ✅ OTP is valid → mark user verified
    await user.findByIdAndUpdate(userId, { isVerified: true });

    // delete OTP
    await OTP.deleteOne({ _id: otpRecord._id });

    res.status(200).json({ message: "Email verified successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
