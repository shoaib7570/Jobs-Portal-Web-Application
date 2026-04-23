import mongoose from 'mongoose';

const AlertSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  companyName: { type: String, required: true },
  email: { type: String, required: false },
  createdAt: { type: Date, default: Date.now }
});

export const AlertModel = mongoose.models.Alert || mongoose.model('Alert', AlertSchema);
