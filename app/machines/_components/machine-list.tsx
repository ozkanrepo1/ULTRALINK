
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DataTable } from '@/components/ui/data-table';
import { formatDate } from '@/lib/utils/date-formatter';
import { exportToExcel } from '@/lib/utils/excel-export';
import { logActivity } from '@/lib/utils/activity-logger';
import toast from 'react-hot-toast';

interface Machine {
  id: string;
  code: string;
  name: string;
  type?: string;
  manufacturer?: string;
  model?: string;
  location?: string;
  status: string;
  createdAt: string;
}

export default function MachineList() {
  const router = useRouter();
  const [machines, setMachines] = useState<Machine[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMachines = async () => {
    try {
      const response = await fetch('/api/machines');
      if (response.ok) {
        const data = await response.json();
        setMachines(data);
      } else {
        toast.error('Makine listesi yüklenirken hata oluştu');
      }
    } catch (error) {
      console.error('Failed to fetch machines:', error);
      toast.error('Sunucu hatası');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMachines();
  }, []);

  const handleView = (machine: Machine) => {
    router.push(`/machines/${machine.id}`);
  };

  const handleEdit = (machine: Machine) => {
    router.push(`/machines/${machine.id}/edit`);
  };

  const handleDelete = async (machine: Machine) => {
    if (!confirm(`${machine.name} makinesini silmek istediğinizden emin misiniz?`)) {
      return;
    }

    try {
      const response = await fetch(`/api/machines/${machine.id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await logActivity('delete', 'machine', machine.id, 'Machine', `Makine silindi: ${machine.name}`);
        setMachines(machines.filter(m => m.id !== machine.id));
        toast.success('Makine başarıyla silindi');
      } else {
        toast.error('Makine silinirken hata oluştu');
      }
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Sunucu hatası');
    }
  };

  const handleExport = () => {
    const exportData = machines.map(machine => ({
      'Kod': machine.code,
      'Ad': machine.name,
      'Tip': machine.type || '-',
      'Üretici': machine.manufacturer || '-',
      'Model': machine.model || '-',
      'Lokasyon': machine.location || '-',
      'Durum': machine.status === 'active' ? 'Aktif' : 'Pasif',
      'Kayıt Tarihi': formatDate(machine.createdAt)
    }));
    
    exportToExcel(exportData, 'Makine_Listesi', 'Makineler');
    toast.success('Liste dışa aktarıldı');
  };

  const columns = [
    {
      key: 'code',
      label: 'Kod',
      sortable: true
    },
    {
      key: 'name',
      label: 'Makine Adı',
      sortable: true
    },
    {
      key: 'type',
      label: 'Tip',
      render: (value: string) => value || '-'
    },
    {
      key: 'manufacturer',
      label: 'Üretici',
      render: (value: string) => value || '-'
    },
    {
      key: 'location',
      label: 'Lokasyon',
      render: (value: string) => value || '-'
    },
    {
      key: 'status',
      label: 'Durum',
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          value === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
        }`}>
          {value === 'active' ? 'Aktif' : 'Pasif'}
        </span>
      )
    }
  ];

  if (loading) {
    return (
      <div className="card">
        <div className="section-bar">Kayıtlı Makineler</div>
        <div className="section-body">Yükleniyor...</div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="section-bar">Kayıtlı Makineler</div>
      <div className="section-body">
        <DataTable
          data={machines}
          columns={columns}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onExport={handleExport}
          searchable={true}
          selectable={false}
        />
      </div>
    </div>
  );
}
