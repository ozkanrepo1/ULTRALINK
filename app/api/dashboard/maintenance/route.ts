
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const maintenanceRecords = await prisma.maintenanceRecord.findMany({
      where: {
        status: {
          in: ['scheduled', 'overdue']
        }
      },
      include: {
        machine: true
      },
      orderBy: {
        scheduledDate: 'asc'
      },
      take: 10
    });

    const formattedRecords = maintenanceRecords.map(record => ({
      id: record.id,
      machineCode: record.machine.code,
      machineName: record.machine.name,
      maintenanceType: record.maintenanceType || 'Periyodik Bakım',
      scheduledDate: record.scheduledDate.toISOString(),
      status: record.scheduledDate < new Date() ? 'overdue' : 'scheduled'
    }));

    return NextResponse.json(formattedRecords);
  } catch (error) {
    console.error('Dashboard maintenance error:', error);
    return NextResponse.json(
      { error: 'Bakım kayıtları yüklenirken hata oluştu' },
      { status: 500 }
    );
  }
}
