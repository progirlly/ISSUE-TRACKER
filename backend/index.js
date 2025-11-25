
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Issue = require('./db/db');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect("mongodb://localhost:27017/test", {
    
  })
  .then(() => console.log(' MongoDB connected'))
  .catch((err) => console.error('Mongo error:', err));

// --- ROUTES ---

// Test route
app.get('/', (req, res) => {
  res.send('Issue Tracker API is running');
});

// GET /api/issues  (list + basic filter)
app.get('/api/issues', async (req, res) => {
  try {
    const { status, owner } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (owner) filter.owner = new RegExp(owner, 'i'); // case-insensitive

    const issues = await Issue.find(filter).sort({ createdAt: -1 });
    res.json(issues);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/issues  (create)
app.post('/api/issues', async (req, res) => {
  try {
    const { title, owner, status, effort, dueDate } = req.body;

    const issue = new Issue({
      title,
      owner,
      status,
      effort,
      dueDate: dueDate ? new Date(dueDate) : undefined,
    });

    const saved = await issue.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Could not create issue' });
  }
});

// PUT /api/issues/:id  (update)
app.put('/api/issues/:id', async (req, res) => {
  try {
    const { title, owner, status, effort, dueDate } = req.body;

    const updated = await Issue.findByIdAndUpdate(
      req.params.id,
      {
        title,
        owner,
        status,
        effort,
        dueDate: dueDate ? new Date(dueDate) : undefined,
      },
      { new: true } // return updated doc
    );

    if (!updated) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Could not update issue' });
  }
});

// DELETE /api/issues/:id  (delete)
app.delete('/api/issues/:id', async (req, res) => {
  try {
    const deleted = await Issue.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Issue not found' });
    }
    res.json({ message: 'Issue deleted' });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Could not delete issue' });
  }
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
