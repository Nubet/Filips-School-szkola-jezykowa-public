import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Filip's School - Szkoła Języka Angielskiego w Łomży",
  description: "Akredytowany ośrodek przygotowujący do egzaminów Cambridge (FCE, CAE). Małe grupy, indywidualne podejście i niezapomniane praktyki językowe w sercu Londynu.",
    authors: [{ name: "Norbert Fila", url: "https://norbertfila.com" }],
    openGraph: {
    title: "Filip's School - Angielski w Łomży",
    description: "Akredytowany ośrodek Cambridge. Praktyka języka w Londynie.",
    url: "https://filips-school.pl",
    siteName: "Filip's School",
    locale: "pl_PL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${inter.variable} ${playfair.variable} scroll-smooth`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body className="font-sans text-gray-800 antialiased selection:bg-brand-red selection:text-white">
        {children}
      </body>
    </html>
  );
}
