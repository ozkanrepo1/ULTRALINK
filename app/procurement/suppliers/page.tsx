
'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/dashboard-layout';
import { Users, Plus, Search, Star, Eye, Edit } from 'lucide-react';

interface Supplier {
  id: string;
  code: string;
  name: string;
  type: string;
  contactPerson: string;
  email: string;
  phone: string;
  rating: number;
  status: string;
}

export default function SuppliersPage() {
  const { data: session, status } = useSession() || {};
  const router = useRouter();
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }
  }, [status, router]);

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    try {
      const response = await fetch('/api/suppliers');
      const data = await response.json();
      setSuppliers(data);
    } catch (error) {
      console.error('Error fetching suppliers:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredSuppliers = suppliers.filter(supplier => {
    const matchesSearch = supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || supplier.type === filterType;
    const matchesStatus = filterStatus === 'all' || supplier.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  if (status === 'loading' || loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Tedarikçi Yönetimi</h1>
            <p className="text-gray-600 mt-1">Tedarikçi kayıtları ve değerlendirme</p>
          </div>
          <button 
            className="btn btn-primary flex items-center gap-2"
            onClick={() => router.push('/procurement/suppliers/new')}
          >
            <Plus className="w-4 h-4" />
            Yeni Tedarikçi
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 shadow-sm border">
            <p className="text-sm text-gray-600">Toplam</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">{suppliers.length}</p>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <p className="text-sm text-gray-600">Aktif</p>
            <p className="text-3xl font-bold text-green-600 mt-1">
              {suppliers.filter(s => s.status === 'active').length}
            </p>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <p className="text-sm text-gray-600">Ortalama Puan</p>
            <p className="text-3xl font-bold text-yellow-600 mt-1">
              {suppliers.length > 0 
                ? (suppliers.reduce((sum, s) => sum + (s.rating || 0), 0) / suppliers.length).toFixed(1)
                : '0.0'}
            </p>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <p className="text-sm text-gray-600">Pasif</p>
            <p className="text-3xl font-bold text-gray-600 mt-1">
              {suppliers.filter(s => s.status === 'inactive').length}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 shadow-sm border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Tedarikçi ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10 w-full"
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="input"
            >
              <option value="all">Tüm Tipler</option>
              <option value="manufacturer">Üretici</option>
              <option value="distributor">Distribütör</option>
              <option value="service_provider">Hizmet Sağlayıcı</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input"
            >
              <option value="all">Tüm Durumlar</option>
              <option value="active">Aktif</option>
              <option value="inactive">Pasif</option>
              <option value="suspended">Askıda</option>
            </select>
          </div>
        </div>

        {/* Suppliers Table */}
        <div className="bg-white shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Kod</th>
                  <th>Tedarikçi Adı</th>
                  <th>Tip</th>
                  <th>İletişim</th>
                  <th>Email</th>
                  <th>Puan</th>
                  <th>Durum</th>
                  <th>İşlemler</th>
                </tr>
              </thead>
              <tbody>
                {filteredSuppliers.map((supplier) => (
                  <tr key={supplier.id}>
                    <td className="font-medium">{supplier.code}</td>
                    <td>{supplier.name}</td>
                    <td>
                      {supplier.type === 'manufacturer' ? 'Üretici' :
                       supplier.type === 'distributor' ? 'Distribütör' :
                       supplier.type === 'service_provider' ? 'Hizmet Sağlayıcı' : supplier.type}
                    </td>
                    <td>{supplier.contactPerson}</td>
                    <td>{supplier.email}</td>
                    <td>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="font-medium">{supplier.rating?.toFixed(1) || '0.0'}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${
                        supplier.status === 'active' ? 'bg-green-100 text-green-800' :
                        supplier.status === 'inactive' ? 'bg-gray-100 text-gray-800' :
                        'bg-orange-100 text-orange-800'
                      }`}>
                        {supplier.status === 'active' ? 'Aktif' :
                         supplier.status === 'inactive' ? 'Pasif' : 'Askıda'}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <button className="btn-icon" title="Görüntüle">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="btn-icon" title="Düzenle">
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredSuppliers.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                Tedarikçi bulunamadı
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
