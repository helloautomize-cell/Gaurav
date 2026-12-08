import type { LegalContent } from "../types";

const accessibility: LegalContent = {
  slug: "accessibility",
  path: "/accessibility/",
  eyebrow: "Accessibility",
  title: "Accessibility",
  heroTitle: <>Made for real people, <em>on real phones.</em></>,
  heroText: "How this website supports readable text, keyboard use, screen readers, reduced motion, mobile access and alternative ways to reach the clinic, plus what to do if something is hard to use.",
  updated: "8 December 2026",
  readingTime: "About 6 minutes",
  summary: [
    { title: "Readable by default", text: "High-contrast text, large type options, clear headings and plain language are part of the design." },
    { title: "More than one way to contact", text: "Use the website form, WhatsApp, a phone call or a direct visit during OPD hours." },
    { title: "Motion is controlled", text: "Interactive and animated elements are decorative or explanatory, not required to understand the page." },
    { title: "Barriers can be reported", text: "If a page, PDF, map or clinic process is hard to use, tell the team so an alternative can be offered." },
  ],
  sections: [
    {
      id: "our-aim",
      num: "01",
      title: "Our aim",
      plain: "The website should be usable by patients and families with different bodies, devices and levels of digital confidence.",
      blocks: [
        { type: "p", children: <>This website is designed to be readable on small phones, usable with touch or keyboard, understandable with screen readers, and calm for people who prefer reduced motion. The aim is aligned with widely recognised accessibility practice, including the Web Content Accessibility Guidelines, while acknowledging that accessibility is an ongoing process rather than a one-time badge.</> },
        { type: "p", children: <>Accessibility also matters because many visitors are older patients, people with fatigue or pain, low vision, tremors, cognitive stress, poor network connections or shared family phones.</> },
      ],
    },
    {
      id: "text-size-and-readability",
      num: "02",
      title: "Text size and readability",
      plain: "Use the A and A+ controls, or your browser zoom.",
      blocks: [
        { type: "p", children: <>The top bar includes <strong>A</strong> and <strong>A+</strong> text-size controls on pages that use the shared site header. You can also use browser zoom: Ctrl and plus on Windows, Command and plus on Mac, or pinch/spread and text-scaling settings on many phones.</> },
        { type: "ul", items: [
          <>Text uses high-contrast colours and generous line spacing.</>,
          <>Long pages use headings, contents links and summaries so you can scan first.</>,
          <>Important warnings are written as text, not communicated by colour alone.</>,
          <>The print option on policy pages creates a simpler copy for reading offline.</>,
        ] },
      ],
    },
    {
      id: "website-features",
      num: "03",
      title: "What we have done on this website",
      plain: "Accessibility is built into the structure, not added as an afterthought.",
      blocks: [
        { type: "ul", items: [
          <>Semantic headings, landmarks, labels and buttons are used so assistive technology can understand page structure.</>,
          <>Interactive controls have visible focus styling for keyboard users.</>,
          <>Forms use labels, error messages and plain-language instructions.</>,
          <>The embedded map is not forced to load; a written address and directions are available.</>,
          <>Decorative images are hidden from assistive technology where appropriate, while meaningful images receive text alternatives.</>,
          <>Animations and interactive illustrations are not required to access the core medical information.</>,
          <>The design respects reduced-motion settings where the browser provides them.</>,
        ] },
      ],
    },
    {
      id: "keyboard-and-screen-reader",
      num: "04",
      title: "Keyboard and screen-reader use",
      plain: "You should be able to move through the main content without a mouse.",
      blocks: [
        { type: "p", children: <>Use Tab to move forward through links and controls, Shift and Tab to move backwards, Enter or Space to activate controls, and Escape to close menus. Policy pages include a contents list linked to each section.</> },
        { type: "p", children: <>For screen readers, headings can be used to jump between sections. Some interactive illustrations are decorative or simplified teaching visuals; the nearby text carries the important information. If an interactive element does not announce itself clearly, please report it.</> },
      ],
    },
    {
      id: "motion-and-cognitive-access",
      num: "05",
      title: "Motion, animation and cognitive access",
      plain: "Movement should support understanding, not dominate it.",
      blocks: [
        { type: "p", children: <>Pages may include gentle reveal animations, diagrams or interactive treatment illustrations. These are not essential for completing a task. Where your device is set to reduce motion, major motion effects should be reduced or disabled.</> },
        { type: "p", children: <>If you feel cognitively overloaded, start with the “short version” summary near the top of each policy page. You can also print the page or ask the clinic to explain the practical part during the visit.</> },
      ],
    },
    {
      id: "known-limitations",
      num: "06",
      title: "Known limitations",
      plain: "Some content is harder to make fully accessible, and we are honest about that.",
      blocks: [
        { type: "ul", items: [
          <>Scanned reports or photos of documents shared through WhatsApp may not be readable by screen readers.</>,
          <>Interactive diagrams and dose-map illustrations are simplified and may not expose every visual detail to assistive technology.</>,
          <>Third-party services such as Google Maps and WhatsApp have their own accessibility behaviour.</>,
          <>Older PDFs or hospital documents may not be fully tagged for screen readers.</>,
        ] },
        { type: "p", children: <>If you need help understanding a visual, report, map or document, contact the clinic. The team can explain it by phone, WhatsApp text or during the visit.</> },
      ],
    },
    {
      id: "clinic-access",
      num: "07",
      title: "Visiting the clinic",
      plain: "Tell the team in advance if you need physical access support or extra time.",
      blocks: [
        { type: "p", children: <>Consultations are held at TGH Onco-Life Cancer Centre in Talegaon Dabhade and at the Tuesday Wagholi OPD. Physical access arrangements can vary by location, entrance, parking, lift availability and treatment area.</> },
        { type: "p", children: <>If you use a wheelchair or walking aid, have severe pain, need help with transfers, require a caregiver, or need extra time because of communication or cognitive needs, tell the clinic when booking. The team can advise the most suitable entrance, timing and support available at that location.</> },
      ],
    },
    {
      id: "communication-support",
      num: "08",
      title: "Communication support and alternative formats",
      plain: "Information can often be explained in another way if you ask.",
      blocks: [
        { type: "ul", items: [
          <>Phone call for people who find forms or WhatsApp difficult.</>,
          <>Plain-language explanation during consultation.</>,
          <>Written instructions and printed summaries where available.</>,
          <>A family member or caregiver included in discussion with your permission.</>,
          <>Simple checklists for preparation, travel and what to bring.</>,
        ] },
        { type: "p", children: <>If you need information in a specific accessible format, ask. Not every format may be immediately available, but the team should offer a practical alternative rather than leaving you stuck.</> },
      ],
    },
    {
      id: "report-a-barrier",
      num: "09",
      title: "Report a barrier",
      plain: "Tell us what happened, where, and what would help.",
      blocks: [
        { type: "p", children: <>If anything on this website or in the appointment process is hard to use, contact the clinic on <a href="tel:+917009521950">+91 70095 21950</a> or <a href="https://wa.me/917009521950" target="_blank" rel="noopener">WhatsApp</a>. Please include:</> },
        { type: "ul", items: [
          <>the page link or name of the screen;</>,
          <>what you were trying to do;</>,
          <>the device, browser or assistive technology you use;</>,
          <>what happened instead;</>,
          <>what alternative would help you.</>,
        ] },
        { type: "p", children: <>Accessibility reports are treated as practical problems to solve, not complaints to defend against.</> },
      ],
    },
    {
      id: "questions",
      num: "Q",
      title: "Questions",
      plain: "Common accessibility questions.",
      blocks: [
        { type: "details", items: [
          { q: "Can I use the website without WhatsApp?", a: <p>Yes. You can call +91 70095 21950 during clinic hours. WhatsApp is convenient but not the only way to reach the clinic.</p> },
          { q: "Can I make the text bigger?", a: <p>Use the A+ control in the top bar where available, or your browser and phone text-zoom settings.</p> },
          { q: "Do I need to use the interactive diagrams?", a: <p>No. They are educational extras. The written explanation carries the key information.</p> },
          { q: "Can someone help me fill the appointment form?", a: <p>Yes. A family member can help, or you can simply call the clinic and give the details verbally.</p> },
          { q: "What if I cannot use Google Maps?", a: <p>Use the written address, call for directions, or ask for a location pin on WhatsApp.</p> },
        ] },
      ],
    },
  ],
  ctaTitle: <>If something is hard to use, <em>say so.</em></>,
  ctaText: "Accessibility problems are often invisible until someone points them out. Your report can help the next patient too.",
};

export default accessibility;
