const express = require("express");
const Lead = require("../models/Lead");
const Company = require("../models/Company");
const Task = require("../models/Task");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const totalLeads = await Lead.countDocuments();
    const totalCompanies = await Company.countDocuments();
    const totalTasks = await Task.countDocuments();

    res.json({
      totalLeads,
      totalCompanies,
      totalTasks
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
