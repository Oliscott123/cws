import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Car = sequelize.define(
  'Car',
  {
    plateNumber: {
      type: DataTypes.STRING,
      primaryKey: true,
      field: 'plate_number',
    },
    carType: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'car_type',
    },
    carSize: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'car_size',
    },
    driverName: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'driver_name',
    },
    phoneNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'phone_number',
    },
  },
  {
    tableName: 'cars',
    timestamps: true,
  }
);

export default Car;
