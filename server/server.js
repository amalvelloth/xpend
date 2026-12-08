const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');

// 1. Load environment variables
dotenv.config();
// 2. Connect to MongoDB
connectDB();
const app = express();
// 3. Middleware
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://10.0.0.89:5173/login',
    'https://xpend.vercel.app',
  ],
  credentials: true,
}));
app.use(express.json());           // Parse incoming JSON request bodies
app.use(cookieParser());           // Parse cookies from incoming requests
// 4. Test route
app.get('/', (req, res) => {
  res.send('SpendWise API is running...');
});
// 5. Start the server
const PORT = process.env.PORT || 5000;
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/transactions',
  require('./routes/transactionRoutes'));
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
} 

module.exports = app;