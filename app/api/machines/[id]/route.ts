
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const machine = await prisma.machine.findUnique({
      where: { id: params.id },
      include: {
        maintenancePlans: true,
        maintenanceRecords: {
          orderBy: { scheduledDate: 'desc' },
          take: 10
        }
      }
    });

    if (!machine) {
      return NextResponse.json({ error: 'Makine bulunamadı' }, { status: 404 });
    }

    return NextResponse.json(machine);
  } catch (error) {
    console.error('Machine GET error:', error);
    return NextResponse.json(
      { error: 'Makine yüklenirken hata oluştu' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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
      notes,
      status
    } = body;

    if (!code || !name) {
      return NextResponse.json(
        { error: 'Makine kodu ve adı zorunludur' },
        { status: 400 }
      );
    }

    const machine = await prisma.machine.update({
      where: { id: params.id },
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
        status: status || 'active'
      }
    });

    return NextResponse.json({
      message: 'Makine başarıyla güncellendi',
      machine
    });
  } catch (error) {
    console.error('Machine PUT error:', error);
    return NextResponse.json(
      { error: 'Makine güncellenirken hata oluştu' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await prisma.machine.delete({
      where: { id: params.id }
    });

    return NextResponse.json({
      message: 'Makine başarıyla silindi'
    });
  } catch (error) {
    console.error('Machine DELETE error:', error);
    return NextResponse.json(
      { error: 'Makine silinirken hata oluştu' },
      { status: 500 }
    );
  }
}
