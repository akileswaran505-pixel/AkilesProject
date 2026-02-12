const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,
  lead: { type: mongoose.Schema.Types.ObjectId, ref: "Lead" },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  status: String,
  dueDate: Date
});

module.exports = mongoose.model("Task", taskSchema);
