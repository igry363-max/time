const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({
  id: String,
  text: String,
  deadline: String,
  completed: { type: Boolean, default: false }
});

const projectSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  name: { type: String, required: true },
  goals: [goalSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Project', projectSchema);
