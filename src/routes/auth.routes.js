const express = require("express");
const router = express.Router();
const {login, register, verifyEmailOtp} = require('../controllers/registercontrollers/auth.controller')



router.post("/register", register);
router.post("/verify-email", verifyEmailOtp);
router.post("/login", login);

module.exports = router;