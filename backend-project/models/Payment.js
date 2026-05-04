import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import ServiceRecord from './ServiceRecord.js';

const Payment = sequelize.define(
  'Payment',
  {
    paymentNumber: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      field: 'payment_number',
    },
    recordNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'record_number',
      references: {
        model: ServiceRecord,
        key: 'record_number',
      },
    },
    amountPaid: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      field: 'amount_paid',
    },
    paymentDate: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'payment_date',
    },
  },
  {
    tableName: 'payments',
    timestamps: true,
  }
);

Payment.belongsTo(ServiceRecord, { foreignKey: 'recordNumber' });

export default Payment;
