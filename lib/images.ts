export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * Central registry for the property photography.
 *
 * Add or replace a file in `public/images/` and update its entry here; every
 * section and gallery frame reads from this object so paths stay consistent.
 */
export const IMAGES = {
  welcome: {
    src: "/images/hotel/kanaar-welcome-reception.png",
    alt: "Two members of the Kanaar Corbett team in traditional attire welcoming guests at the reception desk",
    width: 1536,
    height: 1024,
  },
  standardRoom: {
    src: "/images/rooms/standard-room.png",
    alt: "Standard room at Hotel Kanaar Corbett with a double bed, wall-mounted television, air conditioning, and tea station",
    width: 1536,
    height: 1024,
  },
  luxuryRoom: {
    src: "/images/rooms/luxury-room.png",
    alt: "Luxury room at Hotel Kanaar Corbett with a king bed, green lounge chair, and framed mountain photography",
    width: 1536,
    height: 1024,
  },
  elegantRoom: {
    src: "/images/rooms/elegant-room.png",
    alt: "Elegantly furnished room at Hotel Kanaar Corbett with warm cove lighting, soft curtains, and a seating corner",
    width: 1024,
    height: 1536,
  },
  banquet: {
    src: "/images/banquet/grand-banquet-hall.webp",
    alt: "The grand banquet hall at Hotel Kanaar Corbett with sculptural ceiling lights, gold panelling, and a red carpet",
    width: 1250,
    height: 1000,
  },
  festiveEntrance: {
    src: "/images/hotel/festive-entrance.png",
    alt: "The entrance of Hotel Kanaar Corbett decorated with a floral arch, yellow drapes, and balloons for a celebration",
    width: 1448,
    height: 1086,
  },
  twilight: {
    src: "/images/hero2.png",
    alt: "Hotel Kanaar Corbett's white facade illuminated with warm fairy lights against a deep blue twilight sky",
    width: 1086,
    height: 1448,
  },
  magentaBanquet: {
    src: "/images/banquet/magenta-banquet-setup.png",
    alt: "A banquet table at Hotel Kanaar Corbett set with a magenta cloth, cream chairs, and polished place settings",
    width: 1086,
    height: 1448,
  },
  pahadiThali: {
    src: "/images/food/pahadi-food-thali.jpeg",
    alt: "A traditional Pahadi thali with rice, roti, seasonal greens, dal, chutney, and papad served on a steel plate",
    width: 588,
    height: 441,
  },
  uttarakhandCuisine: {
    src: "/images/food/traditional-uttarakhand-cuisine.png",
    alt: "A traditional Uttarakhand food platter with rice, rotis, seasonal curries, fritters, and sweets on a wooden tray",
    width: 758,
    height: 431,
  },
  kumaoniRice: {
    src: "/images/food/kumaoni-chawal-rice.jpg",
    alt: "Pithoragarh Chawal — fluffy steam-cooked Kumaoni rice served in a traditional silver chafing dish at Hotel Kanaar Corbett",
    width: 768,
    height: 1024,
  },
  gahatKiDal: {
    src: "/images/food/gahat-ki-dal.jpg",
    alt: "Gahat ki Dal — earthy Kumaoni horse gram lentil curry garnished with fresh coriander, served in a chafing dish",
    width: 1024,
    height: 768,
  },
  pahadiRaita: {
    src: "/images/food/pahadi-raita.jpg",
    alt: "Pahadi Raita — creamy yoghurt seasoned with mountain herbs and mustard seeds, served in a chafing dish",
    width: 1024,
    height: 768,
  },
  kumaoniThali: {
    src: "/images/food/kumaoni-thali-round.jpg",
    alt: "Authentic Kumaoni Thali — a traditional round plate featuring Bhatt ki Churkani, Gahat ki Dal, Pahadi Raita, seasonal greens and mandua roti",
    width: 1080,
    height: 1080,
  },
  kumaoniSpread: {
    src: "/images/food/kumaoni-spread-tray.jpg",
    alt: "A full Kumaoni culinary spread served on a wooden tray outdoors — mandua roti, Pahadi thali, local sweets, and fritters against a mountain greenery backdrop",
    width: 1280,
    height: 720,
  },
  celebrationStage: {
    src: "/images/banquet/celebration-stage.jpg",
    alt: "A private celebration stage at Hotel Kanaar Corbett with a green sofa, floral garlands, and warm pink lighting",
    width: 3024,
    height: 4032,
  },
  conference: {
    src: "/images/conference/conference-hall.png",
    alt: "The conference and banquet hall at Hotel Kanaar Corbett set with round tables, white chairs, and a patterned carpet",
    width: 1672,
    height: 941,
  },
  logoGate: {
    src: "/images/hotel/kanaar-logo-gate.webp",
    alt: "Hotel Kanaar Corbett architectural gate logo — ornate Indian arch design in amber gold",
    width: 500,
    height: 500,
  },
  guestJohannes: {
    src: "/testimonials/Bright Hotel Lobby Welcome Scene.png",
    alt: "Johannes from Germany welcomed at Hotel Kanaar Corbett lobby",
    width: 941,
    height: 1672,
  },
  guestMadeleine: {
    src: "/testimonials/Kamaar Corbett Lobby Group Portrait.png",
    alt: "Madeleine from Germany visiting Hotel Kanaar Corbett lobby",
    width: 941,
    height: 1672,
  },
} as const satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof IMAGES;
