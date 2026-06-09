import type { Review } from "@/types/reviews";

const PLACE_ID = process.env.GOOGLE_PLACE_ID;

type GoogleReview = {
  name?: string;
  rating?: number;
  originalText?: { text?: string };
  text?: { text?: string };
  authorAttribution?: { displayName?: string; photoUri?: string };
};

const FALLBACK_REVIEWS: Review[] = [
  {
    id: "janusz-gradkowski",
    authorName: "Janusz Gradkowski",
    authorPhotoUrl: "",
    rating: 5,
    text: "Super!!! Polecam. Jestem uczniem i po dwóch latach nauki nauczyłem się więcej niż przez 6 lat nauki w podstawówce.",
  },
  {
    id: "wiktoria-sokolowska",
    authorName: "Wiktoria Sokołowska",
    authorPhotoUrl: "",
    rating: 5,
    text: "Świetna szkoła językowa, z wykwalifikowanymi nauczycielami, którzy lubią swoją pracę i zarażają chęcią do nauki języka angielskiego. Świetne przygotowanie do egzaminu ósmoklasisty, matury i egzaminów językowych. Jako uczeń tej szkoły bardzo polecam, lepiej nie można trafić",
  },
  {
    id: "filip-jankowski",
    authorName: "Filip Jankowski",
    authorPhotoUrl: "",
    rating: 5,
    text: "Z czystym sumieniem mogę polecić Filips School! Pan Paweł tworzy profesjonalną, a jednocześnie bardzo przyjazną atmosferę do nauki. Zajęcia są prowadzone w ciekawy sposób, co sprawia, że nauka języka to przyjemność, a nie obowiązek. Widoczne postępy gwarantowane!",
  },
];

export async function fetchFiveStarReviews(): Promise<Review[]> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;

  if (!apiKey || !PLACE_ID) {
    return FALLBACK_REVIEWS;
  }

  const fields = [
    "reviews.name",
    "reviews.rating",
    "reviews.originalText",
    "reviews.text",
    "reviews.authorAttribution",
  ].join(",");

  const url = `https://places.googleapis.com/v1/places/${PLACE_ID}?fields=${fields}&languageCode=pl&regionCode=PL&key=${apiKey}`;

  const res = await fetch(url, {
    next: { revalidate: 86400 },
    headers: { "X-Goog-Api-Key": apiKey },
  });

  if (res.status === 400 || res.status === 404 || !res.ok) {
    return FALLBACK_REVIEWS;
  }

  const data = (await res.json()) as { reviews?: GoogleReview[] };
  const allReviews = data.reviews ?? [];

  const mapped = allReviews
    .filter((r) => r.rating === 5)
    .map((r) => ({
      id: r.name ?? crypto.randomUUID(),
      authorName: r.authorAttribution?.displayName ?? "Anonim",
      authorPhotoUrl: r.authorAttribution?.photoUri ?? "",
      rating: r.rating ?? 5,
      text: r.originalText?.text ?? r.text?.text ?? "",
    }))
    .filter((r) => r.text.trim().length > 0);

  return mapped.length ? mapped : FALLBACK_REVIEWS;
}
