import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Car from './Car.js';
import Package from './Package.js';

const ServiceRecord = sequelize.define(
  'ServiceRecord',
  {
    recordNumber: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      field: 'record_number',
    },
    plateNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'plate_number',
      references: {
        model: Car,
        key: 'plate_number',
      },
    },
    packageNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'package_number',
      references: {
        model: Package,
        key: 'package_number',
      },
    },
    serviceDate: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'service_date',
    },
  },
  {
    tableName: 'service_records',
    timestamps: true,
  }
);

ServiceRecord.belongsTo(Car, { foreignKey: 'plateNumber' });
ServiceRecord.belongsTo(Package, { foreignKey: 'packageNumber' });

export default ServiceRecord;
