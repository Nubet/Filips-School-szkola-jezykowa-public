export function ContactCTASection() {
    return (
        <section className="page-section relative bg-brand-sand">
            <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
                <div className="bg-brand-navy rounded-3xl p-10 md:p-14 text-center shadow-2xl relative overflow-hidden ring-1 ring-white/10">
                    <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                        <div className="absolute top-0 left-0 w-full h-full pattern-bg opacity-10"></div>
                        <div className="absolute -top-12 -right-12 text-white/5 text-9xl">
                            <i className="fa-solid fa-comments"></i>
                        </div>
                    </div>

                    <div className="relative z-10">
                        <p className="text-brand-red font-bold text-sm mb-4">
                            Bądźmy w kontakcie
                        </p>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-6 leading-tight text-balance">
                            Chcesz zapisać dziecko, dopytać o szczegóły?
                        </h2>
                        <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto leading-relaxed text-pretty">
                            Skontaktuj się z nami, aby sprawdzić dostępność miejsc w grupach lub poznać naszą ofertę bliżej. Na Facebooku pokazujemy życie szkoły, sukcesy uczniów i nasze wyjazdy.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                            <a 
                                href="tel:698441461" 
                                className="button-primary-on-dark group w-full text-lg shadow-lg shadow-brand-red/30 sm:w-auto"
                            >
                                <i className="fa-solid fa-phone text-xl group-hover:scale-110 transition-transform"></i>
                                <span>Zadzwoń do nas</span>
                            </a>
                            <a 
                                href="https://www.facebook.com/FilipsSchool/" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="button-facebook group w-full text-lg shadow-lg shadow-brand-facebook/30 sm:w-auto"
                            >
                                <i className="fa-brands fa-facebook-f text-xl group-hover:scale-110 transition-transform"></i>
                                <span>Obserwuj nas na Facebooku</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
