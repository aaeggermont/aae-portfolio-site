// app/layout.tsx
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { AppProviders } from "./providers";
import "../styles/globals.scss";
import { PAGE_CANVAS } from "@/lib/theme/pageCanvas";
import { Cormorant_Garamond, IBM_Plex_Sans, Inter, Maven_Pro, Poppins, Montserrat, Figtree, Sora } from "next/font/google";
import localFont from "next/font/local";
import Header from '@/components/Header';
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ConditionalFooter } from '@/components/ConditionalFooter';
import { Aos } from '@/aos';


// Primary UI font
const poppins = localFont({
  src: [
    { path: "./fonts/Poppins-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/Poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Poppins-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Poppins-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

// Headings / Hero sections
const montserrat = localFont({
  src: [
    { path: "./fonts/Montserrat-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Montserrat-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Montserrat-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Montserrat-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/Montserrat-800.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-montserrat",
  display: "swap",
  preload: false,
});

/* IBM Plex Sans — Finding Nemo case study titles & subtitles. */
const ibmPlexSans = localFont({
  src: [
    { path: "./fonts/IbmPlexSans-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/IbmPlexSans-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/IbmPlexSans-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/IbmPlexSans-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-ibm-plex-sans",
  display: "swap",
  preload: false,
});

/* Inter — Automatic Seater operational persona cards; Spotify Music Groups Session body. */
const inter = localFont({
  src: [
    { path: "./fonts/Inter-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Inter-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Inter-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Inter-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

/* Sora — Spotify Music Groups Session headings. */
const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

/* Cormorant Garamond — Where Is Petunia literary type. */
const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

/* Maven Pro — DCL Revenue Management project header. */
const mavenPro = localFont({
  src: [
    { path: "./fonts/MavenPro-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/MavenPro-800.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-maven-pro",
  display: "swap",
  preload: false,
});

// Body text / fine UI / microcopy
const figtree = localFont({
  src: [
    { path: "./fonts/Figtree-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/Figtree-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Figtree-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Figtree-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Figtree-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-figtree",
  display: "swap",
  preload: false,
});

/* Satoshi — static cuts from `Fonts/WEB/fonts` (same as your design package), not Variable. */
const satoshi = localFont({
  src: [
    { path: "./fonts/Satoshi-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/Satoshi-LightItalic.woff2", weight: "300", style: "italic" },
    { path: "./fonts/Satoshi-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Satoshi-Italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/Satoshi-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Satoshi-MediumItalic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/Satoshi-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/Satoshi-BoldItalic.woff2", weight: "700", style: "italic" },
    { path: "./fonts/Satoshi-Black.woff2", weight: "900", style: "normal" },
    { path: "./fonts/Satoshi-BlackItalic.woff2", weight: "900", style: "italic" },
  ],
  variable: "--font-satoshi",
  display: "swap",
  preload: false,
});

/* Source Sans 3 — static TTFs from `Source_Sans_3/static` in your Dropbox bundle.
   Use `var(--font-source-sans-3)` in CSS. */
const sourceSans3 = localFont({
  src: [
    { path: "./fonts/SourceSans3-ExtraLight.ttf", weight: "200", style: "normal" },
    { path: "./fonts/SourceSans3-ExtraLightItalic.ttf", weight: "200", style: "italic" },
    { path: "./fonts/SourceSans3-Light.ttf", weight: "300", style: "normal" },
    { path: "./fonts/SourceSans3-LightItalic.ttf", weight: "300", style: "italic" },
    { path: "./fonts/SourceSans3-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/SourceSans3-Italic.ttf", weight: "400", style: "italic" },
    { path: "./fonts/SourceSans3-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/SourceSans3-MediumItalic.ttf", weight: "500", style: "italic" },
    { path: "./fonts/SourceSans3-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/SourceSans3-SemiBoldItalic.ttf", weight: "600", style: "italic" },
    { path: "./fonts/SourceSans3-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/SourceSans3-BoldItalic.ttf", weight: "700", style: "italic" },
    { path: "./fonts/SourceSans3-ExtraBold.ttf", weight: "800", style: "normal" },
    { path: "./fonts/SourceSans3-ExtraBoldItalic.ttf", weight: "800", style: "italic" },
    { path: "./fonts/SourceSans3-Black.ttf", weight: "900", style: "normal" },
    { path: "./fonts/SourceSans3-BlackItalic.ttf", weight: "900", style: "italic" },
  ],
  variable: "--font-source-sans-3",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Antonio Eggermont – Portfolio",
  description: "Full-stack UX Engineer & AI/ML Specialist",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${montserrat.variable} ${figtree.variable} ${satoshi.variable} ${sourceSans3.variable} ${ibmPlexSans.variable} ${inter.variable} ${sora.variable} ${cormorantGaramond.variable} ${mavenPro.variable}`}
      style={{ ["--page-canvas" as string]: PAGE_CANVAS }}
    >
      <Aos/>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){if(location.pathname!=="/")return;if("scrollRestoration"in history)history.scrollRestoration="manual";var hash=location.hash.slice(1);if(hash==="hero"||hash==="about"||hash==="work"||hash==="contact")history.replaceState(history.state,"",location.pathname+location.search);window.scrollTo({top:0,left:0,behavior:"instant"});})();`,
          }}
        />
        <AppRouterCacheProvider options={{ key: "mui" }}>
          <AppProviders>
            <div className="app-shell">
              <Header />
              <div className="app-shell-main">{children}</div>
              <ConditionalFooter />
            </div>
          </AppProviders>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
