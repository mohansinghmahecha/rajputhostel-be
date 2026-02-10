const mongoose = require("mongoose");
// require("dotenv").config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected line Num.",process.env.MONGO_URI );
  } catch (error) {
    console.error(error,"error is ");
    process.exit(1);
  }
};

module.exports = connectDB;
