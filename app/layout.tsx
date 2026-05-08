import type { Metadata } from "next";
import "./globals.css";
import Footer from "./_components/footer";
import { YogaThemeProvider } from "./_components/theme-provider";
import ConditionalLayout from "./_components/conditional-layout";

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
          <ConditionalLayout>
            {children}
          </ConditionalLayout>
          <Footer/>
        </YogaThemeProvider>
      </body>
    </html>
  );
}