import "./globals.css";
import ScrollToTopButton from "../Components/ScrollToTopButton";

export const metadata = {
  metadataBase: new URL("https://jeremyrivera.design"),
  title: {
    default: "Jeremy Rivera | Product Designer",
    template: "%s | Jeremy Rivera",
  },
  description:
    "Jeremy Rivera is a product designer who writes front-end code. Explore Homefinder, parcel locker kiosks, and how he orchestrates AI agents.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Jeremy Rivera | Product Designer",
    description:
      "Jeremy Rivera is a product designer who writes front-end code. Explore Homefinder, parcel locker kiosks, and how he orchestrates AI agents.",
    url: "/",
    siteName: "Jeremy Rivera | Product Designer",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jeremy Rivera | Product Designer",
    description:
      "Jeremy Rivera is a product designer who writes front-end code. Explore Homefinder, parcel locker kiosks, and how he orchestrates AI agents.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeScript = `
  try {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  } catch (error) {}
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <ScrollToTopButton />
      </body>
    </html>
  );
}
