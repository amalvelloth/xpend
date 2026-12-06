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
  origin: ['http://localhost:5173', 'http://10.0.0.89:5173/login'],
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
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});