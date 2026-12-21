"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import {
  NEW_YEAR_OFFER,
  getNewYearWhatsAppUrl,
  isNewYearOfferActive,
} from "@/config/newYearOffer";
import { Phone, WhatsApp, Close } from "@/components/ui/Icons";

type Countdown = {
  days: string;
  hours: string;
  mins: string;
  secs: string;
};

function computeCountdown(targetMs: number): Countdown {
  const diff = Math.max(0, targetMs - Date.now());
  const totalSecs = Math.floor(diff / 1000);
  const days = Math.floor(totalSecs / 86400);
  const hours = Math.floor((totalSecs % 86400) / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  const secs = totalSecs % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    days: pad(days),
    hours: pad(hours),
    mins: pad(mins),
    secs: pad(secs),
  };
}

const INCLUDED_ITEMS = [
  { title: "Unlimited Snacks", sub: "31st Dec evening" },
  { title: "Unlimited Mocktails", sub: "31st Dec celebration" },
  { title: "Unlimited Dinner", sub: "Veg & Non-Veg spread" },
  { title: "Games", sub: "For everyone" },
  { title: "Bonfire", sub: "31st night" },
  { title: "DJ Night", sub: "31st night" },
] as const;

export function NewYearPageClient() {
  const [active, setActive] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [countdown, setCountdown] = useState<Countdown | null>(null);

  // Enquiry form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState("2");
  const [checkIn, setCheckIn] = useState("2026-12-30");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const currentlyActive = isNewYearOfferActive(Date.now());
    setActive(currentlyActive);
    if (!currentlyActive) return;

    const targetMs = Date.parse(NEW_YEAR_OFFER.checkInDate);
    setCountdown(computeCountdown(targetMs));

    const id = window.setInterval(() => {
      setCountdown(computeCountdown(targetMs));
    }, 1000);

    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [lightboxOpen]);

  if (!active) {
    return (
      <div className="ny-page">
        <div className="ny-page__inner">
          <div className="ny-page__hero">
            <p className="ny-page__eyebrow">Hotel Kanaar Corbett</p>
            <h1 className="ny-page__title">This New Year offer has ended</h1>
            <p className="ny-page__tagline">
              Thank you for your interest. Please call us for current stay packages.
            </p>
            <div className="ny-page__cta-row">
              <a href={`tel:${NEW_YEAR_OFFER.phone2Tel}`} className="ny-btn ny-btn--call">
                <Phone />
                <span>Call {NEW_YEAR_OFFER.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError("");

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      setFormError("Please enter a valid 10-digit phone number.");
      return;
    }

    const trimmedName = name.trim() || "Guest";
    const message = [
      `Hi, I want to book the New Year 2027 package at Hotel Kanaar Corbett.`,
      `Name: ${trimmedName}`,
      `Phone: ${phone.trim()}`,
      `Guests: ${guests}`,
      `Check-in Date: ${checkIn}`,
    ].join("\n");

    const url = getNewYearWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="ny-page">
      <div className="ny-page__inner">
        {/* Hero & Poster */}
        <header className="ny-page__hero">
          <p className="ny-page__eyebrow">
            Limited-Time Offer &middot; 3 Days / 2 Nights &middot; 30 Dec 2026 &ndash; 1 Jan 2027
          </p>
          <h1 className="ny-page__title">
            New Year <em>2027</em> Package
          </h1>
          <p className="ny-page__tagline">{NEW_YEAR_OFFER.tagline}</p>

          <button
            type="button"
            className="ny-page__poster-btn"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open New Year 2027 Package poster in full view"
          >
            <Image
              src={NEW_YEAR_OFFER.posterSrc}
              alt={NEW_YEAR_OFFER.posterAlt}
              width={NEW_YEAR_OFFER.posterWidth}
              height={NEW_YEAR_OFFER.posterHeight}
              priority
              sizes="(max-width: 600px) 92vw, 560px"
              className="ny-page__poster-img"
            />
          </button>
          <span className="ny-page__poster-hint">Tap poster to zoom</span>

          <div className="ny-page__cta-row">
            <a
              href={getNewYearWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="ny-btn ny-btn--whatsapp"
            >
              <WhatsApp />
              <span>Book now on WhatsApp</span>
            </a>
            <a href={`tel:${NEW_YEAR_OFFER.phoneTel}`} className="ny-btn ny-btn--call">
              <Phone />
              <span>Call {NEW_YEAR_OFFER.phoneDisplay}</span>
            </a>
            <a href={`tel:${NEW_YEAR_OFFER.phone2Tel}`} className="ny-btn ny-btn--outline">
              <Phone />
              <span>Call {NEW_YEAR_OFFER.phone2Display}</span>
            </a>
          </div>
        </header>

        {/* Live Countdown */}
        <section className="ny-countdown" aria-label="Countdown to New Year Package check-in">
          <p className="ny-countdown__label">Countdown to Check-In (30 Dec 2026)</p>
          <div className="ny-countdown__grid">
            <div className="ny-countdown__cell">
              <span className="ny-countdown__val">{countdown?.days ?? "--"}</span>
              <span className="ny-countdown__unit">Days</span>
            </div>
            <div className="ny-countdown__cell">
              <span className="ny-countdown__val">{countdown?.hours ?? "--"}</span>
              <span className="ny-countdown__unit">Hours</span>
            </div>
            <div className="ny-countdown__cell">
              <span className="ny-countdown__val">{countdown?.mins ?? "--"}</span>
              <span className="ny-countdown__unit">Mins</span>
            </div>
            <div className="ny-countdown__cell">
              <span className="ny-countdown__val">{countdown?.secs ?? "--"}</span>
              <span className="ny-countdown__unit">Secs</span>
            </div>
          </div>
        </section>

        {/* Three Day Cards */}
        <section aria-label="3 Days / 2 Nights Package Itinerary">
          <div className="ny-sec-head">
            <h2>3 Days / 2 Nights Itinerary</h2>
            <p>30 Dec 2026 to 1 Jan 2027 at Hotel Kanaar Corbett</p>
          </div>
          <div className="ny-days">
            <article className="ny-day-card">
              <h3 className="ny-day-card__date">30th Dec</h3>
              <ul className="ny-day-card__list">
                <li>Lunch</li>
                <li>Dinner</li>
              </ul>
            </article>

            <article className="ny-day-card ny-day-card--highlight">
              <span className="ny-day-card__badge">The Big Night</span>
              <h3 className="ny-day-card__date">31st Dec</h3>
              <ul className="ny-day-card__list">
                <li>Breakfast + Lunch + Dinner</li>
                <li>Unlimited Snacks</li>
                <li>Unlimited Mocktails</li>
                <li>Unlimited Veg &amp; Non-Veg Dinner</li>
                <li>Games for everyone</li>
                <li>Bonfire</li>
                <li>DJ Night</li>
              </ul>
            </article>

            <article className="ny-day-card">
              <h3 className="ny-day-card__date">1st Jan</h3>
              <ul className="ny-day-card__list">
                <li>Breakfast</li>
              </ul>
            </article>
          </div>
        </section>

        {/* What's Included Grid */}
        <section aria-label="What is included in the New Year 2027 package">
          <div className="ny-sec-head">
            <h2>What&apos;s Included</h2>
            <p>Special New Year Package highlights</p>
          </div>
          <div className="ny-included">
            {INCLUDED_ITEMS.map((item) => (
              <div key={item.title} className="ny-included__item">
                <h3 className="ny-included__title">{item.title}</h3>
                <p className="ny-included__sub">{item.sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Urgency Band */}
        <section className="ny-urgency" aria-label="Limited availability">
          <p className="ny-urgency__text">
            Only <strong>{NEW_YEAR_OFFER.roomsLeft} rooms left</strong>. Call now to hold
            your room.
          </p>
          <a href={`tel:${NEW_YEAR_OFFER.phoneTel}`} className="ny-btn ny-btn--call">
            <Phone />
            <span>Call {NEW_YEAR_OFFER.phoneDisplay}</span>
          </a>
        </section>

        {/* Simple Enquiry Form */}
        <section className="ny-form-card" aria-label="New Year 2027 booking enquiry">
          <div className="ny-sec-head" style={{ marginBottom: 0 }}>
            <h2>Quick Booking Enquiry</h2>
            <p>Send your details directly to our desk on WhatsApp</p>
          </div>

          <form className="ny-form" onSubmit={handleFormSubmit} noValidate>
            <div className="ny-field">
              <label htmlFor="ny-name">Your Name</label>
              <input
                id="ny-name"
                type="text"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="ny-field">
              <label htmlFor="ny-phone">Phone Number</label>
              <input
                id="ny-phone"
                type="tel"
                inputMode="tel"
                placeholder="+91 98XXXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="ny-field">
              <label htmlFor="ny-guests">Number of Guests</label>
              <select
                id="ny-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              >
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="6">6 Guests</option>
                <option value="8+">8+ Guests / Group</option>
              </select>
            </div>

            <div className="ny-field">
              <label htmlFor="ny-checkin">Check-in Date</label>
              <input
                id="ny-checkin"
                type="date"
                min="2026-12-30"
                max="2026-12-31"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>

            {formError && (
              <p className="ny-form__error" role="alert">
                {formError}
              </p>
            )}

            <div className="ny-form__submit">
              <button type="submit" className="ny-btn ny-btn--whatsapp" style={{ width: "100%" }}>
                <WhatsApp />
                <span>Send Enquiry on WhatsApp</span>
              </button>
            </div>
          </form>
        </section>

        {/* Short FAQ */}
        <section aria-label="Frequently Asked Questions">
          <div className="ny-sec-head">
            <h2>Frequently Asked Questions</h2>
          </div>

          <div className="ny-faq">
            {/* TODO: Replace placeholder check-in and check-out times with official property timings */}
            <article className="ny-faq__item">
              <h3>What are the check-in and check-out times?</h3>
              <p>
                {/* TODO: Confirm exact check-in / check-out hours */}
                Please confirm exact check-in and check-out timings with our reservation desk on{" "}
                {NEW_YEAR_OFFER.phoneDisplay} at the time of booking.
              </p>
            </article>

            {/* TODO: Update veg & non-veg dining details if specific menu notes are needed */}
            <article className="ny-faq__item">
              <h3>Are both Veg and Non-Veg options available?</h3>
              <p>
                Yes — the New Year&apos;s Eve (31st Dec) celebration includes unlimited veg and
                non-veg dinner along with unlimited snacks and mocktails.
              </p>
            </article>

            {/* TODO: Replace placeholder with your exact child/extra-bed policy */}
            <article className="ny-faq__item">
              <h3>What is the policy for kids?</h3>
              <p>
                {/* TODO: Add exact child age slabs and extra-bed pricing */}
                Child stay and meal charges depend on age. Please call{" "}
                {NEW_YEAR_OFFER.phoneDisplay} for exact family and kids details.
              </p>
            </article>

            {/* TODO: Replace placeholder with your exact New Year cancellation policy */}
            <article className="ny-faq__item">
              <h3>What is the cancellation policy?</h3>
              <p>
                {/* TODO: Add official New Year package cancellation & refund terms */}
                Cancellation and date-change terms for the New Year 2027 package will be shared
                upon booking confirmation with our front desk.
              </p>
            </article>
          </div>
        </section>
      </div>

      {/* Poster Lightbox */}
      {lightboxOpen && (
        <div
          className="ny-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="New Year 2027 Package poster zoom"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxOpen(false);
          }}
        >
          <button
            type="button"
            className="ny-lightbox__close"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close zoomed poster"
          >
            <Close />
          </button>
          <Image
            src={NEW_YEAR_OFFER.posterSrc}
            alt={NEW_YEAR_OFFER.posterAlt}
            width={NEW_YEAR_OFFER.posterWidth}
            height={NEW_YEAR_OFFER.posterHeight}
            sizes="92vw"
            className="ny-lightbox__img"
          />
        </div>
      )}
    </div>
  );
}
