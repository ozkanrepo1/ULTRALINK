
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

    const maintenanceRecords = await prisma.maintenanceRecord.findMany({
      include: {
        machine: {
          select: {
            code: true,
            name: true,
            location: true
          }
        }
      },
      orderBy: {
        scheduledDate: 'desc'
      }
    });

    const reportData = maintenanceRecords.map(record => ({
      'Makine Kodu': record.machine.code,
      'Makine Adı': record.machine.name,
      'Lokasyon': record.machine.location || '-',
      'Planlanan Tarih': new Date(record.scheduledDate).toLocaleDateString('tr-TR'),
      'Tamamlanma Tarihi': record.completedDate ? new Date(record.completedDate).toLocaleDateString('tr-TR') : '-',
      'Bakım Tipi': record.maintenanceType || '-',
      'Yapan Kişi': record.performedBy || '-',
      'Durum': record.status === 'completed' ? 'Tamamlandı' : 
               record.status === 'overdue' ? 'Gecikmiş' : 
               record.status === 'cancelled' ? 'İptal' : 'Planlı',
      'Notlar': record.notes || '-'
    }));

    return NextResponse.json(reportData);
  } catch (error) {
    console.error('Maintenance report error:', error);
    return NextResponse.json(
      { error: 'Rapor oluşturulurken hata oluştu' },
      { status: 500 }
    );
  }
}
