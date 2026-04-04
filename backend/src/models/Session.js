import mongoose from 'mongoose';

const SessionSchema = new mongoose.Schema(
  {
    siteId: { type: mongoose.Schema.Types.ObjectId, ref: 'Site', index: true },
    sessionKey: { type: String, index: true },
    ip: String,
    userAgent: String,
    firstSeen: Date,
    lastSeen: Date,
    countries: { type: [String], default: [] },
    recentVisitCount: { type: Number, default: 0 },
    recentWindowStart: Date
  },
  { timestamps: true }
);

SessionSchema.index({ siteId: 1, sessionKey: 1 }, { unique: true });

export const Session = mongoose.model('Session', SessionSchema);
