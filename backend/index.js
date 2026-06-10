const express = require("express");

const cors = require("cors");
const port =  process.env.port || 3780;
const app = express();
const User = require('./dbConnection');
app.use(cors());
app.use(express.json());



app.get("/users", async (req, res) => {
  const users = await User.find();
  console.log(users)
  res.json(users);
});

app.post("/saveUsers", async (req, res) => {
  const user = new User(req.body);
  console.log(user)
  await user.save();
  res.json(user);
});

app.listen(port, () => {
  console.log("Server running on", +port);
});