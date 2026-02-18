import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import { useMosqueInfo } from '@/hooks/useMosqueInfo';

export function Contact() {
  const { info } = useMosqueInfo();

  return (
    <section id="kontak" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-emerald-100 text-emerald-700 text-sm font-medium rounded-full mb-4">
            Kontak
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Hubungi Kami
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Silakan hubungi kami untuk informasi lebih lanjut atau kunjungi masjid kami
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="bg-emerald-100 p-3 rounded-xl">
                  <MapPin className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Alamat</h4>
                  <p className="text-gray-600">{info.address}</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="bg-emerald-100 p-3 rounded-xl">
                  <Phone className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Telepon</h4>
                  <a
                    href={`tel:${info.phone}`}
                    className="text-gray-600 hover:text-emerald-700 transition-colors"
                  >
                    {info.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="bg-emerald-100 p-3 rounded-xl">
                  <Mail className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                  <a
                    href={`mailto:${info.email}`}
                    className="text-gray-600 hover:text-emerald-700 transition-colors"
                  >
                    {info.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-emerald-50 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="h-5 w-5 text-emerald-600" />
                <h4 className="font-semibold text-gray-900">Jam Operasional</h4>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white rounded-xl p-3">
                  <p className="text-xs text-gray-500 mb-1">Subuh</p>
                  <p className="font-semibold text-gray-900">{info.openingHours.fajr}</p>
                </div>
                <div className="bg-white rounded-xl p-3">
                  <p className="text-xs text-gray-500 mb-1">Dzuhur</p>
                  <p className="font-semibold text-gray-900">{info.openingHours.dhuhr}</p>
                </div>
                <div className="bg-white rounded-xl p-3">
                  <p className="text-xs text-gray-500 mb-1">Ashar</p>
                  <p className="font-semibold text-gray-900">{info.openingHours.asr}</p>
                </div>
                <div className="bg-white rounded-xl p-3">
                  <p className="text-xs text-gray-500 mb-1">Maghrib</p>
                  <p className="font-semibold text-gray-900">{info.openingHours.maghrib}</p>
                </div>
                <div className="bg-white rounded-xl p-3 col-span-2">
                  <p className="text-xs text-gray-500 mb-1">Isya</p>
                  <p className="font-semibold text-gray-900">{info.openingHours.isya}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.674484501322!2d101.369108475873!3d0.48651466374060787!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31d5a9b026f1b8c1%3A0x6bce2fc0abd67f08!2sMasjid%20ikhwatul%20Muslimin!5e0!3m2!1sid!2sid!4v1771392622540!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Masjid Ikhwatul Muslimin"
                className="grayscale-[20%] hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <a
              href="https://share.google/mz6zIEDeqOTUzXj1Y"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-emerald-700 hover:text-emerald-800 font-medium"
            >
              Buka di Google Maps
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
