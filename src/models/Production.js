const { DataTypes } = require("sequelize");
const sequelize = require("../database");

const Production = sequelize.define("Production", {
    quantity: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
});

module.exports = Production;