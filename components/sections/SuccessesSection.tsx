import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";

export function SuccessesSection() {
    const successesByYear = [
        {
            year: 2026,
            laureates: ["Lena Tońska"],
            finalists: ["Janusz Gradkowski", "Martyna Szymańska"],
        },
        {
            year: 2025,
            laureates: [],
            finalists: [],
            regional: ["Liliana Armo", "Szymon Zych", "Xawery Sokołowski"],
        },
        {
            year: 2024,
            laureates: ["Olga Lemańska"],
            finalists: [],
        },
        {
            year: 2020,
            laureates: ["Majka Dzięgielewska"],
            finalists: [],
        },
        {
            year: 2016,
            laureates: [
                "Julka Witkowska",
                "Kacper Łempicki",
                "Piotr Plona",
                "Kacper Filipkowski",
                "Kuba Adamczuk",
                "Kuba Gutowski",
            ],
            finalists: ["Paweł Plona"],
        },
    ];

    return (
        <section id="sukcesy" className="page-section bg-white">
            <div className="page-container">
                <Reveal className="section-heading">
                    <p className="text-brand-red font-semibold text-sm mb-3">
                        Osiągnięcia uczniów
                    </p>
                    <h2 className="section-title mb-4">
                        Sukcesy, z których jesteśmy dumni
                    </h2>
                    <p className="section-copy">
                        Nasi uczniowie regularnie pokazują, że systematyczna praca przynosi wyniki w konkursach przedmiotowych i na międzynarodowych certyfikatach.
                    </p>
                </Reveal>

                <Stagger className="mx-auto mb-12 grid max-w-4xl gap-6 md:grid-cols-2">
                    <StaggerItem whileHover={{ y: -4 }}>
                    <div className="flex flex-col justify-center rounded-2xl border border-brand-navy bg-brand-navy p-8 text-center shadow-sm">
                        <div className="text-brand-red text-3xl mb-3">
                            <i className="fa-solid fa-graduation-cap"></i>
                        </div>
                        <p className="text-xl font-bold text-white">Akredytacja</p>
                        <p className="text-sm font-medium text-white/80 mt-1">British Council</p>
                        <p className="text-xs text-white/70 mt-1">Przygotowanie do FCE (B2) i CAE (C1)</p>
                    </div>
                    </StaggerItem>

                    <StaggerItem whileHover={{ y: -4 }}>
                    <div className="flex flex-col justify-center rounded-2xl border border-yellow-100 bg-linear-to-br from-yellow-50 to-amber-50 p-8 text-center shadow-sm">
                        <div className="text-yellow-600 text-3xl mb-3">
                            <i className="fa-solid fa-medal"></i>
                        </div>
                        <p className="text-xl font-bold text-brand-navy">7 lat z rzędu</p>
                        <p className="text-sm font-medium text-gray-700 mt-1">Złote Orły Edukacji</p>
                        <p className="text-xs text-gray-500 mt-1">Laureat od 2020 do 2026 roku</p>
                    </div>
                    </StaggerItem>
                </Stagger>

                <Reveal className="relative mb-16 overflow-hidden rounded-3xl bg-brand-navy p-8 text-white shadow-xl ring-1 ring-white/10 md:p-10">
                    <div className="absolute top-0 right-0 p-8 opacity-10 text-9xl">
                        <i className="fa-solid fa-award"></i>
                    </div>
                    <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start">
                        <div className="w-16 h-16 bg-brand-red/20 text-brand-red rounded-2xl flex items-center justify-center text-3xl shrink-0">
                            <i className="fa-solid fa-star"></i>
                        </div>
                        <div>
                            <p className="text-brand-red font-bold text-sm mb-2">Gwarancja jakości</p>
                            <h3 className="text-2xl font-serif font-bold text-white mb-4 text-balance">Metoda, która przynosi efekty każdego roku</h3>
                            <p className="text-white/80 leading-relaxed text-lg max-w-3xl text-pretty">
                                Nasi uczniowie osiągają wysokie wyniki w szkole oraz w Wojewódzkim Konkursie Języka Angielskiego. To powtarzalny efekt pracy z językiem, który ma procentować na lekcjach, egzaminach i w codziennej rozmowie.
                            </p>
                        </div>
                    </div>
                </Reveal>

                <div className="max-w-4xl mx-auto">
                    <Reveal className="mb-10 text-center">
                        <h3 className="text-2xl font-serif font-bold text-brand-navy mb-2">
                            Historia naszych osiągnięć
                        </h3>
                        <p className="text-gray-700 text-lg">
                            Sukcesy naszych uczniów w Wojewódzkim Konkursie Języka Angielskiego
                        </p>
                    </Reveal>

                    <Stagger className="relative ml-4 space-y-12 border-l-2 border-gray-200 pb-8 md:ml-8" stagger={0.16}>
                        {successesByYear.map((item) => (
                            <StaggerItem key={item.year} className="relative pl-8 md:pl-12">
                                <div className="absolute -left-2.75 top-1.5 w-5 h-5 bg-white border-4 border-brand-red rounded-full shadow-sm"></div>

                                <h4 className="text-2xl font-bold text-brand-navy mb-6">{item.year}</h4>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    {item.laureates && item.laureates.length > 0 && (
                                        <Reveal className="rounded-xl border border-gray-100 bg-brand-light p-4" whileHover={{ y: -3 }}>
                                            <div className="flex items-center gap-2 mb-2">
                                                <i className="fa-solid fa-trophy text-yellow-500"></i>
                                                <span className="font-bold text-brand-navy">Laureaci</span>
                                            </div>
                                            <p className="text-sm text-gray-700 leading-relaxed">
                                                {item.laureates.join(", ")}
                                            </p>
                                        </Reveal>
                                    )}

                                    {item.finalists && item.finalists.length > 0 && (
                                        <Reveal className="rounded-xl border border-gray-100 bg-gray-50 p-4" whileHover={{ y: -3 }}>
                                            <div className="flex items-center gap-2 mb-2">
                                                <i className="fa-solid fa-medal text-gray-400"></i>
                                                <span className="font-bold text-brand-navy">Finaliści</span>
                                            </div>
                                            <p className="text-sm text-gray-700 leading-relaxed">
                                                {item.finalists.join(", ")}
                                            </p>
                                        </Reveal>
                                    )}

                                    {item.regional && item.regional.length > 0 && (
                                        <Reveal className="rounded-xl border border-gray-100 bg-gray-50 p-4" whileHover={{ y: -3 }}>
                                            <div className="flex items-center gap-2 mb-2">
                                                <i className="fa-solid fa-star text-brand-red"></i>
                                                <span className="font-bold text-brand-navy">Awans do etapu rejonowego</span>
                                            </div>
                                            <p className="text-sm text-gray-700 leading-relaxed">
                                                {item.regional.join(", ")}
                                            </p>
                                        </Reveal>
                                    )}
                                </div>
                            </StaggerItem>
                        ))}
                    </Stagger>
                </div>
            </div>
        </section>
    );
}
