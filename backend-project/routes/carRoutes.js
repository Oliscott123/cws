import express from 'express';
import {
  createCar,
  getAllCars,
  getCarByPlateNumber,
  updateCar,
  deleteCar,
} from '../controllers/carController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, createCar);
router.get('/', authMiddleware, getAllCars);
router.get('/:plateNumber', authMiddleware, getCarByPlateNumber);
router.put('/:plateNumber', authMiddleware, updateCar);
router.delete('/:plateNumber', authMiddleware, deleteCar);

export default router;
