import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <header className="relative overflow-hidden bg-brand-light pb-20 pt-32 lg:pb-32 lg:pt-48">
      <div className="pattern-bg absolute inset-0" />
      <div className="page-container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-red/10 text-brand-red text-sm font-semibold mb-6">
              <i className="fa-solid fa-award"></i> 20 lat tradycji i sukcesów
            </div>
            <h1 className="text-5xl lg:text-6xl font-serif font-bold text-brand-navy leading-tight mb-6 text-balance">
              Pewność w mówieniu.
              <br />
              <span className="text-brand-red italic"> Sukces na egzaminach Cambridge.</span>
            </h1>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed text-pretty">
              Twoje dziecko zaczyna swobodniej mówić po angielsku, osiąga realne
              postępy i przygotowuje się do egzaminów bez stresu. Akredytowane centrum,
              małe grupy i praktyka języka w sercu Londynu.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#kontakt" className="button-primary-on-dark text-center shadow-lg shadow-brand-red/30">
                Umów rozmowę <i className="fa-solid fa-arrow-right"></i>
              </Link>
              <div className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white px-6 py-4 shadow-sm">
                <div className="text-brand-navy text-2xl">
                  <i className="fa-brands fa-google"></i>
                </div>
                <div>
                  <div className="font-bold text-gray-900">4.9 / 5.0</div>
                  <div className="text-xs text-gray-600">
                    Na podstawie prawie 100 opinii w Google
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative h-100 overflow-hidden rounded-3xl border-4 border-white shadow-2xl lg:h-150">
            <Image
              src="/londyn2026/grupowe/713729816_1632144955262805_3001299119393868863_n.jpg"
              alt="Uczniowie Filip's School podczas wyjazdu językowego do Londynu"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-linear-to-t from-brand-navy/90 to-transparent">
              <p className="text-white font-medium text-lg">
                <i className="fa-solid fa-location-dot text-brand-red mr-2"></i>
                London Contest 2026, praktyka języka w mieście
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
