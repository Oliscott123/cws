import Car from '../models/Car.js';

export const createCar = async (req, res) => {
  try {
    const { plateNumber, carType, carSize, driverName, phoneNumber } = req.body;

    if (!plateNumber || !carType || !carSize || !driverName || !phoneNumber) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const car = await Car.create({
      plateNumber,
      carType,
      carSize,
      driverName,
      phoneNumber,
    });

    res.status(201).json({ message: 'Car created successfully', car });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: 'Plate number already exists' });
    }
    res.status(500).json({ message: error.message });
  }
};

export const getAllCars = async (req, res) => {
  try {
    const cars = await Car.findAll();
    res.json(cars);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCarByPlateNumber = async (req, res) => {
  try {
    const { plateNumber } = req.params;
    const car = await Car.findByPk(plateNumber);

    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    res.json(car);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateCar = async (req, res) => {
  try {
    const { plateNumber } = req.params;
    const { carType, carSize, driverName, phoneNumber } = req.body;

    const car = await Car.findByPk(plateNumber);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    await car.update({
      carType,
      carSize,
      driverName,
      phoneNumber,
    });

    res.json({ message: 'Car updated successfully', car });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteCar = async (req, res) => {
  try {
    const { plateNumber } = req.params;
    const car = await Car.findByPk(plateNumber);

    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    await car.destroy();
    res.json({ message: 'Car deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
