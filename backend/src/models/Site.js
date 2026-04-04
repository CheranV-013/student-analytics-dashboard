import mongoose from 'mongoose';

const SiteSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    domain: { type: String, required: true, trim: true },
    trackingId: { type: String, required: true, unique: true, index: true },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const Site = mongoose.model('Site', SiteSchema);
