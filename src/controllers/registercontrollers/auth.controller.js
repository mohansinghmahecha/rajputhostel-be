const User = require("../../models/Users.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { generateOtp, hashOtp } = require("../../utils/otp");
const sendEmail = require("../../utils/sendEmail");

exports.register = async (req, res) => {
  try {
    const {
      email,
      password,
      phone_no,
      user_name,
      room_no,
      admission_year,
      active_status,
      img_url,
      room_partner,
      location,
      is_visible_phone_no,
      collage_name
    } = req.body;

    // 1️⃣ Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // 2️⃣ Email already exists check
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    // Check phone no is 10 digits
    if (!phone_no || phone_no.toString().length !== 10) {
      return res.status(400).json({
        message: "Phone number must be 10 digits",
        success: false,
      });
    }
    // const otp = generateOtp();
    // const hashedOtp = hashOtp(otp);

    // 3️⃣ Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4️⃣ Create new user
    const user = await User.create({
      email,
      password: hashedPassword,
      phone_no,
      user_name,
      room_no,
      admission_year,
      active_status,
      img_url,
      room_partner,
      location,
      is_visible_phone_no,
      // emailOtp: hashedOtp,
      collage_name,
      // emailOtpExpiry: Date.now() + 30 * 1000, // 10 min
      // otpRequestedAt: Date.now(), 
      // isEmailVerified: false,
    });

    // 📧 Send OTP
    // await sendEmail({
    //   to: email,
    //   subject: "Verify your Email",
    //   text: `Your OTP is ${otp}. Valid for 10 minutes.`,
    // });

    res.status(201).json({
      success: true,
      message: "Registration successful.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.verifyEmailOtp = async (req, res) => {
  const { email, otp } = req.body;

  const hashedOtp = hashOtp(otp);
  const user = await User.findOne({
    email,
    emailOtp: hashedOtp,
    emailOtpExpiry: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({
      success: false,
      message: "Invalid OTP or OTP expired. Please resend OTP.",
    });
  }

  user.isEmailVerified = true;
  user.emailOtp = undefined;
  user.emailOtpExpiry = undefined;
  await user.save();
  

  res.json({
    success: true,
    message: "Email verified successfully",
  });
};





exports.getUsers = async (req, res) => {
  try {
    const { verify } = req.query;
    const filter = {};
    if (verify !== undefined) {
      filter.verify = verify === "true";
    }
    const users = await User.find(filter).select("-password");
    res.status(200).json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateVerify = async (req, res) => {
  try {
    const { userId } = req.params;
    const { verify } = req.body;

    if (typeof verify !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "verify field must be a boolean (true/false)",
      });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { verify },
      { new: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: `User ${verify ? "verified" : "unverified"} successfully`,
      user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // 2️⃣ Check email exists
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // 3️⃣ Check password with bcrypt
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }

    // 4️⃣ Generate JWT token
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // 5️⃣ Login success
    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
