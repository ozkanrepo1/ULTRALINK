
'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import MainLayout from '@/components/main-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DataTable } from '@/components/ui/data-table';
import { Plus, Shield, User } from 'lucide-react';
import toast from 'react-hot-toast';

interface UserData {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  department?: string;
  isActive: boolean;
  createdAt: string;
}

export default function UsersManagementPage() {
  const router = useRouter();
  const { data: session, status } = useSession() || {};
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    role: 'user',
    department: '',
    phone: ''
  });

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    } else if (status === 'authenticated') {
      fetchUsers();
    }
  }, [status]);

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/admin/users');
      if (response.ok) {
        const data = await response.json();
        setUsers(data.users || []);
      } else {
        toast.error('Kullanıcılar yüklenirken hata oluştu');
      }
    } catch (error) {
      console.error('Failed to fetch users:', error);
      toast.error('Sunucu hatası');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        toast.success('Kullanıcı başarıyla oluşturuldu');
        setShowForm(false);
        setFormData({
          email: '',
          password: '',
          firstName: '',
          lastName: '',
          role: 'user',
          department: '',
          phone: ''
        });
        fetchUsers();
      } else {
        toast.error(data.error || 'Kullanıcı oluşturulurken hata oluştu');
      }
    } catch (error) {
      console.error('Error creating user:', error);
      toast.error('Kullanıcı oluşturulurken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (user: UserData) => {
    try {
      const response = await fetch(`/api/admin/users/${user.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !user.isActive })
      });

      if (response.ok) {
        toast.success('Kullanıcı durumu güncellendi');
        fetchUsers();
      } else {
        toast.error('Durum güncellenirken hata oluştu');
      }
    } catch (error) {
      console.error('Error updating user:', error);
      toast.error('Durum güncellenirken hata oluştu');
    }
  };

  const columns = [
    {
      key: 'email',
      label: 'E-posta',
      sortable: true
    },
    {
      key: 'firstName',
      label: 'Ad',
      sortable: true
    },
    {
      key: 'lastName',
      label: 'Soyad',
      sortable: true
    },
    {
      key: 'role',
      label: 'Rol',
      render: (value: string) => {
        const roleLabels: Record<string, string> = {
          admin: 'Yönetici',
          manager: 'Müdür',
          technician: 'Teknisyen',
          user: 'Kullanıcı'
        };
        return (
          <span className="px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
            {roleLabels[value] || value}
          </span>
        );
      }
    },
    {
      key: 'department',
      label: 'Departman',
      render: (value: string) => value || '-'
    },
    {
      key: 'isActive',
      label: 'Durum',
      render: (value: boolean) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          value ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
        }`}>
          {value ? 'Aktif' : 'Pasif'}
        </span>
      )
    }
  ];

  if (status === 'loading') {
    return (
      <MainLayout title="Kullanıcı Yönetimi">
        <div className="flex items-center justify-center min-h-96">
          <div className="text-lg">Yükleniyor...</div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Kullanıcı Yönetimi">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Shield className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Kullanıcılar ve Yetkiler</h2>
              <p className="text-sm text-gray-600">Sistem kullanıcılarını ve rollerini yönetin</p>
            </div>
          </div>
          <Button onClick={() => setShowForm(!showForm)}>
            <Plus className="h-4 w-4 mr-2" />
            Yeni Kullanıcı
          </Button>
        </div>

        {/* Create User Form */}
        {showForm && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Yeni Kullanıcı Oluştur</h3>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    E-posta <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Şifre <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ad <span className="text-red-500">*</span>
                  </label>
                  <Input
                    value={formData.firstName}
                    onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Soyad <span className="text-red-500">*</span>
                  </label>
                  <Input
                    value={formData.lastName}
                    onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rol
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    <option value="user">Kullanıcı</option>
                    <option value="technician">Teknisyen</option>
                    <option value="manager">Müdür</option>
                    <option value="admin">Yönetici</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Departman
                  </label>
                  <Input
                    value={formData.department}
                    onChange={(e) => setFormData(prev => ({ ...prev, department: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Telefon
                  </label>
                  <Input
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4 mt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowForm(false)}
                >
                  İptal
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? 'Oluşturuluyor...' : 'Kullanıcı Oluştur'}
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Users List */}
        <Card className="p-6">
          <DataTable
            data={users}
            columns={columns}
            onView={(user) => toast('Detay sayfası yakında eklenecek')}
            searchable={true}
            selectable={false}
          />
        </Card>
      </div>
    </MainLayout>
  );
}
