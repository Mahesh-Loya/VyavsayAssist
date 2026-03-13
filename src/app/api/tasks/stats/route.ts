import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Task from '@/models/Task';
import User from '@/models/User';

export async function GET() {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await connectDB();
    const user = await User.findOne({ email: session.user.email });

    const [total, pending, inProgress, done, urgent, byCategory] = await Promise.all([
      Task.countDocuments({ userId: user._id }),
      Task.countDocuments({ userId: user._id, status: 'pending' }),
      Task.countDocuments({ userId: user._id, status: 'in_progress' }),
      Task.countDocuments({ userId: user._id, status: 'done' }),
      Task.countDocuments({ userId: user._id, priority: 'urgent' }),
      Task.aggregate([
        { $match: { userId: user._id } },
        { $group: { _id: '$category', count: { $sum: 1 } } },
      ]),
    ]);

    const byCategoryMap: Record<string, number> = {};
    for (const item of byCategory) {
      byCategoryMap[item._id] = item.count;
    }

    return NextResponse.json({
      total,
      pending,
      inProgress,
      done,
      urgent,
      byCategory: byCategoryMap,
    });
  } catch (error) {
    console.error('Task stats error:', error);
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
