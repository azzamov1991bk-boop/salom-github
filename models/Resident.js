const mongoose = require("mongoose");

const ResidentSchema = new mongoose.Schema({
  name: String,
  address: String,
  lat: Number,
  lng: Number,
  status: String,
  plan: String,
});

module.exports = mongoose.model("Resident", ResidentSchema);
