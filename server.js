const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/projectDB")
.then(() => console.log("Database Connected"))
.catch((err) => console.log(err));

// User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
});

const User = mongoose.model("User", userSchema);

// Home Route
app.get("/", (req, res) => {
  res.send("Server Running");
});

// Signup Route
app.get("/signup", async (req, res) => {
  const user = new User({
    name: "Anjali",
    email: "anjali@gmail.com",
    password: "123456"
  });

  await user.save();

  res.send("User Registered");
});
app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});
app.get("/login", async (req, res) => {
  const user = await User.findOne({
    email: "anjali@gmail.com",
    password: "123456"
  });

  if (user) {
    res.send("Login Successful");
  } else {
    res.send("Invalid Credentials");
  }
});

app.listen(5000, () => {
  console.log("Server started on port 5000");
});