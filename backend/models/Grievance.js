const mongoose = require("mongoose");

const grievanceSchema = new mongoose.Schema({
  title: String,
  description: String,
  userId: String
}, { timestamps: true });

module.exports = mongoose.model("Grievance", grievanceSchema);