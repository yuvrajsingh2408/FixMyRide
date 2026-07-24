const mongoose = require('mongoose');

const blogPostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  content: { type: String, required: true }, // Markdown supported content
  summary: { type: String },
  category: { type: String, default: 'General' },
  tags: [{ type: String }],
  author: {
    name: { type: String, default: 'FixMyRide Editorial' },
    avatar: { type: String, default: '/assets/avatars/editor.png' }
  },
  readingTime: { type: String, default: '5 min read' },
  featuredImage: { type: String },
  status: { type: String, enum: ['Draft', 'Published'], default: 'Published' }
}, { timestamps: true });

module.exports = mongoose.model('BlogPost', blogPostSchema);
