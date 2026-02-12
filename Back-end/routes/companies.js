const express = require("express");
const router = express.Router();
const Company = require("../models/Company");
const Lead = require("../models/Lead");

// CREATE COMPANY
router.post("/", async (req, res) => {
  try {
    const company = await Company.create(req.body);
    res.json(company);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET ALL COMPANIES
router.get("/", async (req, res) => {
  try {
    const companies = await Company.find().sort({ createdAt: -1 });
    res.json(companies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET SINGLE COMPANY + ASSOCIATED LEADS
router.get("/:id", async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) return res.status(404).json({ message: "Company not found" });

    const leads = await Lead.find({ company: req.params.id });

    res.json({ ...company._doc, leads });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE COMPANY
router.delete("/:id", async (req, res) => {
  try {
    await Company.findByIdAndDelete(req.params.id);
    await Lead.deleteMany({ company: req.params.id });
    res.json({ message: "Company deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
