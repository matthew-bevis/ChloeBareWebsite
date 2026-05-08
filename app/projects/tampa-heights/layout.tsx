import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tampa Heights Research • Chloe Bare",
}

export default function TampaHeightsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main style={{ 
      minHeight: '100vh', 
      position: 'relative',
      margin: 0,
      padding: 0 
    }}>
      {children}
    </main>
  );
}