import { fetchFiveStarReviews } from "@/lib/services/google-reviews";
import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";

export async function TestimonialsSection() {
  const reviews = (await fetchFiveStarReviews()).slice(0, 3);

  return (
    <section id="opinie" className="page-section bg-brand-sand">
      <div className="page-container">
        <Reveal className="section-heading">
          <h2 className="section-title mb-4">
            Co zyskują nasi uczniowie?
          </h2>
          <p className="section-copy">
            Najpierw korzyść, potem dowód. Średnia 4.9/5.0 na podstawie 97 opinii
            w Google.
          </p>
        </Reveal>

        <Stagger className="grid gap-8 md:grid-cols-3" stagger={0.14}>
          {reviews.length ? (
            reviews.map((review, index) => (
              <StaggerItem
                key={review.id}
                className={`relative rounded-2xl bg-white p-8 shadow-sm ${index === 1 ? "ring-2 ring-brand-red/20 shadow-lg" : ""}`}
                whileHover={{ y: -6 }}
              >
                <i className="fa-solid fa-quote-right absolute top-6 right-8 text-4xl text-gray-100"></i>
                <div className="flex text-yellow-400 mb-4">
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                </div>
                <p className="text-gray-700 italic mb-6 text-pretty">&quot;{review.text}&quot;</p>
                <div className="flex items-center gap-3">
                  {review.authorPhotoUrl ? (
                    <Image
                      src={review.authorPhotoUrl}
                      alt={review.authorName}
                      width={40}
                      height={40}
                      unoptimized
                      className="h-10 w-10 rounded-full object-cover border border-gray-200"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="h-10 w-10 rounded-full bg-brand-navy/10 text-brand-navy flex items-center justify-center font-semibold border border-gray-200">
                      {review.authorName.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <div className="font-bold text-brand-navy">{review.authorName}</div>
                    <div className="text-xs text-gray-600">Opinia z Google, 5/5</div>
                  </div>
                </div>
              </StaggerItem>
            ))
          ) : (
            <Reveal className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-700 md:col-span-3">
              Opinie Google są chwilowo niedostępne.
            </Reveal>
          )}
        </Stagger>
      </div>
    </section>
  );
}
