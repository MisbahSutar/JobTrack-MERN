import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  company: { type: String, required: true, trim: true, maxlength: 80 },
  role: { type: String, required: true, trim: true, maxlength: 100 },
  location: { type: String, trim: true, maxlength: 80, default: '' },
  status: { type: String, enum: ['Applied', 'Interview', 'Selected', 'Rejected'], default: 'Applied' },
  appliedDate: { type: String, default: () => new Date().toISOString().slice(0, 10) },
  jobLink: { type: String, trim: true, default: '', maxlength: 500 },
  notes: { type: String, trim: true, maxlength: 500, default: '' }
}, { timestamps: true });

export default mongoose.model('Application', applicationSchema);
