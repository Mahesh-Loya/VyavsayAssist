export type ReplyTone = 'professional' | 'friendly' | 'brief';

export interface IReply {
  _id: string;
  userId: string;
  emailId: string;
  suggestedReplies: {
    professional: string;
    friendly: string;
    brief: string;
  };
  selectedReply?: ReplyTone;
  finalReply?: string;
  sentViaSystem: boolean;
  sentAt?: Date;
  gmailMessageId?: string;
  createdAt: Date;
  updatedAt: Date;
}
