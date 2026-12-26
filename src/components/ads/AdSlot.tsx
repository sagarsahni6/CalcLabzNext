'use client';

/* ═══════════════════════════════════════════════════
   Calc Labz — AdSense manual ad unit (config-driven)

   Renders NOTHING unless BOTH are true:
   1. NEXT_PUBLIC_ADSENSE_SLOT is set to a real slot ID from the
      AdSense dashboard (empty default = no manual units, no empty
      ad spaces, no invented slot IDs), and
   2. the user has accepted cookie consent (the AdSense script is
      only loaded after accept — see ConsentBanner).
   ═══════════════════════════════════════════════════ */

import { useEffect, useRef, useState } from 'react';
import { clientEnv } from '@/lib/env';
import { CONSENT_EVENT } from '@/components/layout/ConsentBanner';

interface AdSlotProps {
  zone: 'header' | 'results' | 'sidebar' | 'footer' | 'blog-mid';
  id?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

export default function AdSlot({ zone, id }: AdSlotProps) {
  const slot = clientEnv.ADSENSE_SLOT;
  const [consented, setConsented] = useState(false);
  const pushed = useRef(false);

  useEffect(() => {
    const check = () => {
      try {
        setConsented(localStorage.getItem('calclabz_consent') === 'accepted');
      } catch {
        setConsented(false);
      }
    };
    check();
    window.addEventListener(CONSENT_EVENT, check);
    return () => window.removeEventListener(CONSENT_EVENT, check);
  }, []);

  useEffect(() => {
    if (!slot || !consented || pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      /* AdSense script not ready — unit stays empty, page unaffected */
    }
  }, [slot, consented]);

  if (!slot || !consented) return null;

  return (
    <div
      className={`ad-slot ad-slot-${zone}`}
      data-ad-zone={zone}
      id={id || `ad-${zone}`}
      role="complementary"
      aria-label="Advertisement"
    >
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={clientEnv.ADSENSE_ID}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
