const express = require("express");
const router = express.Router();
const Production = require("../models/Production");

router.post("/", async (req, res) => {
  try {
    const production = await Production.create({
      ProductId: req.body.productId,
      RawMaterialId: req.body.rawMaterialId,
      quantity: req.body.quantity,
    });

    res.json(production);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;