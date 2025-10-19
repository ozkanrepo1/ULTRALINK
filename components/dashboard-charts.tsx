
'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';

interface ChartData {
  maintenanceByMonth: any[];
  calibrationByStatus: any[];
  machinesByStatus: any[];
  upcomingTasks: any[];
}

const COLORS = ['#10b981', '#ef4444', '#f59e0b', '#3b82f6', '#8b5cf6'];

export function DashboardCharts() {
  const [data, setData] = useState<ChartData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchChartData();
  }, []);

  const fetchChartData = async () => {
    try {
      const response = await fetch('/api/dashboard/charts');
      if (response.ok) {
        const chartData = await response.json();
        setData(chartData);
      }
    } catch (error) {
      console.error('Failed to fetch chart data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Grafikler yükleniyor...</div>;
  }

  if (!data) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
      {/* Maintenance by Month */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-900">Aylık Bakım Dağılımı</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data.maintenanceByMonth}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="completed" name="Tamamlanan" fill="#10b981" />
            <Bar dataKey="scheduled" name="Planlanan" fill="#3b82f6" />
            <Bar dataKey="overdue" name="Gecikmiş" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Calibration Status */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-900">Kalibrasyon Durumu</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data.calibrationByStatus}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {data.calibrationByStatus.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </Card>

      {/* Machine Status */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-900">Makine Durumları</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data.machinesByStatus}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {data.machinesByStatus.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </Card>

      {/* Upcoming Tasks Trend */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-900">Yaklaşan Görevler (30 Gün)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data.upcomingTasks}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="maintenance" name="Bakım" stroke="#3b82f6" strokeWidth={2} />
            <Line type="monotone" dataKey="calibration" name="Kalibrasyon" stroke="#8b5cf6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
