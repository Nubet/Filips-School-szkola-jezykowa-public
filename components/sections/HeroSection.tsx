import Image from "next/image";
import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";

export function HeroSection() {
  return (
    <header className="relative overflow-hidden bg-brand-light pb-20 pt-32 lg:pb-32 lg:pt-48">
      <div className="pattern-bg absolute inset-0" />
      <div className="page-container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Stagger className="max-w-2xl" delay={0.1}>
            <StaggerItem>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-red/10 px-3 py-1 text-sm font-semibold text-brand-red">
                <i className="fa-solid fa-award"></i> 20 lat tradycji i sukcesów
              </div>
            </StaggerItem>
            <StaggerItem>
              <h1 className="mb-6 text-5xl font-serif font-bold leading-tight text-brand-navy text-balance lg:text-6xl">
                Pewność w mówieniu.
                <br />
                <span className="text-brand-red italic"> Sukces na egzaminach Cambridge.</span>
              </h1>
            </StaggerItem>
            <StaggerItem>
              <p className="mb-8 text-lg leading-relaxed text-gray-700 text-pretty">
                Twoje dziecko zaczyna swobodniej mówić po angielsku, osiąga realne
                postępy i przygotowuje się do egzaminów bez stresu. Akredytowane centrum,
                małe grupy i praktyka języka w sercu Londynu.
              </p>
            </StaggerItem>
            <StaggerItem>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Reveal whileHover={{ y: -3, scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                  <Link href="#kontakt" className="button-primary-on-dark text-center shadow-lg shadow-brand-red/30">
                    Umów rozmowę <i className="fa-solid fa-arrow-right"></i>
                  </Link>
                </Reveal>
                <Reveal
                  className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white px-6 py-4 shadow-sm"
                  whileHover={{ y: -4 }}
                >
                  <div className="text-2xl text-brand-navy">
                    <i className="fa-brands fa-google"></i>
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">4.9 / 5.0</div>
                    <div className="text-xs text-gray-600">
                      Na podstawie prawie 100 opinii w Google
                    </div>
                  </div>
                </Reveal>
              </div>
            </StaggerItem>
          </Stagger>
          <Reveal
            delay={0.2}
            className="relative h-100 overflow-hidden rounded-3xl border-4 border-white shadow-2xl lg:h-150"
            whileHover={{ y: -6, scale: 1.01 }}
          >
            <Image
              src="/londyn2026/grupowe/713729816_1632144955262805_3001299119393868863_n.jpg"
              alt="Uczniowie Filip's School podczas wyjazdu językowego do Londynu"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              priority
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-linear-to-t from-brand-navy/90 to-transparent">
              <p className="text-white font-medium text-lg">
                <i className="fa-solid fa-location-dot text-brand-red mr-2"></i>
                London Contest 2026, praktyka języka w mieście
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </header>
  );
}
