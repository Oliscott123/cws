import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import sequelize from './config/database.js';

// Import routes
import authRoutes from './routes/authRoutes.js';
import carRoutes from './routes/carRoutes.js';
import packageRoutes from './routes/packageRoutes.js';
import serviceRecordRoutes from './routes/serviceRecordRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import reportRoutes from './routes/reportRoutes.js';

// Import models
import User from './models/User.js';
import Car from './models/Car.js';
import Package from './models/Package.js';
import ServiceRecord from './models/ServiceRecord.js';
import Payment from './models/Payment.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/cars', carRoutes);
app.use('/api/packages', packageRoutes);
app.use('/api/service-records', serviceRecordRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/reports', reportRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running' });
});

// Database synchronization and server start
sequelize
  .authenticate()
  .then(() => {
    console.log('Database connection successful');
  })
  .catch((error) => {
    console.error('Database connection error:', error);
  });

sequelize
  .sync({ alter: true })
  .then(() => {
    console.log('Database models synchronized');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Database synchronization error:', error);
  });

export default app;
