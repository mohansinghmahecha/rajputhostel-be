const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json())

// Route
app.use("/api/auth", require("./routes/auth.routes"));
// app.use("/api/students", require("./routes/student.routes"));


module.exports = app;
