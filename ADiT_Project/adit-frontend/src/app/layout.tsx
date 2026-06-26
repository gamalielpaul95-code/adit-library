import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import SplashScreen from "@/components/SplashScreen";

export const metadata: Metadata = {
  title: "ADiT — Adventist Digital Library Tanzania",
  description:
    "Maktaba ya kidigitali ya Kanisa la Waadventista Wasabato Tanzania — vitabu, masomo, makala na nyaraka kwa kila mwamini.",
  icons: { icon: "/images/adit-logo.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sw">
      <body className="antialiased">
        <AuthProvider>
          <SplashScreen />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
