import { useState, useEffect } from 'react';
import type { Video } from '@/types';

const STORAGE_KEY = 'masjid_videos';

const defaultVideos: Video[] = [
  {
    id: '1',
    title: 'Profil Masjid Ikhwatul Muslimin',
    description: 'Video profil lengkap tentang masjid kami',
    thumbnail: '/images/video-thumb-1.jpg',
    youtubeUrl: 'https://youtube.com/@masjidikhwatulmuslimin',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Ceramah Jumat - Keutamaan Sabar',
    description: 'Ustadz Ahmad - Ceramah Jumat',
    thumbnail: '/images/video-thumb-2.jpg',
    youtubeUrl: 'https://youtube.com/@masjidikhwatulmuslimin',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Kajian Aqidah - Memahami Tauhid',
    description: 'Kajian aqidah untuk pemula',
    thumbnail: '/images/video-thumb-3.jpg',
    youtubeUrl: 'https://youtube.com/@masjidikhwatulmuslimin',
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Dokumentasi Kegiatan Tahun 2024',
    description: 'Kegiatan masjid sepanjang tahun 2024',
    thumbnail: '/images/video-thumb-4.jpg',
    youtubeUrl: 'https://youtube.com/@masjidikhwatulmuslimin',
    createdAt: new Date().toISOString(),
  },
];

export function useVideos() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setVideos(JSON.parse(stored));
    } else {
      setVideos(defaultVideos);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultVideos));
    }
    setIsLoaded(true);
  }, []);

  const saveVideos = (newVideos: Video[]) => {
    setVideos(newVideos);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newVideos));
  };

  const addVideo = (video: Omit<Video, 'id' | 'createdAt'>) => {
    const newVideo: Video = {
      ...video,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    const updated = [...videos, newVideo];
    saveVideos(updated);
    return newVideo;
  };

  const updateVideo = (id: string, updates: Partial<Video>) => {
    const updated = videos.map((v) => (v.id === id ? { ...v, ...updates } : v));
    saveVideos(updated);
  };

  const deleteVideo = (id: string) => {
    const updated = videos.filter((v) => v.id !== id);
    saveVideos(updated);
  };

  return {
    videos,
    isLoaded,
    addVideo,
    updateVideo,
    deleteVideo,
  };
}
