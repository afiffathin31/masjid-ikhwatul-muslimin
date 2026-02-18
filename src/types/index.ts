export interface Event {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
  coverImage: string;
  registrationLink: string;
  createdAt: string;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  youtubeUrl: string;
  createdAt: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export interface MosqueInfo {
  name: string;
  arabicName: string;
  address: string;
  phone: string;
  email: string;
  openingHours: {
    fajr: string;
    dhuhr: string;
    asr: string;
    maghrib: string;
    isya: string;
  };
  socialMedia: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
    whatsapp?: string;
  };
  bankAccount: {
    bankName: string;
    accountNumber: string;
    accountName: string;
  };
}
