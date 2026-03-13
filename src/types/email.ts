export type EmailCategory =
  | 'pricing'
  | 'meeting'
  | 'support'
  | 'project_update'
  | 'general';

export type EmailPriority = 'urgent' | 'normal' | 'low';

export interface IEmail {
  _id: string;
  userId: string;
  gmailMessageId: string;
  threadId: string;
  from: string;
  to: string;
  subject: string;
  body: string;
  bodyHtml: string;
  processed: boolean;
  processedAt?: Date;
  summary?: string;
  category?: EmailCategory;
  priority?: EmailPriority;
  labels: string[];
  isRead: boolean;
  hasAttachments: boolean;
  createdAt: Date;
}

export interface EmailFilters {
  category?: EmailCategory;
  priority?: EmailPriority;
  processed?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}

export interface EmailsResponse {
  emails: IEmail[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}
