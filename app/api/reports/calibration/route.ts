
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

    const calibrationRecords = await prisma.calibrationRecord.findMany({
      include: {
        device: {
          select: {
            code: true,
            name: true,
            type: true,
            manufacturer: true
          }
        }
      },
      orderBy: {
        calibrationDate: 'desc'
      }
    });

    const reportData = calibrationRecords.map(record => ({
      'Cihaz Kodu': record.device.code,
      'Cihaz Adı': record.device.name,
      'Tip': record.device.type || '-',
      'Üretici': record.device.manufacturer || '-',
      'Kalibrasyon Tarihi': new Date(record.calibrationDate).toLocaleDateString('tr-TR'),
      'Sonraki Kalibrasyon': new Date(record.nextCalibrationDate).toLocaleDateString('tr-TR'),
      'Sonuç': record.result === 'pass' ? 'Başarılı' : 
               record.result === 'fail' ? 'Başarısız' : 'Koşullu',
      'Servis Sağlayıcı': record.provider || '-',
      'Notlar': record.notes || '-'
    }));

    return NextResponse.json(reportData);
  } catch (error) {
    console.error('Calibration report error:', error);
    return NextResponse.json(
      { error: 'Rapor oluşturulurken hata oluştu' },
      { status: 500 }
    );
  }
}
