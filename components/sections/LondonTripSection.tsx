import Image from "next/image";
import Link from "next/link";
import { Stagger, StaggerItem } from "@/components/ui/motion";

export function LondonTripSection() {
  return (
    <section
      id="londyn"
      className="page-section clip-diagonal relative bg-brand-navy text-white"
    >
      <div className="page-container relative z-10 pb-12">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Stagger>
            <StaggerItem>
              <h2 className="mb-6 text-4xl font-serif font-bold text-balance lg:text-5xl">
                Praktyka w sercu <span className="text-brand-red">Londynu</span>
              </h2>
            </StaggerItem>
            <StaggerItem>
              <p className="mb-6 text-lg leading-relaxed text-white/80 text-pretty">
                To nie jest zwykła wycieczka. To edukacyjny wyjazd, w którym uczniowie
                codziennie używają angielskiego w realnych sytuacjach: w mieście,
                muzeach, komunikacji i podczas wspólnych zadań.
              </p>
            </StaggerItem>
            <Stagger className="mb-8 space-y-4" stagger={0.1}>
              <StaggerItem>
                <div className="flex items-start gap-3">
                  <i className="fa-solid fa-check mt-1 text-brand-red"></i>
                  <span className="text-white/80">
                    Uczniowie działają w małych drużynach i realizują zadania w lekkiej
                    formule rywalizacji, co naturalnie motywuje do mówienia.
                  </span>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="flex items-start gap-3">
                  <i className="fa-solid fa-check mt-1 text-brand-red"></i>
                  <span className="text-white/80">
                    Angielski staje się praktyczną umiejętnością, a nie tylko materiałem
                    do testu.
                  </span>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="flex items-start gap-3">
                  <i className="fa-solid fa-check mt-1 text-brand-red"></i>
                  <span className="text-white/80">
                    Po powrocie rodzice widzą efekty: większą pewność siebie,
                    samodzielność i swobodę komunikacji.
                  </span>
                </div>
              </StaggerItem>
            </Stagger>
            <StaggerItem>
              <div className="rounded-xl border border-white/20 bg-white/10 p-6">
                <p className="italic text-white/85">
                  &quot;To wyjazd, po którym naprawdę widać postęp, a dzieci
                  wspominają jako jedną z najlepszych przygód.&quot;
                </p>
              </div>
            </StaggerItem>
          </Stagger>

          <Stagger className="grid grid-cols-2 gap-4" delay={0.1} stagger={0.14}>
            <div className="space-y-4 pt-8">
              <StaggerItem className="relative h-48 w-full overflow-hidden rounded-2xl shadow-lg" whileHover={{ y: -4, scale: 1.01 }}>
                <Image
                  src="/londyn2026/miasto/709507826_1630708652073102_123938196534797205_n.jpg"
                  alt="Big Ben podczas wyjazdu językowego Filip's School"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </StaggerItem>
              <StaggerItem className="relative h-64 w-full overflow-hidden rounded-2xl shadow-lg" whileHover={{ y: -4, scale: 1.01 }}>
                <Image
                  src="/londyn2026/miasto/709760330_1630190635458237_8639079019565693502_n.jpg"
                  alt="Tower Bridge odwiedzany przez uczniów Filip's School"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </StaggerItem>
            </div>
            <div className="space-y-4">
              <StaggerItem className="relative h-64 w-full overflow-hidden rounded-2xl shadow-lg" whileHover={{ y: -4, scale: 1.01 }}>
                <Image
                  src="/londyn2026/grupowe/709700458_1630708325406468_7571675826298053368_n.jpg"
                  alt="Uczniowie Filip's School na ulicach Londynu"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </StaggerItem>
              <StaggerItem whileHover={{ y: -4, scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                <Link
                  href="#kontakt"
                  className="flex h-48 items-center justify-center rounded-2xl bg-brand-red p-6 text-center shadow-lg transition-colors hover:bg-brand-red-dark focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
                >
                  <h3 className="font-serif text-2xl font-bold text-balance">
                    Zapisy na edycję 2027 już trwają!
                  </h3>
                </Link>
              </StaggerItem>
            </div>
          </Stagger>
        </div>
      </div>
    </section>
  );
}
