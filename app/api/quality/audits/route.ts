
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

    const audits = await prisma.internalAudit.findMany({
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(audits);
  } catch (error) {
    console.error('Error fetching audits:', error);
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
    
    const audit = await prisma.internalAudit.create({
      data: {
        auditNo: body.auditNo,
        auditType: body.auditType,
        auditScope: body.auditScope,
        department: body.department,
        auditDate: new Date(body.auditDate),
        leadAuditor: body.leadAuditor,
        auditTeam: body.auditTeam,
        status: body.status || 'planned'
      }
    });

    return NextResponse.json(audit, { status: 201 });
  } catch (error) {
    console.error('Error creating audit:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
