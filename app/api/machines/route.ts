
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const machines = await prisma.machine.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json(machines);
  } catch (error) {
    console.error('Machines GET error:', error);
    return NextResponse.json(
      { error: 'Makine listesi yüklenirken hata oluştu' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { 
      code, 
      name, 
      type, 
      manufacturer, 
      model, 
      serialNo, 
      purchaseDate, 
      warrantyEndDate, 
      location, 
      technicalSpecs, 
      notes 
    } = body;

    if (!code || !name) {
      return NextResponse.json(
        { error: 'Makine kodu ve adı zorunludur' },
        { status: 400 }
      );
    }

    // Check if machine code already exists
    const existingMachine = await prisma.machine.findUnique({
      where: { code }
    });

    if (existingMachine) {
      return NextResponse.json(
        { error: 'Bu makine kodu zaten kullanılıyor' },
        { status: 400 }
      );
    }

    const machine = await prisma.machine.create({
      data: {
        code,
        name,
        type: type || null,
        manufacturer: manufacturer || null,
        model: model || null,
        serialNo: serialNo || null,
        purchaseDate: purchaseDate ? new Date(purchaseDate) : null,
        warrantyEndDate: warrantyEndDate ? new Date(warrantyEndDate) : null,
        location: location || null,
        technicalSpecs: technicalSpecs || null,
        notes: notes || null,
        status: 'active'
      }
    });

    return NextResponse.json({
      message: 'Makine başarıyla oluşturuldu',
      machine
    });
  } catch (error) {
    console.error('Machines POST error:', error);
    return NextResponse.json(
      { error: 'Makine oluşturulurken hata oluştu' },
      { status: 500 }
    );
  }
}
