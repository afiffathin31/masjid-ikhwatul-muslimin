import { Calendar, Video, Image, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useEvents } from '@/hooks/useEvents';
import { useVideos } from '@/hooks/useVideos';
import { useGallery } from '@/hooks/useGallery';

export function Dashboard() {
  const { events } = useEvents();
  const { videos } = useVideos();
  const { images } = useGallery();

  const stats = [
    {
      title: 'Total Event',
      value: events.length,
      icon: Calendar,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Total Video',
      value: videos.length,
      icon: Video,
      color: 'bg-red-100 text-red-600',
    },
    {
      title: 'Total Foto',
      value: images.length,
      icon: Image,
      color: 'bg-purple-100 text-purple-600',
    },
    {
      title: 'Event Mendatang',
      value: events.filter((e) => new Date(e.endDate) >= new Date()).length,
      icon: Users,
      color: 'bg-emerald-100 text-emerald-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500">Selamat datang di panel admin</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Panduan Penggunaan</h3>
            <div className="space-y-3">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Kelola Event</h4>
                <p className="text-sm text-gray-600">
                  Tambah, edit, atau hapus event dan kegiatan masjid.
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Kelola Video</h4>
                <p className="text-sm text-gray-600">
                  Upload thumbnail dan tambahkan link YouTube.
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Kelola Galeri</h4>
                <p className="text-sm text-gray-600">
                  Tambah atau hapus foto di galeri.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Informasi Akun</h3>
            <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-100">
              <p className="text-sm text-emerald-800">
                <strong>Username:</strong> admin
              </p>
              <p className="text-sm text-emerald-800 mt-1">
                <strong>Password:</strong> masjid2024
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
