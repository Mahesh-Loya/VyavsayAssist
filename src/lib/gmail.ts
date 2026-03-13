import { google, gmail_v1 } from 'googleapis';
import { decrypt } from './encryption';
import { IUserDocument } from '@/models/User';

export class GmailService {
  private oauth2Client;

  constructor(user: IUserDocument) {
    this.oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID!,
      process.env.GOOGLE_CLIENT_SECRET!,
      `${process.env.NEXTAUTH_URL}/api/auth/callback/google`
    );

    const accessToken = user.gmailAccessToken ? decrypt(user.gmailAccessToken) : '';
    const refreshToken = user.gmailRefreshToken ? decrypt(user.gmailRefreshToken) : '';

    this.oauth2Client.setCredentials({
      access_token: accessToken,
      refresh_token: refreshToken,
    });
  }

  private get gmail() {
    return google.gmail({ version: 'v1', auth: this.oauth2Client });
  }

  async listMessages(maxResults = 50): Promise<string[]> {
    const res = await this.gmail.users.messages.list({
      userId: 'me',
      maxResults,
      q: 'in:inbox newer_than:7d',
    });
    return res.data.messages?.map((m) => m.id!) ?? [];
  }

  async getMessage(messageId: string) {
    const res = await this.gmail.users.messages.get({
      userId: 'me',
      id: messageId,
      format: 'full',
    });
    return res.data;
  }

  async sendReply(options: {
    to: string;
    subject: string;
    body: string;
    threadId: string;
    inReplyTo?: string;
  }): Promise<string> {
    const subject = options.subject.startsWith('Re:')
      ? options.subject
      : `Re: ${options.subject}`;

    const message = [
      `To: ${options.to}`,
      `Subject: ${subject}`,
      `In-Reply-To: ${options.inReplyTo ?? ''}`,
      'Content-Type: text/plain; charset=utf-8',
      '',
      options.body,
    ].join('\n');

    const encoded = Buffer.from(message)
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');

    const res = await this.gmail.users.messages.send({
      userId: 'me',
      requestBody: {
        raw: encoded,
        threadId: options.threadId,
      },
    });
    return res.data.id!;
  }

  parseEmailBody(payload: gmail_v1.Schema$MessagePart): { text: string; html: string } {
    let text = '';
    let html = '';

    const decodeBase64 = (data: string) =>
      Buffer.from(data.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8');

    const extractParts = (parts: gmail_v1.Schema$MessagePart[]) => {
      for (const part of parts) {
        if (part.mimeType === 'text/plain' && part.body?.data) {
          text = decodeBase64(part.body.data);
        } else if (part.mimeType === 'text/html' && part.body?.data) {
          html = decodeBase64(part.body.data);
        } else if (part.parts) {
          extractParts(part.parts);
        }
      }
    };

    if (payload.parts) {
      extractParts(payload.parts);
    } else if (payload.body?.data) {
      text = decodeBase64(payload.body.data);
    }

    return { text, html };
  }

  getHeader(headers: gmail_v1.Schema$MessagePartHeader[], name: string): string {
    return headers.find((h) => h.name?.toLowerCase() === name.toLowerCase())?.value ?? '';
  }
}
