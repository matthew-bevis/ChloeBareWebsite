'use client'

import { usePathname } from 'next/navigation';
import Header from './header';
import { YogaThemeToggle } from './theme-toggle';

export default function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isStoryPage = pathname === '/projects/tampa-heights';

  if (isStoryPage) {
    return <>{children}</>;
  }

  return (
    <>
      <Header/>
      <main style={{ flex: '1 0 auto', position: 'relative' }}>
        {children}
      </main>
      <YogaThemeToggle />
    </>
  );
}