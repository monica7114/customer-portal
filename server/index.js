const express = require('express');
const cors    = require('cors');
const app     = express();

app.use(cors());
app.use(express.json());

// Routes
const authRoutes      = require('./routes/auth');
const profileRoutes   = require('./routes/profile');
const dashboardRoutes = require('./routes/dashboard');
const financialRoutes = require('./routes/financial'); 


app.use('/api/auth',      authRoutes);
app.use('/api/profile',   profileRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/financial', financialRoutes);

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Customer Portal Server is running' });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});