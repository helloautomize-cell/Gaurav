/**
 * JSON-LD graph builders with stable entity ids.
 * Every public page emits one self-contained @graph through PageSchema.
 */
import { site } from "../site";
import { AREA_SERVED } from "./areas";
import { abs, SITE_URL } from "./url";
import { seoPages, type SeoPage } from "./pages";
import { patientGuides, patientGuidePath } from "../patient-guides";

export const IDS = {
  website: `${SITE_URL}/#website`,
  org: `${SITE_URL}/#organization`,
  clinic: `${SITE_URL}/#radiation-oncology-opd`,
  physician: `${SITE_URL}/#dr-gaurav-jaswal`,
} as const;

const LOGO = abs("/img/logo.png");
const PORTRAIT_ID = `${SITE_URL}/#dr-gaurav-jaswal-photo`;

const ref = (id: string) => ({ "@id": id });

/** The one official doctor photo, shared by every node that needs it. */
export function portraitNode() {
  return {
    "@type": "ImageObject",
    "@id": PORTRAIT_ID,
    url: abs(site.portrait.path),
    contentUrl: abs(site.portrait.path),
    width: site.portrait.width,
    height: site.portrait.height,
    caption: site.portrait.caption,
  };
}

export function graph(...nodes: unknown[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.filter(Boolean),
  };
}

const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: site.addressLine1,
  addressLocality: site.addressLocality,
  addressRegion: site.addressRegion,
  postalCode: site.postalCode,
  addressCountry: site.country,
} as const;

const GEO = {
  "@type": "GeoCoordinates",
  latitude: site.geo.latitude,
  longitude: site.geo.longitude,
} as const;

const OPENING_HOURS = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Monday",
    opens: "09:30",
    closes: "18:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:30",
    closes: "18:00",
  },
] as const;

const TECHNIQUE_SERVICES = seoPages
  .filter((page) => page.kind === "technique")
  .map((page) => ({
    "@type": "MedicalTherapy",
    name: page.medicalAbout,
    alternateName: page.alternateNames,
    url: abs(page.path),
  }));

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": IDS.website,
    name: site.brand,
    alternateName: "Dr Gaurav Jaswal",
    url: `${SITE_URL}/`,
    inLanguage: "en-IN",
    about: ref(IDS.physician),
    publisher: ref(IDS.org),
  };
}

export function orgNode() {
  return {
    "@type": "Organization",
    "@id": IDS.org,
    name: site.brand,
    url: `${SITE_URL}/`,
    description:
      "Radiation oncology practice of Dr Gaurav Jaswal in Talegaon Dabhade and Wagholi, Pune, Maharashtra, India.",
    logo: { "@type": "ImageObject", url: LOGO },
    image: ref(PORTRAIT_ID),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "appointments",
      telephone: site.tel,
      url: abs("/contact/"),
      areaServed: AREA_SERVED,
    },
    founder: ref(IDS.physician),
    subOrganization: ref(IDS.clinic),
  };
}

export function clinicNode() {
  return {
    "@type": ["MedicalClinic", "LocalBusiness"],
    "@id": IDS.clinic,
    name: site.practiceName,
    image: ref(PORTRAIT_ID),
    url: `${SITE_URL}/`,
    logo: LOGO,
    telephone: site.tel,
    address: ADDRESS,
    hasMap: site.mapUrl,
    geo: GEO,
    openingHoursSpecification: OPENING_HOURS,
    medicalSpecialty: "Oncologic",
    availableService: [
      {
        "@type": "MedicalProcedure",
        name: "Radiation oncology consultation and treatment planning",
        url: abs("/contact/"),
      },
      {
        "@type": "MedicalProcedure",
        name: "Cancer and radiation treatment second opinion",
        url: abs("/second-opinion/"),
      },
      ...TECHNIQUE_SERVICES,
    ],
    isAcceptingNewPatients: true,
    employee: ref(IDS.physician),
    areaServed: AREA_SERVED,
  };
}

const KNOWS_ABOUT = [
  "radiation oncology",
  "radiation therapy",
  "cancer treatment planning",
  "head and neck cancer",
  "breast cancer",
  "cervical cancer",
  "gastrointestinal cancers",
  "lung cancer",
  "prostate cancer",
  "brain tumours",
  "lymphoma",
  "bone metastases",
  "palliative radiation",
  "IMRT",
  "VMAT",
  "IGRT",
  "SRS",
  "SBRT",
  "HDR brachytherapy",
  "helical tomotherapy",
];

export function physicianNode() {
  return {
    "@type": ["Physician", "Person"],
    "@id": IDS.physician,
    name: site.name,
    honorificPrefix: "Dr.",
    honorificSuffix: site.degrees,
    jobTitle: site.jobTitle,
    description:
      "Dr Gaurav Jaswal is a radiation oncologist in Talegaon Dabhade and Wagholi, Pune. He trained in Punjab and set up and led radiation oncology services in Maharashtra, Gujarat and Haryana.",
    identifier: {
      "@type": "PropertyValue",
      propertyID: `${site.registration.council} registration`,
      value: site.registration.number,
      url: site.registration.verificationUrl,
    },
    image: portraitNode(),
    url: abs("/about/"),
    medicalSpecialty: "Oncologic",
    knowsAbout: KNOWS_ABOUT,
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: "MBBS",
        recognizedBy: {
          "@type": "CollegeOrUniversity",
          name: "Baba Farid University of Health Sciences",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: "MD in Radiation Oncology",
        recognizedBy: {
          "@type": "CollegeOrUniversity",
          name: "Guru Gobind Singh Medical College, Faridkot",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Medical registration",
        name: `${site.registration.council} Registration No. ${site.registration.number}`,
        recognizedBy: {
          "@type": "Organization",
          name: site.registration.council,
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certification",
        name: "ECFMG Certification, 2014",
        recognizedBy: {
          "@type": "Organization",
          name: "Educational Commission for Foreign Medical Graduates",
        },
      },
    ],
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Guru Gobind Singh Medical College, Faridkot",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Baba Farid University of Health Sciences",
      },
    ],
    memberOf: [
      {
        "@type": "Organization",
        name: "Association of Radiation Oncologists of India",
      },
      {
        "@type": "Organization",
        name: "Sigma Xi, The Scientific Research Honor Society",
      },
    ],
    award: "First prize, best proffered paper, NZAROI-CON 2018",
    worksFor: ref(IDS.clinic),
    sameAs: [site.mapUrl],
    areaServed: AREA_SERVED,
    address: ADDRESS,
    telephone: site.tel,
  };
}

/** Compact entity definitions used on medical content pages. */
export function entityStubs() {
  return [
    {
      "@type": ["Physician", "Person"],
      "@id": IDS.physician,
      name: site.name,
      url: abs("/about/"),
      image: portraitNode(),
      medicalSpecialty: "Oncologic",
      identifier: {
        "@type": "PropertyValue",
        propertyID: `${site.registration.council} registration`,
        value: site.registration.number,
      },
      telephone: site.tel,
      address: ADDRESS,
      worksFor: ref(IDS.clinic),
    },
    {
      "@type": ["MedicalClinic", "LocalBusiness"],
      "@id": IDS.clinic,
      name: site.practiceName,
      url: `${SITE_URL}/`,
      medicalSpecialty: "Oncologic",
      hasMap: site.mapUrl,
      telephone: site.tel,
      address: ADDRESS,
      geo: GEO,
      openingHoursSpecification: OPENING_HOURS,
    },
  ];
}

export function breadcrumbNode(url: string, items: { name: string; url?: string }[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url ? { item: item.url } : {}),
    })),
  };
}

export function faqNode(url: string, faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

function baseWebpageNode(page: SeoPage, type = "WebPage") {
  const url = abs(page.path);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    headline: page.title,
    description: page.description,
    image: ref(PORTRAIT_ID),
    inLanguage: "en-IN",
    isPartOf: ref(IDS.website),
    publisher: ref(IDS.org),
    ...(page.kind === "home" ? {} : { breadcrumb: ref(`${url}#breadcrumb`) }),
    dateModified: page.dateModified,
    ...(page.datePublished ? { datePublished: page.datePublished } : {}),
    ...(page.keywords?.length ? { keywords: page.keywords.join(", ") } : {}),
  };
}

function medicalAboutNode(page: SeoPage) {
  if (!page.medicalAbout) return undefined;
  const type =
    page.kind === "condition"
      ? "MedicalCondition"
      : page.kind === "service"
        ? "Service"
        : "MedicalTherapy";
  const fragment = page.kind === "condition" ? "condition" : page.kind === "service" ? "service" : "therapy";
  return {
    "@type": type,
    "@id": `${abs(page.path)}#${fragment}`,
    name: page.medicalAbout,
    ...(page.alternateNames?.length ? { alternateName: page.alternateNames } : {}),
    url: abs(page.path),
    mainEntityOfPage: ref(`${abs(page.path)}#webpage`),
    ...therapyFor(page),
    ...(page.kind === "service" ? { provider: ref(IDS.clinic), serviceType: page.medicalAbout } : {}),
  };
}

/** Video shown on the talks page. uploadDate is the day it was added to this site. */
function talkVideoNode() {
  return {
    "@type": "VideoObject",
    "@id": `${abs("/talks/")}#rectal-cancer-video`,
    name: "Does rectal cancer always mean a bag for life?",
    description:
      "In this short video in Hindi, Dr Jaswal explains why rectal cancer does not always mean a lifelong stoma bag.",
    thumbnailUrl: abs("/img/talks/rectal-cancer-poster.jpg"),
    contentUrl: abs("/img/talks/rectal-cancer-explained.mp4"),
    uploadDate: "2026-12-10T00:00:00+05:30",
    duration: "PT2M18S",
    inLanguage: "hi",
    isPartOf: ref(`${abs("/talks/")}#webpage`),
  };
}

/** The IMRT, IGRT, SRS and brachytherapy pages describe a therapy given for cancer. */
function therapyFor(page: SeoPage) {
  if (page.kind === "condition") {
    return { possibleTreatment: { "@type": "MedicalTherapy", name: "Radiation therapy", url: abs("/treatments/") } };
  }
  return page.kind === "technique" ? { relevantSpecialty: "Oncologic" } : {};
}

export function medicalWebpageNode(page: SeoPage) {
  const about = medicalAboutNode(page);
  const aboutId = about?.["@id"] as string | undefined;
  return {
    ...baseWebpageNode(page, "MedicalWebPage"),
    ...(aboutId ? { about: ref(aboutId), mainEntity: ref(aboutId) } : {}),
    audience: { "@type": "Patient" },
    specialty: "Oncologic",
    ...(page.lastReviewed
      ? { author: ref(IDS.physician), reviewedBy: ref(IDS.physician), lastReviewed: page.lastReviewed }
      : {}),
  };
}

export function collectionNode(page: SeoPage) {
  const items = page.slug === "patient-guides"
    ? patientGuides.map((guide, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: guide.title,
        url: abs(patientGuidePath(guide.slug)),
      }))
    : seoPages
        .filter((child) => child.kind === "condition" || child.kind === "technique")
        .map((child, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: child.medicalAbout ?? child.title,
          url: abs(child.path),
        }));
  return {
    ...baseWebpageNode(page, "CollectionPage"),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items,
    },
  };
}

/** The hospital inauguration listed on the talks page. */
function talkEventNode() {
  return {
    "@type": "Event",
    "@id": `${abs("/talks/")}#nageshwar`,
    name: "Inauguration of Nageshwar Hospital, Pabal",
    startDate: "2026-12-13T16:05:00+05:30",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: "Nageshwar Hospital",
      address: { "@type": "PostalAddress", addressLocality: "Pabal", addressRegion: "Maharashtra", addressCountry: "IN" },
    },
    performer: ref(IDS.physician),
  };
}

function pageSpecificNode(page: SeoPage) {
  if (page.kind === "collection") return collectionNode(page);
  if (page.kind === "guide" && page.breadcrumb === "Patient Guides") return medicalWebpageNode(page);
  if ((page.kind === "condition" || page.kind === "technique" || page.kind === "guide" || page.kind === "service") && page.medicalAbout) {
    return medicalWebpageNode(page);
  }
  if (page.kind === "about") {
    return {
      ...baseWebpageNode(page, "ProfilePage"),
      mainEntity: ref(IDS.physician),
    };
  }
  if (page.kind === "contact") {
    return {
      ...baseWebpageNode(page, "ContactPage"),
      mainEntity: ref(IDS.clinic),
    };
  }
  if (page.kind === "home") {
    return {
      ...baseWebpageNode(page, "WebPage"),
      about: ref(IDS.physician),
      mainEntity: ref(IDS.physician),
    };
  }
  return baseWebpageNode(page);
}

function breadcrumbsFor(page: SeoPage) {
  if (page.kind === "home") return undefined;
  const url = abs(page.path);
  const items = [
    { name: "Home", url: abs("/") },
    ...(page.breadcrumb === "Treatments"
      ? [{ name: "Treatments", url: abs("/treatments/") }]
      : page.breadcrumb === "Patient Guides"
        ? [{ name: "Patient Guides", url: abs("/patient-guides/") }]
        : []),
    { name: page.title.split("|")[0].trim() },
  ];
  return breadcrumbNode(url, items);
}

function useFullEntities(page: SeoPage) {
  return ["home", "about", "contact"].includes(page.kind) || page.path === "/plan-your-visit/";
}

export function schemaForPage(page: SeoPage) {
  const url = abs(page.path);
  return graph(
    websiteNode(),
    orgNode(),
    ...(useFullEntities(page) ? [clinicNode(), physicianNode()] : entityStubs()),
    medicalAboutNode(page),
    pageSpecificNode(page),
    ...(page.path === "/talks/" ? [talkVideoNode(), talkEventNode()] : []),
    breadcrumbsFor(page),
    ...(page.faqs?.length ? [faqNode(url, page.faqs)] : []),
  );
}
