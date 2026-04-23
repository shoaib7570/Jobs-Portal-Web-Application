import mongoose from 'mongoose';

const JobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  logo: { type: String, required: true },
  location: { type: String, required: true },
  type: { type: String, enum: ['Full-time', 'Part-time', 'Contract', 'Remote'], required: true },
  salary: { type: String, required: true },
  postedAt: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  requirements: [{ type: String }],
  views: { type: Number, default: 0 },
}, { timestamps: true });

export const JobModel = mongoose.model('Job', JobSchema);
