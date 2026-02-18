import { useState } from 'react';
import { ChevronDown, Calendar, Heart, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useMosqueInfo } from '@/hooks/useMosqueInfo';

export function Hero() {
  const [isDonasiOpen, setIsDonasiOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { info } = useMosqueInfo();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="beranda" className="relative min-h-screen flex items-center">
      <div className="absolute inset-0">
        <img
          src="/images/hero-masjid1.jpg"
          alt="Masjid Ikhwatul Muslimin"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-emerald-400 text-xl md:text-2xl font-medium mb-4 tracking-wide">
            مسجد إخوة المسلمين
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Masjid Ikhwatul Muslimin
          </h1>

          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Rumah ibadah yang nyaman untuk umat Muslim. 
            Mari bersama membangun ukhuwah Islamiyah.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => scrollToSection('#event')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-base rounded-xl"
            >
              <Calendar className="mr-2 h-5 w-5" />
              Lihat Kegiatan
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => setIsDonasiOpen(true)}
              className="border-2 border-white/30 bg-white/10 hover:bg-white/20 text-white px-8 py-6 text-base rounded-xl backdrop-blur-sm"
            >
              <Heart className="mr-2 h-5 w-5" />
              Donasi
            </Button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <button
            onClick={() => scrollToSection('#tentang')}
            className="text-white/70 hover:text-white transition-colors"
            aria-label="Scroll ke bawah"
          >
            <ChevronDown className="h-8 w-8" />
          </button>
        </div>
      </div>

      <Dialog open={isDonasiOpen} onOpenChange={setIsDonasiOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-gray-900">
              Informasi Donasi
            </DialogTitle>
            <DialogDescription className="text-gray-600">
              Terima kasih atas niat baik Anda. Berikut informasi rekening untuk donasi:
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
              <p className="text-sm text-gray-600 mb-1">Bank</p>
              <p className="font-semibold text-gray-900">{info.bankAccount.bankName}</p>
            </div>
            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
              <p className="text-sm text-gray-600 mb-1">Nomor Rekening</p>
              <div className="flex items-center justify-between">
                <p className="font-semibold text-gray-900 text-lg">{info.bankAccount.accountNumber}</p>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => copyToClipboard(info.bankAccount.accountNumber)}
                  className="h-8 w-8 p-0"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </div>
            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
              <p className="text-sm text-gray-600 mb-1">Atas Nama</p>
              <p className="font-semibold text-gray-900">{info.bankAccount.accountName}</p>
            </div>
            <p className="text-xs text-gray-500 text-center">
              Semua donasi akan digunakan untuk kepentingan masjid dan kegiatan dakwah.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
