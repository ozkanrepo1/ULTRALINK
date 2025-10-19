
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const actions = await prisma.action.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        comments: true
      }
    });

    return NextResponse.json(actions);
  } catch (error) {
    console.error('Error fetching actions:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    
    const action = await prisma.action.create({
      data: {
        actionNo: body.actionNo,
        title: body.title,
        description: body.description,
        type: body.type,
        priority: body.priority || 'medium',
        source: body.source,
        sourceRef: body.sourceRef,
        assignedTo: body.assignedTo,
        department: body.department,
        dueDate: new Date(body.dueDate),
        status: body.status || 'open'
      }
    });

    return NextResponse.json(action, { status: 201 });
  } catch (error) {
    console.error('Error creating action:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
