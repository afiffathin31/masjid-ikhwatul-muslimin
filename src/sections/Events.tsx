import { Calendar, Clock, MapPin, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useEvents } from '@/hooks/useEvents';

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function formatTime(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function isUpcoming(endDate: string) {
  return new Date(endDate) >= new Date();
}

export function Events() {
  const { getUpcomingEvents } = useEvents();
  const upcomingEvents = getUpcomingEvents().slice(0, 6);

  return (
    <section id="event" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-emerald-100 text-emerald-700 text-sm font-medium rounded-full mb-4">
            Jadwal & Event
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Kegiatan Mendatang
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ikuti berbagai kegiatan keagamaan dan pengajian di Masjid Ikhwatul Muslimin
          </p>
        </div>

        {upcomingEvents.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <Card
                key={event.id}
                className="group overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all duration-300 bg-white"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={event.coverImage}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <CardHeader className="pb-3">
                  <Badge
                    variant="secondary"
                    className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
                  >
                    {isUpcoming(event.endDate) ? 'Mendatang' : 'Selesai'}
                  </Badge>
                  <h3 className="text-xl font-semibold text-gray-900 mt-2 line-clamp-2">
                    {event.title}
                  </h3>
                </CardHeader>

                <CardContent className="space-y-3">
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {event.description}
                  </p>

                  <div className="space-y-2 pt-2">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="h-4 w-4 text-emerald-600" />
                      <span>{formatDate(event.startDate)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock className="h-4 w-4 text-emerald-600" />
                      <span>
                        {formatTime(event.startDate)} - {formatTime(event.endDate)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin className="h-4 w-4 text-emerald-600" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  {event.registrationLink && (
                    <Button
                      className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700"
                      asChild
                    >
                      <a
                        href={event.registrationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Daftar
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-gray-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
              <Calendar className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Belum ada event mendatang
            </h3>
            <p className="text-gray-600">
              Nantikan kegiatan menarik dari kami
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
