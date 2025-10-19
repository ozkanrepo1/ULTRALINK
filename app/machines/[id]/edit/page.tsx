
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

export default function EditMachinePage({ params }: { params: { id: string } }) {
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
    purchaseDate: '',
    warrantyEndDate: '',
    location: '',
    technicalSpecs: '',
    notes: '',
    status: 'active'
  });

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      fetchMachine();
    }
  }, [status]);

  const fetchMachine = async () => {
    try {
      const response = await fetch(`/api/machines/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setFormData({
          code: data.code || '',
          name: data.name || '',
          type: data.type || '',
          manufacturer: data.manufacturer || '',
          model: data.model || '',
          serialNo: data.serialNo || '',
          purchaseDate: data.purchaseDate ? new Date(data.purchaseDate).toISOString().split('T')[0] : '',
          warrantyEndDate: data.warrantyEndDate ? new Date(data.warrantyEndDate).toISOString().split('T')[0] : '',
          location: data.location || '',
          technicalSpecs: data.technicalSpecs || '',
          notes: data.notes || '',
          status: data.status || 'active'
        });
      } else {
        toast.error('Makine bulunamadı');
        router.push('/machines');
      }
    } catch (error) {
      console.error('Error fetching machine:', error);
      toast.error('Makine yüklenirken hata oluştu');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`/api/machines/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        await logActivity('update', 'machine', params.id, 'Machine', `Makine güncellendi: ${formData.name}`);
        toast.success('Makine başarıyla güncellendi');
        router.push(`/machines/${params.id}`);
      } else {
        toast.error(data.error || 'Makine güncellenirken hata oluştu');
      }
    } catch (error) {
      console.error('Error updating machine:', error);
      toast.error('Makine güncellenirken hata oluştu');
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
          <Link href={`/machines/${params.id}`}>
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Geri
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Makine Düzenle</h1>
            <p className="text-gray-500 mt-1">Makine bilgilerini güncelleyin</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <Card className="p-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Makine Kodu <span className="text-red-500">*</span>
                </label>
                <Input
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  required
                  placeholder="Örn: MCH-001"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Makine Adı <span className="text-red-500">*</span>
                </label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Makine adı"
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
                  placeholder="Makine tipi"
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
                  Satın Alma Tarihi
                </label>
                <Input
                  type="date"
                  name="purchaseDate"
                  value={formData.purchaseDate}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Garanti Bitiş Tarihi
                </label>
                <Input
                  type="date"
                  name="warrantyEndDate"
                  value={formData.warrantyEndDate}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Konum
                </label>
                <Input
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Makine konumu"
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
                  <option value="maintenance">Bakımda</option>
                  <option value="retired">Hizmet Dışı</option>
                </select>
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Teknik Özellikler
                </label>
                <Textarea
                  name="technicalSpecs"
                  value={formData.technicalSpecs}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Makinenin teknik özelliklerini girin"
                />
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
              <Link href={`/machines/${params.id}`}>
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
