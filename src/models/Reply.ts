import mongoose, { Schema, Document } from 'mongoose';
import { IReply } from '@/types/reply';

export interface IReplyDocument extends Omit<IReply, '_id'>, Document {}

const ReplySchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    emailId: { type: Schema.Types.ObjectId, ref: 'Email', required: true },
    suggestedReplies: {
      professional: { type: String, required: true },
      friendly: { type: String, required: true },
      brief: { type: String, required: true },
    },
    selectedReply: {
      type: String,
      enum: ['professional', 'friendly', 'brief'],
    },
    finalReply: { type: String },
    sentViaSystem: { type: Boolean, default: false },
    sentAt: { type: Date },
    gmailMessageId: { type: String },
  },
  { timestamps: true }
);

ReplySchema.index({ userId: 1, emailId: 1 }, { unique: true });
ReplySchema.index({ userId: 1, sentViaSystem: 1 });

export default mongoose.models.Reply ||
  mongoose.model<IReplyDocument>('Reply', ReplySchema);
