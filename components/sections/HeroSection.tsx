import Image from "next/image";
import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";

export function HeroSection() {
  return (
    <header className="relative overflow-hidden bg-brand-navy pb-24 pt-32 text-white clip-diagonal lg:pb-40 lg:pt-48">
      <div className="page-container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Stagger className="max-w-2xl" delay={0.1}>
            <StaggerItem>
              <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white backdrop-blur-md">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-red text-white shadow-sm">
                  <i className="fa-solid fa-award text-[10px]"></i>
                </span>
                20 lat tradycji i sukcesów
              </div>
            </StaggerItem>
            <StaggerItem>
              <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-balance lg:text-7xl lg:leading-[1.1]">
                Pewność w mówieniu.<br />
                <span className="text-white/60 font-semibold text-4xl lg:text-5xl mt-2 block tracking-normal">Sukces na egzaminach.</span>
              </h1>
            </StaggerItem>
            <StaggerItem>
              <p className="mb-10 text-lg leading-relaxed text-white/80 text-pretty max-w-xl">
                Twoje dziecko zaczyna swobodniej mówić po angielsku, osiąga realne
                postępy i przygotowuje się do egzaminów bez stresu. Akredytowane centrum Cambridge,
                małe grupy i praktyka języka w sercu Londynu.
              </p>
            </StaggerItem>
            <StaggerItem>
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <Reveal whileHover={{ y: -3, scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                  <Link href="#kontakt" className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red px-8 py-4 font-bold text-white transition-colors hover:bg-brand-red-dark shadow-lg shadow-brand-red/30">
                    Umów rozmowę <i className="fa-solid fa-arrow-right"></i>
                  </Link>
                </Reveal>
                <Reveal
                  className="flex items-center gap-4 text-white"
                  whileHover={{ y: -4 }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xl backdrop-blur-md border border-white/5">
                    <i className="fa-brands fa-google"></i>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 font-bold text-lg">
                      4.9 / 5.0
                      <div className="flex text-xs text-yellow-400">
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                      </div>
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-white/60">
                      Na podstawie blisko 100 opinii
                    </div>
                  </div>
                </Reveal>
              </div>
            </StaggerItem>
          </Stagger>

          <Reveal delay={0.2} className="relative mx-auto mt-10 w-full max-w-lg lg:mt-0 lg:max-w-none">
            <div className="relative z-10 rounded-[2.5rem] border-[6px] border-white/10 bg-white/5 p-2 shadow-2xl backdrop-blur-md transition-transform duration-500 hover:-translate-y-2">
              <div className="relative h-80 w-full overflow-hidden rounded-4xl lg:h-144">
                <Image
                  src="/londyn2026/grupowe/713729816_1632144955262805_3001299119393868863_n.jpg"
                  alt="Uczniowie Filip's School podczas wyjazdu językowego do Londynu"
                  fill
                  className="object-cover transition-transform duration-1000 hover:scale-105"
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-brand-navy/95 via-brand-navy/50 to-transparent p-6 pt-32 sm:p-8">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-red text-white shadow-lg shadow-brand-red/40">
                      <i className="fa-solid fa-location-dot text-xl"></i>
                    </div>
                    <div>
                      <p className="text-xl font-bold text-white drop-shadow-sm">
                        London Contest 2026
                      </p>
                      <p className="font-medium text-white/80">Praktyka języka w mieście</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </header>
  );
}
