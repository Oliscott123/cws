import Payment from '../models/Payment.js';
import ServiceRecord from '../models/ServiceRecord.js';
import Car from '../models/Car.js';
import Package from '../models/Package.js';
import { Op } from 'sequelize';

export const createPayment = async (req, res) => {
  try {
    const { recordNumber, amountPaid, paymentDate } = req.body;

    if (!recordNumber || !amountPaid || !paymentDate) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Verify service record exists
    const record = await ServiceRecord.findByPk(recordNumber);
    if (!record) {
      return res.status(404).json({ message: 'Service record not found' });
    }

    const payment = await Payment.create({
      recordNumber,
      amountPaid,
      paymentDate,
    });

    res.status(201).json({ message: 'Payment created successfully', payment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.findAll({
      include: [
        {
          model: ServiceRecord,
          include: [
            { model: Car },
            { model: Package },
          ],
        },
      ],
    });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPaymentById = async (req, res) => {
  try {
    const { id } = req.params;
    const payment = await Payment.findByPk(id, {
      include: [
        {
          model: ServiceRecord,
          include: [
            { model: Car },
            { model: Package },
          ],
        },
      ],
    });

    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    res.json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPaymentsByDate = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({ message: 'Start date and end date are required' });
    }

    const payments = await Payment.findAll({
      where: {
        paymentDate: {
          [Op.between]: [new Date(startDate), new Date(endDate)],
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
      order: [['paymentDate', 'DESC']],
    });

    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePayment = async (req, res) => {
  try {
    const { id } = req.params;
    const { amountPaid, paymentDate } = req.body;

    const payment = await Payment.findByPk(id);
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    await payment.update({
      amountPaid,
      paymentDate,
    });

    res.json({ message: 'Payment updated successfully', payment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deletePayment = async (req, res) => {
  try {
    const { id } = req.params;
    const payment = await Payment.findByPk(id);

    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    await payment.destroy();
    res.json({ message: 'Payment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
