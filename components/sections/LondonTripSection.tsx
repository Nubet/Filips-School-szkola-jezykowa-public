import Image from "next/image";
import Link from "next/link";

export function LondonTripSection() {
  return (
    <section
      id="londyn"
      className="page-section clip-diagonal relative bg-brand-navy text-white"
    >
      <div className="page-container relative z-10 pb-12">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6 text-balance">
              Praktyka w sercu <span className="text-brand-red">Londynu</span>
            </h2>
            <p className="text-white/80 text-lg mb-6 leading-relaxed text-pretty">
              To nie jest zwykła wycieczka. To edukacyjny wyjazd, w którym uczniowie
              codziennie używają angielskiego w realnych sytuacjach: w mieście,
              muzeach, komunikacji i podczas wspólnych zadań.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-check text-brand-red mt-1"></i>
                <span className="text-white/80">
                  Uczniowie działają w małych drużynach i realizują zadania w lekkiej
                  formule rywalizacji, co naturalnie motywuje do mówienia.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-check text-brand-red mt-1"></i>
                <span className="text-white/80">
                  Angielski staje się praktyczną umiejętnością, a nie tylko materiałem
                  do testu.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-check text-brand-red mt-1"></i>
                <span className="text-white/80">
                  Po powrocie rodzice widzą efekty: większą pewność siebie,
                  samodzielność i swobodę komunikacji.
                </span>
              </li>
            </ul>
            <div className="bg-white/10 p-6 rounded-xl border border-white/20">
              <p className="italic text-white/85">
                &quot;To wyjazd, po którym naprawdę widać postęp, a dzieci
                wspominają jako jedną z najlepszych przygód.&quot;
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-8">
              <div className="relative rounded-2xl h-48 w-full overflow-hidden shadow-lg">
                <Image
                  src="/londyn2026/miasto/709507826_1630708652073102_123938196534797205_n.jpg"
                  alt="Big Ben podczas wyjazdu językowego Filip's School"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative rounded-2xl h-64 w-full overflow-hidden shadow-lg">
                <Image
                  src="/londyn2026/miasto/709760330_1630190635458237_8639079019565693502_n.jpg"
                  alt="Tower Bridge odwiedzany przez uczniów Filip's School"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="space-y-4">
              <div className="relative rounded-2xl h-64 w-full overflow-hidden shadow-lg">
                <Image
                  src="/londyn2026/grupowe/709700458_1630708325406468_7571675826298053368_n.jpg"
                  alt="Uczniowie Filip's School na ulicach Londynu"
                  fill
                  className="object-cover"
                />
              </div>
              <Link
                href="#kontakt"
                className="flex h-48 items-center justify-center rounded-2xl bg-brand-red p-6 text-center shadow-lg transition-colors hover:bg-brand-red-dark focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
              >
                <h3 className="font-serif text-2xl font-bold text-balance">
                  Zapisy na edycję 2027 już trwają!
                </h3>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
