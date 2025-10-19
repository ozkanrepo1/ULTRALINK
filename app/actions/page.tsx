
'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/dashboard-layout';
import { Target, Plus, Search, AlertCircle, CheckCircle, Clock, XCircle } from 'lucide-react';

interface Action {
  id: string;
  actionNo: string;
  title: string;
  type: string;
  priority: string;
  status: string;
  assignedTo: string;
  department: string;
  dueDate: string;
  completedDate?: string;
}

export default function ActionsPage() {
  const { data: session, status } = useSession() || {};
  const router = useRouter();
  const [actions, setActions] = useState<Action[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }
  }, [status, router]);

  useEffect(() => {
    fetchActions();
  }, []);

  const fetchActions = async () => {
    try {
      const response = await fetch('/api/actions');
      const data = await response.json();
      setActions(data);
    } catch (error) {
      console.error('Error fetching actions:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredActions = actions.filter(action => {
    const matchesSearch = action.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         action.actionNo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || action.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || action.priority === filterPriority;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'open': return 'bg-gray-100 text-gray-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      case 'cancelled': return 'bg-gray-100 text-gray-600';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'in_progress': return <Clock className="w-4 h-4" />;
      case 'open': return <AlertCircle className="w-4 h-4" />;
      case 'overdue': return <XCircle className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getPriorityLabel = (priority: string) => {
    const labels: any = {
      critical: 'Kritik',
      high: 'Yüksek',
      medium: 'Orta',
      low: 'Düşük'
    };
    return labels[priority] || priority;
  };

  const getStatusLabel = (status: string) => {
    const labels: any = {
      open: 'Açık',
      in_progress: 'Devam Ediyor',
      completed: 'Tamamlandı',
      overdue: 'Gecikmiş',
      cancelled: 'İptal'
    };
    return labels[status] || status;
  };

  const getTypeLabel = (type: string) => {
    const labels: any = {
      corrective: 'Düzeltici',
      preventive: 'Önleyici',
      improvement: 'İyileştirme'
    };
    return labels[type] || type;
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Aksiyon Yönetimi</h1>
            <p className="text-gray-600 mt-1">Görevler, aksiyonlar ve takip sistemi</p>
          </div>
          <button 
            className="btn btn-primary flex items-center gap-2"
            onClick={() => router.push('/actions/new')}
          >
            <Plus className="w-4 h-4" />
            Yeni Aksiyon
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Toplam Aksiyon</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{actions.length}</p>
              </div>
              <Target className="w-12 h-12 text-blue-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Açık</p>
                <p className="text-3xl font-bold text-gray-600 mt-1">
                  {actions.filter(a => a.status === 'open').length}
                </p>
              </div>
              <AlertCircle className="w-12 h-12 text-gray-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Devam Ediyor</p>
                <p className="text-3xl font-bold text-blue-600 mt-1">
                  {actions.filter(a => a.status === 'in_progress').length}
                </p>
              </div>
              <Clock className="w-12 h-12 text-blue-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Gecikmiş</p>
                <p className="text-3xl font-bold text-red-600 mt-1">
                  {actions.filter(a => a.status === 'overdue').length}
                </p>
              </div>
              <XCircle className="w-12 h-12 text-red-500 opacity-20" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 shadow-sm border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Aksiyon ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10 w-full"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input"
            >
              <option value="all">Tüm Durumlar</option>
              <option value="open">Açık</option>
              <option value="in_progress">Devam Ediyor</option>
              <option value="completed">Tamamlandı</option>
              <option value="overdue">Gecikmiş</option>
              <option value="cancelled">İptal</option>
            </select>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="input"
            >
              <option value="all">Tüm Öncelikler</option>
              <option value="critical">Kritik</option>
              <option value="high">Yüksek</option>
              <option value="medium">Orta</option>
              <option value="low">Düşük</option>
            </select>
          </div>
        </div>

        {/* Actions Table */}
        <div className="bg-white shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Aksiyon No</th>
                  <th>Başlık</th>
                  <th>Tip</th>
                  <th>Öncelik</th>
                  <th>Durum</th>
                  <th>Atanan</th>
                  <th>Departman</th>
                  <th>Son Tarih</th>
                </tr>
              </thead>
              <tbody>
                {filteredActions.map((action) => (
                  <tr key={action.id}>
                    <td className="font-medium">{action.actionNo}</td>
                    <td>{action.title}</td>
                    <td>{getTypeLabel(action.type)}</td>
                    <td>
                      <span className={`badge ${getPriorityColor(action.priority)}`}>
                        {getPriorityLabel(action.priority)}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${getStatusColor(action.status)} flex items-center gap-1 w-fit`}>
                        {getStatusIcon(action.status)}
                        {getStatusLabel(action.status)}
                      </span>
                    </td>
                    <td>{action.assignedTo}</td>
                    <td>{action.department}</td>
                    <td>{new Date(action.dueDate).toLocaleDateString('tr-TR')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredActions.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                Aksiyon bulunamadı
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
