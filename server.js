const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Resident = require("./models/Resident");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// MongoDB ulanish
mongoose
  .connect("mongodb://127.0.0.1:27017/mahallaGIS")
  .then(() => console.log("MongoDB ulandi"))
  .catch((err) => console.log(err));

// API - GET
app.get("/api/residents", async (req, res) => {
  const data = await Resident.find();
  res.json(data);
});

// API - POST
app.post("/api/residents", async (req, res) => {
  const newResident = new Resident(req.body);
  await newResident.save();
  res.json(newResident);
});

app.listen(3000, () => {
  console.log("Server ishlayapti: http://localhost:3000");
});
