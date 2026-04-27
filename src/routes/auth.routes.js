const express = require("express");
const router = express.Router();
const {login, register, verifyEmailOtp, getUsers, updateVerify} = require('../controllers/registercontrollers/auth.controller')
const verifyToken = require('../middlewares/auth.middleware')

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication & Registration APIs
 */

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *               - user_name
 *               - phone_no
 *               - room_no
 *               - admission_year
 *             properties:
 *               email:
 *                 type: string
 *                 example: rahul@example.com
 *               password:
 *                 type: string
 *                 example: mypassword123
 *               user_name:
 *                 type: string
 *                 example: Rahul Singh
 *               phone_no:
 *                 type: number
 *                 example: 9876543210
 *               room_no:
 *                 type: string
 *                 example: "101"
 *               admission_year:
 *                 type: string
 *                 example: "2024"
 *               active_status:
 *                 type: boolean
 *                 example: true
 *               img_url:
 *                 type: string
 *                 example: https://example.com/photo.jpg
 *               room_partner:
 *                 type: string
 *                 example: Vikram Singh
 *               location:
 *                 type: string
 *                 example: Jaipur
 *               is_visible_phone_no:
 *                 type: boolean
 *                 example: false
 *               collage_name:
 *                 type: string
 *                 example: Engineering College Jaipur
 *     responses:
 *       201:
 *         description: Registration successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Registration successful.
 *       400:
 *         description: Validation error (missing fields or invalid phone number)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Email and password are required
 *       409:
 *         description: User already exists
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: User already exists
 *       500:
 *         description: Server error
 */
router.post("/register", register);

/**
 * @swagger
 * /api/auth/verify-email:
 *   post:
 *     summary: Verify email using OTP
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *             properties:
 *               email:
 *                 type: string
 *                 example: rahul@example.com
 *               otp:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Email verified successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Email verified successfully
 *       400:
 *         description: Invalid or expired OTP
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Invalid OTP or OTP expired. Please resend OTP.
 */
router.post("/verify-email", verifyEmailOtp);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: rahul@example.com
 *               password:
 *                 type: string
 *                 example: mypassword123
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Login successful
 *                 token:
 *                   type: string
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *                 user:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: 60d0fe4f5311236168a109ca
 *                     email:
 *                       type: string
 *                       example: rahul@example.com
 *       400:
 *         description: Missing email or password
 *       401:
 *         description: Invalid password
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.post("/login", login);

/**
 * @swagger
 * /api/auth/users:
 *   get:
 *     summary: Get all users (with optional verify filter)
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: verify
 *         schema:
 *           type: string
 *           enum: ["true", "false"]
 *         description: Filter users by verify status
 *     responses:
 *       200:
 *         description: List of users
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 users:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                       email:
 *                         type: string
 *                       user_name:
 *                         type: string
 *                       phone_no:
 *                         type: number
 *                       room_no:
 *                         type: string
 *                       verify:
 *                         type: boolean
 *       500:
 *         description: Server error
 */
router.get("/users", verifyToken, getUsers);

/**
 * @swagger
 * /api/auth/users/{userId}/verify:
 *   patch:
 *     summary: Update user verify status
 *     tags: [Auth]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - verify
 *             properties:
 *               verify:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Verify status updated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: User verified successfully
 *                 user:
 *                   type: object
 *       400:
 *         description: verify field must be boolean
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.patch("/users/:userId/verify", updateVerify);

module.exports = router;
