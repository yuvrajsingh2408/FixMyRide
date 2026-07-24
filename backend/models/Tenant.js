const mongoose = require('mongoose');

const tenantSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  subdomain: { type: String, unique: true, sparse: true, lowercase: true, trim: true },
  apiKey: { type: String, unique: true, default: () => 'fmr_tok_' + Math.random().toString(36).substr(2, 16) },
  branding: {
    logo: { type: String },
    primaryColor: { type: String, default: '#f97316' }, // Tailwind orange-500
    secondaryColor: { type: String, default: '#1e293b' }, // Tailwind slate-800
    theme: { type: String, enum: ['light', 'dark'], default: 'light' }
  },
  settings: {
    allowCustomPricing: { type: Boolean, default: true },
    autoAssignMechanic: { type: Boolean, default: true }
  },
  subscriptionTier: { 
    type: String, 
    enum: ['Free', 'Growth', 'Enterprise'], 
    default: 'Free' 
  },
  status: { 
    type: String, 
    enum: ['Active', 'Suspended'], 
    default: 'Active' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Tenant', tenantSchema);
