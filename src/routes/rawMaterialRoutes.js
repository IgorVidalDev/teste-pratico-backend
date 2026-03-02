const express = require("express");
const router = express.Router();
const RawMaterial = require("../models/RawMaterial");

// CREATE
router.post("/", async (req, res) => {
  try {
    const raw = await RawMaterial.create(req.body);
    res.json(raw);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// READ all
router.get("/", async (req, res) => {
  try {
    const raws = await RawMaterial.findAll();
    res.json(raws);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    await RawMaterial.update(req.body, {
      where: { id: req.params.id },
    });
    res.json({ message: "Raw Material updated" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await RawMaterial.destroy({
      where: { id: req.params.id },
    });
    res.json({ message: "Raw Material deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;