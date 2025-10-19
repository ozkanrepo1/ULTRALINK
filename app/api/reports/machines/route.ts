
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

    const machines = await prisma.machine.findMany({
      include: {
        _count: {
          select: {
            maintenanceRecords: true,
            maintenancePlans: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    const reportData = machines.map(machine => ({
      'Makine Kodu': machine.code,
      'Makine Adı': machine.name,
      'Tip': machine.type || '-',
      'Üretici': machine.manufacturer || '-',
      'Model': machine.model || '-',
      'Seri No': machine.serialNo || '-',
      'Satın Alma Tarihi': machine.purchaseDate ? new Date(machine.purchaseDate).toLocaleDateString('tr-TR') : '-',
      'Garanti Bitiş': machine.warrantyEndDate ? new Date(machine.warrantyEndDate).toLocaleDateString('tr-TR') : '-',
      'Lokasyon': machine.location || '-',
      'Durum': machine.status === 'active' ? 'Aktif' : 
               machine.status === 'maintenance' ? 'Bakımda' : 
               machine.status === 'retired' ? 'Hizmet Dışı' : 'Pasif',
      'Toplam Bakım': machine._count.maintenanceRecords,
      'Bakım Planları': machine._count.maintenancePlans,
      'Kayıt Tarihi': new Date(machine.createdAt).toLocaleDateString('tr-TR')
    }));

    return NextResponse.json(reportData);
  } catch (error) {
    console.error('Machine report error:', error);
    return NextResponse.json(
      { error: 'Rapor oluşturulurken hata oluştu' },
      { status: 500 }
    );
  }
}
