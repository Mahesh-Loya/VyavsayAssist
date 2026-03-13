import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';

export async function GET() {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await connectDB();
    const user = await User.findOne({ email: session.user.email });

    if (!user || !user.gmailAccessToken) {
      return NextResponse.json({ connected: false });
    }

    return NextResponse.json({
      connected: true,
      email: user.email,
      tokenExpiry: user.gmailTokenExpiry,
    });
  } catch (error) {
    console.error('Gmail status error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
