
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    // Get machine stats
    const totalMachines = await prisma.machine.count({
      where: { status: 'active' }
    });

    const pendingMaintenanceCount = await prisma.maintenanceRecord.count({
      where: {
        status: 'scheduled',
        scheduledDate: {
          lte: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // Next 7 days
        }
      }
    });

    // Get device stats
    const totalDevices = await prisma.device.count({
      where: { status: 'active' }
    });

    const upcomingCalibrationsCount = await prisma.device.count({
      where: {
        status: 'active',
        nextCalibrationDate: {
          lte: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // Next 30 days
        }
      }
    });

    // Mock calculated values (in real app, these would be calculated from actual data)
    const stats = {
      oeeRate: 78,
      mtbfHours: 238,
      costRatio: 0.45,
      mttrMinutes: 32,
      activeMachines: totalMachines,
      pendingMaintenance: pendingMaintenanceCount,
      measurementDevices: totalDevices,
      upcomingCalibrations: upcomingCalibrationsCount
    };

    return NextResponse.json(stats);
  } catch (error) {
    console.error('Dashboard stats error:', error);
    return NextResponse.json(
      { error: 'İstatistikler yüklenirken hata oluştu' },
      { status: 500 }
    );
  }
}
