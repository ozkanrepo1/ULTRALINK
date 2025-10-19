
'use client';

import { useState, useEffect } from 'react';

interface DeviceFormData {
  code: string;
  name: string;
  type: string;
  manufacturer: string;
  model: string;
  serialNo: string;
  measurementRange: string;
  precision: string;
  calibrationPeriod: number;
  lastCalibrationDate: string;
  usageLocation: string;
  responsiblePerson: string;
  notes: string;
}

const deviceTypes = [
  { value: 'kumpas', label: 'Dijital Kumpas' },
  { value: 'mikrometre', label: 'Mikrometre' },
  { value: 'komparator', label: 'Komparatör' },
  { value: 'kaliper', label: 'Kaliper' },
  { value: 'olcum_saati', label: 'Ölçüm Saati' },
  { value: 'diger', label: 'Diğer' }
];

const calibrationPeriods = [
  { value: 3, label: '3 Ay' },
  { value: 6, label: '6 Ay' },
  { value: 12, label: '12 Ay' }
];

export default function DeviceForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [nextCalibrationDate, setNextCalibrationDate] = useState('');
  const [formData, setFormData] = useState<DeviceFormData>({
    code: '',
    name: '',
    type: '',
    manufacturer: '',
    model: '',
    serialNo: '',
    measurementRange: '',
    precision: '',
    calibrationPeriod: 6,
    lastCalibrationDate: '',
    usageLocation: '',
    responsiblePerson: '',
    notes: ''
  });

  // Calculate next calibration date
  useEffect(() => {
    if (formData.lastCalibrationDate && formData.calibrationPeriod) {
      const lastDate = new Date(formData.lastCalibrationDate);
      const nextDate = new Date(lastDate);
      nextDate.setMonth(nextDate.getMonth() + formData.calibrationPeriod);
      setNextCalibrationDate(nextDate.toISOString().split('T')[0]);
    } else {
      setNextCalibrationDate('');
    }
  }, [formData.lastCalibrationDate, formData.calibrationPeriod]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'calibrationPeriod' ? parseInt(value) : value
    });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('/api/devices', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          nextCalibrationDate: nextCalibrationDate ? new Date(nextCalibrationDate).toISOString() : null
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Cihaz başarıyla kaydedildi');
        setFormData({
          code: '',
          name: '',
          type: '',
          manufacturer: '',
          model: '',
          serialNo: '',
          measurementRange: '',
          precision: '',
          calibrationPeriod: 6,
          lastCalibrationDate: '',
          usageLocation: '',
          responsiblePerson: '',
          notes: ''
        });
        setNextCalibrationDate('');
        // Refresh the page to update the list
        window.location.reload();
      } else {
        setError(data.error || 'Bir hata oluştu');
      }
    } catch (error) {
      console.error('Device form error:', error);
      setError('Sunucu hatası');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="section-bar">Yeni Ölçüm Cihazı Kaydı</div>
      <div className="section-body">
        <form onSubmit={handleSubmit}>
          <div className="grid">
            <div className="field">
              <label className="label">
                Cihaz Kodu <span style={{ color: 'var(--danger)' }}>*</span>
              </label>
              <input 
                type="text" 
                className="input" 
                name="code" 
                value={formData.code}
                onChange={handleChange}
                placeholder="Örnek: KLB-001"
                required 
              />
              <span className="help">Örnek: KLB-001</span>
            </div>
            
            <div className="field">
              <label className="label">
                Cihaz Adı <span style={{ color: 'var(--danger)' }}>*</span>
              </label>
              <input 
                type="text" 
                className="input" 
                name="name" 
                value={formData.name}
                onChange={handleChange}
                required 
              />
            </div>
            
            <div className="field">
              <label className="label">Cihaz Tipi</label>
              <select 
                className="select" 
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="">Seçiniz</option>
                {deviceTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="field">
              <label className="label">Üretici</label>
              <input 
                type="text" 
                className="input" 
                name="manufacturer"
                value={formData.manufacturer}
                onChange={handleChange}
              />
            </div>
            
            <div className="field">
              <label className="label">Model</label>
              <input 
                type="text" 
                className="input" 
                name="model"
                value={formData.model}
                onChange={handleChange}
              />
            </div>
            
            <div className="field">
              <label className="label">Seri No</label>
              <input 
                type="text" 
                className="input" 
                name="serialNo"
                value={formData.serialNo}
                onChange={handleChange}
              />
            </div>
            
            <div className="field">
              <label className="label">Ölçüm Aralığı</label>
              <input 
                type="text" 
                className="input" 
                name="measurementRange"
                value={formData.measurementRange}
                onChange={handleChange}
                placeholder="0-150 mm"
              />
            </div>
            
            <div className="field">
              <label className="label">Hassasiyet</label>
              <input 
                type="text" 
                className="input" 
                name="precision"
                value={formData.precision}
                onChange={handleChange}
                placeholder="0.01 mm"
              />
            </div>
            
            <div className="field">
              <label className="label">Kalibrasyon Periyodu</label>
              <select 
                className="select" 
                name="calibrationPeriod"
                value={formData.calibrationPeriod}
                onChange={handleChange}
              >
                {calibrationPeriods.map(period => (
                  <option key={period.value} value={period.value}>
                    {period.label}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="field">
              <label className="label">Son Kalibrasyon Tarihi</label>
              <input 
                type="date" 
                className="input" 
                name="lastCalibrationDate"
                value={formData.lastCalibrationDate}
                onChange={handleChange}
              />
            </div>
            
            {nextCalibrationDate && (
              <div className="field">
                <label className="label">Sonraki Kalibrasyon Tarihi</label>
                <input 
                  type="date" 
                  className="readonly" 
                  value={nextCalibrationDate}
                  readOnly
                />
                <span className="help">Otomatik hesaplanmıştır</span>
              </div>
            )}
            
            <div className="field col-span-2">
              <label className="label">Kullanım Yeri</label>
              <input 
                type="text" 
                className="input" 
                name="usageLocation"
                value={formData.usageLocation}
                onChange={handleChange}
              />
              <span className="help">Kalite Kontrol, Üretim, Ar-Ge vb.</span>
            </div>
            
            <div className="field col-span-2">
              <label className="label">Sorumlu Kişi</label>
              <input 
                type="text" 
                className="input" 
                name="responsiblePerson"
                value={formData.responsiblePerson}
                onChange={handleChange}
              />
            </div>
            
            <div className="field col-span-2">
              <label className="label">Notlar</label>
              <textarea 
                className="textarea" 
                name="notes" 
                value={formData.notes}
                onChange={handleChange}
                rows={2}
              />
            </div>
          </div>
          
          {error && <div className="error-message" style={{ marginTop: '16px' }}>{error}</div>}
          {success && <div className="success-message" style={{ marginTop: '16px' }}>{success}</div>}
        </form>
      </div>
      <div className="toolbar">
        <button type="button" onClick={handleSubmit} className="btn btn-primary" disabled={loading}>
          {loading ? 'Kaydediliyor...' : 'Kaydet'}
        </button>
        <button 
          type="button" 
          className="btn"
          onClick={() => {
            setFormData({
              code: '',
              name: '',
              type: '',
              manufacturer: '',
              model: '',
              serialNo: '',
              measurementRange: '',
              precision: '',
              calibrationPeriod: 6,
              lastCalibrationDate: '',
              usageLocation: '',
              responsiblePerson: '',
              notes: ''
            });
            setNextCalibrationDate('');
          }}
        >
          Temizle
        </button>
      </div>
    </div>
  );
}
