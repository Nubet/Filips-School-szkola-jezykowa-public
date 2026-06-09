export function LocationMapSection() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const address = "ul. Pana Tadeusza 18, 18-400 Łomża, Poland";
  const q = encodeURIComponent(address);

  const src = apiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${q}&zoom=16&maptype=roadmap`
    : null;

  return (
    <section className="page-section bg-white" aria-label="Lokalizacja szkoły na mapie">
      <div className="page-container">
        <div className="max-w-3xl mb-8">
          <h2 className="section-title mb-3">
            Dojedziesz do nas bez problemu
          </h2>
          <p className="section-copy">
            Filip&apos;s School, ul. Pana Tadeusza 18, Łomża. Sprawdź trasę i
            zobacz lokalizację szkoły na mapie.
          </p>
        </div>

        {src ? (
          <div className="overflow-hidden rounded-3xl border border-gray-200 shadow-sm">
            <iframe
              title="Mapa dojazdu do Filip's School"
              src={src}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-80 md:h-105 border-0"
            />
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-gray-300 bg-brand-light p-8 text-brand-navy">
            <p className="font-semibold mb-2">Brak konfiguracji mapy Google.</p>
            <p className="text-gray-700">
              Ustaw zmienną <code>NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> w pliku
              <code> .env.local</code>, aby wyświetlić mapę.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
