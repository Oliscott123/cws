import express from 'express';
import {
  createServiceRecord,
  getAllServiceRecords,
  getServiceRecordById,
  updateServiceRecord,
  deleteServiceRecord,
} from '../controllers/serviceRecordController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, createServiceRecord);
router.get('/', authMiddleware, getAllServiceRecords);
router.get('/:id', authMiddleware, getServiceRecordById);
router.put('/:id', authMiddleware, updateServiceRecord);
router.delete('/:id', authMiddleware, deleteServiceRecord);

export default router;
