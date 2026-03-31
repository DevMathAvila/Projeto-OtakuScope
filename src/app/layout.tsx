import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Noto_Sans_JP } from "next/font/google";
import "@/app/globals.css";
import { SpoilerProvider } from "@/components/layout/spoiler-provider";
import { SiteShell } from "@/components/layout/site-shell";

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-body"
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display"
});

export const metadata: Metadata = {
  title: "Otaku Scope",
  description:
    "Mapa interativo de animes para entender histórias densas, relações, poderes e eventos sem se perder.",
  icons: {
    icon: "/otakuscope.png",
    shortcut: "/otakuscope.png",
    apple: "/otakuscope.png"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${notoSansJp.variable} ${bebasNeue.variable} bg-mist text-ink`}>
        <SpoilerProvider>
          <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(255,122,47,0.16),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(255,107,0,0.14),_transparent_22%),linear-gradient(180deg,_#ffffff_0%,_#fffaf3_58%,_#fff1e3_100%)]">
            <div className="pointer-events-none fixed inset-0 bg-asanoha pattern-asanoha opacity-30" />
            <SiteShell>{children}</SiteShell>
          </div>
        </SpoilerProvider>
      </body>
    </html>
  );
}
