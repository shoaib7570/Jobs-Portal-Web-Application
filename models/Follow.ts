import mongoose from 'mongoose';

const FollowSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  companyName: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

export const FollowModel = mongoose.models.Follow || mongoose.model('Follow', FollowSchema);
