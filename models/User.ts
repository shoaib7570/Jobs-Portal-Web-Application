import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: { type: String },
  role: { type: String },
  location: { type: String },
  bio: { type: String },
  skills: [{ type: String }],
  profileImage: { type: String },
}, { timestamps: true });

export const UserModel = mongoose.model('User', UserSchema);
