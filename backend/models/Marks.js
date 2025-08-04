const mongoose = require('mongoose');

const marksSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
  internal: Number,
  external: Number
});

module.exports = mongoose.model('Marks', marksSchema);
