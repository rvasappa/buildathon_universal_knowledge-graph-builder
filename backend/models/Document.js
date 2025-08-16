const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  source: {
    type: String,
    enum: ['file', 'url'],
    required: true
  },
  originalName: String,
  url: String,
  content: {
    type: String,
    required: true
  },
  extractedEntities: [{
    name: String,
    type: String,
    frequency: Number
  }],
  extractedRelations: [{
    source: String,
    target: String,
    relationship: String
  }],
  metadata: {
    fileSize: Number,
    wordCount: Number,
    uploadedAt: {
      type: Date,
      default: Date.now
    },
    processedAt: Date
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Document', documentSchema);