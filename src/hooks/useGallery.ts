import { useState, useEffect } from 'react';
import type { GalleryImage } from '@/types';

const STORAGE_KEY = 'masjid_gallery';

const defaultGallery: GalleryImage[] = [
  { id: '1', src: '/images/gallery-1.jpg', alt: 'Suasana shalat Jumat', caption: 'Suasana shalat Jumat' },
  { id: '2', src: '/images/gallery-2.jpg', alt: 'Kajian rutin', caption: 'Kajian rutin' },
  { id: '3', src: '/images/gallery-3.jpg', alt: 'Kegiatan ramadhan', caption: 'Kegiatan Ramadhan' },
  { id: '4', src: '/images/gallery-4.jpg', alt: 'Pengajian anak', caption: 'Pengajian anak-anak' },
  { id: '5', src: '/images/gallery-5.jpg', alt: 'Buka bersama', caption: 'Buka bersama' },
  { id: '6', src: '/images/gallery-6.jpg', alt: 'Peresmian masjid', caption: 'Peresmian masjid' },
];

export function useGallery() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setImages(JSON.parse(stored));
    } else {
      setImages(defaultGallery);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultGallery));
    }
    setIsLoaded(true);
  }, []);

  const saveImages = (newImages: GalleryImage[]) => {
    setImages(newImages);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newImages));
  };

  const addImage = (image: Omit<GalleryImage, 'id'>) => {
    const newImage: GalleryImage = {
      ...image,
      id: Date.now().toString(),
    };
    const updated = [...images, newImage];
    saveImages(updated);
    return newImage;
  };

  const deleteImage = (id: string) => {
    const updated = images.filter((img) => img.id !== id);
    saveImages(updated);
  };

  return {
    images,
    isLoaded,
    addImage,
    deleteImage,
  };
}
