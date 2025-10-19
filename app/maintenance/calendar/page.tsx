
'use client';

import { useState } from 'react';
import MainLayout from '@/components/main-layout';

export default function MaintenanceCalendarPage() {
  const [currentMonth, setCurrentMonth] = useState(11); // December (0-based)
  const [currentYear, setCurrentYear] = useState(2024);

  const monthNames = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];

  const handlePreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  return (
    <MainLayout title="Bakım Takvimi">
      <div className="card">
        <div className="section-bar">Bakım Takvimi</div>
        <div className="section-body">
          <p style={{ color: 'var(--text)', marginBottom: '16px' }}>
            Bu sayfa yaklaşan bakım tarihlerini takip etmek için geliştirilmektedir.
          </p>
          
          <div className="calendar-container">
            <div className="calendar-header">
              <h3 style={{ color: 'var(--primary)', margin: 0 }}>
                {monthNames[currentMonth]} {currentYear}
              </h3>
              <div>
                <button onClick={handlePreviousMonth} className="calendar-nav">◀ Önceki</button>
                <button onClick={handleNextMonth} className="calendar-nav" style={{ marginLeft: '8px' }}>Sonraki ▶</button>
              </div>
            </div>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(7, 1fr)', 
              gap: '1px',
              background: 'var(--border)',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              overflow: 'hidden'
            }}>
              {/* Header row */}
              {['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'].map(day => (
                <div key={day} style={{
                  background: '#f6f8fa',
                  padding: '12px 8px',
                  textAlign: 'center',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: 'var(--text)'
                }}>
                  {day}
                </div>
              ))}
              
              {/* Calendar days */}
              {Array.from({ length: 35 }, (_, i) => {
                const day = i - 1; // Starting from day 2 (Monday)
                const isCurrentMonth = day > 0 && day <= 31;
                const hasMaintenance = [10, 15, 22].includes(day);
                
                return (
                  <div key={i} style={{
                    background: 'var(--surface)',
                    padding: '8px',
                    minHeight: '60px',
                    borderBottom: '1px solid var(--border)',
                    position: 'relative'
                  }}>
                    {isCurrentMonth && (
                      <>
                        <span style={{ 
                          fontSize: '12px', 
                          color: day === new Date().getDate() ? 'var(--primary)' : 'var(--text)',
                          fontWeight: day === new Date().getDate() ? '600' : '400'
                        }}>
                          {day}
                        </span>
                        {hasMaintenance && (
                          <div style={{
                            fontSize: '10px',
                            background: 'var(--danger)',
                            color: 'white',
                            padding: '2px 4px',
                            borderRadius: '3px',
                            marginTop: '4px'
                          }}>
                            Bakım
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      
      <div className="card">
        <div className="section-bar">Yaklaşan Bakımlar</div>
        <div className="section-body" style={{ padding: 0 }}>
          <table>
            <thead>
              <tr>
                <th>Tarih</th>
                <th>Makine Kodu</th>
                <th>Makine Adı</th>
                <th>Bakım Tipi</th>
                <th>Sorumlu</th>
                <th>Durum</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>10 Aralık 2024</td>
                <td>MK-001</td>
                <td>CNC Torna Makinesi</td>
                <td>Periyodik Bakım</td>
                <td>Ali Yılmaz</td>
                <td><span className="badge badge-warning">Yaklaşıyor</span></td>
              </tr>
              <tr>
                <td>15 Aralık 2024</td>
                <td>MK-005</td>
                <td>Kaynak Robot</td>
                <td>Önleyici Bakım</td>
                <td>Mehmet Demir</td>
                <td><span className="badge badge-danger">Gecikmiş</span></td>
              </tr>
              <tr>
                <td>22 Aralık 2024</td>
                <td>MK-012</td>
                <td>Hidrolik Press</td>
                <td>Zorunlu Bakım</td>
                <td>Ahmet Kaya</td>
                <td><span className="badge badge-success">Planlandı</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
}
