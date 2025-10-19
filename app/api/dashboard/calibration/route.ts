
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const devices = await prisma.device.findMany({
      where: {
        status: 'active',
        nextCalibrationDate: {
          not: null
        }
      },
      orderBy: {
        nextCalibrationDate: 'asc'
      },
      take: 10
    });

    const now = new Date();
    const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    const formattedDevices = devices.map(device => {
      let status = 'active';
      
      if (device.nextCalibrationDate) {
        if (device.nextCalibrationDate < now) {
          status = 'overdue';
        } else if (device.nextCalibrationDate < thirtyDaysFromNow) {
          status = 'warning';
        }
      }

      return {
        id: device.id,
        deviceCode: device.code,
        deviceName: device.name,
        lastCalibrationDate: device.lastCalibrationDate?.toISOString() || null,
        nextCalibrationDate: device.nextCalibrationDate?.toISOString() || null,
        status
      };
    });

    return NextResponse.json(formattedDevices);
  } catch (error) {
    console.error('Dashboard calibration error:', error);
    return NextResponse.json(
      { error: 'Kalibrasyon kayıtları yüklenirken hata oluştu' },
      { status: 500 }
    );
  }
}
