const mongoose = require('mongoose');

const aiChatSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  messages: [
    {
      sender: { type: String, enum: ['User', 'AI'], required: true },
      text: { type: String, required: true },
      timestamp: { type: Date, default: Date.now }
    }
  ],
  detectedIssue: { type: String },
  predictedCostRange: { type: String },
  predictedRepairTime: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('AiChat', aiChatSchema);
