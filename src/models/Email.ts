import mongoose, { Schema, Document } from 'mongoose';
import { IEmail } from '@/types/email';

export interface IEmailDocument extends Omit<IEmail, '_id'>, Document {}

const EmailSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  gmailMessageId: { type: String, required: true },
  threadId: { type: String, required: true },
  from: { type: String, required: true },
  to: { type: String, required: true },
  subject: { type: String, default: '(no subject)' },
  body: { type: String, default: '' },
  bodyHtml: { type: String, default: '' },
  processed: { type: Boolean, default: false },
  processedAt: { type: Date },
  summary: { type: String },
  category: {
    type: String,
    enum: ['pricing', 'meeting', 'support', 'project_update', 'general'],
  },
  priority: { type: String, enum: ['urgent', 'normal', 'low'] },
  labels: [{ type: String }],
  isRead: { type: Boolean, default: false },
  hasAttachments: { type: Boolean, default: false },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 60 * 60 * 24 * 30,
  },
});

EmailSchema.index({ userId: 1, createdAt: -1 });
EmailSchema.index({ userId: 1, gmailMessageId: 1 }, { unique: true });
EmailSchema.index({ userId: 1, category: 1 });
EmailSchema.index({ userId: 1, priority: 1 });
EmailSchema.index({ userId: 1, processed: 1 });

export default mongoose.models.Email ||
  mongoose.model<IEmailDocument>('Email', EmailSchema);
