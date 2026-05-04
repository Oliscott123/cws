import ServiceRecord from '../models/ServiceRecord.js';
import Car from '../models/Car.js';
import Package from '../models/Package.js';

export const createServiceRecord = async (req, res) => {
  try {
    const { plateNumber, packageNumber, serviceDate } = req.body;

    if (!plateNumber || !packageNumber || !serviceDate) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Verify car exists
    const car = await Car.findByPk(plateNumber);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    // Verify package exists
    const pkg = await Package.findByPk(packageNumber);
    if (!pkg) {
      return res.status(404).json({ message: 'Package not found' });
    }

    const record = await ServiceRecord.create({
      plateNumber,
      packageNumber,
      serviceDate,
    });

    res.status(201).json({ message: 'Service record created successfully', record });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllServiceRecords = async (req, res) => {
  try {
    const records = await ServiceRecord.findAll({
      include: [
        { model: Car },
        { model: Package },
      ],
    });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getServiceRecordById = async (req, res) => {
  try {
    const { id } = req.params;
    const record = await ServiceRecord.findByPk(id, {
      include: [
        { model: Car },
        { model: Package },
      ],
    });

    if (!record) {
      return res.status(404).json({ message: 'Service record not found' });
    }

    res.json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateServiceRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const { plateNumber, packageNumber, serviceDate } = req.body;

    const record = await ServiceRecord.findByPk(id);
    if (!record) {
      return res.status(404).json({ message: 'Service record not found' });
    }

    await record.update({
      plateNumber,
      packageNumber,
      serviceDate,
    });

    res.json({ message: 'Service record updated successfully', record });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteServiceRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const record = await ServiceRecord.findByPk(id);

    if (!record) {
      return res.status(404).json({ message: 'Service record not found' });
    }

    await record.destroy();
    res.json({ message: 'Service record deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
