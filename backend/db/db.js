const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  owner: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['New', 'In Progress', 'Closed'],
    default: 'New',
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
  // effort required in days
  effort: {
    type: Number,
    default: 0,
  },
  // estimated completion date (optional)
  dueDate: {
    type: Date,
  },
});

module.exports = mongoose.model('Issue', issueSchema);
