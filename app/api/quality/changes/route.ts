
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

    const changes = await prisma.changeRequest.findMany({
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(changes);
  } catch (error) {
    console.error('Error fetching change requests:', error);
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
    
    const change = await prisma.changeRequest.create({
      data: {
        changeNo: body.changeNo,
        title: body.title,
        type: body.type,
        description: body.description,
        justification: body.justification,
        impact: body.impact,
        department: body.department,
        requestedBy: body.requestedBy,
        requestDate: new Date(body.requestDate),
        status: body.status || 'pending'
      }
    });

    return NextResponse.json(change, { status: 201 });
  } catch (error) {
    console.error('Error creating change request:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
