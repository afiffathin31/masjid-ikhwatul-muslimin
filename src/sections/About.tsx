import { MapPin, Clock, Users, BookOpen } from 'lucide-react';
import { useMosqueInfo } from '@/hooks/useMosqueInfo';

export function About() {
  const { info } = useMosqueInfo();

  return (
    <section id="tentang" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-emerald-100 text-emerald-700 text-sm font-medium rounded-full mb-4">
            Tentang Kami
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Masjid Ikhwatul Muslimin
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Rumah Allah yang menjadi pusat kegiatan ibadah dan dakwah untuk umat Muslim
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src="/images/about-1.jpeg"
                  alt="Suasana masjid"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-emerald-100 flex items-center justify-center">
                <div className="text-center p-6">
                  <BookOpen className="h-10 w-10 text-emerald-600 mx-auto mb-3" />
                  <p className="text-emerald-800 font-semibold">Kajian Rutin</p>
                  <p className="text-emerald-600 text-sm">Setiap pekan</p>
                </div>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="aspect-square rounded-2xl overflow-hidden bg-emerald-600 flex items-center justify-center">
                <div className="text-center p-6">
                  <Users className="h-10 w-10 text-white mx-auto mb-3" />
                  <p className="text-white font-semibold">500+</p>
                  <p className="text-emerald-100 text-sm">Jamaah</p>
                </div>
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src="/images/about-2.jpeg"
                  alt="Kegiatan masjid"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Sejarah Singkat
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Masjid Ikhwatul Muslimin yang beralamat di Jl. Melati III, Perumahan Athaya 3, Kelurahan Binawidya, Kecamatan Binawidya, Kota Pekanbaru, Riau, merupakan rumah ibadah yang dibangun atas semangat kebersamaan dan kepedulian masyarakat sekitar dalam menghidupkan syiar Islam. Sejak awal berdirinya, masjid ini tidak hanya difungsikan sebagai tempat pelaksanaan ibadah, tetapi juga sebagai pusat kegiatan keagamaan, pendidikan, dan sosial kemasyarakatan, sehingga menjadi wadah pemersatu umat serta sarana pembinaan akhlak dan ukhuwah Islamiyah bagi warga di lingkungan sekitarnya.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Kami berkomitmen untuk terus menyediakan fasilitas yang nyaman dan 
                mengadakan berbagai kegiatan keagamaan yang bermanfaat bagi masyarakat, 
                mulai dari kajian rutin, pengajian, hingga kegiatan sosial kemasyarakatan.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="bg-emerald-100 p-3 rounded-xl">
                  <MapPin className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Alamat Lengkap</h4>
                  <p className="text-gray-600">{info.address}</p>
                </div>
              </div>
            </div>

            <div className="bg-emerald-50 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="h-5 w-5 text-emerald-600" />
                <h4 className="font-semibold text-gray-900">Jam Buka</h4>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-white rounded-xl p-3 text-center">
                  <p className="text-xs text-gray-500 mb-1">Subuh</p>
                  <p className="font-semibold text-gray-900">{info.openingHours.fajr}</p>
                </div>
                <div className="bg-white rounded-xl p-3 text-center">
                  <p className="text-xs text-gray-500 mb-1">Dzuhur</p>
                  <p className="font-semibold text-gray-900">{info.openingHours.dhuhr}</p>
                </div>
                <div className="bg-white rounded-xl p-3 text-center">
                  <p className="text-xs text-gray-500 mb-1">Ashar</p>
                  <p className="font-semibold text-gray-900">{info.openingHours.asr}</p>
                </div>
                <div className="bg-white rounded-xl p-3 text-center">
                  <p className="text-xs text-gray-500 mb-1">Maghrib</p>
                  <p className="font-semibold text-gray-900">{info.openingHours.maghrib}</p>
                </div>
                <div className="bg-white rounded-xl p-3 text-center">
                  <p className="text-xs text-gray-500 mb-1">Isya</p>
                  <p className="font-semibold text-gray-900">{info.openingHours.isya}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
