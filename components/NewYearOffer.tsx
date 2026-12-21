"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  NEW_YEAR_OFFER,
  getNewYearWhatsAppUrl,
  isNewYearOfferActive,
} from "@/config/newYearOffer";
import { Phone, WhatsApp, Close } from "@/components/ui/Icons";

const STORAGE_KEY = "kanaar_ny2027_popup_dismissed_at";
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

export function NewYearOffer() {
  const pathname = usePathname();
  const isOfferPage = pathname === NEW_YEAR_OFFER.offerPath;

  // Render bar immediately when enabled so there is zero layout shift;
  // useEffect verifies endDate on client and hides if expired.
  const [active, setActive] = useState<boolean>(NEW_YEAR_OFFER.enabled);
  const [modalOpen, setModalOpen] = useState(false);

  const barRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  const whatsappHref = getNewYearWhatsAppUrl();

  // Check active status (including endDate) on client mount
  useEffect(() => {
    const currentlyActive = isNewYearOfferActive(Date.now());
    setActive(currentlyActive);

    if (currentlyActive) {
      document.body.classList.add("ny-offer-active");
    } else {
      document.body.classList.remove("ny-offer-active");
      document.documentElement.style.setProperty("--ny-header-top", "0px");
    }

    return () => {
      document.body.classList.remove("ny-offer-active");
      document.documentElement.style.setProperty("--ny-header-top", "0px");
    };
  }, [pathname]);

  // Keep fixed .site-header positioned below the announcement bar while visible
  useEffect(() => {
    if (!active) {
      document.documentElement.style.setProperty("--ny-header-top", "0px");
      return;
    }

    const updateHeaderOffset = () => {
      const bar = barRef.current;
      if (!bar) {
        document.documentElement.style.setProperty("--ny-header-top", "0px");
        return;
      }
      const rect = bar.getBoundingClientRect();
      const topOffset = Math.max(0, Math.round(rect.bottom));
      document.documentElement.style.setProperty("--ny-header-top", `${topOffset}px`);
    };

    updateHeaderOffset();

    const ro = new ResizeObserver(updateHeaderOffset);
    if (barRef.current) ro.observe(barRef.current);

    window.addEventListener("scroll", updateHeaderOffset, { passive: true });
    window.addEventListener("resize", updateHeaderOffset, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", updateHeaderOffset);
      window.removeEventListener("resize", updateHeaderOffset);
    };
  }, [active]);

  const dismissModal = useCallback(() => {
    setModalOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      // ignore storage errors
    }
    if (lastFocusRef.current) {
      lastFocusRef.current.focus();
      lastFocusRef.current = null;
    }
  }, []);

  // Open popup 2s after load on first visit (never on /new-year-2027)
  useEffect(() => {
    if (!active || isOfferPage) {
      setModalOpen(false);
      return;
    }

    let shouldShow = true;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const ts = Number(raw);
        if (!Number.isNaN(ts) && Date.now() - ts < ONE_DAY_MS) {
          shouldShow = false;
        }
      }
    } catch {
      shouldShow = true;
    }

    if (!shouldShow) return;

    const timer = window.setTimeout(() => {
      lastFocusRef.current = document.activeElement as HTMLElement | null;
      setModalOpen(true);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, [active, isOfferPage]);

  // Body scroll lock, focus trap, and Escape key when modal is open
  useEffect(() => {
    if (!modalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus close button on open
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        dismissModal();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [modalOpen, dismissModal]);

  if (!active) return null;

  return (
    <>
      {/* a) Top Announcement Bar */}
      <div
        ref={barRef}
        className="ny-announcement"
        role="region"
        aria-label="New Year 2027 Package announcement"
      >
        <Link href={NEW_YEAR_OFFER.offerPath} className="ny-announcement__link">
          <span className="ny-announcement__text">
            New Year 2027 Package <span aria-hidden="true">|</span> Only{" "}
            {NEW_YEAR_OFFER.roomsLeft} rooms left <span aria-hidden="true">|</span>{" "}
            <strong className="ny-announcement__cta">Book now</strong>
          </span>
        </Link>
      </div>

      {/* b) First-Visit Popup Modal (never shown on offerPath) */}
      {modalOpen && !isOfferPage && (
        <div
          className="ny-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) dismissModal();
          }}
        >
          <div
            ref={dialogRef}
            className="ny-modal"
            role="dialog"
            aria-modal="true"
            aria-label="New Year 2027 Package Offer"
          >
            <button
              ref={closeBtnRef}
              type="button"
              className="ny-modal__close"
              onClick={dismissModal}
              aria-label="Close New Year offer popup"
            >
              <Close />
            </button>

            <Link
              href={NEW_YEAR_OFFER.offerPath}
              className="ny-modal__poster-link"
              onClick={dismissModal}
              aria-label="View New Year 2027 Package details"
            >
              <Image
                src={NEW_YEAR_OFFER.posterSrc}
                alt={NEW_YEAR_OFFER.posterAlt}
                width={NEW_YEAR_OFFER.posterWidth}
                height={NEW_YEAR_OFFER.posterHeight}
                sizes="(max-width: 600px) 88vw, 440px"
                className="ny-modal__poster"
              />
            </Link>

            <div className="ny-modal__actions">
              <a
                href={`tel:${NEW_YEAR_OFFER.phone2Tel}`}
                className="ny-btn ny-btn--call"
              >
                <Phone />
                <span>Call now</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="ny-btn ny-btn--whatsapp"
              >
                <WhatsApp />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* c) Sticky Bottom Bar on Mobile (< 768px) */}
      <div
        className="ny-mobile-bar"
        role="region"
        aria-label="Quick booking actions for New Year 2027"
      >
        <a
          href={`tel:${NEW_YEAR_OFFER.phoneTel}`}
          className="ny-mobile-bar__btn ny-mobile-bar__btn--call"
        >
          <Phone />
          <span>Call now</span>
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="ny-mobile-bar__btn ny-mobile-bar__btn--whatsapp"
        >
          <WhatsApp />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* d) Floating WhatsApp Button on Desktop (>= 768px) */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="ny-desktop-wa"
        aria-label="WhatsApp us about the New Year 2027 package"
      >
        <WhatsApp />
        <span>WhatsApp us</span>
      </a>
    </>
  );
}
