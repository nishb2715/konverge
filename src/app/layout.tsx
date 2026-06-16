import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import "./layout.css";
import Sidebar from "@/components/Sidebar";
import ParticleBackground from "@/components/ParticleBackground";
import { AuthProvider } from "@/context/AuthContext";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KonVerge Jobs | Find Opportunities",
  description: "A premium job board for students and recruiters.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable}`}>
        {/* Global particle background — renders behind everything */}
        <ParticleBackground />

        <AuthProvider>
          <div className="appLayout" style={{ position: "relative", zIndex: 1 }}>
            <Sidebar />
            <main className="mainContent">
              {children}
            </main>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
