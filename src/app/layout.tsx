import type { Metadata } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import { PrefsProvider } from "@/components/Prefs";
import { AudiencePrompt } from "@/components/AudienceChooser";

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter" });
const display = Inter_Tight({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-display" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: { default: "zypl.ai — AI decisioning built on synthetic data", template: "%s · zypl.ai" },
  description:
    "zypl.ai builds AI decisioning infrastructure for banks, lenders and governments — powered by synthetic data engines zGAN and zEDGE, the no-code Lucid platform and zypl.admin.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('zypl-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`,
          }}
        />
      </head>
      <body className={`${inter.variable} ${display.variable} ${mono.variable}`}>
        <PrefsProvider>
          <MotionProvider>
            <Header />
            <main>{children}</main>
            <Footer />
            <AudiencePrompt />
          </MotionProvider>
        </PrefsProvider>
      </body>
    </html>
  );
}
