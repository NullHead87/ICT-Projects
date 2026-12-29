import { DataTypes } from "sequelize";
import sequelize from "../db/postgres.js";

const Vehicle = sequelize.define("vehicle", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4
  },
  make: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  model: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  type: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  license_plate: {
    type: DataTypes.TEXT,
    allowNull: false,
    unique: true
  },
  commissioned: {
    type: DataTypes.BOOLEAN,
    allowNull: false
  }
}, {
  underscored: true,
  timestamps: false
});

export default Vehicle;