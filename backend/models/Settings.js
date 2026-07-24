const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true, index: true, trim: true },
  value: { type: mongoose.Schema.Types.Mixed, required: true },
  category: {
    type: String,
    enum: ['General', 'SMS', 'Email', 'Backup'],
    default: 'General'
  },
  description: { type: String, trim: true }
}, { timestamps: true });

module.exports = mongoose.model('Settings', settingsSchema);
