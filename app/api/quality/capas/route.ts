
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

    const capas = await prisma.cAPA.findMany({
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(capas);
  } catch (error) {
    console.error('Error fetching CAPAs:', error);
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
    
    const capa = await prisma.cAPA.create({
      data: {
        capaNo: body.capaNo,
        type: body.type,
        title: body.title,
        description: body.description,
        source: body.source,
        department: body.department,
        identifiedDate: new Date(body.identifiedDate),
        targetDate: new Date(body.targetDate),
        responsiblePerson: body.responsiblePerson,
        status: body.status || 'open'
      }
    });

    return NextResponse.json(capa, { status: 201 });
  } catch (error) {
    console.error('Error creating CAPA:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
