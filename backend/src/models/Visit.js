import mongoose from 'mongoose';

const VisitSchema = new mongoose.Schema(
  {
    siteId: { type: mongoose.Schema.Types.ObjectId, ref: 'Site', index: true },
    sessionKey: { type: String, index: true },
    ip: { type: String, index: true },
    city: String,
    region: String,
    country: String,
    latitude: Number,
    longitude: Number,
    isp: String,
    browser: String,
    os: String,
    device: String,
    page: String,
    referrer: String,
    timestamp: { type: Date, index: true },
    suspicious: { type: Boolean, default: false },
    suspiciousReasons: { type: [String], default: [] }
  },
  { timestamps: true }
);

export const Visit = mongoose.model('Visit', VisitSchema);
