const express = require('express');
const morgan = require('morgan');
require('dotenv').config();
require('./Models/user');
require('./Models/OTP');
const path = require('path');
const sequelizer = require('./config/sequelizer');
const authRouter = require('./routers/authRouter')

const app = express();

//middleware
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '..', 'public')));

//route
app.get("/user", (req, res) => {
  res.send("JWT Authentication API is running...");
});

app.use('/api/v1/authService',authRouter);
//test db connection

(async () => {
  try {
    await sequelizer.authenticate();
    console.log('Database connected');
  // Sync models to ensure tables exist and are up to date (dev only)
  await sequelizer.sync({ alter: true });
  console.log('Database synced (alter)');
  } catch (e) {
    console.error('DB connection failed:', e.message);
    process.exit(1);
  }
})();


module.exports = app;