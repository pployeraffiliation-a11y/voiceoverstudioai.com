'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { getLangFromPathname } from '@/lib/site';

export function LangHtmlUpdater() {
  const pathname = usePathname() ?? '/';

  useEffect(() => {
    const route = pathname.replace(/\/+$/, '');

    const updateLanguage = () => {
      const alternate = Array.from(document.head.getElementsByTagName('link')).find((link) => {
        if (link.rel !== 'alternate' || !link.hreflang || link.hreflang.toLowerCase() === 'x-default') {
          return false;
        }
        try {
          return new URL(link.href).pathname.replace(/\/+$/, '') === route;
        } catch {
          return false;
        }
      });
      document.documentElement.lang = alternate?.hreflang ?? getLangFromPathname(pathname);
    };

    // Next can update the head after a client-side navigation has committed.
    const observer = new MutationObserver(updateLanguage);
    observer.observe(document.head, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['href', 'hreflang', 'rel'],
    });
    updateLanguage();
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
