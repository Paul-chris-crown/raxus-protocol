import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "@/styles/globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "RAXUS Protocol | African Real Estate Tokenization",
    template: "%s | RAXUS Protocol",
  },
  description:
    "The on-chain access layer for African real estate. Tokenized, transparent, built for the diaspora.",
  keywords: [
    "RAXUS",
    "real estate tokenization",
    "African real estate",
    "blockchain",
    "diaspora investment",
    "Solana",
  ],
  openGraph: {
    title: "RAXUS Protocol",
    description:
      "Democratizing access to African real estate through blockchain-powered tokenization.",
    url: "https://www.raxusprotocol.xyz",
    siteName: "RAXUS Protocol",
    type: "website",
  },
};

const themeScript = `(function(){try{var t=localStorage.getItem('raxus-theme');if(t==='light'||t==='dark'){document.documentElement.classList.add(t);document.documentElement.style.colorScheme=t}else{document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark'}}catch(e){document.documentElement.classList.add('dark')}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} dark`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider>
          <SmoothScrollProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
