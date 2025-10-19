
'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/dashboard-layout';
import { ShoppingCart, Plus, Users, TrendingUp, Package } from 'lucide-react';

interface Supplier {
  id: string;
  code: string;
  name: string;
  type: string;
  rating: number;
  status: string;
}

interface Order {
  id: string;
  orderNo: string;
  supplier: Supplier;
  orderDate: string;
  expectedDate: string;
  status: string;
  totalAmount: number;
  currency: string;
}

export default function ProcurementPage() {
  const { data: session, status } = useSession() || {};
  const router = useRouter();
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }
  }, [status, router]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [suppliersRes, ordersRes] = await Promise.all([
        fetch('/api/suppliers'),
        fetch('/api/orders')
      ]);
      const suppliersData = await suppliersRes.json();
      const ordersData = await ordersRes.json();
      setSuppliers(suppliersData);
      setOrders(ordersData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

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
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Satınalma ve Tedarikçi Yönetimi</h1>
          <p className="text-gray-600 mt-1">Tedarikçi yönetimi, satınalma süreçleri ve değerlendirme</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Toplam Tedarikçi</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{suppliers.length}</p>
              </div>
              <Users className="w-12 h-12 text-blue-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Aktif Tedarikçi</p>
                <p className="text-3xl font-bold text-green-600 mt-1">
                  {suppliers.filter(s => s.status === 'active').length}
                </p>
              </div>
              <Users className="w-12 h-12 text-green-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Toplam Sipariş</p>
                <p className="text-3xl font-bold text-blue-600 mt-1">{orders.length}</p>
              </div>
              <ShoppingCart className="w-12 h-12 text-blue-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Bekleyen Sipariş</p>
                <p className="text-3xl font-bold text-orange-600 mt-1">
                  {orders.filter(o => o.status === 'pending' || o.status === 'ordered').length}
                </p>
              </div>
              <Package className="w-12 h-12 text-orange-500 opacity-20" />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button 
            onClick={() => router.push('/procurement/suppliers')}
            className="bg-white p-6 shadow-sm border hover:shadow-md transition-shadow text-left"
          >
            <Users className="w-12 h-12 text-blue-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Tedarikçi Yönetimi</h3>
            <p className="text-sm text-gray-600 mb-4">
              Tedarikçi kayıtları, değerlendirme ve performans takibi
            </p>
            <div className="text-blue-600 text-sm font-medium">Tedarikçileri Görüntüle →</div>
          </button>

          <button 
            onClick={() => router.push('/procurement/orders')}
            className="bg-white p-6 shadow-sm border hover:shadow-md transition-shadow text-left"
          >
            <ShoppingCart className="w-12 h-12 text-green-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Satınalma Siparişleri</h3>
            <p className="text-sm text-gray-600 mb-4">
              Sipariş oluşturma, onay ve takip işlemleri
            </p>
            <div className="text-green-600 text-sm font-medium">Siparişleri Görüntüle →</div>
          </button>

          <button 
            onClick={() => router.push('/procurement/evaluations')}
            className="bg-white p-6 shadow-sm border hover:shadow-md transition-shadow text-left"
          >
            <TrendingUp className="w-12 h-12 text-purple-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Tedarikçi Değerlendirme</h3>
            <p className="text-sm text-gray-600 mb-4">
              Performans değerlendirme ve skorlama sistemi
            </p>
            <div className="text-purple-600 text-sm font-medium">Değerlendirmeleri Görüntüle →</div>
          </button>
        </div>

        {/* Recent Orders */}
        <div className="bg-white shadow-sm border">
          <div className="p-6 border-b">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Son Siparişler</h2>
              <button 
                onClick={() => router.push('/procurement/orders')}
                className="text-blue-600 text-sm hover:underline"
              >
                Tümünü Gör
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Sipariş No</th>
                  <th>Tedarikçi</th>
                  <th>Tarih</th>
                  <th>Beklenen Tarih</th>
                  <th>Tutar</th>
                  <th>Durum</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id}>
                    <td className="font-medium">{order.orderNo}</td>
                    <td>{order.supplier?.name || 'N/A'}</td>
                    <td>{new Date(order.orderDate).toLocaleDateString('tr-TR')}</td>
                    <td>{order.expectedDate ? new Date(order.expectedDate).toLocaleDateString('tr-TR') : '-'}</td>
                    <td>{order.totalAmount?.toLocaleString('tr-TR')} {order.currency}</td>
                    <td>
                      <span className={`badge ${
                        order.status === 'received' ? 'bg-green-100 text-green-800' :
                        order.status === 'ordered' ? 'bg-blue-100 text-blue-800' :
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {order.status === 'received' ? 'Teslim Alındı' :
                         order.status === 'ordered' ? 'Sipariş Verildi' :
                         order.status === 'pending' ? 'Beklemede' :
                         order.status === 'approved' ? 'Onaylandı' : order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {orders.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                Henüz sipariş bulunmuyor
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
