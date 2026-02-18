import { useState, useEffect } from 'react';
import type { MosqueInfo } from '@/types';

const STORAGE_KEY = 'masjid_info';

const defaultInfo: MosqueInfo = {
  name: 'Masjid Ikhwatul Muslimin',
  arabicName: 'مسجد إخوة المسلمين',
  address: 'Jl.Melati III, Perum. Athaya 3, Kel. Binawidya, Kec. Binawidya, Kota Pekanbaru, Riau 28292',
  phone: '+62 812-3456-7890',
  email: 'ikhwatulmuslimin3@gmail.com',
  openingHours: {
    fajr: '04:30 - 06:00',
    dhuhr: '11:30 - 14:00',
    asr: '15:00 - 17:30',
    maghrib: '17:45 - 19:00',
    isya: '19:15 - 21:00',
  },
  socialMedia: {
    facebook: 'https://facebook.com/masjidikhwatulmuslimin',
    instagram: 'https://instagram.com/masjidikhwatulmuslimin',
    youtube: 'https://youtube.com/@masjidikhwatulmuslimin',
    whatsapp: 'https://wa.me/6281234567890',
  },
  bankAccount: {
    bankName: 'Bank Syariah Indonesia (BSI)',
    accountNumber: '123-456-7890',
    accountName: 'Masjid Ikhwatul Muslimin',
  },
};

export function useMosqueInfo() {
  const [info, setInfo] = useState<MosqueInfo>(defaultInfo);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setInfo(JSON.parse(stored));
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultInfo));
    }
    setIsLoaded(true);
  }, []);

  const updateInfo = (updates: Partial<MosqueInfo>) => {
    const updated = { ...info, ...updates };
    setInfo(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return {
    info,
    isLoaded,
    updateInfo,
  };
}
