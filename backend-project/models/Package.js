import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Package = sequelize.define(
  'Package',
  {
    packageNumber: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      field: 'package_number',
    },
    packageName: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'package_name',
    },
    packageDescription: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'package_description',
    },
    packagePrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      field: 'package_price',
    },
  },
  {
    tableName: 'packages',
    timestamps: true,
  }
);

export default Package;
