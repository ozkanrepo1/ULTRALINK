
'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/dashboard-layout';
import { FileText, Plus, Search, Filter, Download, Eye, Edit, Trash2 } from 'lucide-react';

interface Document {
  id: string;
  documentNo: string;
  title: string;
  type: string;
  category: string;
  version: string;
  status: string;
  department: string;
  responsiblePerson: string;
  revisionDate: string;
  nextReviewDate: string;
}

export default function DocumentsPage() {
  const { data: session, status } = useSession() || {};
  const router = useRouter();
  const [documents, setDocuments] = useState<Document[]>([]);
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
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await fetch('/api/documents');
      const data = await response.json();
      setDocuments(data);
    } catch (error) {
      console.error('Error fetching documents:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.documentNo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || doc.type === filterType;
    const matchesStatus = filterStatus === 'all' || doc.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'under_review': return 'bg-blue-100 text-blue-800';
      case 'obsolete': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeLabel = (type: string) => {
    const types: any = {
      procedure: 'Prosedür',
      instruction: 'Talimat',
      form: 'Form',
      report: 'Rapor',
      technical_spec: 'Teknik Şartname'
    };
    return types[type] || type;
  };

  const getStatusLabel = (status: string) => {
    const statuses: any = {
      active: 'Aktif',
      draft: 'Taslak',
      under_review: 'İnceleme',
      obsolete: 'Geçersiz'
    };
    return statuses[status] || status;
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
            <h1 className="text-2xl font-bold text-gray-900">Doküman Yönetimi</h1>
            <p className="text-gray-600 mt-1">Teknik dokümanlar, prosedürler ve talimatlar</p>
          </div>
          <button 
            className="btn btn-primary flex items-center gap-2"
            onClick={() => router.push('/documents/new')}
          >
            <Plus className="w-4 h-4" />
            Yeni Doküman
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Toplam Doküman</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{documents.length}</p>
              </div>
              <FileText className="w-12 h-12 text-blue-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Aktif</p>
                <p className="text-3xl font-bold text-green-600 mt-1">
                  {documents.filter(d => d.status === 'active').length}
                </p>
              </div>
              <FileText className="w-12 h-12 text-green-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">İncelemede</p>
                <p className="text-3xl font-bold text-blue-600 mt-1">
                  {documents.filter(d => d.status === 'under_review').length}
                </p>
              </div>
              <FileText className="w-12 h-12 text-blue-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Taslak</p>
                <p className="text-3xl font-bold text-gray-600 mt-1">
                  {documents.filter(d => d.status === 'draft').length}
                </p>
              </div>
              <FileText className="w-12 h-12 text-gray-500 opacity-20" />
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
                placeholder="Doküman ara..."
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
              <option value="procedure">Prosedür</option>
              <option value="instruction">Talimat</option>
              <option value="form">Form</option>
              <option value="report">Rapor</option>
              <option value="technical_spec">Teknik Şartname</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input"
            >
              <option value="all">Tüm Durumlar</option>
              <option value="active">Aktif</option>
              <option value="draft">Taslak</option>
              <option value="under_review">İncelemede</option>
              <option value="obsolete">Geçersiz</option>
            </select>
          </div>
        </div>

        {/* Documents Table */}
        <div className="bg-white shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Doküman No</th>
                  <th>Başlık</th>
                  <th>Tip</th>
                  <th>Versiyon</th>
                  <th>Durum</th>
                  <th>Departman</th>
                  <th>Sorumlu</th>
                  <th>Revizyon Tarihi</th>
                  <th>İşlemler</th>
                </tr>
              </thead>
              <tbody>
                {filteredDocuments.map((doc) => (
                  <tr key={doc.id}>
                    <td className="font-medium">{doc.documentNo}</td>
                    <td>{doc.title}</td>
                    <td>{getTypeLabel(doc.type)}</td>
                    <td>{doc.version}</td>
                    <td>
                      <span className={`badge ${getStatusColor(doc.status)}`}>
                        {getStatusLabel(doc.status)}
                      </span>
                    </td>
                    <td>{doc.department}</td>
                    <td>{doc.responsiblePerson}</td>
                    <td>{new Date(doc.revisionDate).toLocaleDateString('tr-TR')}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <button className="btn-icon" title="Görüntüle">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="btn-icon" title="Düzenle">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="btn-icon" title="İndir">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredDocuments.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                Doküman bulunamadı
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
