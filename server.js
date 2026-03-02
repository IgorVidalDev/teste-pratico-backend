const express = require("express");
const cors = require("cors");
const sequelize = require("./src/database");

const Product = require("./src/models/Product");
const RawMaterial = require("./src/models/RawMaterial");
const Production = require("./src/models/Production");

const productRoutes = require("./src/routes/productRoutes");
const rawMaterialRoutes = require("./src/routes/rawMaterialRoutes");
const productionRoutes = require("./src/routes/productionRoutes");

const app = express();

app.use(cors());
app.use(express.json());

Product.belongsToMany(RawMaterial, {
  through: Production,
});

RawMaterial.belongsToMany(Product, {
  through: Production,
});

app.use("/products", productRoutes);
app.use("/raw-material", rawMaterialRoutes);
app.use("/production", productionRoutes);

app.get("/", (req, res) => {
  res.send("API running");
});

sequelize.sync().then(() => {
  console.log("Database synced");

  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
});