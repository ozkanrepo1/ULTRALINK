
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface CalibrationRecord {
  id: string;
  deviceCode: string;
  deviceName: string;
  lastCalibrationDate: string;
  nextCalibrationDate: string;
  status: 'active' | 'warning' | 'overdue';
}

export default function CalibrationTable() {
  const [calibrationRecords, setCalibrationRecords] = useState<CalibrationRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCalibrationRecords = async () => {
      try {
        const response = await fetch('/api/dashboard/calibration');
        if (response.ok) {
          const data = await response.json();
          setCalibrationRecords(data);
        }
      } catch (error) {
        console.error('Failed to fetch calibration records:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCalibrationRecords();
  }, []);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <span className="badge badge-success">Geçerli</span>;
      case 'warning':
        return <span className="badge badge-warning">Yaklaşıyor</span>;
      case 'overdue':
        return <span className="badge badge-danger">Gecikmiş</span>;
      default:
        return <span className="badge badge-info">Bilinmeyor</span>;
    }
  };

  if (loading) {
    return (
      <div className="card">
        <div className="section-bar">Kalibrasyona Gidecek Cihazlar</div>
        <div className="section-body">Yükleniyor...</div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="section-bar">Kalibrasyona Gidecek Cihazlar</div>
      <div className="section-body" style={{ padding: 0 }}>
        <table>
          <thead>
            <tr>
              <th>Cihaz Kodu</th>
              <th>Cihaz Adı</th>
              <th>Son Kalibrasyon</th>
              <th>Sonraki Kalibrasyon</th>
              <th>Durum</th>
              <th>İşlem</th>
            </tr>
          </thead>
          <tbody>
            {calibrationRecords?.length > 0 ? (
              calibrationRecords.map((record) => (
                <tr key={record.id}>
                  <td>{record.deviceCode}</td>
                  <td>{record.deviceName}</td>
                  <td>{record.lastCalibrationDate ? new Date(record.lastCalibrationDate).toLocaleDateString('tr-TR') : '-'}</td>
                  <td>{record.nextCalibrationDate ? new Date(record.nextCalibrationDate).toLocaleDateString('tr-TR') : '-'}</td>
                  <td>{getStatusBadge(record.status)}</td>
                  <td>
                    <Link 
                      href={`/devices/${record.id}`}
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
                  Yaklaşan kalibrasyon bulunmuyor
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
