import express from 'express';
import { getDailyReport, getInvoice } from '../controllers/reportController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/daily', authMiddleware, getDailyReport);
router.get('/invoice/:recordNumber', authMiddleware, getInvoice);

export default router;
