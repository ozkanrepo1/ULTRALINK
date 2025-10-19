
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

    const device = await prisma.device.findUnique({
      where: { id: params.id },
      include: {
        calibrationRecords: {
          orderBy: { calibrationDate: 'desc' },
          take: 10
        }
      }
    });

    if (!device) {
      return NextResponse.json({ error: 'Cihaz bulunamadı' }, { status: 404 });
    }

    return NextResponse.json(device);
  } catch (error) {
    console.error('Device GET error:', error);
    return NextResponse.json(
      { error: 'Cihaz yüklenirken hata oluştu' },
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
      measurementRange,
      precision,
      calibrationPeriod,
      lastCalibrationDate,
      nextCalibrationDate,
      usageLocation,
      responsiblePerson,
      notes,
      status
    } = body;

    if (!code || !name) {
      return NextResponse.json(
        { error: 'Cihaz kodu ve adı zorunludur' },
        { status: 400 }
      );
    }

    const device = await prisma.device.update({
      where: { id: params.id },
      data: {
        code,
        name,
        type: type || null,
        manufacturer: manufacturer || null,
        model: model || null,
        serialNo: serialNo || null,
        measurementRange: measurementRange || null,
        precision: precision || null,
        calibrationPeriod: calibrationPeriod || 6,
        lastCalibrationDate: lastCalibrationDate ? new Date(lastCalibrationDate) : null,
        nextCalibrationDate: nextCalibrationDate ? new Date(nextCalibrationDate) : null,
        usageLocation: usageLocation || null,
        responsiblePerson: responsiblePerson || null,
        notes: notes || null,
        status: status || 'active'
      }
    });

    return NextResponse.json({
      message: 'Cihaz başarıyla güncellendi',
      device
    });
  } catch (error) {
    console.error('Device PUT error:', error);
    return NextResponse.json(
      { error: 'Cihaz güncellenirken hata oluştu' },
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

    await prisma.device.delete({
      where: { id: params.id }
    });

    return NextResponse.json({
      message: 'Cihaz başarıyla silindi'
    });
  } catch (error) {
    console.error('Device DELETE error:', error);
    return NextResponse.json(
      { error: 'Cihaz silinirken hata oluştu' },
      { status: 500 }
    );
  }
}
