import mongoose from 'mongoose';

const fileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fileUrl: String,
  publicId: String,
  fileName: String,
  fileType: String,
  uploadedAt: { type: Date, default: Date.now }
});

// ✅ Prevent OverwriteModelError:
const File = mongoose.models.File || mongoose.model('File', fileSchema);
export default File;
