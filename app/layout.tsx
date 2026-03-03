import type { Metadata } from "next";
import "./globals.css";
import Header from "./_components/header";
import Footer from "./_components/footer";
import { YogaThemeProvider } from "./_components/theme-provider";
import { YogaThemeToggle } from "./_components/theme-toggle";

export const metadata: Metadata = {
  title: "Chloe Bare • Social Services Professional",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body style={{
        margin: 0,
        padding: 0,
        minHeight: '100vh',
        width: '100vw',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <YogaThemeProvider>
          <Header/>
          <main style={{ flex: '1 0 auto', position: 'relative' }}>
            {children}
          </main>
          <Footer/>
          <YogaThemeToggle />
        </YogaThemeProvider>
      </body>
    </html>
  );
}