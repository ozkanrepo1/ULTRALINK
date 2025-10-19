
import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import MainLayout from '@/components/main-layout';

export default async function MaintenanceChecklistsPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/auth/login');
  }

  return (
    <MainLayout title="Bakım Kontrol Listesi">
      <div className="card">
        <div className="section-bar">Bakım Kontrol Listesi Yönetimi</div>
        <div className="section-body">
          <p style={{ color: 'var(--text)', marginBottom: '16px' }}>
            Bu sayfa bakım kontrol listelerini oluşturmanız ve yönetmeniz için geliştirilmektedir.
          </p>
          
          <div className="grid">
            <div className="field">
              <label className="label">Mevcut Özellikler</label>
              <ul style={{ listStyle: 'disc', marginLeft: '20px', color: 'var(--text)' }}>
                <li>Makine girişi ve yönetimi</li>
                <li>Cihaz girişi ve kalibrasyon takibi</li>
                <li>Dashboard ile genel durum izleme</li>
                <li>Bakım kayıtları görüntüleme</li>
              </ul>
            </div>
            
            <div className="field">
              <label className="label">Geliştirilmekte Olan Özellikler</label>
              <ul style={{ listStyle: 'disc', marginLeft: '20px', color: '#6e7781' }}>
                <li>Bakım kontrol listesi oluşturma</li>
                <li>Bakım planları tanımlama</li>
                <li>Kalibrasyon takvimi</li>
                <li>MSA planlaması</li>
                <li>Raporlama sistemi</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      <div className="card">
        <div className="section-bar">Örnek Bakım Kontrol Listeleri</div>
        <div className="section-body" style={{ padding: 0 }}>
          <table>
            <thead>
              <tr>
                <th>Kontrol Listesi Adı</th>
                <th>Açıklama</th>
                <th>Madde Sayısı</th>
                <th>Durum</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>CNC Torna Periyodik Bakım</td>
                <td>CNC torna makineleri için standart bakım kontrol listesi</td>
                <td>7</td>
                <td><span className="badge badge-success">Aktif</span></td>
              </tr>
              <tr>
                <td>Kaynak Robot Bakımı</td>
                <td>Kaynak robotları için bakım kontrol listesi</td>
                <td>6</td>
                <td><span className="badge badge-success">Aktif</span></td>
              </tr>
              <tr>
                <td>Hidrolik Sistem Kontrolü</td>
                <td>Hidrolik sistemler için güvenlik kontrol listesi</td>
                <td>-</td>
                <td><span className="badge badge-warning">Hazırlanıyor</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
}
