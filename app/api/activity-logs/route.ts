
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const logs = await prisma.activityLog.findMany({
      orderBy: {
        createdAt: 'desc'
      },
      take: 100,
      include: {
        user: {
          select: {
            firstName: true,
            lastName: true,
            email: true
          }
        }
      }
    });

    return NextResponse.json({ logs });
  } catch (error) {
    console.error('Activity logs GET error:', error);
    return NextResponse.json(
      { error: 'Aktivite logları yüklenirken hata oluştu' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { action, module, entityId, entityType, description } = body;

    const log = await prisma.activityLog.create({
      data: {
        userId: (session.user as any).id,
        action,
        module,
        entityId,
        entityType,
        description,
        ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown'
      }
    });

    return NextResponse.json({
      message: 'Aktivite kaydedildi',
      log
    });
  } catch (error) {
    console.error('Activity log POST error:', error);
    return NextResponse.json(
      { error: 'Aktivite kaydedilirken hata oluştu' },
      { status: 500 }
    );
  }
}
