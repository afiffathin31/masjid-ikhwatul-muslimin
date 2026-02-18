import { Facebook, Instagram, Youtube, MessageCircle, Clock, MapPin } from 'lucide-react';
import { useMosqueInfo } from '@/hooks/useMosqueInfo';

export function Footer() {
  const { info } = useMosqueInfo();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: info.socialMedia.facebook, label: 'Facebook' },
    { icon: Instagram, href: info.socialMedia.instagram, label: 'Instagram' },
    { icon: Youtube, href: info.socialMedia.youtube, label: 'YouTube' },
    { icon: MessageCircle, href: info.socialMedia.whatsapp, label: 'WhatsApp' },
  ];

  const quickLinks = [
    { href: '#beranda', label: 'Beranda' },
    { href: '#tentang', label: 'Tentang' },
    { href: '#event', label: 'Event' },
    { href: '#video', label: 'Video' },
    { href: '#galeri', label: 'Galeri' },
    { href: '#kontak', label: 'Kontak' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/images/logo-masjid.jpeg"
                alt="Logo Masjid Ikhwatul Muslimin"
                className="h-14 w-14 object-contain rounded-full"
              />
              <div>
                <h3 className="font-semibold text-lg">Masjid Ikhwatul Muslimin</h3>
                <p className="text-emerald-400 text-sm">مسجد إخوة المسلمين</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Rumah ibadah yang nyaman untuk umat Muslim. Mari bersama membangun 
              ukhuwah Islamiyah.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(
                (social) =>
                  social.href && (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-gray-800 hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors"
                      aria-label={social.label}
                    >
                      <social.icon className="h-5 w-5" />
                    </a>
                  )
              )}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Tautan Cepat</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-emerald-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Jam Buka</h4>
            <ul className="space-y-3">
              <li className="flex items-center justify-between">
                <span className="text-gray-400">Subuh</span>
                <span className="text-white">{info.openingHours.fajr}</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-gray-400">Dzuhur</span>
                <span className="text-white">{info.openingHours.dhuhr}</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-gray-400">Ashar</span>
                <span className="text-white">{info.openingHours.asr}</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-gray-400">Maghrib</span>
                <span className="text-white">{info.openingHours.maghrib}</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-gray-400">Isya</span>
                <span className="text-white">{info.openingHours.isya}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Lokasi</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm">{info.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                <span className="text-gray-400 text-sm">Buka 24 Jam</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              &copy; {currentYear} Masjid Ikhwatul Muslimin. All rights reserved.
            </p>
            <a
              href="/admin"
              className="text-gray-500 hover:text-emerald-400 text-sm transition-colors"
            >
              Admin Login
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
