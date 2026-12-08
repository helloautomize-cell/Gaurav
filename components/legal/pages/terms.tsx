import Link from "next/link";
import type { LegalContent } from "../types";

const terms: LegalContent = {
  slug: "terms",
  path: "/terms/",
  eyebrow: "Terms",
  title: "Terms of Use",
  heroTitle: <>Terms of use, <em>without the fog.</em></>,
  heroText: "What this website is for, what it is not, how appointments and content should be used, and the professional boundaries that apply to a radiation oncologist’s website in India.",
  updated: "8 December 2026",
  readingTime: "About 9 minutes",
  summary: [
    { title: "Education, not advice", text: "The website explains cancer and radiation treatment in general. Personal advice comes only after consultation." },
    { title: "No emergency service", text: "The website and clinic line are not for emergencies. Call 108 or 112, or go to the nearest emergency department." },
    { title: "No promised results", text: "Radiation outcomes, side effects and recovery vary. Nothing here is a guarantee or cure claim." },
    { title: "Clear boundaries", text: "Appointments, consent, fees and records follow the rules of the treating clinic or hospital." },
  ],
  sections: [
    {
      id: "acceptance",
      num: "01",
      title: "About these terms",
      plain: "Using this website means you accept these terms.",
      blocks: [
        { type: "p", children: <>These terms apply to the website operated for <strong>Dr Gaurav Jaswal</strong>, MBBS, MD (Radiation Oncology), Punjab Medical Council registration 39158, and to the information, tools and contact links published on it. By using the website, you agree to these terms. If you do not agree, please do not use the website.</> },
        { type: "p", children: <>The <Link href="/privacy-policy/">Privacy Policy</Link> explains how personal information is handled. The <Link href="/medical-disclaimer/">Medical Disclaimer</Link> explains the limits of health information on this website. Those pages form part of these terms.</> },
      ],
    },
    {
      id: "purpose",
      num: "02",
      title: "What this website is for",
      plain: "It helps you understand radiation treatment and prepare for a real consultation.",
      blocks: [
        { type: "p", children: <>The website provides general education about cancer, radiation therapy, treatment techniques, planning visits, second opinions and what patients may experience. It is intended for patients, families and caregivers who want clear information before or after meeting a doctor.</> },
        { type: "p", children: <>It is not a medical record system, emergency service, online consultation platform, diagnostic tool or substitute for examination and multidisciplinary decision-making.</> },
      ],
    },
    {
      id: "no-doctor-patient-relationship",
      num: "03",
      title: "No doctor–patient relationship through the website",
      plain: "Reading, messaging or booking online does not make you a patient yet.",
      blocks: [
        { type: "p", children: <>A doctor–patient relationship begins only after a consultation and acceptance of care through the clinic or hospital. Sending a WhatsApp message, reports or an appointment request does not by itself create that relationship.</> },
        { type: "p", children: <>The clinic team may answer administrative questions and Dr Jaswal may indicate whether a consultation or second opinion is appropriate. Personal medical advice, a radiation recommendation, a prescription or a treatment decision requires proper review of reports, examination and often discussion with other specialists.</> },
      ],
    },
    {
      id: "emergencies",
      num: "04",
      title: "Emergencies and urgent symptoms",
      plain: "Do not wait for a website or WhatsApp reply in an emergency.",
      blocks: [
        { type: "p", children: <>This website, the booking form, WhatsApp and the clinic phone line are not emergency services. Messages may not be seen immediately and may be answered only during working hours.</> },
        { type: "p", children: <>For severe breathing difficulty, uncontrolled bleeding, loss of consciousness, new paralysis, seizures, severe uncontrolled pain, very high fever or any other emergency, <strong>call 108 or 112, or go to the nearest emergency department</strong>. After emergency care, the treating team can coordinate follow-up.</> },
      ],
    },
    {
      id: "no-guarantee",
      num: "05",
      title: "No guarantee of results",
      plain: "Honest probabilities, never promises.",
      blocks: [
        { type: "p", children: <>Radiation therapy can cure, control or relieve cancer in many situations, but no treatment works for everyone. Outcomes depend on the cancer type and stage, previous treatment, general health, tumour biology, treatment completion and other factors.</> },
        { type: "p", children: <>Statistics, recovery timelines, response rates and side-effect frequencies on this website describe groups of patients or published evidence. They do not predict exactly what will happen to you. Nothing on this website is a cure claim, a guaranteed outcome or a comparison claiming superiority over another doctor or centre.</> },
      ],
    },
    {
      id: "illustrations-and-tools",
      num: "06",
      title: "Illustrations, tools and example dose maps",
      plain: "Educational pictures are not your scan, and interactive tools are not planning systems.",
      blocks: [
        { type: "p", children: <>Dose maps, anatomy diagrams, treatment timelines, checklists and interactive illustrations are simplified teaching aids. They are examples only and do not show a real patient’s tumour, organs, radiation dose or treatment plan unless clearly stated and properly consented.</> },
        { type: "p", children: <>A real radiation plan is created by trained professionals using licensed planning software, imaging, quality assurance and doctor approval. Never make a treatment decision from a website illustration.</> },
      ],
    },
    {
      id: "appointments-and-fees",
      num: "07",
      title: "Appointments, fees and hospital rules",
      plain: "The clinic confirms appointments; the treating centre’s registration, billing and consent processes apply.",
      blocks: [
        { type: "p", children: <>An appointment is confirmed only when the clinic team confirms a date, time and location by phone or WhatsApp. OPD timing and location can change because of hospital duties, emergencies, machine schedules or leave.</> },
        { type: "p", children: <>Consultation, imaging, planning, radiation treatment, medicines and admission charges may be billed by the hospital or treating centre according to its own rates and policies. A written estimate should be requested before planned treatment. Details are explained on the <Link href="/appointments-and-refunds/">Appointments and Refunds</Link> page.</> },
      ],
    },
    {
      id: "consent-and-procedures",
      num: "08",
      title: "Consent, procedures and treatment decisions",
      plain: "No radiation treatment begins without explanation and informed consent.",
      blocks: [
        { type: "p", children: <>Before radiation therapy or a procedure, the treating team explains the purpose, expected benefit, important risks, alternatives, approximate number of sessions and what recovery may involve. Written consent is taken through the hospital or centre where treatment occurs.</> },
        { type: "p", children: <>You may ask questions, request time, seek a second opinion, or decline treatment. In complex cancer care, recommendations may also depend on a multidisciplinary tumour board or input from surgical and medical oncology.</> },
      ],
    },
    {
      id: "professional-framework",
      num: "09",
      title: "Professional and radiation-safety framework",
      plain: "Medical practice and radiotherapy are regulated activities.",
      blocks: [
        { type: "p", children: <>Dr Gaurav Jaswal is registered with the Punjab Medical Council, registration 39158, and practises within applicable Indian medical professional-conduct requirements. Radiation treatment is delivered only in licensed facilities using trained staff, quality assurance and radiation-safety procedures required for radiotherapy equipment.</> },
        { type: "p", children: <>This website avoids testimonials, cure claims, guaranteed success claims and comparative advertising that would be inappropriate for a medical professional. Experience numbers and credentials, where shown, describe background rather than a promise of outcome.</> },
      ],
    },
    {
      id: "acceptable-use",
      num: "10",
      title: "Using this website fairly",
      plain: "Read and share for personal understanding; do not misuse or copy it commercially.",
      blocks: [
        { type: "ul", items: [
          <>You may read, print or share links for personal, non-commercial use.</>,
          <>Do not copy substantial parts of the website for commercial use without written permission.</>,
          <>Do not try to access restricted systems, disrupt the website, scrape it in a way that harms service, or introduce malicious code.</>,
          <>Do not use the content to self-diagnose, self-medicate or advise others as if you were a medical professional.</>,
        ] },
      ],
    },
    {
      id: "intellectual-property",
      num: "11",
      title: "Content, copyright and credits",
      plain: "The words, design and illustrations belong to the website owner or licensors unless credited otherwise.",
      blocks: [
        { type: "p", children: <>Text, illustrations, photographs, page design and interactive elements on this website are protected by copyright and may not be reproduced commercially without permission. Medical guideline names, journal names and third-party marks belong to their respective owners.</> },
        { type: "p", children: <>Some images may be labelled as AI-generated or illustrative. Labels are part of the content and should not be removed when a page is shared.</> },
      ],
    },
    {
      id: "links-and-liability",
      num: "12",
      title: "External links and limits of liability",
      plain: "We choose links carefully, but outside websites and the use of general information are outside our control.",
      blocks: [
        { type: "p", children: <>Pages may link to maps, professional organisations, medical resources or other outside websites. Those sites have their own content, availability, terms and privacy practices. A link does not mean every statement on that site is endorsed.</> },
        { type: "p", children: <>Reasonable care is taken to keep this website accurate and available, but it may contain errors, may be updated after publication, and may be unavailable during maintenance. To the extent permitted by law, liability is not accepted for loss arising from reliance on general website information. Nothing in these terms removes rights you have under applicable consumer or medical law.</> },
      ],
    },
    {
      id: "governing-law-and-changes",
      num: "13",
      title: "Governing law, changes and contact",
      plain: "Indian law applies, and the date at the top shows the current version.",
      blocks: [
        { type: "p", children: <>These terms are governed by the laws of India. Subject to applicable law, disputes relating to this website are subject to the jurisdiction of courts in Pune, Maharashtra.</> },
        { type: "p", children: <>These terms may be updated when the website or clinic processes change. The date at the top shows the latest version. Questions can be sent by WhatsApp or phone to <a href="tel:+917009521950">+91 70095 21950</a>.</> },
      ],
    },
  ],
  ctaTitle: <>Clear terms make <em>calmer decisions.</em></>,
  ctaText: "If anything on this page is unclear, ask before you book or share reports. The team will explain it in plain words.",
};

export default terms;
