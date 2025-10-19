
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

    const devices = await prisma.device.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json(devices);
  } catch (error) {
    console.error('Devices GET error:', error);
    return NextResponse.json(
      { error: 'Cihaz listesi yüklenirken hata oluştu' },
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
      measurementRange,
      precision,
      calibrationPeriod,
      lastCalibrationDate,
      nextCalibrationDate,
      usageLocation,
      responsiblePerson,
      notes 
    } = body;

    if (!code || !name) {
      return NextResponse.json(
        { error: 'Cihaz kodu ve adı zorunludur' },
        { status: 400 }
      );
    }

    // Check if device code already exists
    const existingDevice = await prisma.device.findUnique({
      where: { code }
    });

    if (existingDevice) {
      return NextResponse.json(
        { error: 'Bu cihaz kodu zaten kullanılıyor' },
        { status: 400 }
      );
    }

    // Calculate next calibration date if not provided
    let calculatedNextCalibrationDate = null;
    if (nextCalibrationDate) {
      calculatedNextCalibrationDate = new Date(nextCalibrationDate);
    } else if (lastCalibrationDate && calibrationPeriod) {
      const lastDate = new Date(lastCalibrationDate);
      calculatedNextCalibrationDate = new Date(lastDate);
      calculatedNextCalibrationDate.setMonth(calculatedNextCalibrationDate.getMonth() + calibrationPeriod);
    }

    const device = await prisma.device.create({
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
        nextCalibrationDate: calculatedNextCalibrationDate,
        usageLocation: usageLocation || null,
        responsiblePerson: responsiblePerson || null,
        notes: notes || null,
        status: 'active'
      }
    });

    return NextResponse.json({
      message: 'Cihaz başarıyla oluşturuldu',
      device
    });
  } catch (error) {
    console.error('Devices POST error:', error);
    return NextResponse.json(
      { error: 'Cihaz oluşturulurken hata oluştu' },
      { status: 500 }
    );
  }
}
