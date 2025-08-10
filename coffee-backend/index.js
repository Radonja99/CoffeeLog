require('dotenv').config();
console.log('DATABASE_URL:', process.env.DATABASE_URL);
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL, // put your connection string in .env file
});

// Test route
app.get('/', (req, res) => {
  res.send('Coffee Journal API is running');
});

// Example: get all coffee types
app.get('/coffee-types', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM coffee_types');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

async function testConnection() {
  try {
    const res = await pool.query('SELECT NOW()');
    console.log('Database connected! Current time:', res.rows[0].now);
  } catch (err) {
    console.error('Database connection error:', err);
  }
}

// Call it right after creating the pool
testConnection();
