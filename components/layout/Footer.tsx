import Link from "next/link";
import Image from "next/image";

const openingHours = [
  { day: "Poniedziałek", hours: "15:00 - 20:00" },
  { day: "Wtorek", hours: "15:00 - 20:00" },
  { day: "Środa", hours: "15:00 - 20:00" },
  { day: "Czwartek", hours: "15:00 - 20:00" },
  { day: "Piątek", hours: "15:00 - 20:00" },
  { day: "Sobota", hours: "Zamknięte", muted: true },
  { day: "Niedziela", hours: "Zamknięte", muted: true },
];

export function Footer() {
  return (
    <footer
      id="kontakt"
      className="bg-brand-navy text-white pt-20 pb-10 border-t-8 border-brand-red"
    >
      <div className="page-container">
        <div className="mb-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Image src="/logo-fs-footer.svg" alt="Filip's School Logo" width={48} height={48} />
              <span className="font-sans font-bold text-3xl tracking-tight">
                Filip&apos;s School
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-sm">
              Pomagamy dzieciom, młodzieży i dorosłym mówić po angielsku pewnie i
              swobodnie - od lepszych wyników w szkole, przez egzaminy, po język w
              pracy i codziennej komunikacji.
            </p>
            <div className="flex gap-4">
              <Link
                href="https://www.facebook.com/FilipsSchool/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Filip's School"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-red transition-colors"
              >
                <i className="fa-brands fa-facebook-f"></i>
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 uppercase tracking-wider text-gray-300">
              Kontakt
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-location-dot mt-1 text-brand-red"></i>
                <span className="text-gray-400">
                  ul. Pana Tadeusza 18
                  <br />
                  18-400 Łomża
                  <br />
                  Polska
                </span>
              </li>
              <li className="flex items-center gap-3">
                <i className="fa-solid fa-phone text-brand-red"></i>
                <Link href="tel:698441461" className="text-gray-400 hover:text-white transition-colors">
                  698 441 461
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 uppercase tracking-wider text-gray-300">
              Godziny otwarcia
            </h4>
            <ul className="space-y-3 text-gray-400">
              {openingHours.map((item) => (
                <li
                  key={item.day}
                  className={`flex justify-between ${item.muted ? "text-gray-500" : ""}`}
                >
                  <span>{item.day}</span>
                  <span>{item.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between border-t border-white/10 pt-8 text-sm text-gray-500 md:flex-row">
          <p>&copy; 2026 Filip&apos;s School. Wszelkie prawa zastrzeżone.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span className="cursor-default transition-colors hover:text-white">
              Polityka prywatności
            </span>
            <Link
              href="https://norbertfila.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
                Projekt i wykonanie: Norbert Fila
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
