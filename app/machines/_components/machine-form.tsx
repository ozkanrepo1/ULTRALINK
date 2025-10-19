
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface MachineFormData {
  code: string;
  name: string;
  type: string;
  manufacturer: string;
  model: string;
  serialNo: string;
  purchaseDate: string;
  warrantyEndDate: string;
  location: string;
  technicalSpecs: string;
  notes: string;
}

const machineTypes = [
  { value: 'cnc', label: 'CNC Tezgahı' },
  { value: 'kaynak', label: 'Kaynak Makinesi' },
  { value: 'pres', label: 'Pres Makinesi' },
  { value: 'torna', label: 'Torna Tezgahı' },
  { value: 'freze', label: 'Freze Tezgahı' }
];

export default function MachineForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState<MachineFormData>({
    code: '',
    name: '',
    type: '',
    manufacturer: '',
    model: '',
    serialNo: '',
    purchaseDate: '',
    warrantyEndDate: '',
    location: '',
    technicalSpecs: '',
    notes: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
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
      const response = await fetch('/api/machines', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Makine başarıyla kaydedildi');
        setFormData({
          code: '',
          name: '',
          type: '',
          manufacturer: '',
          model: '',
          serialNo: '',
          purchaseDate: '',
          warrantyEndDate: '',
          location: '',
          technicalSpecs: '',
          notes: ''
        });
        // Refresh the page to update the list
        window.location.reload();
      } else {
        setError(data.error || 'Bir hata oluştu');
      }
    } catch (error) {
      console.error('Machine form error:', error);
      setError('Sunucu hatası');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="section-bar">Yeni Makine Kaydı</div>
      <div className="section-body">
        <form onSubmit={handleSubmit}>
          <div className="grid">
            <div className="field">
              <label className="label">
                Makine Kodu <span style={{ color: 'var(--danger)' }}>*</span>
              </label>
              <input 
                type="text" 
                className="input" 
                name="code" 
                value={formData.code}
                onChange={handleChange}
                placeholder="Örnek: MK-001"
                required 
              />
              <span className="help">Örnek: MK-001</span>
            </div>
            
            <div className="field">
              <label className="label">
                Makine Adı <span style={{ color: 'var(--danger)' }}>*</span>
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
              <label className="label">Makine Tipi</label>
              <select 
                className="select" 
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="">Seçiniz</option>
                {machineTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="field">
              <label className="label">Üretici Firma</label>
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
              <label className="label">Satın Alma Tarihi</label>
              <input 
                type="date" 
                className="input" 
                name="purchaseDate"
                value={formData.purchaseDate}
                onChange={handleChange}
              />
            </div>
            
            <div className="field">
              <label className="label">Garanti Bitiş Tarihi</label>
              <input 
                type="date" 
                className="input" 
                name="warrantyEndDate"
                value={formData.warrantyEndDate}
                onChange={handleChange}
              />
            </div>
            
            <div className="field col-span-2">
              <label className="label">Lokasyon / Bölüm</label>
              <input 
                type="text" 
                className="input" 
                name="location"
                value={formData.location}
                onChange={handleChange}
              />
              <span className="help">Makinenin bulunduğu üretim hattı veya bölüm</span>
            </div>
            
            <div className="field col-span-2">
              <label className="label">Teknik Özellikler</label>
              <textarea 
                className="textarea" 
                name="technicalSpecs" 
                value={formData.technicalSpecs}
                onChange={handleChange}
                rows={3}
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
          onClick={() => setFormData({
            code: '',
            name: '',
            type: '',
            manufacturer: '',
            model: '',
            serialNo: '',
            purchaseDate: '',
            warrantyEndDate: '',
            location: '',
            technicalSpecs: '',
            notes: ''
          })}
        >
          Temizle
        </button>
      </div>
    </div>
  );
}
