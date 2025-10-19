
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

    const risks = await prisma.riskAssessment.findMany({
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(risks);
  } catch (error) {
    console.error('Error fetching risks:', error);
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
    const probability = parseInt(body.probability);
    const severity = parseInt(body.severity);
    const riskScore = probability * severity;
    
    let riskLevel = 'low';
    if (riskScore >= 15) riskLevel = 'critical';
    else if (riskScore >= 10) riskLevel = 'high';
    else if (riskScore >= 5) riskLevel = 'medium';
    
    const risk = await prisma.riskAssessment.create({
      data: {
        riskNo: body.riskNo,
        title: body.title,
        process: body.process,
        department: body.department,
        riskCategory: body.riskCategory,
        description: body.description,
        probability,
        severity,
        riskScore,
        riskLevel,
        mitigation: body.mitigation,
        responsiblePerson: body.responsiblePerson,
        status: body.status || 'active'
      }
    });

    return NextResponse.json(risk, { status: 201 });
  } catch (error) {
    console.error('Error creating risk:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
