const { DataTypes } = require("sequelize");
const sequelize = require("../database");

const RawMaterial = sequelize.define("RawMaterial", {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    quantity: {
        type: DataTypes.FLOAT,
        defaultValue: 0,
    },
});

module.exports = RawMaterial;