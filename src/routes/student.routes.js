const express = require("express");
const router = express.Router();
const controller = require("../controllers/student.controller");

router.post("/create", controller.createStudent);
router.get("/", controller.getStudents);

module.exports = router;
