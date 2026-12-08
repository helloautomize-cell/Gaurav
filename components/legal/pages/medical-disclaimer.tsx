import Link from "next/link";
import type { LegalContent } from "../types";

const medicalDisclaimer: LegalContent = {
  slug: "medical-disclaimer",
  path: "/medical-disclaimer/",
  eyebrow: "Medical disclaimer",
  title: "Medical Disclaimer",
  heroTitle: <>Read to understand. <em>Meet the doctor to decide.</em></>,
  heroText: "The health information on this website is educational. It cannot diagnose cancer, choose a treatment, predict your outcome or replace consultation with a qualified doctor.",
  updated: "8 December 2026",
  readingTime: "About 6 minutes",
  summary: [
    { title: "General information only", text: "Pages explain cancer and radiation therapy in broad terms. They are not personal medical advice." },
    { title: "Your scan changes everything", text: "A small detail in staging, pathology or general health can change the correct treatment completely." },
    { title: "Never delay urgent care", text: "Severe symptoms need emergency care, not a website search or WhatsApp message." },
    { title: "Ask before acting", text: "Do not start, stop or change treatment because of something you read here." },
  ],
  sections: [
    {
      id: "education-only",
      num: "01",
      title: "Education, not personal medical advice",
      plain: "This website explains; it does not diagnose or prescribe.",
      blocks: [
        { type: "p", children: <>The content on this website, including cancer guides, technique pages, illustrations, timelines, checklists, frequently asked questions and second-opinion guidance, is provided for <strong>general education</strong>. It is written to help patients and families understand radiation oncology and prepare better questions.</> },
        { type: "p", children: <>It is not a diagnosis, treatment recommendation, prescription, radiation plan or assurance that a particular treatment is right for you.</> },
      ],
    },
    {
      id: "individual-decisions",
      num: "02",
      title: "Cancer treatment is individual",
      plain: "The right answer depends on details that a webpage cannot know.",
      blocks: [
        { type: "p", children: <>Radiation decisions depend on the exact diagnosis, stage, tumour location, biopsy and molecular findings, scan quality, prior surgery or chemotherapy, other illnesses, medicines, performance status, patient preference and the equipment and expertise available.</> },
        { type: "ul", items: [
          <>Two people with the same cancer type may need different radiation doses or no radiation at all.</>,
          <>A technique such as IMRT, IGRT, SBRT or brachytherapy is a tool, not automatically the best choice for every patient.</>,
          <>A recommendation may change after examination, image review, multidisciplinary discussion or a new test result.</>,
        ] },
      ],
    },
    {
      id: "do-not-change-treatment",
      num: "03",
      title: "Do not start, stop or change treatment",
      plain: "Never act on website information without speaking to your treating doctor.",
      blocks: [
        { type: "p", children: <>Do not stop radiation, chemotherapy, hormone therapy, steroids, blood thinners, pain medicines or any other prescribed treatment because of something you read here. Do not start supplements, alternative medicines or home remedies in place of proven cancer treatment.</> },
        { type: "p", children: <>If you are worried about side effects or the benefit of treatment, tell your treating team promptly. Many side effects can be reduced or managed, but stopping treatment without advice can affect cancer control.</> },
      ],
    },
    {
      id: "emergency",
      num: "04",
      title: "Emergency symptoms",
      plain: "Urgent symptoms need urgent care, not a message.",
      blocks: [
        { type: "p", children: <>Call <a href="tel:108">108</a> or <a href="tel:112">112</a>, or go to the nearest emergency department for severe breathlessness, chest pain, uncontrolled bleeding, seizures, sudden weakness or paralysis, loss of consciousness, severe confusion, very high fever, severe dehydration, or sudden unbearable pain.</> },
        { type: "p", children: <>During radiation, contact the treating team urgently for symptoms they have specifically warned you about, such as fever during chemotherapy, bleeding, breathing difficulty, inability to swallow liquids, or rapidly worsening neurological symptoms. The clinic line and WhatsApp are not monitored as emergency services.</> },
      ],
    },
    {
      id: "outcomes-and-side-effects",
      num: "05",
      title: "Outcomes and side effects vary",
      plain: "Statistics describe groups, not your personal future.",
      blocks: [
        { type: "p", children: <>Any figures on this website about control rates, survival, response, side effects or recovery time are broad estimates from research or clinical experience. They cannot predict exactly what will happen to one person.</> },
        { type: "p", children: <>Side effects depend on the treated area, dose, technique, combined treatments and individual health. Dr Jaswal explains likely benefits and risks before treatment so consent is informed, but no responsible doctor can guarantee a cure or the complete absence of side effects.</> },
      ],
    },
    {
      id: "images-and-dose-maps",
      num: "06",
      title: "Images, dose maps and illustrations",
      plain: "Teaching images are not treatment plans.",
      blocks: [
        { type: "p", children: <>Images, diagrams, dose-colour illustrations and treatment-plan examples on this website are simplified educational tools. They are not your CT scan, contours, dose prescription or approved treatment plan.</> },
        { type: "p", children: <>AI-generated or illustrative images are labelled where used. They should not be interpreted as photographs of real patients or proof of a result. Real planning images and dose distributions must be reviewed inside the treating centre’s medical record and planning system.</> },
      ],
    },
    {
      id: "accuracy-and-review",
      num: "07",
      title: "Accuracy, uncertainty and changing evidence",
      plain: "Care is taken, but medicine changes and uncertainty is real.",
      blocks: [
        { type: "p", children: <>Health pages are written to reflect accepted radiation-oncology practice and are reviewed before publication. Medical evidence, guidelines and technology can change, so a page may not reflect the newest study or local policy on the day you read it.</> },
        { type: "p", children: <>Where evidence is uncertain or doctors reasonably disagree, the correct answer may depend on specialist judgement and multidisciplinary review. The <Link href="/editorial-policy/">Editorial and Medical Review</Link> page explains how content is written and corrected.</> },
      ],
    },
    {
      id: "second-opinions",
      num: "08",
      title: "Second opinions",
      plain: "A second look still needs your real reports and often an examination.",
      blocks: [
        { type: "p", children: <>You are welcome to seek a second opinion. Clear photos or PDFs of reports can help decide whether a full review is possible, but photographs of scans are not always enough for final advice. The doctor may need original imaging, pathology details, treatment records or an in-person examination.</> },
        { type: "p", children: <>A second opinion is information to help you decide; it does not oblige you to change doctor or hospital. Read more on the <Link href="/second-opinion/">Second Opinion</Link> page.</> },
      ],
    },
    {
      id: "questions-for-your-doctor",
      num: "09",
      title: "Use this website to ask better questions",
      plain: "Bring what you read to the consultation, and test it against your own scan.",
      blocks: [
        { type: "ul", items: [
          <>What exactly is the goal of radiation in my case: cure, control or symptom relief?</>,
          <>Which area will be treated, and which organs are being protected?</>,
          <>How many sessions are proposed, and why that number?</>,
          <>What side effects are most likely in the first weeks, and which can appear later?</>,
          <>What alternatives exist, including no radiation, and what are their trade-offs?</>,
        ] },
        { type: "p", children: <>If anything you read here conflicts with advice from your treating doctor, ask them to explain the difference. Your actual reports and examination matter more than a general webpage.</> },
      ],
    },
  ],
  ctaTitle: <>Bring your questions. <em>Bring your scans too.</em></>,
  ctaText: "A consultation is where general information becomes a personal answer. Send reports or book a visit when you are ready.",
};

export default medicalDisclaimer;
