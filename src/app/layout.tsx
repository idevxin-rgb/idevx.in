import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { BRAND_CONFIG } from "@/config/brand";
import { Providers } from "@/components/Providers";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND_CONFIG.websiteUrl),
  title: {
    default: "iDevX — Build. Innovate. Transform. | Digital Agency",
    template: "%s | iDevX",
  },
  description:
    "From intelligent web applications to custom AI-powered solutions, iDevX transforms ambitious ideas into powerful digital products.",
  keywords: [
    "iDevX",
    "digital agency",
    "full-stack development",
    "AI solutions",
    "Next.js",
    "web applications",
  ],
  openGraph: {
    title: "iDevX — Build. Innovate. Transform.",
    description:
      "Premium digital agency crafting full-stack web applications and AI-powered digital products.",
    url: BRAND_CONFIG.websiteUrl,
    siteName: BRAND_CONFIG.name,
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jakarta.variable} ${jetbrains.variable} dark`}
    >
      <body className="min-h-screen flex flex-col bg-[#080808] text-white antialiased selection:bg-[#FF5A00]/30">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
