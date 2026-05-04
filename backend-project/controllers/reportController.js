import Payment from '../models/Payment.js';
import ServiceRecord from '../models/ServiceRecord.js';
import Car from '../models/Car.js';
import Package from '../models/Package.js';
import { Op } from 'sequelize';

export const getDailyReport = async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ message: 'Date is required' });
    }

    const startDate = new Date(date);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(date);
    endDate.setHours(23, 59, 59, 999);

    const payments = await Payment.findAll({
      where: {
        paymentDate: {
          [Op.between]: [startDate, endDate],
        },
      },
      include: [
        {
          model: ServiceRecord,
          include: [
            { model: Car },
            { model: Package },
          ],
        },
      ],
      order: [['paymentDate', 'ASC']],
    });

    const report = payments.map((payment) => ({
      plateNumber: payment.ServiceRecord.Car.plateNumber,
      driverName: payment.ServiceRecord.Car.driverName,
      packageName: payment.ServiceRecord.Package.packageName,
      packageDescription: payment.ServiceRecord.Package.packageDescription,
      amountPaid: payment.amountPaid,
      paymentDate: payment.paymentDate,
      serviceDate: payment.ServiceRecord.serviceDate,
    }));

    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getInvoice = async (req, res) => {
  try {
    const { recordNumber } = req.params;

    const record = await ServiceRecord.findByPk(recordNumber, {
      include: [
        { model: Car },
        { model: Package },
      ],
    });

    if (!record) {
      return res.status(404).json({ message: 'Service record not found' });
    }

    const payment = await Payment.findOne({
      where: { recordNumber },
    });

    const invoice = {
      invoiceNumber: payment ? payment.paymentNumber : 'N/A',
      plateNumber: record.Car.plateNumber,
      driverName: record.Car.driverName,
      phoneNumber: record.Car.phoneNumber,
      carType: record.Car.carType,
      carSize: record.Car.carSize,
      packageName: record.Package.packageName,
      packageDescription: record.Package.packageDescription,
      packagePrice: record.Package.packagePrice,
      serviceDate: record.serviceDate,
      paymentDate: payment ? payment.paymentDate : new Date(),
      amountPaid: payment ? payment.amountPaid : record.Package.packagePrice,
    };

    res.json(invoice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
