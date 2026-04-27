const express = require("express");
const router = express.Router();
const controller = require("../controllers/student.controller");

/**
 * @swagger
 * tags:
 *   name: Students
 *   description: Student Management APIs
 */

/**
 * @swagger
 * /api/students/create:
 *   post:
 *     summary: Create a new student
 *     tags: [Students]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: Vikram Singh
 *               mobile:
 *                 type: string
 *                 example: "9876543210"
 *               roomNo:
 *                 type: string
 *                 example: "102"
 *               joiningDate:
 *                 type: string
 *                 format: date
 *                 example: "2024-07-01"
 *               isActive:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Student created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                 name:
 *                   type: string
 *                 mobile:
 *                   type: string
 *                 roomNo:
 *                   type: string
 *                 joiningDate:
 *                   type: string
 *                 isActive:
 *                   type: boolean
 *                 createdAt:
 *                   type: string
 *                 updatedAt:
 *                   type: string
 */
router.post("/create", controller.createStudent);

/**
 * @swagger
 * /api/students:
 *   get:
 *     summary: Get all students
 *     tags: [Students]
 *     responses:
 *       200:
 *         description: List of all students
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                   name:
 *                     type: string
 *                   mobile:
 *                     type: string
 *                   roomNo:
 *                     type: string
 *                   joiningDate:
 *                     type: string
 *                   isActive:
 *                     type: boolean
 *                   createdAt:
 *                     type: string
 *                   updatedAt:
 *                     type: string
 */
router.get("/", controller.getStudents);

module.exports = router;
