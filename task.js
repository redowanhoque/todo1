const mongoose = require('mongoose');  //making schema and model

const TaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  isCompleted: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Export the model directly
module.exports = mongoose.model('Task', TaskSchema);