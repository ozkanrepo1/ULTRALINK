
'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/dashboard-layout';
import { GraduationCap, Plus, BookOpen, Award, Users } from 'lucide-react';

interface Course {
  id: string;
  courseCode: string;
  title: string;
  type: string;
  category: string;
  duration: number;
  status: string;
  _count?: {
    assignments: number;
  };
}

export default function TrainingPage() {
  const { data: session, status } = useSession() || {};
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [assignments, setAssignments] = useState<any[]>([]);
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
      const [coursesRes, assignmentsRes] = await Promise.all([
        fetch('/api/training/courses'),
        fetch('/api/training/assignments')
      ]);
      const coursesData = await coursesRes.json();
      const assignmentsData = await assignmentsRes.json();
      setCourses(coursesData);
      setAssignments(assignmentsData);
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

  const completedAssignments = assignments.filter(a => a.status === 'completed').length;
  const totalAssignments = assignments.length;
  const completionRate = totalAssignments > 0 ? (completedAssignments / totalAssignments * 100).toFixed(0) : 0;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Eğitim Modülü</h1>
          <p className="text-gray-600 mt-1">Eğitim planları, online eğitimler ve sertifikalar</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Toplam Kurs</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{courses.length}</p>
              </div>
              <BookOpen className="w-12 h-12 text-blue-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Aktif Kurs</p>
                <p className="text-3xl font-bold text-green-600 mt-1">
                  {courses.filter(c => c.status === 'active').length}
                </p>
              </div>
              <GraduationCap className="w-12 h-12 text-green-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Toplam Atama</p>
                <p className="text-3xl font-bold text-blue-600 mt-1">{totalAssignments}</p>
              </div>
              <Users className="w-12 h-12 text-blue-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Tamamlanma Oranı</p>
                <p className="text-3xl font-bold text-purple-600 mt-1">{completionRate}%</p>
              </div>
              <Award className="w-12 h-12 text-purple-500 opacity-20" />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button 
            onClick={() => router.push('/training/courses')}
            className="bg-white p-6 shadow-sm border hover:shadow-md transition-shadow text-left"
          >
            <BookOpen className="w-12 h-12 text-blue-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Eğitim Kursları</h3>
            <p className="text-sm text-gray-600 mb-4">
              Eğitim kurslarını görüntüle, düzenle ve yeni kurs oluştur
            </p>
            <div className="text-blue-600 text-sm font-medium">Kursları Görüntüle →</div>
          </button>

          <button 
            onClick={() => router.push('/training/assignments')}
            className="bg-white p-6 shadow-sm border hover:shadow-md transition-shadow text-left"
          >
            <Users className="w-12 h-12 text-green-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Eğitim Atamaları</h3>
            <p className="text-sm text-gray-600 mb-4">
              Personel eğitim atamaları ve tamamlanma durumu
            </p>
            <div className="text-green-600 text-sm font-medium">Atamaları Görüntüle →</div>
          </button>
        </div>

        {/* Recent Courses */}
        <div className="bg-white shadow-sm border">
          <div className="p-6 border-b">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Son Eklenen Kurslar</h2>
              <button 
                onClick={() => router.push('/training/courses/new')}
                className="btn btn-primary flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Yeni Kurs
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Kurs Kodu</th>
                  <th>Kurs Adı</th>
                  <th>Tip</th>
                  <th>Kategori</th>
                  <th>Süre</th>
                  <th>Atama Sayısı</th>
                  <th>Durum</th>
                </tr>
              </thead>
              <tbody>
                {courses.slice(0, 5).map((course) => (
                  <tr key={course.id}>
                    <td className="font-medium">{course.courseCode}</td>
                    <td>{course.title}</td>
                    <td>
                      {course.type === 'online' ? 'Online' :
                       course.type === 'classroom' ? 'Sınıf' :
                       course.type === 'on_the_job' ? 'İş Başında' :
                       course.type === 'certification' ? 'Sertifikasyon' : course.type}
                    </td>
                    <td>
                      {course.category === 'technical' ? 'Teknik' :
                       course.category === 'safety' ? 'Güvenlik' :
                       course.category === 'quality' ? 'Kalite' :
                       course.category === 'management' ? 'Yönetim' : course.category}
                    </td>
                    <td>{course.duration} saat</td>
                    <td>{course._count?.assignments || 0}</td>
                    <td>
                      <span className={`badge ${
                        course.status === 'active' ? 'bg-green-100 text-green-800' :
                        course.status === 'inactive' ? 'bg-gray-100 text-gray-800' :
                        'bg-orange-100 text-orange-800'
                      }`}>
                        {course.status === 'active' ? 'Aktif' :
                         course.status === 'inactive' ? 'Pasif' : 'Arşiv'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {courses.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                Henüz kurs bulunmuyor
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
