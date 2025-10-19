
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface MaintenanceRecord {
  id: string;
  machineCode: string;
  machineName: string;
  maintenanceType: string;
  scheduledDate: string;
  status: 'scheduled' | 'overdue' | 'completed';
}

export default function MaintenanceTable() {
  const [maintenanceRecords, setMaintenanceRecords] = useState<MaintenanceRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMaintenanceRecords = async () => {
      try {
        const response = await fetch('/api/dashboard/maintenance');
        if (response.ok) {
          const data = await response.json();
          setMaintenanceRecords(data);
        }
      } catch (error) {
        console.error('Failed to fetch maintenance records:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMaintenanceRecords();
  }, []);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <span className="badge badge-success">Tamamlandı</span>;
      case 'overdue':
        return <span className="badge badge-danger">Gecikmiş</span>;
      case 'scheduled':
        return <span className="badge badge-warning">Yaklaşıyor</span>;
      default:
        return <span className="badge badge-info">Bilinmeyor</span>;
    }
  };

  if (loading) {
    return (
      <div className="card">
        <div className="section-bar">Bakım Yapılacak Makineler</div>
        <div className="section-body">Yükleniyor...</div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="section-bar">Bakım Yapılacak Makineler</div>
      <div className="section-body" style={{ padding: 0 }}>
        <table>
          <thead>
            <tr>
              <th>Makine Kodu</th>
              <th>Makine Adı</th>
              <th>Bakım Tipi</th>
              <th>Planlanan Tarih</th>
              <th>Durum</th>
              <th>İşlem</th>
            </tr>
          </thead>
          <tbody>
            {maintenanceRecords?.length > 0 ? (
              maintenanceRecords.map((record) => (
                <tr key={record.id}>
                  <td>{record.machineCode}</td>
                  <td>{record.machineName}</td>
                  <td>{record.maintenanceType}</td>
                  <td>{new Date(record.scheduledDate).toLocaleDateString('tr-TR')}</td>
                  <td>{getStatusBadge(record.status)}</td>
                  <td>
                    <Link 
                      href={`/maintenance/records/${record.id}`}
                      className="btn"
                      style={{ padding: '6px 12px', fontSize: '12px', textDecoration: 'none' }}
                    >
                      Görüntüle
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '20px', color: '#6e7781' }}>
                  Bekleyen bakım kaydı bulunmuyor
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
