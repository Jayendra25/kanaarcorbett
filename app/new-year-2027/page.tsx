import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NEW_YEAR_OFFER, isNewYearOfferActive } from "@/config/newYearOffer";
import { NewYearPageClient } from "@/components/NewYearPageClient";

const PAGE_TITLE = "New Year 2027 Package in Jim Corbett | Hotel Kanaar Corbett";
const PAGE_DESCRIPTION =
  "3 days 2 nights New Year package with DJ night, bonfire, unlimited snacks, mocktails and dinner. Only 6 rooms left. Book now.";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: {
      absolute: PAGE_TITLE,
    },
    description: PAGE_DESCRIPTION,
    alternates: {
      canonical: NEW_YEAR_OFFER.offerPath,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: NEW_YEAR_OFFER.offerPath,
      siteName: "Hotel Kanaar Corbett",
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      images: [
        {
          url: NEW_YEAR_OFFER.posterSrc,
          width: NEW_YEAR_OFFER.posterWidth,
          height: NEW_YEAR_OFFER.posterHeight,
          alt: NEW_YEAR_OFFER.posterAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      images: [NEW_YEAR_OFFER.posterSrc],
    },
  };
}

const eventSchema = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "New Year 2027 Celebration Package — Hotel Kanaar Corbett",
  description: PAGE_DESCRIPTION,
  startDate: "2026-12-30T12:00:00+05:30",
  endDate: "2027-01-01T23:59:00+05:30",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  image: `https://kanaarcorbett.com${NEW_YEAR_OFFER.posterSrc}`,
  location: {
    "@type": "Hotel",
    name: "Hotel Kanaar Corbett",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Peerumadara",
      addressLocality: "Ramnagar",
      addressRegion: "Uttarakhand",
      addressCountry: "IN",
    },
  },
  offers: {
    "@type": "Offer",
    url: `https://kanaarcorbett.com${NEW_YEAR_OFFER.offerPath}`,
    availability: "https://schema.org/LimitedAvailability",
    validThrough: NEW_YEAR_OFFER.endDate,
  },
};

export default function NewYear2027Page() {
  if (!isNewYearOfferActive()) {
    notFound();
  }

  return (
    <>
      <NewYearPageClient />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }}
      />
    </>
  );
}
