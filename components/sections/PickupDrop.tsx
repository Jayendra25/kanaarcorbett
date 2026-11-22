"use client";

import { useEffect, useRef } from "react";

/**
 * PickupDrop — Free Pickup & Drop within 5 km
 *
 * A premium animated section placed between Parking and Voices.
 * Uses pure CSS animations + SVG — no additional dependencies.
 * Respects prefers-reduced-motion.
 */
export function PickupDrop() {
  const sectionRef = useRef<HTMLElement>(null);

  /* Intersection Observer — drives the data-visible entrance animations */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.setAttribute("data-visible", "true");
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="section pickup-drop"
      id="pickup-drop"
      ref={sectionRef}
      aria-labelledby="pickup-drop-heading"
    >
      <div className="shell">
        <div className="pickup-drop__inner">
          {/* ── Left: copy block ───────────────────────── */}
          <div className="pickup-drop__copy">
            <div className="pickup-drop__badge">
              <span className="pickup-drop__badge-text">Complimentary Service</span>
            </div>

            <h2
              className="pickup-drop__heading h2"
              id="pickup-drop-heading"
              data-reveal-lines
            >
              <span className="line-mask">
                <span>Free Pickup</span>
              </span>
              <span className="line-mask">
                <span>
                  &amp; <em>Drop.</em>
                </span>
              </span>
            </h2>

            <p className="pickup-drop__desc" data-reveal>
              Enjoy complimentary pickup and drop service for all our guests.
              Arrive and depart with ease — we take care of the journey so you
              can focus on the experience.
            </p>

            <div className="pickup-drop__radius" aria-label="Within 5 km radius">
              {/* Animated pulse rings */}
              <span className="pickup-drop__ring pickup-drop__ring--1" aria-hidden="true" />
              <span className="pickup-drop__ring pickup-drop__ring--2" aria-hidden="true" />
              <span className="pickup-drop__ring pickup-drop__ring--3" aria-hidden="true" />
              <span className="pickup-drop__radius-core" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </span>
              <div className="pickup-drop__radius-label">
                <strong>Within 5 KM</strong>
                <span>radius from the hotel</span>
              </div>
            </div>

            <a
              className="pickup-drop__cta btn btn--ghost"
              href={`https://wa.me/917417747918?text=${encodeURIComponent("Hello, I'd like to arrange the complimentary pickup/drop service.")}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Arrange pickup via WhatsApp"
            >
              Arrange your pickup
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
          </div>

          {/* ── Right: animated road scene ─────────────── */}
          <div className="pickup-drop__scene" aria-hidden="true">
            {/* Road */}
            <div className="pickup-drop__road">
              {/* Road surface */}
              <div className="pickup-drop__road-surface" />

              {/* Dashed centre line — animated */}
              <div className="pickup-drop__road-dashes">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span className="pickup-drop__dash" key={i} />
                ))}
              </div>

              {/* Animated car */}
              <div className="pickup-drop__car-wrap">
                <svg
                  className="pickup-drop__car"
                  viewBox="0 0 120 54"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  {/* Body shadow */}
                  <ellipse cx="60" cy="51" rx="46" ry="3" fill="rgba(36,33,29,0.14)" />

                  {/* Car body */}
                  <path
                    d="M10 36 C10 36 16 36 24 36 L32 20 C34 16 38 14 44 14 L76 14 C82 14 86 16 88 20 L96 36 C104 36 110 36 110 36 L112 42 C112 44 110 46 108 46 L12 46 C10 46 8 44 8 42 Z"
                    fill="var(--charcoal)"
                  />

                  {/* Roof / cabin */}
                  <path
                    d="M36 36 L44 18 C45.5 15 48 14 51 14 L69 14 C72 14 74.5 15 76 18 L84 36 Z"
                    fill="var(--charcoal-soft)"
                  />

                  {/* Windscreen */}
                  <path
                    d="M48 36 L54 20 C55 17.5 57 16 59 16 L65 16 C67 16 69 17.5 70 20 L76 36 Z"
                    fill="rgba(185,154,103,0.18)"
                    stroke="rgba(185,154,103,0.35)"
                    strokeWidth="0.8"
                  />

                  {/* Side windows */}
                  <path
                    d="M38 36 L44 20 L52 20 L48 36 Z"
                    fill="rgba(185,154,103,0.13)"
                    stroke="rgba(185,154,103,0.3)"
                    strokeWidth="0.8"
                  />
                  <path
                    d="M82 36 L76 20 L68 20 L72 36 Z"
                    fill="rgba(185,154,103,0.13)"
                    stroke="rgba(185,154,103,0.3)"
                    strokeWidth="0.8"
                  />

                  {/* Gold trim stripe */}
                  <path
                    d="M18 38 L102 38"
                    stroke="var(--gold)"
                    strokeWidth="1.4"
                    opacity="0.7"
                  />

                  {/* Front grill/bumper */}
                  <rect x="96" y="38" width="14" height="4" rx="1.5" fill="var(--charcoal-soft)" />
                  <rect x="100" y="39" width="6" height="2" rx="1" fill="var(--gold)" opacity="0.6" />

                  {/* Headlights */}
                  <ellipse cx="108" cy="38" rx="4" ry="2.5" fill="#fffae6" opacity="0.9" />
                  <ellipse cx="108" cy="38" rx="2" ry="1.4" fill="#fff" />

                  {/* Tail lights */}
                  <ellipse cx="12" cy="38" rx="4" ry="2.5" fill="#c94a2f" opacity="0.85" />
                  <ellipse cx="12" cy="38" rx="2" ry="1.4" fill="#e85c3a" />

                  {/* Wheels */}
                  <circle cx="30" cy="45" r="8" fill="#1a1714" />
                  <circle cx="30" cy="45" r="5.5" fill="#2e2b26" />
                  <circle cx="30" cy="45" r="3" fill="var(--gold)" opacity="0.9" />
                  <circle cx="30" cy="45" r="1.5" fill="var(--charcoal)" />

                  <circle cx="90" cy="45" r="8" fill="#1a1714" />
                  <circle cx="90" cy="45" r="5.5" fill="#2e2b26" />
                  <circle cx="90" cy="45" r="3" fill="var(--gold)" opacity="0.9" />
                  <circle cx="90" cy="45" r="1.5" fill="var(--charcoal)" />

                  {/* Wheel spokes — left */}
                  <line x1="30" y1="39.5" x2="30" y2="40.5" stroke="var(--charcoal)" strokeWidth="2.5" />
                  <line x1="30" y1="49.5" x2="30" y2="50.5" stroke="var(--charcoal)" strokeWidth="2.5" />
                  <line x1="24.5" y1="45" x2="25.5" y2="45" stroke="var(--charcoal)" strokeWidth="2.5" />
                  <line x1="34.5" y1="45" x2="35.5" y2="45" stroke="var(--charcoal)" strokeWidth="2.5" />

                  {/* Wheel spokes — right */}
                  <line x1="90" y1="39.5" x2="90" y2="40.5" stroke="var(--charcoal)" strokeWidth="2.5" />
                  <line x1="90" y1="49.5" x2="90" y2="50.5" stroke="var(--charcoal)" strokeWidth="2.5" />
                  <line x1="84.5" y1="45" x2="85.5" y2="45" stroke="var(--charcoal)" strokeWidth="2.5" />
                  <line x1="94.5" y1="45" x2="95.5" y2="45" stroke="var(--charcoal)" strokeWidth="2.5" />
                </svg>

                {/* Headlight beam */}
                <div className="pickup-drop__beam" />
              </div>

              {/* Scenery — trees */}
              <div className="pickup-drop__trees">
                <svg className="pickup-drop__tree pickup-drop__tree--1" viewBox="0 0 28 60" fill="none">
                  <rect x="12" y="40" width="4" height="20" fill="#6b6253" rx="1" />
                  <ellipse cx="14" cy="28" rx="13" ry="17" fill="#4a7c59" />
                  <ellipse cx="14" cy="20" rx="9" ry="13" fill="#5a9470" />
                </svg>
                <svg className="pickup-drop__tree pickup-drop__tree--2" viewBox="0 0 22 48" fill="none">
                  <rect x="9" y="32" width="4" height="16" fill="#6b6253" rx="1" />
                  <ellipse cx="11" cy="22" rx="10" ry="14" fill="#3d6b4a" />
                  <ellipse cx="11" cy="14" rx="7" ry="10" fill="#4e836a" />
                </svg>
                <svg className="pickup-drop__tree pickup-drop__tree--3" viewBox="0 0 32 68" fill="none">
                  <rect x="14" y="46" width="4" height="22" fill="#6b6253" rx="1" />
                  <ellipse cx="16" cy="32" rx="15" ry="20" fill="#4a7c59" />
                  <ellipse cx="16" cy="22" rx="11" ry="15" fill="#5a9470" />
                </svg>
              </div>

              {/* Distance marker */}
              <div className="pickup-drop__marker">
                <div className="pickup-drop__marker-post" />
                <div className="pickup-drop__marker-sign">5 KM</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
