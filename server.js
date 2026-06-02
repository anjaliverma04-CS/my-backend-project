const express = require("express");
const mongoose = require("mongoose");
  const jwt = require("jsonwebtoken");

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
// Task Schema
const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  status: {
    type: String,
    default: "Pending"
  }
});

const Task = mongoose.model("Task", taskSchema);
const meetingSchema = new mongoose.Schema({
  title: String,
  date: String,
  time: String
});

const Meeting = mongoose.model("Meeting", meetingSchema);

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
//login
app.get("/login", async (req, res) => {
  const user = await User.findOne({
    email: "anjali@gmail.com",
    password: "123456"
  });

  if (user) {
    const token = jwt.sign(
      { email: user.email },
      "mysecretkey"
    );

    res.json({
      message: "Login Successful",
      token: token
    });
  } else {
    res.send("Invalid Credentials");
  }
});

// Add Task
app.get("/add-task", async (req, res) => {
  const task = new Task({
    title: "Project Meeting",
    description: "Discuss Backend APIs"
  });

  await task.save();

  res.send("Task Added Successfully");
});
app.get("/complete-task", async (req, res) => {
  const task = await Task.findOne();

  if (!task) {
    return res.send("No Task Found");
  }

  task.status = "Completed";

  await task.save();

  res.send("Task Status Updated");
});
app.get("/add-meeting", async (req, res) => {
  const meeting = new Meeting({
    title: "Project Discussion",
    date: "2026-06-02",
    time: "10:00 AM"
  });

  await meeting.save();

  res.send("Meeting Added");
});
app.get("/meetings", async (req, res) => {
  const meetings = await Meeting.find();

  res.json(meetings);
});
app.get("/meetings", async (req, res) => {
  const meetings = await Meeting.find();

  res.json(meetings);
});

app.listen(5000, () => {
  console.log("Server started on port 5000");
});