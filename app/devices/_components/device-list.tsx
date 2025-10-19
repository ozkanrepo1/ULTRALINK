
'use client';

import { useEffect, useState } from 'react';
import { Edit, Trash2 } from 'lucide-react';

interface Device {
  id: string;
  code: string;
  name: string;
  type?: string;
  lastCalibrationDate?: string;
  nextCalibrationDate?: string;
  status: string;
  createdAt: string;
}

const deviceTypeLabels: Record<string, string> = {
  'kumpas': 'Dijital Kumpas',
  'mikrometre': 'Mikrometre',
  'komparator': 'Komparatör',
  'kaliper': 'Kaliper',
  'olcum_saati': 'Ölçüm Saati',
  'diger': 'Diğer'
};

export default function DeviceList() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDevices = async () => {
    try {
      const response = await fetch('/api/devices');
      if (response.ok) {
        const data = await response.json();
        setDevices(data);
      } else {
        setError('Cihaz listesi yüklenirken hata oluştu');
      }
    } catch (error) {
      console.error('Failed to fetch devices:', error);
      setError('Sunucu hatası');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDevices();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Bu cihazı silmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      const response = await fetch(`/api/devices/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setDevices(devices.filter(device => device.id !== id));
      } else {
        alert('Cihaz silinirken hata oluştu');
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('Sunucu hatası');
    }
  };

  const getCalibrationStatus = (nextCalibrationDate?: string) => {
    if (!nextCalibrationDate) {
      return <span className="badge badge-info">Tanımlanmamış</span>;
    }

    const nextDate = new Date(nextCalibrationDate);
    const now = new Date();
    const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    if (nextDate < now) {
      return <span className="badge badge-danger">Gecikmiş</span>;
    } else if (nextDate < thirtyDaysFromNow) {
      return <span className="badge badge-warning">Yaklaşıyor</span>;
    } else {
      return <span className="badge badge-success">Geçerli</span>;
    }
  };

  if (loading) {
    return (
      <div className="card">
        <div className="section-bar">Kayıtlı Ölçüm Cihazları</div>
        <div className="section-body">Yükleniyor...</div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="section-bar">Kayıtlı Ölçüm Cihazları</div>
      <div className="section-body" style={{ padding: 0 }}>
        {error && (
          <div className="error-message" style={{ margin: '20px' }}>{error}</div>
        )}
        <table>
          <thead>
            <tr>
              <th>Kod</th>
              <th>Cihaz Adı</th>
              <th>Tip</th>
              <th>Son Kalibrasyon</th>
              <th>Sonraki Kalibrasyon</th>
              <th>Durum</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {devices?.length > 0 ? (
              devices.map((device) => (
                <tr key={device.id}>
                  <td>{device.code}</td>
                  <td>{device.name}</td>
                  <td>{device.type ? deviceTypeLabels[device.type] || device.type : '-'}</td>
                  <td>
                    {device.lastCalibrationDate 
                      ? new Date(device.lastCalibrationDate).toLocaleDateString('tr-TR')
                      : '-'
                    }
                  </td>
                  <td>
                    {device.nextCalibrationDate 
                      ? new Date(device.nextCalibrationDate).toLocaleDateString('tr-TR')
                      : '-'
                    }
                  </td>
                  <td>{getCalibrationStatus(device.nextCalibrationDate)}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button 
                        className="btn"
                        style={{ padding: '6px 12px', fontSize: '12px' }}
                        onClick={() => {
                          // TODO: Implement edit functionality
                          alert('Düzenleme özelliği yakında eklenecek');
                        }}
                      >
                        <Edit size={14} />
                      </button>
                      <button 
                        className="btn"
                        style={{ 
                          padding: '6px 12px', 
                          fontSize: '12px',
                          background: 'var(--danger)',
                          color: 'white',
                          borderColor: 'var(--danger)'
                        }}
                        onClick={() => handleDelete(device.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '20px', color: '#6e7781' }}>
                  Henüz cihaz kaydı bulunmuyor
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
