import Link from "next/link";
import type { LegalContent } from "../types";

const patientRights: LegalContent = {
  slug: "patient-rights",
  path: "/patient-rights/",
  eyebrow: "Patient rights",
  title: "Patient Rights",
  heroTitle: <>Your rights as a patient, <em>said plainly.</em></>,
  heroText: "What you can expect when you contact or consult Dr Gaurav Jaswal: dignity, clear information, privacy, informed consent, transparent costs, safe care and the freedom to seek a second opinion.",
  updated: "8 December 2026",
  readingTime: "About 9 minutes",
  summary: [
    { title: "Respect comes first", text: "You are treated as a person, not a scan, stage or bed number." },
    { title: "You can ask anything", text: "You have the right to understand the diagnosis, options, risks, costs and alternatives." },
    { title: "Consent is your decision", text: "No radiation treatment or procedure should begin without informed consent." },
    { title: "A second opinion is normal", text: "You may check advice with another doctor. Good care does not fear a second look." },
  ],
  sections: [
    {
      id: "dignity-and-respect",
      num: "01",
      title: "Dignity and respect",
      plain: "You are treated as a person first, never as a case.",
      blocks: [
        { type: "ul", items: [
          <>You have the right to courteous, respectful care regardless of age, sex, religion, caste, language, disability, income, place of origin, sexual orientation or type of cancer.</>,
          <>You may ask questions without being made to feel foolish or rushed.</>,
          <>You may ask for a family member or caregiver to join discussions, subject to your consent and clinical practicality.</>,
          <>During examination or treatment positioning, privacy should be protected as far as the equipment and safety requirements allow.</>,
        ] },
      ],
    },
    {
      id: "information",
      num: "02",
      title: "Information in plain words",
      plain: "You have the right to understand what is happening and why.",
      blocks: [
        { type: "p", children: <>You can ask for clear information about:</> },
        { type: "ul", items: [
          <>the diagnosis, stage and what is certain or uncertain;</>,
          <>why radiation is or is not recommended;</>,
          <>the goal of treatment: cure, control, prevention of recurrence or relief of symptoms;</>,
          <>the number of sessions, expected schedule and what each visit involves;</>,
          <>likely benefits, common side effects, serious risks and possible late effects;</>,
          <>alternatives, including other treatments or no radiation;</>,
          <>the name and role of the professionals involved in your care.</>,
        ] },
        { type: "p", children: <>If something is unclear, ask again. A good explanation should survive questions.</> },
      ],
    },
    {
      id: "informed-consent",
      num: "03",
      title: "Informed consent",
      plain: "You decide after you understand.",
      blocks: [
        { type: "p", children: <>Before radiation therapy or a procedure, the treating team should explain the plan, expected benefit, material risks, alternatives and recovery in a way you understand. Written consent is taken according to the hospital or centre’s process.</> },
        { type: "ul", items: [
          <>You may ask for time to think or speak with family.</>,
          <>You may seek another opinion before deciding.</>,
          <>You may refuse a test or treatment after understanding the consequences.</>,
          <>You may withdraw consent before treatment begins, and in many situations during a course after discussing what stopping may mean.</>,
          <>For a child or a person unable to consent, a parent or authorised legal representative is involved.</>,
        ] },
      ],
    },
    {
      id: "privacy-and-confidentiality",
      num: "04",
      title: "Privacy and confidentiality",
      plain: "Your diagnosis, scans and treatment details are private.",
      blocks: [
        { type: "ul", items: [
          <>Consultations should happen with reasonable privacy.</>,
          <>Your reports are shared with the people involved in your care, not automatically with relatives, employers or others.</>,
          <>You can tell the clinic who is allowed to receive updates or collect reports.</>,
          <>Your scans, case details or story should not be used for teaching, publication or publicity without appropriate consent and de-identification.</>,
        ] },
        { type: "p", children: <>The <Link href="/privacy-policy/">Privacy Policy</Link> explains how information is collected, used, shared and protected.</> },
      ],
    },
    {
      id: "records-and-reports",
      num: "05",
      title: "Your records and reports",
      plain: "You can ask for copies of your reports and treatment summary.",
      blocks: [
        { type: "p", children: <>You have the right to access your medical records through the treating hospital or centre’s medical-records process. This may include consultation notes, test reports, radiation prescriptions, treatment summaries, discharge summaries and follow-up instructions.</> },
        { type: "p", children: <>Copies may take reasonable processing time and may involve hospital administrative charges where applicable. Original records are generally retained by the hospital as required by law and medical-record policy.</> },
      ],
    },
    {
      id: "second-opinion",
      num: "06",
      title: "A second opinion",
      plain: "You are free to check the advice.",
      blocks: [
        { type: "p", children: <>You have the right to seek a second opinion from another qualified doctor. This is especially reasonable before major cancer treatment, when the diagnosis is uncertain, when more than one treatment approach exists, or when you simply need peace of mind.</> },
        { type: "p", children: <>Asking for another opinion should not be treated as disrespect. Bring your biopsy report, scan images, treatment summary and medication list. Read more on the <Link href="/second-opinion/">Second Opinion</Link> page.</> },
      ],
    },
    {
      id: "transparent-costs",
      num: "07",
      title: "Transparent costs and estimates",
      plain: "You can ask what treatment is expected to cost before you commit.",
      blocks: [
        { type: "ul", items: [
          <>Consultation charges should be told when you book or register.</>,
          <>Before a planned radiation course, ask for a written estimate and what it includes or excludes.</>,
          <>Ask whether imaging, planning, contrast, admission, medicines, reviews or unexpected complications may change the final bill.</>,
          <>You have the right to an itemised bill and receipts for payments.</>,
        ] },
        { type: "p", children: <>Detailed booking, cancellation and refund information is on the <Link href="/appointments-and-refunds/">Appointments and Refunds</Link> page.</> },
      ],
    },
    {
      id: "safety-and-quality",
      num: "08",
      title: "Safe and appropriate care",
      plain: "Radiation treatment must be planned, checked and delivered carefully.",
      blocks: [
        { type: "p", children: <>You have the right to care that follows accepted medical practice and radiation-safety procedures in a licensed facility. Radiotherapy requires trained doctors, radiation therapists, medical physicists, planning systems, machine quality assurance, patient identification checks and treatment verification.</> },
        { type: "ul", items: [
          <>You can ask how the team confirms your identity and treatment site each day.</>,
          <>You can ask why a particular technique is being used.</>,
          <>You should tell the team about side effects, pregnancy possibility, implanted devices, allergies or other medicines.</>,
          <>If something goes wrong, you have the right to honest communication and appropriate corrective care.</>,
        ] },
      ],
    },
    {
      id: "continuity-and-emergency",
      num: "09",
      title: "Continuity, referrals and emergencies",
      plain: "Cancer care is a team effort, and emergencies need the right setting.",
      blocks: [
        { type: "p", children: <>You have the right to appropriate coordination with surgeons, medical oncologists, radiologists, pathologists, palliative-care teams and other specialists. Radiation is often one part of a larger treatment plan.</> },
        { type: "p", children: <>The OPD clinic is not an emergency department. In an emergency, call <a href="tel:108">108</a> or <a href="tel:112">112</a>, or go to the nearest emergency department. You can contact the treating team afterwards for coordination and follow-up.</> },
      ],
    },
    {
      id: "responsibilities",
      num: "10",
      title: "Your responsibilities",
      plain: "Good care works best when information and respect move in both directions.",
      blocks: [
        { type: "p", children: <>Please help the team care for you safely by:</> },
        { type: "ul", items: [
          <>sharing accurate information about symptoms, diagnoses, medicines, allergies, implants, pregnancy possibility and previous treatment;</>,
          <>bringing reports and scan images, not only summaries;</>,
          <>following preparation and treatment instructions, or explaining if you cannot;</>,
          <>telling the team early if you miss sessions, feel worse or want to stop treatment;</>,
          <>treating staff and other patients with courtesy and respecting the privacy of others;</>,
          <>confirming appointments and informing the clinic early if you cannot attend.</>,
        ] },
      ],
    },
    {
      id: "complaints",
      num: "11",
      title: "Raising a concern or complaint",
      plain: "A concern can be raised without fearing that your care will suffer.",
      blocks: [
        { type: "ol", items: [
          <><strong>Speak with the clinic team first.</strong> Many scheduling, communication and report issues can be corrected quickly.</>,
          <><strong>Ask for the treating doctor or hospital patient-care contact</strong> if the issue concerns clinical care, billing or records.</>,
          <><strong>Use the hospital’s formal grievance process</strong> for care received within the hospital system.</>,
          <><strong>Escalate further when needed</strong> through the appropriate medical council, consumer forum, health authority or legal channel.</>,
        ] },
        { type: "p", children: <>For website or appointment-communication concerns, call or message <a href="tel:+917009521950">+91 70095 21950</a>. Raising a genuine concern should not affect the respect or care you receive.</> },
      ],
    },
    {
      id: "questions",
      num: "Q",
      title: "Questions",
      plain: "Common questions patients ask.",
      blocks: [
        { type: "details", items: [
          { q: "Can my family join the consultation?", a: <p>Yes, if you want them to. You can also ask to speak privately for part of the visit.</p> },
          { q: "Can I refuse radiation after learning the risks?", a: <p>Yes. The doctor should explain what refusal may mean for cancer control or symptoms, but the decision remains yours.</p> },
          { q: "Can I take my reports elsewhere?", a: <p>Yes. Copies of your reports can be used for a second opinion or care elsewhere.</p> },
          { q: "Will my employer or relatives be told my diagnosis?", a: <p>Not without your permission, except in narrow situations required by law. Tell the clinic exactly who may receive updates.</p> },
          { q: "What if I miss radiation sessions?", a: <p>Tell the treatment team as early as possible. Gaps can matter in some treatments, so the team will advise what to do rather than you deciding alone.</p> },
        ] },
      ],
    },
  ],
  ctaTitle: <>You are allowed to <em>understand before you agree.</em></>,
  ctaText: "Bring your reports, your questions and the person you trust. A careful conversation is part of good cancer care.",
};

export default patientRights;
