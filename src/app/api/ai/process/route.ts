import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Email from '@/models/Email';
import Task from '@/models/Task';
import Reply from '@/models/Reply';
import User from '@/models/User';
import { processEmail } from '@/lib/gemini';

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { emailId } = await req.json();
    await connectDB();

    const user = await User.findOne({ email: session.user.email });
    const email = await Email.findOne({ _id: emailId, userId: user._id });

    if (!email) {
      return NextResponse.json({ error: 'Email not found' }, { status: 404 });
    }

    const result = await processEmail({ subject: email.subject, body: email.body });

    email.processed = true;
    email.processedAt = new Date();
    email.summary = result.summary;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    email.category = result.category as any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    email.priority = result.priority as any;
    await email.save();

    const savedTasks = await Promise.all(
      result.tasks.map((t) =>
        Task.create({
          userId: user._id,
          emailId: email._id,
          title: t.title,
          description: t.description,
          category: result.category,
          priority: result.priority,
          dueDate: t.dueDate ? new Date(t.dueDate) : undefined,
          extractedFrom: email.gmailMessageId,
        })
      )
    );

    const reply = await Reply.findOneAndUpdate(
      { userId: user._id, emailId: email._id },
      { suggestedReplies: result.replies },
      { upsert: true, new: true }
    );

    return NextResponse.json({
      success: true,
      email: { summary: result.summary, category: result.category, priority: result.priority },
      tasks: savedTasks,
      replies: result.replies,
      replyId: reply._id,
    });
  } catch (error) {
    console.error('AI process error:', error);
    return NextResponse.json({ error: 'Processing failed' }, { status: 500 });
  }
}
