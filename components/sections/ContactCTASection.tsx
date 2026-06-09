import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";

export function ContactCTASection() {
    return (
        <section className="page-section relative bg-brand-sand">
            <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
                <Reveal className="relative overflow-hidden rounded-3xl bg-brand-navy p-10 text-center shadow-2xl ring-1 ring-white/10 md:p-14">
                    <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                        <div className="absolute top-0 left-0 w-full h-full pattern-bg opacity-10"></div>
                        <div className="absolute -top-12 -right-12 text-white/5 text-9xl">
                            <i className="fa-solid fa-comments"></i>
                        </div>
                    </div>

                    <Stagger className="relative z-10" stagger={0.12}>
                        <StaggerItem>
                            <p className="mb-4 text-sm font-bold text-brand-red">
                                Bądźmy w kontakcie
                            </p>
                        </StaggerItem>
                        <StaggerItem>
                            <h2 className="mb-6 text-3xl font-serif font-bold leading-tight text-white text-balance md:text-4xl lg:text-5xl">
                                Chcesz zapisać dziecko, dopytać o szczegóły?
                            </h2>
                        </StaggerItem>
                        <StaggerItem>
                            <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-white/80 text-pretty">
                                Skontaktuj się z nami, aby sprawdzić dostępność miejsc w grupach lub poznać naszą ofertę bliżej. Na Facebooku pokazujemy życie szkoły, sukcesy uczniów i nasze wyjazdy.
                            </p>
                        </StaggerItem>

                        <Stagger className="flex flex-col items-center justify-center gap-5 sm:flex-row" delay={0.1}>
                            <StaggerItem whileHover={{ y: -4, scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                                <a 
                                    href="tel:698441461" 
                                    className="button-primary-on-dark group w-full text-lg shadow-lg shadow-brand-red/30 sm:w-auto"
                                >
                                    <i className="fa-solid fa-phone text-xl transition-transform group-hover:scale-110"></i>
                                    <span>Zadzwoń do nas</span>
                                </a>
                            </StaggerItem>
                            <StaggerItem whileHover={{ y: -4, scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                                <a 
                                    href="https://www.facebook.com/FilipsSchool/" 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="button-facebook group w-full text-lg shadow-lg shadow-brand-facebook/30 sm:w-auto"
                                >
                                    <i className="fa-brands fa-facebook-f text-xl transition-transform group-hover:scale-110"></i>
                                    <span>Obserwuj nas na Facebooku</span>
                                </a>
                            </StaggerItem>
                        </Stagger>
                    </Stagger>
                </Reveal>
            </div>
        </section>
    );
}
