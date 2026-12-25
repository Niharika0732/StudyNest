import mongoose from 'mongoose';
const noteSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  content: { type: String, trim: true, maxlength: 10000, default: '' },
  color: { type: String, enum: ['lavender', 'mint', 'peach', 'blue'], default: 'lavender' }
}, { timestamps: true });
export default mongoose.model('Note', noteSchema);
