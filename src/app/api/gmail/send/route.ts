import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import Email from '@/models/Email';
import Reply from '@/models/Reply';
import { GmailService } from '@/lib/gmail';

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await connectDB();
    const user = await User.findOne({ email: session.user.email });
    const { emailId, replyText, tone } = await req.json();

    const email = await Email.findOne({ _id: emailId, userId: user._id });
    if (!email) {
      return NextResponse.json({ error: 'Email not found' }, { status: 404 });
    }

    if (!user.gmailAccessToken) {
      return NextResponse.json({ error: 'Gmail not connected' }, { status: 400 });
    }

    const gmailService = new GmailService(user);
    const sentMessageId = await gmailService.sendReply({
      to: email.from,
      subject: email.subject,
      body: replyText,
      threadId: email.threadId,
    });

    await Reply.findOneAndUpdate(
      { userId: user._id, emailId: email._id },
      {
        selectedReply: tone,
        finalReply: replyText,
        sentViaSystem: true,
        sentAt: new Date(),
        gmailMessageId: sentMessageId,
      },
      { upsert: true }
    );

    return NextResponse.json({ success: true, gmailMessageId: sentMessageId });
  } catch (error) {
    console.error('Send reply error:', error);
    return NextResponse.json({ error: 'Failed to send reply' }, { status: 500 });
  }
}
