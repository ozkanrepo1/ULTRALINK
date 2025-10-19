
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Save } from 'lucide-react';
import { logActivity } from '@/lib/utils/activity-logger';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function EditDevicePage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { data: session, status } = useSession() || {};
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    type: '',
    manufacturer: '',
    model: '',
    serialNo: '',
    measurementRange: '',
    precision: '',
    calibrationPeriod: '6',
    lastCalibrationDate: '',
    nextCalibrationDate: '',
    usageLocation: '',
    responsiblePerson: '',
    notes: '',
    status: 'active'
  });

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      fetchDevice();
    }
  }, [status]);

  const fetchDevice = async () => {
    try {
      const response = await fetch(`/api/devices/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setFormData({
          code: data.code || '',
          name: data.name || '',
          type: data.type || '',
          manufacturer: data.manufacturer || '',
          model: data.model || '',
          serialNo: data.serialNo || '',
          measurementRange: data.measurementRange || '',
          precision: data.precision || '',
          calibrationPeriod: data.calibrationPeriod?.toString() || '6',
          lastCalibrationDate: data.lastCalibrationDate ? new Date(data.lastCalibrationDate).toISOString().split('T')[0] : '',
          nextCalibrationDate: data.nextCalibrationDate ? new Date(data.nextCalibrationDate).toISOString().split('T')[0] : '',
          usageLocation: data.usageLocation || '',
          responsiblePerson: data.responsiblePerson || '',
          notes: data.notes || '',
          status: data.status || 'active'
        });
      } else {
        toast.error('Cihaz bulunamadı');
        router.push('/devices');
      }
    } catch (error) {
      console.error('Error fetching device:', error);
      toast.error('Cihaz yüklenirken hata oluştu');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`/api/devices/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          calibrationPeriod: parseInt(formData.calibrationPeriod)
        })
      });

      const data = await response.json();

      if (response.ok) {
        await logActivity('update', 'device', params.id, 'Device', `Cihaz güncellendi: ${formData.name}`);
        toast.success('Cihaz başarıyla güncellendi');
        router.push(`/devices/${params.id}`);
      } else {
        toast.error(data.error || 'Cihaz güncellenirken hata oluştu');
      }
    } catch (error) {
      console.error('Error updating device:', error);
      toast.error('Cihaz güncellenirken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link href={`/devices/${params.id}`}>
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Geri
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Cihaz Düzenle</h1>
            <p className="text-gray-500 mt-1">Cihaz bilgilerini güncelleyin</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <Card className="p-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cihaz Kodu <span className="text-red-500">*</span>
                </label>
                <Input
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  required
                  placeholder="Örn: DVC-001"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cihaz Adı <span className="text-red-500">*</span>
                </label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Cihaz adı"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tip
                </label>
                <Input
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  placeholder="Cihaz tipi"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Üretici
                </label>
                <Input
                  name="manufacturer"
                  value={formData.manufacturer}
                  onChange={handleChange}
                  placeholder="Üretici firma"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Model
                </label>
                <Input
                  name="model"
                  value={formData.model}
                  onChange={handleChange}
                  placeholder="Model"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Seri No
                </label>
                <Input
                  name="serialNo"
                  value={formData.serialNo}
                  onChange={handleChange}
                  placeholder="Seri numarası"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ölçüm Aralığı
                </label>
                <Input
                  name="measurementRange"
                  value={formData.measurementRange}
                  onChange={handleChange}
                  placeholder="Örn: 0-100°C"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hassasiyet
                </label>
                <Input
                  name="precision"
                  value={formData.precision}
                  onChange={handleChange}
                  placeholder="Örn: ±0.1°C"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kalibrasyon Periyodu (Ay)
                </label>
                <Input
                  type="number"
                  name="calibrationPeriod"
                  value={formData.calibrationPeriod}
                  onChange={handleChange}
                  min="1"
                  placeholder="6"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Son Kalibrasyon Tarihi
                </label>
                <Input
                  type="date"
                  name="lastCalibrationDate"
                  value={formData.lastCalibrationDate}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sonraki Kalibrasyon Tarihi
                </label>
                <Input
                  type="date"
                  name="nextCalibrationDate"
                  value={formData.nextCalibrationDate}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kullanım Yeri
                </label>
                <Input
                  name="usageLocation"
                  value={formData.usageLocation}
                  onChange={handleChange}
                  placeholder="Kullanım yeri"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sorumlu Kişi
                </label>
                <Input
                  name="responsiblePerson"
                  value={formData.responsiblePerson}
                  onChange={handleChange}
                  placeholder="Sorumlu kişi"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Durum
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="active">Aktif</option>
                  <option value="inactive">Pasif</option>
                  <option value="calibration_due">Kalibrasyon Gerekli</option>
                  <option value="out_of_service">Hizmet Dışı</option>
                </select>
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notlar
                </label>
                <Textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Ek notlar"
                />
              </div>
            </div>

            <div className="flex justify-end gap-4 mt-8">
              <Link href={`/devices/${params.id}`}>
                <Button type="button" variant="outline">
                  İptal
                </Button>
              </Link>
              <Button type="submit" disabled={loading}>
                <Save className="h-4 w-4 mr-2" />
                {loading ? 'Kaydediliyor...' : 'Kaydet'}
              </Button>
            </div>
          </Card>
        </form>
      </div>
    </div>
  );
}
