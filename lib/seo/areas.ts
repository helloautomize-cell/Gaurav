/** Geographic areas explicitly named by the site's own travel content. */
const IN = { "@type": "Country", name: "India", alternateName: "IN" } as const;

function city(name: string, stateName = "Maharashtra") {
  return {
    "@type": "City",
    name,
    containedInPlace: { "@type": "State", name: stateName, containedInPlace: IN },
  } as const;
}

export const MAHARASHTRA_CITIES = [
  "Talegaon Dabhade",
  "Vadgaon Maval",
  "Kamshet",
  "Lonavala",
  "Khandala",
  "Dehu Road",
  "Chakan",
  "Rajgurunagar (Khed)",
  "Alandi",
  "Pimpri-Chinchwad",
  "Nigdi",
  "Akurdi",
  "Wakad",
  "Hinjewadi",
  "Aundh",
  "Pune",
  "Wagholi",
  "Kharadi",
  "Lonikand",
  "Shikrapur",
  "Ranjangaon",
  "Shirur",
  "Manchar",
  "Junnar",
  "Mumbai",
  "Navi Mumbai",
  "Panvel",
  "Nashik",
  "Ahmednagar",
  "Satara",
  "Kolhapur",
  "Solapur",
  "Chhatrapati Sambhajinagar",
] as const;

export const AREA_SERVED = [
  ...MAHARASHTRA_CITIES.map((name) => city(name)),
  { "@type": "State", name: "Maharashtra", containedInPlace: IN },
  IN,
] as const;

export const AREA_SERVED_TEXT =
  "Talegaon Dabhade, Vadgaon Maval, Kamshet, Lonavala, Khandala, Dehu Road, Chakan, Rajgurunagar (Khed), Alandi, Pimpri-Chinchwad, Nigdi, Akurdi, Wakad, Hinjewadi, Aundh, Pune city, Wagholi, Kharadi, Lonikand, Shikrapur, Ranjangaon, Shirur, Manchar, Junnar, Mumbai, Navi Mumbai, Panvel, Nashik, Ahmednagar, Satara, Kolhapur, Solapur, Chhatrapati Sambhajinagar, and other parts of Maharashtra and India";
