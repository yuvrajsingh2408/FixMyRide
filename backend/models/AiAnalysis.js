const mongoose = require('mongoose');

const aiAnalysisSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  photoUrl: { type: String, required: true },
  detectedIssue: { type: String, required: true },
  severity: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], required: true },
  urgency: { type: String, enum: ['Can Wait', 'Service Soon', 'Immediate Action Required'], required: true },
  inspectionSummary: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('AiAnalysis', aiAnalysisSchema);
