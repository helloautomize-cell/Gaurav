// Locked public facts for SEO, schema, llms.txt and machine-readable contact data.
// Do not add unconfirmed addresses, languages, fees or profile URLs here.
export const site = {
  name: "Dr Gaurav Jaswal",
  doctorFull: "Dr Gaurav Jaswal, MBBS, MD (Radiation Oncology)",
  degrees: "MBBS, MD (Radiation Oncology)",
  jobTitle: "Radiation Oncologist",
  /** The one official portrait (a real photo). Use this file wherever the doctor is shown. */
  portrait: {
    path: "/img/dr-gaurav-jaswal-radiation-oncologist-pune.webp",
    width: 800,
    height: 800,
    alt: "Dr Gaurav Jaswal, radiation oncologist in Pune",
    caption: "Dr Gaurav Jaswal, MBBS, MD (Radiation Oncology), radiation oncologist, Talegaon Dabhade and Wagholi, Pune",
  },
  brand: "Dr Gaurav Jaswal, Radiation Oncology",
  practiceName: "Dr Gaurav Jaswal, Radiation Oncology",
  experienceYears: "10+",
  registration: {
    council: "Punjab Medical Council",
    number: "39158",
    year: "2009",
    verificationUrl: "https://www.nmc.org.in/information-desk/indian-medical-register/",
  },
  clinic: "Gate No. 1, Talegaon Chakan Road, Talegaon Dabhade, Maval, Pune 410507",
  addressLine1: "Gate No. 1, Talegaon Chakan Road",
  addressLine2: "Talegaon Dabhade, Maval, Pune 410507",
  addressLocality: "Talegaon Dabhade",
  addressRegion: "Maharashtra",
  postalCode: "410507",
  country: "IN",
  geo: { latitude: 18.7375763, longitude: 73.6746626 },
  mobile: "+91 70095 21950",
  tel: "+917009521950",
  whatsapp: "https://wa.me/917009521950",
  hoursDisplay:
    "Talegaon Dabhade: Monday and Wednesday to Saturday, 9:30 am to 6 pm. Wagholi OPD: Tuesday, 9:30 am to 6 pm. Sunday closed.",
  talegaonHours: "Monday and Wednesday to Saturday, 9:30 am to 6 pm",
  wagholiHours: "Tuesday, 9:30 am to 6 pm",
  mapUrl: "https://www.google.com/maps?cid=6965670179439400119",
  mapEmbedSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3419.2164556538946!2d73.67466259999999!3d18.7375763!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b1b52742d671%3A0x60ab081f5c0454b7!2sBest%20Radiation%20Oncology%20Pune%2C%20Therapy%2C%20Cancer%20Care%2C%20Gaurav%20Jaswal!5e1!3m2!1sen!2sin!4v1796971511418!5m2!1sen!2sin",
  agency: { name: "Automize Media Labs", url: "https://www.automizemedialabs.com/" },
} as const;
