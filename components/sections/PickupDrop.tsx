"use client";

import { useEffect, useRef, useState } from "react";

/* ─── Inline SVGs ─────────────────────────────────────────────────────────── */

function HotelIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="pickup__place-icon"
    >
      <rect x="6" y="20" width="36" height="24" rx="2" stroke="currentColor" strokeWidth="2.5" fill="currentColor" fillOpacity="0.07" />
      <path d="M2 20 L24 4 L46 20" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="10" y="30" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="2" />
      <rect x="30" y="30" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="2" />
      <rect x="19" y="32" width="10" height="12" rx="1" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function BusIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="pickup__place-icon"
    >
      <rect x="6" y="8" width="36" height="28" rx="4" stroke="currentColor" strokeWidth="2.5" fill="currentColor" fillOpacity="0.07" />
      <path d="M6 18h36" stroke="currentColor" strokeWidth="2" />
      <rect x="11" y="11" width="10" height="7" rx="1.5" fill="currentColor" opacity="0.4" />
      <rect x="27" y="11" width="10" height="7" rx="1.5" fill="currentColor" opacity="0.4" />
      <circle cx="14" cy="40" r="4" stroke="currentColor" strokeWidth="2.5" fill="currentColor" fillOpacity="0.1" />
      <circle cx="34" cy="40" r="4" stroke="currentColor" strokeWidth="2.5" fill="currentColor" fillOpacity="0.1" />
      <path d="M6 36h36" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
    </svg>
  );
}

function CarSvg() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 96 44"
      fill="none"
      aria-hidden="true"
      className="pickup__car"
    >
      {/* body */}
      <rect x="6" y="22" width="84" height="16" rx="5" fill="currentColor" fillOpacity="0.12" />
      <rect x="6" y="22" width="84" height="16" rx="5" stroke="currentColor" strokeWidth="2" />
      {/* roof */}
      <path
        d="M16 22 L28 10 H68 L80 22"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.08"
      />
      {/* windows */}
      <path d="M30 22 L36 13 H60 L67 22Z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.2" />
      {/* headlight + taillight */}
      <rect x="82" y="26" width="6" height="4" rx="2" fill="currentColor" opacity="0.5" />
      <rect x="8" y="26" width="5" height="4" rx="2" fill="currentColor" opacity="0.3" />
      {/* wheels */}
      <circle cx="24" cy="38" r="6" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
      <circle cx="24" cy="38" r="2.5" fill="currentColor" opacity="0.45" />
      <circle cx="72" cy="38" r="6" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
      <circle cx="72" cy="38" r="2.5" fill="currentColor" opacity="0.45" />
    </svg>
  );
}

/* ─── Component ───────────────────────────────────────────────────────────── */

export function PickupDrop() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`section pickup${visible ? " pickup--visible" : ""}`}
      id="pickup"
      aria-label="Free Pickup and Drop Service"
    >
      <div className="shell">
        {/* Section label — matches Parking (07), so this is 08 */}
        <div className="section-head section-head--center">
          <div className="section-label">
            <span>08</span>
            <span>Guest Convenience</span>
          </div>

          {/* Headline */}
          <h2 className="h2 section-head__title" data-reveal-lines>
            <span className="line-mask">
              <span>Free Pickup</span>
            </span>
            <span className="line-mask">
              <span>
                &amp; <em>Drop Service</em>
              </span>
            </span>
          </h2>

          <div className="section-head__aside" data-reveal>
            <p>
              Arrive without a worry. We offer complimentary transfers between
              Hotel Kanaar Corbett and Peerumadara Bus Stand — up to 5&nbsp;km,
              at no extra charge.
            </p>
          </div>
        </div>

        {/* Route visual */}
        <div className="pickup__route" data-reveal>

          {/* Node: Hotel */}
          <div className="pickup__node">
            <div className="pickup__node-icon">
              <HotelIcon />
            </div>
            <span className="pickup__node-name">Hotel Kanaar</span>
            <span className="pickup__node-sub">Corbett</span>
          </div>

          {/* Track */}
          <div className="pickup__track" aria-hidden="true">
            <div className="pickup__track-line" />
            <div className="pickup__track-car">
              <CarSvg />
            </div>
            <div className="pickup__track-pill">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" width="10" height="10" aria-hidden="true">
                <path fillRule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 15.142 17 12.566 17 9A7 7 0 103 9c0 3.566 1.698 6.142 3.354 7.584a13.731 13.731 0 002.274 1.765 11.842 11.842 0 00.757.433 5.741 5.741 0 00.281.14l.018.008.006.003zM10 11.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" clipRule="evenodd" />
              </svg>
              Up to 5 km
            </div>
          </div>

          {/* Node: Bus Stand */}
          <div className="pickup__node">
            <div className="pickup__node-icon">
              <BusIcon />
            </div>
            <span className="pickup__node-name">Peerumadara</span>
            <span className="pickup__node-sub">Bus Stand</span>
          </div>

        </div>

        {/* Bottom info row */}
        <div className="pickup__footer" data-reveal>
          <div className="pickup__tag">
            <span className="pickup__tag-dot" />
            Complimentary for all hotel guests
          </div>
          <div className="pickup__tag">
            <span className="pickup__tag-dot" />
            Available on request at reception
          </div>
          <p className="pickup__terms">* Terms apply</p>
        </div>

      </div>
    </section>
  );
}
