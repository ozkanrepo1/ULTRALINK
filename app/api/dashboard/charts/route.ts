
import { NextResponse } from 'next/server';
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

    // Maintenance by month (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const maintenanceRecords = await prisma.maintenanceRecord.findMany({
      where: {
        scheduledDate: {
          gte: sixMonthsAgo
        }
      },
      select: {
        scheduledDate: true,
        status: true
      }
    });

    // Group by month
    const monthlyData = new Map<string, { completed: number; scheduled: number; overdue: number }>();
    const months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
    
    maintenanceRecords.forEach(record => {
      const date = new Date(record.scheduledDate);
      const monthKey = `${months[date.getMonth()]} ${date.getFullYear()}`;
      
      if (!monthlyData.has(monthKey)) {
        monthlyData.set(monthKey, { completed: 0, scheduled: 0, overdue: 0 });
      }
      
      const data = monthlyData.get(monthKey)!;
      if (record.status === 'completed') data.completed++;
      else if (record.status === 'overdue') data.overdue++;
      else data.scheduled++;
    });

    const maintenanceByMonth = Array.from(monthlyData.entries()).map(([month, data]) => ({
      month,
      ...data
    }));

    // Calibration by status
    const devices = await prisma.device.findMany({
      select: {
        nextCalibrationDate: true
      }
    });

    const now = new Date();
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(now.getDate() + 30);

    let upToDate = 0;
    let dueSoon = 0;
    let overdue = 0;

    devices.forEach(device => {
      if (!device.nextCalibrationDate) return;
      
      const nextDate = new Date(device.nextCalibrationDate);
      if (nextDate < now) {
        overdue++;
      } else if (nextDate < thirtyDaysFromNow) {
        dueSoon++;
      } else {
        upToDate++;
      }
    });

    const calibrationByStatus = [
      { name: 'Güncel', value: upToDate },
      { name: 'Yaklaşan', value: dueSoon },
      { name: 'Gecikmiş', value: overdue }
    ];

    // Machines by status
    const machineStats = await prisma.machine.groupBy({
      by: ['status'],
      _count: true
    });

    const statusLabels: Record<string, string> = {
      active: 'Aktif',
      maintenance: 'Bakımda',
      inactive: 'Pasif',
      retired: 'Hizmet Dışı'
    };

    const machinesByStatus = machineStats.map(stat => ({
      name: statusLabels[stat.status] || stat.status,
      value: stat._count
    }));

    // Upcoming tasks for next 30 days
    const upcomingMaintenanceRecords = await prisma.maintenanceRecord.findMany({
      where: {
        scheduledDate: {
          gte: now,
          lte: thirtyDaysFromNow
        },
        status: {
          not: 'completed'
        }
      },
      select: {
        scheduledDate: true
      }
    });

    const upcomingCalibrations = devices.filter(d => {
      if (!d.nextCalibrationDate) return false;
      const nextDate = new Date(d.nextCalibrationDate);
      return nextDate >= now && nextDate <= thirtyDaysFromNow;
    });

    // Group by day
    const upcomingTasksMap = new Map<string, { maintenance: number; calibration: number }>();
    
    for (let i = 0; i <= 30; i++) {
      const date = new Date(now);
      date.setDate(now.getDate() + i);
      const day = `${date.getDate()}/${date.getMonth() + 1}`;
      upcomingTasksMap.set(day, { maintenance: 0, calibration: 0 });
    }

    upcomingMaintenanceRecords.forEach(record => {
      const date = new Date(record.scheduledDate);
      const day = `${date.getDate()}/${date.getMonth() + 1}`;
      const data = upcomingTasksMap.get(day);
      if (data) data.maintenance++;
    });

    upcomingCalibrations.forEach(device => {
      const date = new Date(device.nextCalibrationDate!);
      const day = `${date.getDate()}/${date.getMonth() + 1}`;
      const data = upcomingTasksMap.get(day);
      if (data) data.calibration++;
    });

    const upcomingTasks = Array.from(upcomingTasksMap.entries()).map(([day, data]) => ({
      day,
      ...data
    }));

    return NextResponse.json({
      maintenanceByMonth,
      calibrationByStatus,
      machinesByStatus,
      upcomingTasks
    });
  } catch (error) {
    console.error('Dashboard charts error:', error);
    return NextResponse.json(
      { error: 'Grafik verileri yüklenirken hata oluştu' },
      { status: 500 }
    );
  }
}
