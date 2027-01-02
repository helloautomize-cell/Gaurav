import Link from "next/link";
import type { LegalContent } from "../types";

const editorialPolicy: LegalContent = {
  slug: "editorial-policy",
  path: "/editorial-policy/",
  eyebrow: "Editorial policy",
  title: "Editorial and Medical Review",
  heroTitle: <>How these health pages are <em>written and checked.</em></>,
  heroText: "The standards behind the medical content on this website: evidence, plain language, medical review, uncertainty, corrections, images and responsible use of AI.",
  updated: "8 December 2026",
  readingTime: "About 8 minutes",
  summary: [
    { title: "Written for patients", text: "Pages answer real questions in plain language, without fear-based or promotional writing." },
    { title: "Medically reviewed", text: "Health content is reviewed by Dr Gaurav Jaswal before publication and checked again when practice or evidence changes." },
    { title: "Evidence over hype", text: "Guidelines and peer-reviewed evidence guide the content. Cure claims, testimonials and exaggerated promises are not used." },
    { title: "Corrections are welcome", text: "If something is unclear, outdated or wrong, the page can be corrected and the review date updated." },
  ],
  sections: [
    {
      id: "purpose",
      num: "01",
      title: "Why these pages exist",
      plain: "Cancer information should reduce confusion, not add to it.",
      blocks: [
        { type: "p", children: <>People often search late at night after a diagnosis, before a biopsy result, or midway through treatment when a new side effect appears. These pages are written for that moment: calm, specific and honest about what is known and what depends on the individual patient.</> },
        { type: "p", children: <>The goal is not to replace consultation or push a particular treatment. It is to help patients and families understand the language of radiation oncology, prepare for decisions and recognise when urgent care is needed.</> },
      ],
    },
    {
      id: "who-writes",
      num: "02",
      title: "Who writes the content",
      plain: "Drafts may be researched and structured editorially; medical judgement stays with the doctor.",
      blocks: [
        { type: "p", children: <>Content may be drafted with editorial and research assistance so it is readable, organised and consistent. Medical facts, treatment explanations, warnings and recommendations are reviewed against accepted radiation-oncology practice before publication.</> },
        { type: "p", children: <>The named clinical reviewer for medical content is <strong>Dr Gaurav Jaswal</strong>, MBBS, MD (Radiation Oncology), Punjab Medical Council registration 39158. Pages that mention medical review should be read together with the <Link href="/medical-disclaimer/">Medical Disclaimer</Link>.</> },
      ],
    },
    {
      id: "medical-review",
      num: "03",
      title: "Medical review process",
      plain: "Accuracy, context, risk and tone are checked before a page is treated as final.",
      blocks: [
        { type: "ul", items: [
          <><strong>Medical accuracy:</strong> diagnoses, treatment pathways, dose language, side effects and warnings are checked.</>,
          <><strong>Clinical context:</strong> the page must reflect how decisions are actually made, including uncertainty and multidisciplinary input.</>,
          <><strong>Risk balance:</strong> benefits and harms are described without minimising either.</>,
          <><strong>Plain language:</strong> technical terms are explained and alarmist or promotional wording is removed.</>,
          <><strong>Local relevance:</strong> practical details are checked for the Pune clinics and the treatment pathway described.</>,
        ] },
        { type: "p", children: <>A page that has completed medical review shows &quot;Medically reviewed by&quot; with the doctor's name and the review date. A page without that line has not yet completed this step, so please confirm its details with the clinic.</> },
      ],
    },
    {
      id: "sources",
      num: "04",
      title: "Sources and evidence",
      plain: "Guidelines first, then research, then careful clinical experience.",
      blocks: [
        { type: "p", children: <>Health content is informed by recognised oncology and radiation-oncology guidance, peer-reviewed research, standard textbooks, institutional protocols and professional experience. Depending on the topic, references may include organisations such as ASTRO, ESTRO, NCCN, ESMO, WHO, ICMR and relevant peer-reviewed journals.</> },
        { type: "p", children: <>Guidelines do not replace judgement. They may differ by country, resources, patient fitness and tumour biology. Where evidence is limited or evolving, the content should say so rather than sounding falsely certain.</> },
      ],
    },
    {
      id: "results-and-risks",
      num: "05",
      title: "How results, risks and timelines are described",
      plain: "Numbers are context, not promises.",
      blocks: [
        { type: "p", children: <>When statistics or typical timelines are included, they are meant to give a broad frame of reference. They are not predictions for an individual patient. Whenever possible, content explains what can change the number: stage, treatment combination, general health, technique and treatment completion.</> },
        { type: "p", children: <>Recovery language should distinguish between common short-term effects, less common serious effects and possible late effects. The correct place to interpret these risks is the consent discussion before treatment.</> },
      ],
    },
    {
      id: "what-we-do-not-publish",
      num: "06",
      title: "What this website does not publish",
      plain: "No cure claims, no fear selling, no patient stories used as proof.",
      blocks: [
        { type: "ul", items: [
          <>No guarantee of cure, survival, recovery or freedom from side effects.</>,
          <>No testimonials presented as evidence that a treatment will work for someone else.</>,
          <>No before-and-after claims intended to create unrealistic expectations.</>,
          <>No comparisons claiming that one doctor or centre is universally better than another.</>,
          <>No paid medical advice disguised as education.</>,
          <>No identifiable patient scans, stories or photographs without explicit permission.</>,
        ] },
        { type: "p", children: <>If a page mentions outcomes, it should explain uncertainty and invite personal discussion rather than sell a result.</> },
      ],
    },
    {
      id: "images-and-illustrations",
      num: "07",
      title: "Images, illustrations and AI-generated material",
      plain: "Illustrations help explain; they are not evidence by themselves.",
      blocks: [
        { type: "p", children: <>Some images on this website may be illustrative or AI-generated. Where used, they are intended to show a setting, object or concept, not to depict a real patient, real treatment result or actual hospital room unless clearly identified.</> },
        { type: "p", children: <>Medical diagrams and dose-map visuals are simplified for education. They are not treatment-planning images and must not be used to infer dose, target coverage or organ safety. AI-assisted material should be reviewed for accuracy, tone and label clarity before publication.</> },
      ],
    },
    {
      id: "review-dates-and-corrections",
      num: "08",
      title: "Review dates and corrections",
      plain: "Dates matter because oncology changes.",
      blocks: [
        { type: "p", children: <>Pages should show when they were last reviewed or updated. Content is rechecked when guidelines change, when the clinic's process changes, or when a reader reports a problem. Time-sensitive operational details such as OPD days, addresses and contact methods are corrected as soon as they are confirmed.</> },
        { type: "p", children: <>To report a correction, send the page link and a short note through <a href="https://wa.me/917009521950" target="_blank" rel="noopener">WhatsApp</a> or call <a href="tel:+917009521950">+91 70095 21950</a>. If the issue is medical and urgent, do not wait for a website correction; speak to a doctor.</> },
      ],
    },
    {
      id: "language-and-tone",
      num: "09",
      title: "Language and tone",
      plain: "Plain words, but not simplistic medicine.",
      blocks: [
        { type: "p", children: <>The writing style is direct and human. Technical terms are explained because patients and families should not need a medical degree to follow the conversation. At the same time, important nuance is not removed just to make a page sound simple.</> },
        { type: "ul", items: [
          <>Use "radiation therapy" and explain "radiotherapy" when needed.</>,
          <>Say what is known, what is uncertain and what depends on the scan.</>,
          <>Avoid fear words unless the clinical risk genuinely requires urgency.</>,
          <>Write for families as well as patients, while keeping the patient's autonomy central.</>,
        ] },
      ],
    },
    {
      id: "independence-and-ai",
      num: "10",
      title: "Independence, AI assistance and accountability",
      plain: "Tools may assist drafting, but a named doctor remains responsible for medical review.",
      blocks: [
        { type: "p", children: <>Editorial tools, including AI-assisted drafting or image-generation tools, may be used to organise information, improve readability or create labelled illustrations. AI output is not treated as medical authority. It must be checked against reliable sources and clinical judgement before publication.</> },
        { type: "p", children: <>No patient reports, scans or identifying medical details should be entered into an AI or editorial tool for content creation. The doctor and website publisher remain responsible for what is published. AI use in images or drafting does not change the <Link href="/medical-disclaimer/">Medical Disclaimer</Link>: website information is educational, not personal advice.</> },
      ],
    },
    {
      id: "questions",
      num: "Q",
      title: "Questions",
      plain: "Common questions about how content is made.",
      blocks: [
        { type: "details", items: [
          { q: "Is this website written by the doctor?", a: <p>Dr Gaurav Jaswal is the named medical reviewer. Pages that have completed review show the review date. Editorial help may be used to structure and simplify the writing, but medical content is checked before publication.</p> },
          { q: "Why do some pages not show a review date?", a: <p>It means the doctor's review of that page is not yet recorded. Use the page as general information and confirm the details at your consultation.</p> },
          { q: "Can I rely on a review date?", a: <p>The date tells you when the page was last reviewed, but medicine can change after that. Personal advice should always come from your treating doctor.</p> },
          { q: "How do I report an error?", a: <p>Send the page link and what seems wrong by WhatsApp or phone. Clear corrections are welcomed.</p> },
        ] },
      ],
    },
  ],
  ctaTitle: <>Good information should invite <em>better questions.</em></>,
  ctaText: "If a page is unclear or seems inconsistent with what you were told elsewhere, ask. Corrections and clarifications are taken seriously.",
};

export default editorialPolicy;
