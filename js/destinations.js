// =========================================================
// Somewhere Someday — Destination Data
// Organized array of 12 destinations (6 India + 6 International)
// Balanced evenly: 3 Beach, 3 Mountain, 3 City, 3 Nature.
//
// Each object has a unique `id` slug that Milestone 5 will
// store in LocalStorage for the persistent wishlist.
// =========================================================

const DESTINATIONS = [
  {
    id: "palolem-goa",
    name: "Palolem Beach",
    country: "India",
    category: "Beach",
    description:
      "A calm crescent bay lined with swaying palms, gentle tides, and unhurried golden-hour evenings.",
    image: "assets/images/destinations/palolem-goa.jpg",
    alt: "Palm-lined crescent bay of Palolem Beach in Goa at golden hour",
  },
  {
    id: "amalfi-coast",
    name: "Amalfi Coast",
    country: "Italy",
    category: "Beach",
    description:
      "Pastel cliffside villages stacked above shimmering Mediterranean coves and fragrant lemon groves.",
    image:
      "https://images.unsplash.com/photo-1707912721914-f42e00a137ba?auto=format&fit=crop&w=900&q=80",
    alt: "White and pastel cliffside buildings overlooking blue waters along the Amalfi Coast",
  },
  {
    id: "radhanagar-andaman",
    name: "Radhanagar Beach",
    country: "India",
    category: "Beach",
    description:
      "Powdery white sands meeting lush emerald forest and clear Andaman waters far from city noise.",
    image: "assets/images/destinations/radhanagar-andaman.jpg",
    alt: "White sand shoreline bordered by emerald rainforest at Radhanagar Beach",
  },
  {
    id: "leh-ladakh",
    name: "Leh-Ladakh",
    country: "India",
    category: "Mountain",
    description:
      "High-altitude mirror lakes, sculpted ochre mountain ridges, and peaceful skies at the roof of India.",
    image:
      "https://images.unsplash.com/photo-1585649939621-507679adc2d3?auto=format&fit=crop&w=900&q=80",
    alt: "Panorama of Pangong Lake and mountain ridges in Leh-Ladakh",
  },
  {
    id: "zermatt-switzerland",
    name: "Zermatt",
    country: "Switzerland",
    category: "Mountain",
    description:
      "Car-free alpine timber chalets tucked beneath crisp snow-dusted peaks and quiet mountain trails.",
    image: "assets/images/destinations/zermatt-switzerland.jpg",
    alt: "Wooden alpine chalets in Zermatt with a sunlit snow-capped peak behind",
  },
  {
    id: "manali-himachal",
    name: "Manali Valley",
    country: "India",
    category: "Mountain",
    description:
      "Cool deodar pine forests, winding river valleys, and soft sunrise light across the Himalayas.",
    image:
      "https://images.unsplash.com/photo-1597167231350-d057a45dc868?auto=format&fit=crop&w=900&q=80",
    alt: "Mountain town nestled below snow-covered Himalayan peaks in Manali",
  },
  {
    id: "kyoto-japan",
    name: "Kyoto",
    country: "Japan",
    category: "City",
    description:
      "Lantern-lit wooden lanes, serene moss temple gardens, and quiet afternoon tea houses.",
    image:
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=900&q=80",
    alt: "Traditional tiered pagoda and temple rooftops overlooking Kyoto",
  },
  {
    id: "jaipur-rajasthan",
    name: "Jaipur",
    country: "India",
    category: "City",
    description:
      "Warm terracotta-pink courtyards, ornate sandstone palaces, and sunlit rooftop views.",
    image:
      "https://images.unsplash.com/photo-1524229321985-1e1989075d9b?auto=format&fit=crop&w=900&q=80",
    alt: "Intricate pink sandstone facade of Hawa Mahal palace in Jaipur",
  },
  {
    id: "lisbon-portugal",
    name: "Lisbon",
    country: "Portugal",
    category: "City",
    description:
      "Breezy tiled hillsides, vintage yellow trams, and pastel rooftops facing the Tagus river.",
    image: "assets/images/destinations/lisbon-portugal.jpg",
    alt: "Pastel tiled buildings and sunlit hillside street with a tram in Lisbon",
  },
  {
    id: "munnar-kerala",
    name: "Munnar",
    country: "India",
    category: "Nature",
    description:
      "Rolling emerald tea hills wrapped in soft morning mist and crisp Western Ghats air.",
    image:
      "https://images.unsplash.com/photo-1491497895121-1334fc14d8c9?auto=format&fit=crop&w=900&q=80",
    alt: "Sweeping green tea plantations across the misty hills of Munnar",
  },
  {
    id: "banff-canada",
    name: "Banff National Park",
    country: "Canada",
    category: "Nature",
    description:
      "Glacial turquoise lakes ringed by quiet evergreen forests and towering rocky peaks.",
    image:
      "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=900&q=80",
    alt: "Turquoise glacial water of Moraine Lake framed by peaks in Banff National Park",
  },
  {
    id: "ubud-bali",
    name: "Ubud",
    country: "Indonesia",
    category: "Nature",
    description:
      "Layered emerald rice terraces, calm jungle canopies, and slow tropical mornings.",
    image:
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=900&q=80",
    alt: "Terraced emerald green rice fields surrounded by palms in Ubud at sunrise",
  },
];
