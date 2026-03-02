const Product = require("../models/Product");
const RawMaterial = require("../models/RawMaterial");
const Production = require("../models/Production");

module.exports = {

  async produce(req, res) {
    const { productId, materials } = req.body;

    try {

      const product = await Product.findByPk(productId);

      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }

      for (const item of materials) {

        const material = await RawMaterial.findByPk(item.rawMaterialId);

        if (!material) {
          return res.status(404).json({
            error: "Raw material not found"
          });
        }

        if (material.quantity < item.quantity) {
          return res.status(400).json({
            error: `Insufficient stock for ${material.name}`
          });
        }

        // desconta estoque
        material.quantity -= item.quantity;
        await material.save();

        // registra produção
        await Production.create({
          ProductId: productId,
          RawMaterialId: item.rawMaterialId
        });
      }

      return res.json({
        message: "Production registered successfully"
      });

    } catch (error) {
      return res.status(500).json(error);
    }
  }

};