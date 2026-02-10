const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
  roomNo: { type: String, unique: true },
  capacity: Number,
  occupied: { type: Number, default: 0 }
});

module.exports = mongoose.model("Room", roomSchema);
