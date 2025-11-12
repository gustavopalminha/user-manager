import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/page/footer";
import Header from "@/components/page/header";
import { SessionProvider } from "@/components/context/SessionContext";
import { get as getSession } from "@/lib/session";
import { get as getTheme } from "@/components/actions/theme.actions";
import { ThemeProvider } from "@/components/context/ThemeContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Back-Office: User Manager",
  description: "Generated with the Next.js",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getSession();
  const theme = await getTheme() ?? 'ligth';
  return (
    <html lang="en" className={theme}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen bg-background text-foreground`}
      >
        <SessionProvider currentSession={session}>
          <ThemeProvider currentTheme={theme}>
            <Header className="flex-shrink-0" />
          </ThemeProvider>

          <main className="flex-1 flex items-center justify-center">
            <div className="text-center">{children}</div>
          </main>

          <Footer className="flex-shrink-0" />
        </SessionProvider>
      </body>
    </html>
  );
}
