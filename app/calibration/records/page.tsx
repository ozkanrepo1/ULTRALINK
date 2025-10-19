
'use client';

import { useEffect, useState } from 'react';
import MainLayout from '@/components/main-layout';
import Link from 'next/link';

interface CalibrationRecord {
  id: string;
  device: {
    code: string;
    name: string;
    type: string;
  };
  calibrationDate: string;
  nextCalibrationDate: string;
  result: string;
  provider: string | null;
  certificateUrl: string | null;
  notes: string | null;
  status: string;
}

export default function CalibrationRecordsPage() {
  const [records, setRecords] = useState<CalibrationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  const [showNewRecordModal, setShowNewRecordModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<CalibrationRecord | null>(null);

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      // In a real application, fetch from API
      // For now, using mock data
      setRecords([
        {
          id: '1',
          device: {
            code: 'KLB-003',
            name: 'Dijital Kumpas',
            type: 'Kumpas'
          },
          calibrationDate: '2024-01-15',
          nextCalibrationDate: '2024-07-15',
          result: 'Başarılı',
          provider: 'TÜBİTAK UME',
          certificateUrl: null,
          notes: 'Tüm ölçümler tolerans içinde',
          status: 'completed'
        },
        {
          id: '2',
          device: {
            code: 'KLB-007',
            name: 'Mikrometre Seti',
            type: 'Mikrometre'
          },
          calibrationDate: '2023-12-20',
          nextCalibrationDate: '2024-06-20',
          result: 'Başarılı',
          provider: 'Akreditasyon Merkezi',
          certificateUrl: null,
          notes: null,
          status: 'completed'
        }
      ]);
    } catch (error) {
      console.error('Failed to fetch calibration records:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <span className="badge badge-success">Tamamlandı</span>;
      case 'pending':
        return <span className="badge badge-warning">Beklemede</span>;
      case 'failed':
        return <span className="badge badge-danger">Başarısız</span>;
      default:
        return <span className="badge badge-info">{status}</span>;
    }
  };

  const getResultBadge = (result: string) => {
    if (result === 'Başarılı') {
      return <span className="badge badge-success">{result}</span>;
    } else if (result === 'Başarısız') {
      return <span className="badge badge-danger">{result}</span>;
    } else {
      return <span className="badge badge-warning">{result}</span>;
    }
  };

  const filteredRecords = filterStatus === 'all' 
    ? records 
    : records.filter(r => r.status === filterStatus);

  if (loading) {
    return (
      <MainLayout title="Kalibrasyon Kayıtları">
        <div>Yükleniyor...</div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Kalibrasyon Kayıtları">
      <div className="page-header">
        <div>
          <h1 className="page-title">Kalibrasyon Kayıtları</h1>
          <p className="page-subtitle">Tüm kalibrasyon kayıtlarını görüntüleyin ve yönetin</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setShowNewRecordModal(true)}
        >
          + Yeni Kalibrasyon Kaydı
        </button>
      </div>

      <div className="card">
        <div className="section-bar">Filtrele</div>
        <div className="section-body">
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <label className="label" style={{ marginBottom: 0 }}>Durum:</label>
            <select 
              className="select" 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              style={{ width: '200px' }}
            >
              <option value="all">Tümü</option>
              <option value="completed">Tamamlandı</option>
              <option value="pending">Beklemede</option>
              <option value="failed">Başarısız</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="section-bar">Kalibrasyon Kayıtları ({filteredRecords.length})</div>
        <div className="section-body" style={{ padding: 0 }}>
          {filteredRecords.length === 0 ? (
            <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text)' }}>
              Kayıt bulunamadı
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Kalibrasyon Tarihi</th>
                  <th>Cihaz Kodu</th>
                  <th>Cihaz Adı</th>
                  <th>Tip</th>
                  <th>Sonuç</th>
                  <th>Sağlayıcı</th>
                  <th>Sonraki Kalibrasyon</th>
                  <th>Durum</th>
                  <th>İşlem</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.map((record) => (
                  <tr key={record.id}>
                    <td>
                      {new Date(record.calibrationDate).toLocaleDateString('tr-TR')}
                    </td>
                    <td>{record.device.code}</td>
                    <td>{record.device.name}</td>
                    <td>{record.device.type}</td>
                    <td>{getResultBadge(record.result)}</td>
                    <td>{record.provider || '-'}</td>
                    <td>
                      {new Date(record.nextCalibrationDate).toLocaleDateString('tr-TR')}
                    </td>
                    <td>{getStatusBadge(record.status)}</td>
                    <td>
                      <button 
                        className="btn" 
                        style={{ padding: '6px 12px', fontSize: '12px' }}
                        onClick={() => setSelectedRecord(record)}
                      >
                        Detay
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <div className="card">
        <div className="section-bar">İstatistikler</div>
        <div className="section-body">
          <div className="stats-grid" style={{ marginBottom: 0 }}>
            <div className="stat-card">
              <div className="stat-value">{records.filter(r => r.status === 'completed').length}</div>
              <div className="stat-label">Tamamlanan</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{records.filter(r => r.status === 'pending').length}</div>
              <div className="stat-label">Bekleyen</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{records.filter(r => r.result === 'Başarılı').length}</div>
              <div className="stat-label">Başarılı</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{records.length}</div>
              <div className="stat-label">Toplam Kayıt</div>
            </div>
          </div>
        </div>
      </div>

      {/* New Record Modal */}
      {showNewRecordModal && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}
          onClick={() => setShowNewRecordModal(false)}
        >
          <div 
            className="card" 
            style={{ 
              width: '600px', 
              maxWidth: '90vw',
              margin: 0
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="section-bar">Yeni Kalibrasyon Kaydı</div>
            <div className="section-body">
              <p style={{ color: 'var(--text)' }}>
                Yeni kalibrasyon kaydı formu burada görüntülenecek.
              </p>
            </div>
            <div className="toolbar">
              <button className="btn btn-primary">Kaydet</button>
              <button 
                className="btn"
                onClick={() => setShowNewRecordModal(false)}
              >
                İptal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Record Detail Modal */}
      {selectedRecord && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}
          onClick={() => setSelectedRecord(null)}
        >
          <div 
            className="card" 
            style={{ 
              width: '600px', 
              maxWidth: '90vw',
              margin: 0
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="section-bar">Kalibrasyon Kaydı Detayı</div>
            <div className="section-body">
              <div className="grid">
                <div className="field">
                  <label className="label">Cihaz Kodu</label>
                  <div className="readonly">{selectedRecord.device.code}</div>
                </div>
                <div className="field">
                  <label className="label">Cihaz Adı</label>
                  <div className="readonly">{selectedRecord.device.name}</div>
                </div>
                <div className="field">
                  <label className="label">Cihaz Tipi</label>
                  <div className="readonly">{selectedRecord.device.type}</div>
                </div>
                <div className="field">
                  <label className="label">Kalibrasyon Tarihi</label>
                  <div className="readonly">
                    {new Date(selectedRecord.calibrationDate).toLocaleDateString('tr-TR')}
                  </div>
                </div>
                <div className="field">
                  <label className="label">Sonraki Kalibrasyon</label>
                  <div className="readonly">
                    {new Date(selectedRecord.nextCalibrationDate).toLocaleDateString('tr-TR')}
                  </div>
                </div>
                <div className="field">
                  <label className="label">Sonuç</label>
                  <div className="readonly">{selectedRecord.result}</div>
                </div>
                <div className="field col-span-2">
                  <label className="label">Sağlayıcı</label>
                  <div className="readonly">{selectedRecord.provider || '-'}</div>
                </div>
                {selectedRecord.notes && (
                  <div className="field col-span-2">
                    <label className="label">Notlar</label>
                    <div className="readonly">{selectedRecord.notes}</div>
                  </div>
                )}
              </div>
            </div>
            <div className="toolbar">
              <button 
                className="btn"
                onClick={() => setSelectedRecord(null)}
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
