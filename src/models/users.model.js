const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  user_name: {
    type: String,
    required: true,
  },
  phone_no: {
    type: Number,
    requires: false,
    unique: true,
  },
  is_visible_phone_no: {
    type: Boolean,
    reuqired: false,
    default: false,
  },
  room_no: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    reuired: false,
  },
  room_partner: {
    type: String,
    required: false,
  },
  img_url: {
    type: String,
    required: false,
  },
  active_status: {
    type: Boolean,
    required: false,
    default: true,
  },
  admission_year: {
    type: String,
    required: true,
  },
  admin_passed: {
    type: String,
    required: false,
    default: "Pending",
  },
  passed_by: {
    type: String,
    required: false,
    default: null,
  },

  collage_name: {
    type: String,
    required: false,
    default: false,
  },
  verify: {
    type: Boolean,
    default: false,
  },
});

module.exports = mongoose.model("User", userSchema);
