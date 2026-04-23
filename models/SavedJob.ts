import mongoose from 'mongoose';

const SavedJobSchema = new mongoose.Schema({
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  userEmail: { type: String, required: true },
  savedAt: { type: Date, default: Date.now },
});

export const SavedJobModel = mongoose.model('SavedJob', SavedJobSchema);
