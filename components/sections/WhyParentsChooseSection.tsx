import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";

export function WhyParentsChooseSection() {
  return (
    <section className="page-section bg-brand-light">
      <div className="page-container">
        <Reveal className="section-heading mb-12">
          <h2 className="section-title mb-4">
            Dlaczego rodzice wybierają nas
          </h2>
          <p className="section-copy">
            Konkretne efekty, spokojna głowa przed egzaminami i atmosfera, w której
            dzieci po prostu chcą się uczyć.
          </p>
        </Reveal>

        <Stagger className="mb-10 grid gap-6 lg:grid-cols-3">
          <StaggerItem className="lg:col-span-2" whileHover={{ y: -6 }}>
          <div className="relative overflow-hidden rounded-3xl bg-brand-navy p-8 text-white shadow-xl lg:p-12">
            <div className="absolute top-0 right-0 p-8 opacity-10 text-9xl">
              <i className="fa-solid fa-chart-line"></i>
            </div>
            <div className="relative z-10 max-w-lg">
              <div className="w-14 h-14 rounded-2xl bg-brand-red text-white flex items-center justify-center text-2xl mb-6">
                <i className="fa-solid fa-chart-line"></i>
              </div>
              <h3 className="text-2xl font-bold mb-4">
                Lepsze oceny i realny postęp
              </h3>
              <p className="text-white/80 leading-relaxed text-lg text-pretty">
                Rodzice szybko widzą różnicę: większa swoboda mówienia, wyższe oceny w szkole i
                pewniejsze używanie angielskiego na co dzień. Przestajemy uczyć &quot;pod test&quot;, a zaczynamy uczyć mówić.
              </p>
            </div>
          </div>
          </StaggerItem>

          <div className="grid gap-6">
            <StaggerItem whileHover={{ y: -4 }}>
            <div className="surface-card p-8">
              <div className="w-12 h-12 rounded-xl bg-brand-red/10 text-brand-red flex items-center justify-center text-xl mb-5">
                <i className="fa-solid fa-file-pen"></i>
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-3">
                Spokój na egzaminach
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Krok po kroku przygotowujemy do egzaminu ósmoklasisty, matury i FCE/CAE.
              </p>
            </div>
            </StaggerItem>

            <StaggerItem whileHover={{ y: -4 }}>
            <div className="rounded-3xl border border-gray-100 bg-brand-sand p-8 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-white text-brand-navy flex items-center justify-center text-xl mb-5 shadow-sm">
                <i className="fa-solid fa-heart"></i>
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-3">
                Motywacja do nauki
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Uczniowie lubią tu przychodzić. Budujemy pewność siebie, a nie presję.
              </p>
            </div>
            </StaggerItem>
          </div>
        </Stagger>

        <Reveal className="flex flex-col gap-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:flex-row lg:items-center lg:justify-between lg:p-8">
          <p className="text-brand-navy font-medium text-lg">
            Sprawdź, jak możemy pomóc Twojemu dziecku osiągnąć lepsze wyniki z
            angielskiego.
          </p>
          <Reveal whileHover={{ y: -3, scale: 1.01 }} whileTap={{ scale: 0.99 }}>
            <Link href="#kontakt" className="button-primary">
              Umów rozmowę <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </Reveal>
        </Reveal>
      </div>
    </section>
  );
}
