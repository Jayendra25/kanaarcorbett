"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { NEW_YEAR_OFFER, isNewYearOfferActive } from "@/config/newYearOffer";
import { ArrowRight } from "@/components/ui/Icons";

export function NewYearBanner() {
  const [active, setActive] = useState<boolean>(NEW_YEAR_OFFER.enabled);

  useEffect(() => {
    setActive(isNewYearOfferActive(Date.now()));
  }, []);

  if (!active) return null;

  return (
    <section
      className="ny-home-banner"
      aria-label="New Year 2027 Package Offer"
    >
      <div className="shell">
        <div className="ny-home-banner__card">
          <Link
            href={NEW_YEAR_OFFER.offerPath}
            className="ny-home-banner__thumb"
            aria-label="View New Year 2027 Package poster"
          >
            <Image
              src={NEW_YEAR_OFFER.posterSrc}
              alt={NEW_YEAR_OFFER.posterAlt}
              width={NEW_YEAR_OFFER.posterWidth}
              height={NEW_YEAR_OFFER.posterHeight}
              sizes="(max-width: 560px) 140px, 136px"
            />
          </Link>

          <div className="ny-home-banner__body">
            <span className="ny-home-banner__kicker">
              Limited-Time Offer &middot; 30 Dec 2026 &ndash; 1 Jan 2027
            </span>
            <h2 className="ny-home-banner__title">
              New Year 2027 Package | 3 Days / 2 Nights | Only{" "}
              {NEW_YEAR_OFFER.roomsLeft} rooms left
            </h2>
            <p className="ny-home-banner__tagline">{NEW_YEAR_OFFER.tagline}</p>
            <Link href={NEW_YEAR_OFFER.offerPath} className="ny-home-banner__cta">
              <span>View offer</span>
              <ArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
