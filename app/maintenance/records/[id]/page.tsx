
import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';
import MainLayout from '@/components/main-layout';

interface MaintenanceRecordPageProps {
  params: {
    id: string;
  };
}

export default async function MaintenanceRecordPage({ params }: MaintenanceRecordPageProps) {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/auth/login');
  }

  const { id } = params;

  const maintenanceRecord = await prisma.maintenanceRecord.findUnique({
    where: { id },
    include: {
      machine: true,
      plan: {
        include: {
          checklist: true
        }
      }
    }
  });

  if (!maintenanceRecord) {
    return (
      <MainLayout title="Bakım Kaydı">
        <div className="card">
          <div className="section-bar">Bakım Kaydı Bulunamadı</div>
          <div className="section-body">
            <p>Aradığınız bakım kaydı bulunamadı.</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <span className="badge badge-success">Tamamlandı</span>;
      case 'overdue':
        return <span className="badge badge-danger">Gecikmiş</span>;
      case 'scheduled':
        return <span className="badge badge-warning">Planlandı</span>;
      case 'cancelled':
        return <span className="badge badge-info">İptal Edildi</span>;
      default:
        return <span className="badge badge-info">Bilinmeyen</span>;
    }
  };

  return (
    <MainLayout title="Bakım Kaydı Detayları">
      <div className="card">
        <div className="section-bar">Bakım Kaydı #{maintenanceRecord.id}</div>
        <div className="section-body">
          <div className="grid">
            <div className="field">
              <label className="label">Makine Kodu</label>
              <div className="readonly">{maintenanceRecord.machine.code}</div>
            </div>
            
            <div className="field">
              <label className="label">Makine Adı</label>
              <div className="readonly">{maintenanceRecord.machine.name}</div>
            </div>
            
            <div className="field">
              <label className="label">Bakım Tipi</label>
              <div className="readonly">{maintenanceRecord.maintenanceType || 'Periyodik Bakım'}</div>
            </div>
            
            <div className="field">
              <label className="label">Durum</label>
              <div>{getStatusBadge(maintenanceRecord.status)}</div>
            </div>
            
            <div className="field">
              <label className="label">Planlanan Tarih</label>
              <div className="readonly">
                {new Date(maintenanceRecord.scheduledDate).toLocaleDateString('tr-TR')}
              </div>
            </div>
            
            <div className="field">
              <label className="label">Tamamlanma Tarihi</label>
              <div className="readonly">
                {maintenanceRecord.completedDate 
                  ? new Date(maintenanceRecord.completedDate).toLocaleDateString('tr-TR')
                  : '-'
                }
              </div>
            </div>
            
            <div className="field">
              <label className="label">Yapan Kişi</label>
              <div className="readonly">{maintenanceRecord.performedBy || '-'}</div>
            </div>
            
            <div className="field">
              <label className="label">Lokasyon</label>
              <div className="readonly">{maintenanceRecord.machine.location || '-'}</div>
            </div>
            
            <div className="field col-span-2">
              <label className="label">Notlar</label>
              <div className="readonly" style={{ minHeight: '60px', whiteSpace: 'pre-wrap' }}>
                {maintenanceRecord.notes || 'Not bulunmuyor'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {maintenanceRecord.plan?.checklist && (
        <div className="card">
          <div className="section-bar">Bakım Kontrol Listesi: {maintenanceRecord.plan.checklist.name}</div>
          <div className="section-body">
            <div className="field">
              <label className="label">Açıklama</label>
              <div className="readonly">{maintenanceRecord.plan.checklist.description}</div>
            </div>
            
            <div className="field">
              <label className="label">Kontrol Maddeleri</label>
              <ul style={{ 
                listStyle: 'disc', 
                marginLeft: '20px', 
                marginTop: '8px',
                color: 'var(--text)'
              }}>
                {Array.isArray(maintenanceRecord.plan.checklist.items) &&
                  maintenanceRecord.plan.checklist.items.map((item, index: number) => (
                    <li key={index} style={{ marginBottom: '4px' }}>{String(item)}</li>
                  ))
                }
              </ul>
            </div>
          </div>
        </div>
      )}

      <div className="card">
        <div className="section-bar">Makine Detayları</div>
        <div className="section-body">
          <div className="grid">
            <div className="field">
              <label className="label">Tip</label>
              <div className="readonly">{maintenanceRecord.machine.type || '-'}</div>
            </div>
            
            <div className="field">
              <label className="label">Üretici</label>
              <div className="readonly">{maintenanceRecord.machine.manufacturer || '-'}</div>
            </div>
            
            <div className="field">
              <label className="label">Model</label>
              <div className="readonly">{maintenanceRecord.machine.model || '-'}</div>
            </div>
            
            <div className="field">
              <label className="label">Seri No</label>
              <div className="readonly">{maintenanceRecord.machine.serialNo || '-'}</div>
            </div>
            
            <div className="field col-span-2">
              <label className="label">Teknik Özellikler</label>
              <div className="readonly" style={{ minHeight: '60px', whiteSpace: 'pre-wrap' }}>
                {maintenanceRecord.machine.technicalSpecs || 'Teknik özellik bilgisi bulunmuyor'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
