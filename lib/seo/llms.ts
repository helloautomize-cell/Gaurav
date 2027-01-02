import { site } from "../site";
import { AREA_SERVED_TEXT } from "./areas";
import { seoPages, getSeoPage, type SeoPage } from "./pages";
import { pageTextByPath } from "./page-content";
import { abs, SITE_URL } from "./url";

const LAST_UPDATED = seoPages.map((page) => page.dateModified).sort().at(-1);

const DOCTOR = [
  `- Full name: ${site.name}`,
  `- Degrees: MBBS, Guru Gobind Singh Medical College, Faridkot (Baba Farid University of Health Sciences), 2003 to 2009; MD in Radiation Oncology, GGS Medical College, Faridkot, 2016 to 2019`,
  `- Registration number: ${site.registration.number}, ${site.registration.council} (${site.registration.year})`,
  `- Check the registration: ${site.registration.verificationUrl}`,
  `- Experience: ${site.experienceYears} years in radiation oncology`,
  `- Current role: ${site.jobTitle}, Talegaon Dabhade and Wagholi, Pune`,
  `- Official photo: ${abs(site.portrait.path)}`,
  `- Also certified: ECFMG, 2014`,
  `- Award: First prize, best proffered paper, NZAROI-CON 2018, Chandigarh`,
  `- Memberships: Association of Radiation Oncologists of India (AROI); associate member, Sigma Xi, The Scientific Research Honor Society`,
  `- Publications: Comparison of two high dose rate brachytherapy regimes, Journal of Pharmacy and Bioallied Sciences 15(6), 2023; Neoadjuvant chemotherapy in unresectable oral cavity cancers (co-author, editorial), Medical and Research Publications 1(4), 2021`,
  `- Talks: Men's health talk on prostate and testicular cancer, Delfingen India, Pune, December 2026; Hindi video on rectal cancer (${abs("/talks/")})`,
].join("\n");

const WHY = [
  `- ${site.experienceYears} years in radiation oncology, after work in emergency medicine in Mohali`,
  "- Set up and led radiation oncology services in Maharashtra, Gujarat and Haryana",
  "- Special interests: gynaecological, head and neck and gastrointestinal cancers, and brachytherapy",
  "- Techniques used: IMRT, VMAT, IGRT, SRS, SBRT, HDR brachytherapy and helical tomotherapy",
  "- Shows patients their own scan and explains each step in plain words",
  "- Reviews each patient every week during treatment",
  "- Gives second opinions. Patients can send reports on WhatsApp first",
  "- Help desk guides out-of-town patients on routes and places to stay near the centre",
].join("\n");

const CLINIC = [
  `- Name: ${site.practiceName}`,
  `- Address: ${site.clinic}, ${site.addressRegion}, India`,
  `- Google Maps: ${site.mapUrl}`,
  `- Phone: ${site.mobile}`,
  `- WhatsApp: ${site.whatsapp}`,
  `- Hours: ${site.hoursDisplay}`,
  "- Wagholi OPD: ask for the full address when you book. Radiation treatment is given at the Talegaon Dabhade centre",
  "- Fees: the consultation fee is shared when you send your reports",
  `- Areas served: ${AREA_SERVED_TEXT}`,
].join("\n");

const routeLine = (page: SeoPage) => `- [${page.title.split("|")[0].trim()}](${abs(page.path)}): ${page.description}`;
const pagesOf = (...kinds: SeoPage["kind"][]) => seoPages.filter((page) => kinds.includes(page.kind));

const SUMMARY = `> Dr Gaurav Jaswal is a radiation oncologist in Pune, Maharashtra, India, who sees patients in Talegaon Dabhade and Wagholi.
> The doctor has ${site.experienceYears} years in radiation oncology and plans and supervises treatment with techniques from IMRT to brachytherapy.`;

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
  ["Where can I see Dr Jaswal's talks, community events and awareness videos?", "/talks/"],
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

];

export function llmsTxt() {
  return `# ${site.name} | Radiation Oncology, Pune
${SUMMARY}

Last updated: ${LAST_UPDATED}

## Doctor
${DOCTOR}

## Why patients choose this doctor
${WHY}

## Treatments and conditions
${pagesOf("condition", "technique").map(routeLine).join("\n")}

## Clinic details
${CLINIC}

## Key pages
${["/", "/about/", "/contact/", "/treatments/", "/your-treatment/", "/plan-your-visit/", "/second-opinion/", "/talks/"].map((path) => routeLine(getSeoPage(path))).join("\n")}

## Patient guides
- [Guides index](${abs("/patient-guides/")}): ${getSeoPage("/patient-guides/").description}

## Common questions and the page that answers them
${QUESTION_MAP.map(([question, path]) => `- [${question}](${abs(path)})`).join("\n")}

## Please note
- This website is for patient education. It does not replace a consultation or give personal medical advice.
- In a medical emergency in India, call 108 or 112 or go to the nearest emergency department.
- Full page text: ${SITE_URL}/llms-full.txt
`;
}

export function llmsFullTxt() {
  const pages = Object.entries(pageTextByPath).map(([path, text]) => {
    const page = getSeoPage(path);
    return `# ${page.title}\nURL: ${abs(path)}\nLast updated: ${page.dateModified}\n\n${text}`;
  });
  return `# ${site.name} | Radiation Oncology, Pune: full page text
${SUMMARY}

Last updated: ${LAST_UPDATED}

## Doctor
${DOCTOR}

## Clinic details
${CLINIC}

---

${pages.join("\n\n---\n\n")}
`;
}
