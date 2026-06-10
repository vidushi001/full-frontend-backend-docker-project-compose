const mongoose = require("mongoose");
require('dotenv').config();
console.log("MONGO_URL =", process.env.MONGO_URL);
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

const User = mongoose.model(
  "User",
  {
    name: String
  }
);

module.exports = User