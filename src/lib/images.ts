export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const IMAGES = {
  heroSuite: {
    src: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=1200&q=80&auto=format&fit=crop',
    alt: 'Warm modern luxury hotel suite with king bed and soft ambient lighting - hero preview card on Traveler Details step',
    width: 1200,
    height: 800,
  },
  resortDeck: {
    src: 'https://images.unsplash.com/photo-1758448756167-88dc934c58e4?w=1200&q=80&auto=format&fit=crop',
    alt: 'Infinity pool deck with lounge chairs overlooking coastal horizon at sunset - destination showcase banner',
    width: 1200,
    height: 750,
  },
  destTurkey: {
    src: 'https://images.unsplash.com/photo-1662659148512-b597fcc1f331?w=1200&q=80&auto=format&fit=crop',
    alt: 'Istanbul historic peninsula skyline and Bosphorus strait at golden hour - Turkey destination card and header',
    width: 1200,
    height: 800,
  },
  destUAE: {
    src: 'https://images.unsplash.com/photo-1640808476588-e96ae8e7a419?w=1200&q=80&auto=format&fit=crop',
    alt: 'Aerial view of Dubai coastline, marina towers, and turquoise gulf waters - UAE destination card and header',
    width: 1200,
    height: 800,
  },
  destItaly: {
    src: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1200&q=80&auto=format&fit=crop',
    alt: 'Ancient Colosseum in Rome bathed in warm afternoon sunlight - Italy destination card and header',
    width: 1200,
    height: 800,
  },
  hotelHiltonIstanbul: {
    src: 'https://images.unsplash.com/photo-1559414059-34fe0a59e57a?w=900&q=80&auto=format&fit=crop',
    alt: 'Bright waterfront hotel suite overlooking the Bosphorus strait - Hilton Istanbul hotel card',
    width: 900,
    height: 600,
  },
  hotelTitanicAntalya: {
    src: 'https://images.unsplash.com/photo-1781457588338-5b63900ca1a2?w=900&q=80&auto=format&fit=crop',
    alt: 'Illuminated Mediterranean resort swimming pool and terrace at dusk - Titanic Antalya hotel card',
    width: 900,
    height: 600,
  },
  hotelDubaiMarina: {
    src: 'https://images.unsplash.com/photo-1776361964513-86fba5039617?w=900&q=80&auto=format&fit=crop',
    alt: 'Rooftop infinity pool overlooking illuminated city skyline at dusk - Dubai Marina Hotel card',
    width: 900,
    height: 600,
  },
  hotelPalmJumeirah: {
    src: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=900&q=80&auto=format&fit=crop',
    alt: 'Expansive beachfront resort pool framed by tall palm trees - Palm Jumeirah Resort card',
    width: 900,
    height: 600,
  },
  hotelRomeCenter: {
    src: 'https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4?w=900&q=80&auto=format&fit=crop',
    alt: 'Crisp boutique hotel guestroom with tailored linens and warm neutral palette - Rome Center Hotel card',
    width: 900,
    height: 600,
  },
} as const satisfies Record<string, ImageAsset>;

export const DESTINATION_IMAGES: Record<string, ImageAsset> = {
  Turkey: IMAGES.destTurkey,
  UAE: IMAGES.destUAE,
  Italy: IMAGES.destItaly,
};

export const HOTEL_IMAGES: Record<number, ImageAsset> = {
  101: IMAGES.hotelHiltonIstanbul,
  102: IMAGES.hotelTitanicAntalya,
  201: IMAGES.hotelDubaiMarina,
  202: IMAGES.hotelPalmJumeirah,
  301: IMAGES.hotelRomeCenter,
};
