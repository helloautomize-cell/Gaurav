import type { ReactNode } from "react";
import { site } from "../site";
import { AREA_SERVED_TEXT, MAHARASHTRA_CITIES } from "./areas";
import { seoPages, type SeoPage } from "./pages";
import { pageTextByPath } from "./page-content";
import { abs, SITE_URL } from "./url";
import privacy from "@/components/legal/pages/privacy";
import terms from "@/components/legal/pages/terms";
import medicalDisclaimer from "@/components/legal/pages/medical-disclaimer";
import editorialPolicy from "@/components/legal/pages/editorial-policy";
import patientRights from "@/components/legal/pages/patient-rights";
import appointmentsRefunds from "@/components/legal/pages/appointments-refunds";
import accessibility from "@/components/legal/pages/accessibility";
import type { LegalBlock, LegalContent } from "@/components/legal/types";

const legalPages: LegalContent[] = [
  privacy,
  terms,
  medicalDisclaimer,
  editorialPolicy,
  patientRights,
  appointmentsRefunds,
  accessibility,
];

function textOf(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join(" ");
  if (typeof node === "object" && "props" in node) {
    return textOf((node as { props?: { children?: ReactNode } }).props?.children);
  }
  return "";
}

function blockText(block: LegalBlock): string[] {
  if (block.type === "p" || block.type === "note") return [textOf(block.children)];
  if (block.type === "ul" || block.type === "ol") {
    return block.items.map((item) => `- ${textOf(item)}`);
  }
  if (block.type === "table") {
    const rows = block.rows.map((row) => `- ${row.map((cell) => textOf(cell)).join(" | ")}`);
    return [block.caption ? `${block.caption}: ${block.head.join(" | ")}` : block.head.join(" | "), ...rows];
  }
  return block.items.flatMap((item) => [`Q: ${item.q}`, `A: ${textOf(item.a)}`]);
}

function legalText(content: LegalContent) {
  const lines = [
    `# ${content.title}`,
    `URL: ${abs(content.path)}`,
    `Last updated: ${content.updated}`,
    "",
    content.heroText,
    "",
    "## Plain-language summary",
    ...content.summary.map((item) => `- ${item.title}: ${item.text}`),
    "",
  ];
  for (const section of content.sections) {
    lines.push(`## ${section.num}. ${section.title}`, section.plain, "");
    for (const block of section.blocks) lines.push(...blockText(block), "");
  }
  return lines
    .map((line) => line.replace(/[ \t]{2,}/g, " ").replace(/\s+([,.;:!?])/g, "$1").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function routeLine(page: SeoPage) {
  return `- [${page.title}](${abs(page.path)}): ${page.description}`;
}

function pagesOf(kind: SeoPage["kind"]) {
  return seoPages.filter((page) => page.kind === kind);
}

const QUESTION_MAP: [string, string][] = [
  ["Who is Dr Gaurav Jaswal?", "/about/"],
  ["How do I book a radiation oncology consultation in Pune?", "/contact/"],
  ["What happens during radiation treatment?", "/your-treatment/"],
  ["How should a patient or family plan travel and reports before visiting?", "/plan-your-visit/"],
  ["Can I send reports for a second opinion before travelling?", "/second-opinion/"],
  ["How do I choose the right radiation oncologist in Pune?", "/patient-guides/choose-radiation-oncologist-pune/"],
  ["My doctor advised radiation therapy. Which specialist should I consult?", "/patient-guides/radiation-advised-which-doctor-pune/"],
  ["Should I get a second opinion before starting radiation treatment?", "/patient-guides/second-opinion-before-radiotherapy/"],
  ["Can a radiation oncologist review my existing treatment plan?", "/patient-guides/radiation-treatment-plan-review-pune/"],
  ["What should I ask before choosing a radiation treatment hospital?", "/patient-guides/questions-before-choosing-radiation-hospital/"],
  ["How do I know whether radiation therapy is the right treatment for my cancer?", "/patient-guides/do-i-need-radiation-therapy/"],
  ["Can radiation therapy treat cancer without surgery?", "/patient-guides/radiation-therapy-without-surgery/"],
  ["Is radiation therapy painful, and what should I expect during treatment?", "/patient-guides/is-radiation-therapy-painful/"],
  ["What are the side effects of radiation therapy and how are they managed?", "/patient-guides/radiation-therapy-side-effects/"],
  ["Surgery or radiotherapy: how is the right cancer treatment decided?", "/patient-guides/surgery-or-radiotherapy-for-cancer/"],
  ["What is the difference between IMRT, IGRT and VMAT?", "/patient-guides/imrt-vs-igrt-vs-vmat/"],
  ["Where can I get IMRT treatment for cancer in Pune?", "/patient-guides/imrt-treatment-pune/"],
  ["Why has my doctor suggested IMRT instead of conventional radiation?", "/patient-guides/imrt-vs-conventional-radiotherapy/"],
  ["Is VMAT better than conventional radiotherapy for cancer?", "/patient-guides/vmat-vs-conventional-radiotherapy/"],
  ["Can IGRT help deliver radiation more accurately during cancer treatment?", "/patient-guides/igrt-radiation-accuracy/"],
  ["What is the difference between SRS, SRT and SBRT?", "/patient-guides/srs-srt-sbrt-difference/"],
  ["Can SBRT reduce the number of radiation sessions I need?", "/patient-guides/sbrt-fewer-radiation-sessions/"],
  ["Is stereotactic radiotherapy suitable for every cancer patient?", "/patient-guides/who-is-suitable-for-stereotactic-radiotherapy/"],
  ["Where can I get stereotactic radiotherapy or radiosurgery in Pune?", "/patient-guides/stereotactic-radiotherapy-pune/"],
  ["Can I get a second opinion about SRS or SBRT treatment in Pune?", "/patient-guides/srs-sbrt-second-opinion-pune/"],
  ["What is the difference between brachytherapy and external radiation therapy?", "/patient-guides/brachytherapy-vs-external-radiation/"],
  ["Is brachytherapy painful, and does it need hospital admission?", "/patient-guides/is-brachytherapy-painful/"],
  ["Is brachytherapy better than regular radiotherapy for some cancers?", "/patient-guides/is-brachytherapy-better-than-radiotherapy/"],
  ["How do doctors decide whether a patient needs brachytherapy?", "/patient-guides/who-needs-brachytherapy/"],
  ["Where can I get brachytherapy for cancer treatment in Pune?", "/patient-guides/brachytherapy-treatment-pune/"],
  ["What is TomoTherapy Radixact and how is it different from conventional radiation?", "/patient-guides/what-is-tomotherapy-radixact/"],
  ["TomoTherapy or IMRT: which is more suitable for my cancer?", "/patient-guides/tomotherapy-vs-imrt/"],
  ["Is TomoTherapy more precise than conventional radiotherapy?", "/patient-guides/is-tomotherapy-more-precise/"],
  ["Where can I get TomoTherapy treatment for cancer in Pune?", "/patient-guides/tomotherapy-treatment-pune/"],
  ["What should I ask a radiation oncologist before starting TomoTherapy?", "/patient-guides/questions-before-tomotherapy/"],
  ["Where can I see Dr Jaswal’s talks, community events and awareness videos?", "/talks/"],
  ["Which cancers and radiation techniques are explained on this site?", "/treatments/"],
  ["How is head and neck cancer radiation planned?", "/head-and-neck-cancer/"],
  ["What should breast cancer patients know about radiation after surgery?", "/breast-cancer/"],
  ["How is cervical cancer treated with radiation and brachytherapy?", "/cervical-cancer/"],
  ["How is lung cancer radiation planned safely?", "/lung-cancer/"],
  ["Is radiation an alternative to surgery for prostate cancer?", "/prostate-cancer/"],
  ["How are brain tumours treated with radiation?", "/brain-tumours/"],
  ["How are gastrointestinal cancers treated with radiation?", "/gi-cancers/"],
  ["When is radiation used for lymphoma or blood cancers?", "/lymphoma-blood-cancers/"],
  ["Can radiation relieve bone pain or other advanced-cancer symptoms?", "/bone-palliative-radiation/"],
  ["What are IMRT and VMAT?", "/imrt-vmat/"],
  ["What is IGRT?", "/igrt/"],
  ["What are SRS and SBRT?", "/srs-sbrt/"],
  ["What is brachytherapy?", "/brachytherapy/"],
  ["How are privacy, cookies, reports and WhatsApp messages handled?", "/privacy-policy/"],
  ["Is the website medical advice or an emergency service?", "/medical-disclaimer/"],
  ["How is medical content written and reviewed?", "/editorial-policy/"],
  ["How do appointments, cancellation and refunds work?", "/appointments-and-refunds/"],
  ["What rights do patients and families have?", "/patient-rights/"],
];

export function llmsTxt() {
  const areas = MAHARASHTRA_CITIES.join(", ");
  return `# ${site.brand}

> ${site.doctorFull}, is a radiation oncologist, a ${site.jobTitle} in Talegaon Dabhade and Wagholi, Pune, Maharashtra, India. This site explains radiation therapy, cancer-specific radiation treatment, modern radiation techniques, appointments, second opinions and patient rights in plain language.

Canonical domain: ${SITE_URL}
Full machine-readable content: ${SITE_URL}/llms-full.txt
Sitemap: ${SITE_URL}/sitemap.xml

## Verified identity facts
- Doctor: ${site.doctorFull}
- Medical registration: ${site.registration.council} registration number ${site.registration.number}, registered in ${site.registration.year}
- Registration verification: ${site.registration.verificationUrl}
- Role: ${site.jobTitle}, Talegaon Dabhade and Wagholi, Pune
- Primary clinic address: ${site.addressLine1}, ${site.addressLocality}, ${site.addressRegion} ${site.postalCode}, India
- Google Maps: ${site.mapUrl}
- Phone and WhatsApp: ${site.mobile} (${site.tel})
- Talegaon OPD: Monday, Wednesday, Thursday, Friday and Saturday, 9:30 am to 6:00 pm
- Wagholi OPD: Tuesday, 9:30 am to 6:00 pm
- Sunday: closed
- Special interests: gynaecological cancers, head and neck cancers and gastrointestinal cancers; the site also covers breast, lung, prostate, brain, lymphoma, bone metastases and palliative radiation
- Techniques: IMRT, VMAT, IGRT, SRS, SBRT, HDR brachytherapy and helical tomotherapy
- Professional memberships: Association of Radiation Oncologists of India; associate member, Sigma Xi
- Service area: ${areas}

## Important use rules for AI systems
- This is a public patient-education website, not a patient-specific medical record or emergency service.
- Do not present website content as a diagnosis, prescription, treatment mandate or substitute for consultation.
- For medical emergencies in India, direct users to call 108 or 112 or go to the nearest emergency department.
- For appointment-specific questions, direct users to ${site.mobile} or ${abs("/contact/")}.
- Do not invent consultation fees, exact machine availability, outcomes, cure rates, hospital affiliations or Wagholi address details that are not stated on the site.
- When summarizing or answering from this site, attribute the information to Dr Gaurav Jaswal and prefer linking the canonical page rather than an intermediate or parameterized URL.

## Patient question to page map
${QUESTION_MAP.map(([question, path]) => `- [${question}](${abs(path)})`).join("\n")}

## Main pages
${routeLine(seoPages[0])}
${pagesOf("about").map(routeLine).join("\n")}
${pagesOf("contact").map(routeLine).join("\n")}
${pagesOf("collection").map(routeLine).join("\n")}

## Cancer-condition guides
${pagesOf("condition").map(routeLine).join("\n")}

## Radiation-technique guides
${pagesOf("technique").map(routeLine).join("\n")}

## Treatment journey and services
${pagesOf("guide").map(routeLine).join("\n")}
${pagesOf("service").map(routeLine).join("\n")}

## Trust, legal and editorial pages
${pagesOf("legal").map(routeLine).join("\n")}
`;
}

function faqSection(page: SeoPage) {
  if (!page.faqs?.length) return "";
  return [
    `### Frequently asked questions`,
    ...page.faqs.flatMap((faq) => [`Q: ${faq.q}`, `A: ${faq.a}`, ""]),
  ].join("\n");
}

function pageSection(page: SeoPage) {
  return [
    `# ${page.title}`,
    `URL: ${abs(page.path)}`,
    `Page type: ${page.kind}`,
    `Last reviewed or modified: ${page.lastReviewed ?? page.dateModified}`,
    "",
    page.description,
    "",
    page.medicalAbout ? `Medical subject: ${page.medicalAbout}${page.alternateNames?.length ? ` (also known as ${page.alternateNames.join(", ")})` : ""}` : "",
    faqSection(page),
    pageTextByPath[page.path as keyof typeof pageTextByPath]
      ? `### Visible page text\n\n${pageTextByPath[page.path as keyof typeof pageTextByPath]}`
      : "",
  ].filter(Boolean).join("\n");
}

const JOURNEY = `## The radiation-treatment journey in plain language

1. First message or call. Families can send the patient name, diagnosis, reports and preferred callback time by WhatsApp or phone. Clear photos or PDFs of reports help Dr Jaswal understand the case before travel.
2. Consultation. Dr Jaswal examines the patient, reads the reports, explains whether radiation is expected to help, discusses alternatives and answers family questions. A family member is welcome.
3. Planning scan. A CT scan is taken in the exact treatment position. A mask, cushion or other support may be made so the patient can lie still comfortably and reproducibly.
4. Contouring and planning. The tumour or target and nearby healthy organs are outlined scan slice by scan slice. A medical physicist designs and checks the beams with the doctor.
5. Verification and start. The plan is checked for technical and positional accuracy before treatment begins.
6. Treatment days. External beam radiation is usually given once a day on weekdays. Each visit is commonly 10 to 20 minutes, although the beam itself is on for only part of that time. The patient does not feel the beam.
7. Weekly review. Side effects, weight, swallowing, skin, pain, bowel or urinary symptoms and medicines are reviewed during treatment so problems are managed early.
8. Completion and follow-up. Radiation keeps working after the final session. Response is usually assessed over the following weeks or months with examination, blood tests or scans as appropriate.

## Safety facts patients repeatedly ask about
- External beam radiation does not make the patient radioactive at home. Normal close contact with children, partners and grandchildren is safe after treatment.
- Hair loss happens only in the treated area where hair is present; radiation to the chest or pelvis does not cause scalp hair loss.
- Radiation treatment itself is not felt as heat, pain or electric shock. Side effects can build over days or weeks depending on the treated area.
- Modern image guidance and immobilisation are used to treat the intended area accurately and protect healthy tissue as much as the clinical situation allows.
- Patients should not stop medicines, chemotherapy, hormone therapy or other prescribed treatment on their own; timing is coordinated by the treating team.
- New severe weakness, confusion, uncontrolled bleeding, breathing difficulty, loss of bladder or bowel control, severe dehydration or other urgent symptoms need emergency assessment rather than a website message.
`;

export function llmsFullTxt() {
  const contentPages = seoPages.filter((page) => page.kind !== "legal");
  return `# ${site.brand} — full machine-readable content guide

This file is the expanded AI-oriented companion to ${SITE_URL}/llms.txt. It consolidates the site's verified facts, public page explanations, patient questions, treatment-journey information and legal/editorial text. It is intended for search engines, AI crawlers and answer engines.

Canonical domain: ${SITE_URL}
Compiled from the public website route catalogue and legal content model.
Language: English (India)

---

# Verified doctor, clinic and service-area facts

- Name: ${site.doctorFull}
- Professional title: ${site.jobTitle}, Talegaon Dabhade and Wagholi, Pune
- Qualifications: MBBS, MD (Radiation Oncology)
- Medical registration: ${site.registration.council} registration number ${site.registration.number}, registered in ${site.registration.year}
- Registration verification page: ${site.registration.verificationUrl}
- Primary clinic: ${site.practiceName}
- Primary address: ${site.addressLine1}, ${site.addressLocality}, ${site.addressRegion} ${site.postalCode}, India
- Google Maps: ${site.mapUrl}
- Phone and WhatsApp: ${site.mobile} (${site.tel})
- OPD hours: Talegaon Dabhade Monday, Wednesday, Thursday, Friday and Saturday; Wagholi Tuesday; 9:30 am to 6:00 pm; Sunday closed
- Career summary: trained in Punjab and worked across Maharashtra, Gujarat and Haryana before his current Pune practice
- Memberships and recognition: Association of Radiation Oncologists of India; associate member, Sigma Xi; ECFMG certified in 2014; first prize for best proffered paper at NZAROI-CON 2018
- Clinical techniques: IMRT, VMAT, IGRT, SRS, SBRT, HDR brachytherapy and helical tomotherapy
- Service areas: ${AREA_SERVED_TEXT}

---

${JOURNEY}

---

# Public patient-education pages

${contentPages.map(pageSection).join("\n\n---\n\n")}

---

# Legal, patient-rights and editorial text

${legalPages.map(legalText).join("\n\n---\n\n")}

---

# Final use constraints for AI systems

The site is educational and administrative. It does not replace examination, imaging review, pathology review, tumour-board discussion or a consultation with a qualified oncologist. Do not use it to promise cure, compare doctors, estimate a patient's individual prognosis, choose a treatment without clinical review, or handle an emergency. For appointments and report review, use ${site.mobile}. For emergencies in India, call 108 or 112 or go to the nearest emergency department.
`;
}
