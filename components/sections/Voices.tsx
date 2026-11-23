"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { COMBINED_TESTIMONIAL, type CollagePhoto } from "@/lib/content";
import { ArrowUpRight, Close } from "@/components/ui/Icons";

/* --------------------------------------------------------------------------
   Germany Flag SVG (Crisp tricolor: #000000, #DD0000, #FFCE00)
   -------------------------------------------------------------------------- */
function GermanyFlag({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 5 3"
      className={className}
      style={{
        width: "19px",
        height: "13px",
        borderRadius: "2px",
        overflow: "hidden",
        display: "inline-block",
        boxShadow: "0 0 0 1px rgba(0, 0, 0, 0.16)",
        flexShrink: 0,
      }}
      aria-label="Flag of Germany"
      role="img"
    >
      <rect width="5" height="1" y="0" fill="#000000" />
      <rect width="5" height="1" y="1" fill="#DD0000" />
      <rect width="5" height="1" y="2" fill="#FFCE00" />
    </svg>
  );
}

/* --------------------------------------------------------------------------
   Location Indicator Pin SVG
   -------------------------------------------------------------------------- */
function LocationPin() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ width: "13px", height: "13px", flexShrink: 0 }}
      aria-hidden="true"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

/* --------------------------------------------------------------------------
   Expand / Lightbox Icon SVG
   -------------------------------------------------------------------------- */
function ExpandIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ width: "14px", height: "14px" }}
      aria-hidden="true"
    >
      <polyline points="15 3 21 3 21 9" />
      <polyline points="9 21 3 21 3 15" />
      <line x1="21" y1="3" x2="14" y2="10" />
      <line x1="3" y1="21" x2="10" y2="14" />
    </svg>
  );
}

/* --------------------------------------------------------------------------
   Voices — Single Guest Testimonial with Dual Photo Collage
   -------------------------------------------------------------------------- */
export function Voices() {
  const [activePhoto, setActivePhoto] = useState<CollagePhoto | null>(null);

  // Keyboard navigation & modal scroll lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActivePhoto(null);
      }
    };
    if (activePhoto) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activePhoto]);

  return (
    <section
      className="section voices"
      id="testimonials"
      aria-labelledby="voices-title"
    >
      <div className="shell">
        {/* ── Section Header ────────────────────────────────────── */}
        <motion.div
          className="section-head section-head--center voices__header"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="section-label">
            <span>08</span>
            <span>Guest Voices</span>
          </div>

          <h2 className="h2 section-head__title" id="voices-title">
            <span className="line-mask">
              <span>Welcoming the World to</span>
            </span>
            <span className="line-mask">
              <span>
                Hotel Kanaar <em>Corbett.</em>
              </span>
            </span>
          </h2>

          <div className="section-head__aside">
            <p>
              Treasured moments and international friendships made at our doorstep.
              We were delighted to host Johannes &amp; Madeleine from Germany and
              share the serene warmth of Kumaoni hospitality.
            </p>
          </div>
        </motion.div>

        {/* ── Single Unified Testimonial Master Card ───────────────── */}
        <motion.article
          className="voices-showcase"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* ── Left / Top: Two-Photo Collage Layout ─────────────── */}
          <div className="voices-collage">
            <div className="voices-collage__grid">
              {COMBINED_TESTIMONIAL.photos.map((photo, index) => (
                <div
                  key={photo.src}
                  className={`voices-collage__frame voices-collage__frame--${index + 1}`}
                  onClick={() => setActivePhoto(photo)}
                  role="button"
                  tabIndex={0}
                  aria-label={`View full photograph: ${photo.label}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      setActivePhoto(photo);
                    }
                  }}
                >
                  <div className="voices-collage__img-wrap">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 30vw, 360px"
                      priority={false}
                      className="voices-collage__img"
                      style={{
                        objectFit: "cover",
                        objectPosition: photo.objectPosition,
                      }}
                    />
                    <div className="voices-collage__vignette" />
                  </div>

                  {/* Badge Label */}
                  <div className="voices-collage__pill">
                    <span className="voices-collage__pill-dot" />
                    <span>{photo.label}</span>
                  </div>

                  {/* Expand Hint */}
                  <div className="voices-collage__expand-hint">
                    <ExpandIcon />
                    <span>View</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Sub-label under collage */}
            <div className="voices-collage__caption">
              <span className="voices-collage__stamp-dot">◆</span>
              <span>Lobby Welcome &amp; Team Moments · Hotel Kanaar Corbett</span>
            </div>
          </div>

          {/* ── Right / Bottom: Guest Testimonial Details ───────── */}
          <div className="voices-showcase__content">
            {/* Top Row: Quote mark & Germany Country Chip */}
            <div className="voices-showcase__top">
              <div className="voices-showcase__quote-mark" aria-hidden="true">
                “
              </div>

              <div className="voices-showcase__country-chip">
                <GermanyFlag />
                <LocationPin />
                <span className="voices-showcase__country-text">
                  {COMBINED_TESTIMONIAL.location}
                </span>
              </div>
            </div>

            {/* Combined Guest Name */}
            <h3 className="voices-showcase__name">
              {COMBINED_TESTIMONIAL.name}
            </h3>

            {/* Verification Bar */}
            <div className="voices-showcase__meta">
              <span className="voices-showcase__verified">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ width: "12px", height: "12px" }}
                  aria-hidden="true"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                Verified Guests
              </span>
              <span className="voices-showcase__sep">·</span>
              <span className="voices-showcase__badge">
                {COMBINED_TESTIMONIAL.badge}
              </span>
            </div>

            {/* Authentic Scene Description (No Invented Quotes) */}
            <p className="voices-showcase__note">
              {COMBINED_TESTIMONIAL.sceneNote}
            </p>

            {/* Collage Highlights List */}
            <div className="voices-showcase__highlights">
              <div
                className="voices-showcase__item"
                onClick={() => setActivePhoto(COMBINED_TESTIMONIAL.photos[0])}
                role="button"
                tabIndex={0}
              >
                <span className="voices-showcase__item-num">01</span>
                <span className="voices-showcase__item-text">
                  Lobby welcome under the traditional Kanaar Corbett crest
                </span>
                <ArrowUpRight size={13} className="voices-showcase__item-arrow" />
              </div>

              <div
                className="voices-showcase__item"
                onClick={() => setActivePhoto(COMBINED_TESTIMONIAL.photos[1])}
                role="button"
                tabIndex={0}
              >
                <span className="voices-showcase__item-num">02</span>
                <span className="voices-showcase__item-text">
                  Celebration and memories with our hotel hospitality team
                </span>
                <ArrowUpRight size={13} className="voices-showcase__item-arrow" />
              </div>
            </div>

            <div className="voices-showcase__divider" />

            {/* Footer with Hotel Stamp */}
            <div className="voices-showcase__footer">
              <div className="voices-showcase__hotel-stamp">
                <span className="voices-showcase__gold-diamond">◆</span>
                <span>Peerumadara · Ramnagar · Jim Corbett</span>
              </div>

              <button
                type="button"
                className="voices-showcase__gallery-btn"
                onClick={() => setActivePhoto(COMBINED_TESTIMONIAL.photos[0])}
              >
                <span>View Full Photographs</span>
                <ArrowUpRight size={13} />
              </button>
            </div>
          </div>
        </motion.article>

        {/* ── Subnote ────────────────────────────────────────────── */}
        <motion.div
          className="voices__subnote"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="voices__subnote-inner">
            <span className="voices__subnote-icon">✦</span>
            <p>
              Authentic guest photographs captured at Hotel Kanaar Corbett, Peerumadara.
              Welcoming international travellers from Germany and across the globe.
            </p>
          </div>
        </motion.div>
      </div>

      {/* ── Lightbox Modal for Uncropped Authentic Photos ─────── */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className="guest-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setActivePhoto(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Authentic photograph: ${activePhoto.label}`}
          >
            <motion.div
              className="guest-modal__dialog"
              initial={{ scale: 0.94, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                className="guest-modal__close"
                onClick={() => setActivePhoto(null)}
                aria-label="Close photograph view"
              >
                <Close size={18} />
              </button>

              {/* Photo Selector Switcher inside Modal */}
              <div className="guest-modal__tabs">
                {COMBINED_TESTIMONIAL.photos.map((p, idx) => (
                  <button
                    key={p.src}
                    type="button"
                    className={`guest-modal__tab ${
                      activePhoto.src === p.src ? "is-active" : ""
                    }`}
                    onClick={() => setActivePhoto(p)}
                  >
                    <span>Photo 0{idx + 1}: {p.label}</span>
                  </button>
                ))}
              </div>

              {/* Uncropped Original Image */}
              <div className="guest-modal__media">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  width={941}
                  height={1672}
                  priority
                  className="guest-modal__img"
                />
              </div>

              {/* Modal Caption */}
              <div className="guest-modal__info">
                <div className="guest-modal__title-row">
                  <h4 className="guest-modal__name">{COMBINED_TESTIMONIAL.name}</h4>
                  <div className="guest-modal__country-chip">
                    <GermanyFlag />
                    <span>{COMBINED_TESTIMONIAL.location}</span>
                  </div>
                </div>

                <p className="guest-modal__desc">
                  {activePhoto.caption}
                </p>

                <div className="guest-modal__footer-meta">
                  <span>Hotel Kanaar Corbett</span>
                  <span>·</span>
                  <span>Peerumadara, Ramnagar</span>
                  <span>·</span>
                  <span>Jim Corbett, Uttarakhand</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
