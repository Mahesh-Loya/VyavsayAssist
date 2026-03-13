import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Email from '@/models/Email';
import Reply from '@/models/Reply';
import User from '@/models/User';
import { generateReplyForTone } from '@/lib/gemini';
import { ReplyTone } from '@/types/reply';

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { emailId, tone, additionalContext } = await req.json();
    await connectDB();

    const user = await User.findOne({ email: session.user.email });
    const email = await Email.findOne({ _id: emailId, userId: user._id });

    if (!email) {
      return NextResponse.json({ error: 'Email not found' }, { status: 404 });
    }

    if (!['professional', 'friendly', 'brief'].includes(tone)) {
      return NextResponse.json({ error: 'Invalid tone' }, { status: 400 });
    }

    const newReply = await generateReplyForTone(
      { subject: email.subject, body: email.body },
      email.summary ?? '',
      tone as ReplyTone,
      additionalContext
    );

    await Reply.findOneAndUpdate(
      { userId: user._id, emailId: email._id },
      { [`suggestedReplies.${tone}`]: newReply },
      { upsert: true }
    );

    return NextResponse.json({ success: true, reply: newReply });
  } catch (error) {
    console.error('Regenerate reply error:', error);
    return NextResponse.json({ error: 'Failed to regenerate reply' }, { status: 500 });
  }
}
