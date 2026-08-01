

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { MongoClient } = require('mongodb');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const DB_NAME = process.env.DB_NAME || 'passop';

app.use(bodyParser.json());
app.use(cors());

let db;

// Connect to MongoDB once at startup and reuse the connection
async function connectDB() {
  try {
    const client = new MongoClient(MONGODB_URI);
    await client.connect();
    db = client.db(DB_NAME);
    console.log('Connected to MongoDB:', DB_NAME);
  } catch (err) {
    console.error('MongoDB connection failed:');
console.error(err);
    process.exit(1);
  }
}

// GET all saved passwords
app.get('/', async (req, res) => {
  try {
    const passwords = await db.collection('passwords').find({}).toArray();
    res.json(passwords);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch passwords' });
  }
});

// POST a new password entry
app.post('/', async (req, res) => {
  try {
    const password = { ...req.body, id: uuidv4() };
    const result = await db.collection('passwords').insertOne(password);
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save password' });
  }
});

// DELETE a password entry by its custom id field
app.delete('/', async (req, res) => {
  try {
    const { id } = req.body;
    const result = await db.collection('passwords').deleteOne({ id });
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete password' });
  }
});

// PUT / update an existing password entry by id
app.put('/', async (req, res) => {
  try {
    const { id, ...updateFields } = req.body;
    const result = await db.collection('passwords').updateOne(
      { id },
      { $set: updateFields }
    );
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update password' });
  }
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`PassOP backend running on http://localhost:${PORT}`);
  });
});
