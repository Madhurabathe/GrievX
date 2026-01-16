import mongoose from 'mongoose'

const complaintSchema = new mongoose.Schema({
  complaintId: { type: String, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, enum: ['Sewage', 'Electricity', 'Road & Transport', 'Disaster', 'Miscellaneous'] },
  location: { type: String, required: true },
  duration: { type: String },
  imageUrl: { type: String },
  status: { type: String, enum: ['Pending', 'In Progress', 'Resolved'], default: 'Pending' },
  rating: { type: Number, min: 1, max: 5 },
  message: { type: String },
  chat: [{
    sender: { type: String, enum: ['citizen', 'chief'], required: true },
    message: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

complaintSchema.pre('save', async function(next) {
  if (!this.complaintId) {
    const count = await mongoose.model('Complaint').countDocuments();
    this.complaintId = `C-${String(count + 1).padStart(6, '0')}`;
  }
  next();
});

export default mongoose.model('Complaint', complaintSchema);
