import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import Email from '@/models/Email';
import { GmailService } from '@/lib/gmail';
import { encrypt } from '@/lib/encryption';

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const maxResults = body.maxResults ?? 50;

    await connectDB();
    const user = await User.findOne({ email: session.user.email });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Store the access token from the session if not stored yet
    if (session.accessToken && !user.gmailAccessToken) {
      user.gmailAccessToken = encrypt(session.accessToken);
      await user.save();
    }

    if (!user.gmailAccessToken) {
      return NextResponse.json(
        { error: 'Gmail not connected. Please sign in again.' },
        { status: 400 }
      );
    }

    const gmailService = new GmailService(user);
    const messageIds = await gmailService.listMessages(maxResults);

    let synced = 0;
    let skipped = 0;

    for (const messageId of messageIds) {
      try {
        const existing = await Email.findOne({
          userId: user._id,
          gmailMessageId: messageId,
        });
        if (existing) {
          skipped++;
          continue;
        }

        const message = await gmailService.getMessage(messageId);
        if (!message.payload) {
          skipped++;
          continue;
        }

        const headers = message.payload.headers ?? [];
        const { text, html } = gmailService.parseEmailBody(message.payload);

        const from = gmailService.getHeader(headers, 'from');
        const to = gmailService.getHeader(headers, 'to');
        const subject = gmailService.getHeader(headers, 'subject') || '(no subject)';
        const dateStr = gmailService.getHeader(headers, 'date');
        const date = dateStr ? new Date(dateStr) : new Date();

        await Email.create({
          userId: user._id,
          gmailMessageId: messageId,
          threadId: message.threadId ?? '',
          from,
          to,
          subject,
          body: text,
          bodyHtml: html,
          labels: message.labelIds ?? [],
          isRead: !message.labelIds?.includes('UNREAD'),
          hasAttachments: (message.payload.parts ?? []).some(
            (p) => p.filename && p.filename.length > 0
          ),
          createdAt: date,
        });
        synced++;
      } catch {
        skipped++;
      }
    }

    return NextResponse.json({ synced, skipped, total: messageIds.length });
  } catch (error) {
    console.error('Gmail sync error:', error);
    return NextResponse.json({ error: 'Sync failed' }, { status: 500 });
  }
}
