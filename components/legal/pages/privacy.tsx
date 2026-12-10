import Link from "next/link";
import type { LegalContent } from "../types";

const privacy: LegalContent = {
  slug: "privacy-policy",
  path: "/privacy-policy/",
  eyebrow: "Privacy",
  title: "Privacy Policy",
  heroTitle: <>Your privacy, <em>in plain words.</em></>,
  heroText: "How Dr Gaurav Jaswal’s clinic collects, uses, shares and protects personal and health information when you use this website, send a message, or come for a consultation in Pune.",
  updated: "8 December 2026",
  readingTime: "About 11 minutes",
  summary: [
    { title: "Used for your care", text: "Information is used to answer you, book visits, plan treatment, maintain records and meet legal duties. It is never sold." },
    { title: "Health details are sensitive", text: "Reports, scans, treatment-planning images and messages about cancer care are handled as confidential health information." },
    { title: "The hospital keeps records too", text: "Care is provided at the hospital or centre where you are treated, which maintains its own official medical records and privacy procedures." },
    { title: "You have choices", text: "You can ask what information is held, correct it, withdraw non-essential consent, or raise a concern." },
  ],
  sections: [
    {
      id: "who-we-are",
      num: "01",
      title: "Who we are",
      plain: "The clinic and website named here are responsible for the contact channels described on this page.",
      blocks: [
        { type: "p", children: <>This policy applies to the website and patient contact channels operated for <strong>Dr Gaurav Jaswal</strong>, MBBS, MD (Radiation Oncology), Punjab Medical Council registration 39158. Dr Jaswal consults at <strong>Talegaon Dabhade</strong>, Gate No. 1, Talegaon Chakan Road, Talegaon Dabhade, Maval, Pune 410507, and at a Tuesday OPD in Wagholi, Pune.</> },
        { type: "p", children: <>For privacy questions about this website, appointment messages or reports sent to the clinic line, contact the clinic on <a href="tel:+917009521950">+91 70095 21950</a> or <a href="https://wa.me/917009521950" target="_blank" rel="noopener">WhatsApp</a>. The hospital may separately be responsible for records created as part of your registered hospital care.</> },
      ],
    },
    {
      id: "scope",
      num: "02",
      title: "What this policy covers",
      plain: "It covers the website, WhatsApp, phone calls, appointment requests and information you bring or send.",
      blocks: [
        { type: "p", children: <>This policy explains how personal information is handled when you:</> },
        { type: "ul", items: [
          <>read this website or use its forms and links;</>,
          <>call or message the clinic about an appointment or second opinion;</>,
          <>send reports, scans, prescriptions or other medical documents;</>,
          <>attend a consultation, planning scan, radiation treatment session or follow-up visit;</>,
          <>are a family member, caregiver or guardian contacting the clinic for a patient.</>,
        ] },
        { type: "p", children: <>It does not control the independent privacy practices of WhatsApp, Google Maps, telephone networks, referring doctors, laboratories, hospitals or payment providers. Their own policies also apply.</> },
      ],
    },
    {
      id: "information-we-collect",
      num: "03",
      title: "Information we collect",
      plain: "Only what is needed to respond, plan care and keep accurate medical records.",
      blocks: [
        {
          type: "table",
          caption: "Types of information",
          head: ["Type", "Examples", "Where it comes from"],
          rows: [
            [<>Identity and contact</>, <>Name, age, phone number, city or address, and the details of a parent, guardian or caregiver where needed</>, <>You, or the person booking for you</>],
            [<>Health information</>, <>Diagnosis, symptoms, biopsy and pathology reports, scan reports, treatment history, medicines, allergies, examination findings and prescriptions</>, <>You, your doctors, reports you share, and the treating team</>],
            [<>Radiation planning information</>, <>CT simulation images, contours, dose plans, treatment records, setup images and treatment notes</>, <>The radiotherapy planning and treatment systems at the treating centre</>],
            [<>Appointment information</>, <>Preferred date, location, reason for visit, confirmation messages and follow-up instructions</>, <>You and the clinic team</>],
            [<>Billing information</>, <>Bills, receipts, payment references and insurance or reimbursement documents</>, <>The hospital billing desk or payment provider</>],
            [<>Technical information</>, <>Basic browser or device information needed to display the website</>, <>Your browser</>],
          ],
        },
        { type: "p", children: <>Cancer-related information is sensitive personal information. It is collected because it is needed for safe medical care, not for advertising or profiling.</> },
      ],
    },
    {
      id: "why-we-use-it",
      num: "04",
      title: "Why we use it",
      plain: "To treat you safely, coordinate care, maintain records and follow the law.",
      blocks: [
        { type: "ul", items: [
          <><strong>Communication:</strong> confirming appointments, answering questions, and sharing instructions you ask for.</>,
          <><strong>Consultation and treatment:</strong> understanding your diagnosis, planning radiation therapy, checking treatment tolerance and arranging follow-up.</>,
          <><strong>Continuity:</strong> keeping accurate records so the team treating you can see what was discussed and done.</>,
          <><strong>Billing and administration:</strong> consultation fees, hospital accounts, insurance documentation and receipts.</>,
          <><strong>Safety and quality:</strong> checking treatment delivery, reviewing outcomes, preventing errors and meeting radiation-safety requirements.</>,
          <><strong>Legal duties:</strong> maintaining medical records, responding to lawful requests, and meeting obligations that apply to doctors, hospitals and radiotherapy facilities.</>,
        ] },
        { type: "p", children: <>Your information is not sold. Your medical details are not used for advertising. Photographs, scans, case details or patient stories are not published for marketing unless you give separate explicit permission, and even then identifying details are removed where possible.</> },
      ],
    },
    {
      id: "consent",
      num: "05",
      title: "Consent",
      plain: "You choose what to share, with some information needed for safe care or required by law.",
      blocks: [
        { type: "p", children: <>When you contact the clinic or submit details through a form that opens WhatsApp, you choose to share those details with the clinic. Before treatment, the consent process is more formal: the doctor explains the proposed treatment, likely benefits, risks, alternatives and the option of no treatment, and written consent is taken according to the hospital’s process.</> },
        { type: "p", children: <>You may withdraw consent for optional communication or non-essential use at any time. Withdrawal does not undo use that has already happened, and it does not remove records that must be kept for medical or legal reasons. If essential information is withheld, the doctor will explain how that may affect safe advice or treatment.</> },
      ],
    },
    {
      id: "children-and-guardians",
      num: "06",
      title: "Children, guardians and caregivers",
      plain: "For a child or someone unable to decide, a parent, guardian or authorised caregiver is involved.",
      blocks: [
        { type: "p", children: <>If the patient is under 18, appointment and medical information is normally shared with a parent or lawful guardian. For an adult who cannot make decisions independently, information may be shared with an authorised caregiver or representative as permitted by law and the hospital’s policy.</> },
        { type: "p", children: <>Please tell the clinic who is allowed to receive updates, collect reports or speak with the team. Without clear permission, family members are not automatically given detailed medical information.</> },
      ],
    },
    {
      id: "messages-and-phone",
      num: "07",
      title: "WhatsApp, phone calls and online forms",
      plain: "Booking messages should stay brief. Reports can be sent when needed, but WhatsApp is still a third-party service.",
      blocks: [
        { type: "p", children: <>The appointment form on this website does not send information to a website database. It creates a message on your own device and opens WhatsApp. Nothing is sent until you press Send in WhatsApp. WhatsApp is operated by a third party and its own privacy policy applies.</> },
        { type: "ul", items: [
          <>You do not need to describe detailed symptoms just to request an appointment.</>,
          <>Send clear photos or PDFs of reports only when they are needed for review.</>,
          <>Do not send another person’s reports unless you are authorised to share them.</>,
          <>If you use a shared phone, consider WhatsApp’s privacy lock and remember that the chat remains in your WhatsApp app.</>,
        ] },
        { type: "p", children: <>Phone calls are answered during clinic working hours. The clinic line is not an emergency service.</> },
      ],
    },
    {
      id: "cookies",
      num: "08",
      title: "This website, cookies and local storage",
      plain: "The website is designed to store very little, and it does not use your cancer-related browsing for advertising.",
      blocks: [
        { type: "p", children: <>This website does not ask you to create an account. It does not use advertising cookies, remarketing pixels or social-media tracking scripts. Fonts are loaded through the website software, and the map on the contact page loads only after you choose to open it.</> },
        { type: "p", children: <>Some preferences, such as text size or checklist selections, may be stored in your own browser so the page works as expected. These preferences stay on your device and can be cleared through your browser settings. If analytics or a cookie-consent tool is added in the future, this policy will be updated before optional tracking is turned on.</> },
        { type: "p", children: <>Google Maps is a third-party service. If you load the embedded map, Google may collect technical information according to its own privacy policy. You can use the written address and directions instead.</> },
      ],
    },
    {
      id: "sharing",
      num: "09",
      title: "Who information may be shared with",
      plain: "Only people involved in your care, services needed to run the clinic, or authorities where the law requires it.",
      blocks: [
        { type: "ul", items: [
          <><strong>The treating team:</strong> doctors, radiation therapists, nurses, medical physicists, dietitians and other staff involved in your care.</>,
          <><strong>The hospital or centre:</strong> registration, billing, medical-records, imaging, laboratory and treatment teams at the hospital or centre where you are treated or another treating centre you choose.</>,
          <><strong>Your other doctors:</strong> surgeons, medical oncologists, pathologists, radiologists or referring doctors, when coordination is needed and you have not objected.</>,
          <><strong>Service providers:</strong> secure record, messaging, payment, hosting or technical providers, limited to what is needed for their service.</>,
          <><strong>Insurers or third-party administrators:</strong> only for documents or approvals you request or authorise.</>,
          <><strong>Authorities:</strong> courts, regulators, police or government bodies where disclosure is legally required.</>,
        ] },
        { type: "p", children: <>Your family does not automatically receive your reports. Tell the clinic who may speak with the team, especially if a relative is helping coordinate treatment.</> },
      ],
    },
    {
      id: "radiation-records",
      num: "10",
      title: "Radiation planning images and dose records",
      plain: "Planning scans and dose maps are medical records, not ordinary images.",
      blocks: [
        { type: "p", children: <>Radiation therapy uses CT simulation images, treatment-planning contours, dose calculations, verification images and daily treatment records. These can identify the shape and location of your tumour and organs even when your name is not visible. They are handled as part of the medical record.</> },
        { type: "p", children: <>Educational dose diagrams on this website are illustrations of example plans. They are not images of real patients unless explicitly stated and formally consented. If de-identified images are considered for teaching, research or publication, applicable consent and institutional processes must be followed first.</> },
      ],
    },
    {
      id: "retention",
      num: "11",
      title: "How long records are kept",
      plain: "For as long as medical care, radiation-safety practice or the law requires.",
      blocks: [
        { type: "p", children: <>Medical records, treatment prescriptions, planning data and consent forms are kept for the periods required by applicable medical-records rules, hospital policy, radiation-safety practice and legal limitation periods. Some records may need to be kept for many years because cancer follow-up and late effects can continue long after treatment.</> },
        { type: "p", children: <>Routine website or appointment messages that do not become part of the medical record are kept only as long as needed for coordination and administration. When information is no longer required, it should be deleted or destroyed securely.</> },
      ],
    },
    {
      id: "protection",
      num: "12",
      title: "How information is protected",
      plain: "Limited access, careful handling and secure systems, with no system claimed to be perfect.",
      blocks: [
        { type: "ul", items: [
          <>Access to medical and planning records is limited to people who need it for care, treatment verification, billing or legal record keeping.</>,
          <>Paper files, consent forms and reports are handled through the hospital’s record processes.</>,
          <>Digital systems are protected by passwords, role-based access and institutional safeguards where available.</>,
          <>Reports are shared only through the contact details you provide or approve.</>,
        ] },
        { type: "p", children: <>No phone, messaging application or computer system can be guaranteed completely secure. Please avoid sending unnecessary sensitive details, and tell the clinic quickly if you believe your reports or messages have gone to the wrong person.</> },
      ],
    },
    {
      id: "your-rights",
      num: "13",
      title: "Your rights and choices",
      plain: "You can ask to see, correct or limit use of your information, subject to medical-record laws.",
      blocks: [
        { type: "ul", items: [
          <>Ask what personal information is held about you and how it is used.</>,
          <>Ask for factual details such as your phone number or address to be corrected.</>,
          <>Request copies of reports or records through the hospital’s medical-records process.</>,
          <>Withdraw consent for optional communication or non-essential use.</>,
          <>Ask that unnecessary messages or copies be deleted when there is no legal or medical need to retain them.</>,
          <>Raise a concern if you believe your information has been mishandled.</>,
        ] },
        { type: "p", children: <>Requests may require proof of identity so records are not disclosed to the wrong person. Corrections to medical records are normally made as additions or clarifications rather than deleting the original entry.</> },
      ],
    },
    {
      id: "grievance",
      num: "14",
      title: "Questions and complaints",
      plain: "Contact the clinic first. Hospital record concerns may also need the hospital’s medical-records or grievance process.",
      blocks: [
        { type: "p", children: <>For a privacy question or complaint about this website, WhatsApp communication or clinic appointment coordination, contact Dr Gaurav Jaswal’s clinic at <a href="tel:+917009521950">+91 70095 21950</a> or through <a href="https://wa.me/917009521950" target="_blank" rel="noopener">WhatsApp</a>. For hospital medical records, billing records or hospital systems, the team can direct you to the appropriate hospital contact.</> },
        { type: "p", children: <>Please include your name, phone number, the date relevant to your concern and what you would like corrected or explained. Do not include unnecessary medical details in the first message.</> },
      ],
    },
    {
      id: "changes",
      num: "15",
      title: "Changes to this policy",
      plain: "The date at the top shows the current version.",
      blocks: [
        { type: "p", children: <>This policy may be updated when the website, clinic processes or applicable law changes. The date at the top shows the latest version. Important changes should be explained in clear language on this page.</> },
        { type: "p", children: <>Related pages: <Link href="/terms/">Terms of Use</Link>, <Link href="/medical-disclaimer/">Medical Disclaimer</Link>, <Link href="/patient-rights/">Patient Rights</Link> and <Link href="/accessibility/">Accessibility</Link>.</> },
      ],
    },
  ],
  ctaTitle: <>Ask before you <em>share.</em></>,
  ctaText: "If you are unsure what to send, message the clinic first. A short question is enough; detailed reports can wait until the team asks for them.",
};

export default privacy;
