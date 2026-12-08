import Link from "next/link";
import type { LegalContent } from "../types";

const appointmentsRefunds: LegalContent = {
  slug: "appointments-and-refunds",
  path: "/appointments-and-refunds/",
  eyebrow: "Appointments",
  title: "Appointments and Refunds",
  heroTitle: <>Booking, changing and paying, <em>explained clearly.</em></>,
  heroText: "How consultations are confirmed, how fees and estimates work, what happens if you are late or need to cancel, and how refunds are handled when a paid service is not provided.",
  updated: "8 December 2026",
  readingTime: "About 7 minutes",
  summary: [
    { title: "Confirmed means confirmed", text: "A visit is booked only after the clinic confirms the date, time and location by phone or WhatsApp." },
    { title: "Costs before commitment", text: "Ask for consultation charges and a written treatment estimate before planned radiation begins." },
    { title: "Tell us early", text: "If you cannot come, early notice lets the slot go to another patient and makes rescheduling easier." },
    { title: "Refunds depend on the stage", text: "Hospital billing rules, costs already incurred and whether the service was started all matter." },
  ],
  sections: [
    {
      id: "booking",
      num: "01",
      title: "How appointments are booked",
      plain: "Sending a request is not the same as a confirmed appointment.",
      blocks: [
        { type: "p", children: <>You can request an appointment through the website form, WhatsApp or phone. The request becomes an appointment only when the clinic team confirms the <strong>date, time and location</strong>.</> },
        { type: "ul", items: [
          <>Talegaon Dabhade OPD: Monday and Wednesday to Saturday, 9:30 am to 6 pm.</>,
          <>Wagholi OPD: Tuesday, 9:30 am to 6 pm.</>,
          <>Sunday: closed.</>,
        ] },
        { type: "p", children: <>The Wagholi consultation address is shared when booking. Schedules can change because of hospital work, emergencies, public holidays or leave, so please confirm before travelling.</> },
      ],
    },
    {
      id: "what-to-bring",
      num: "02",
      title: "What to bring",
      plain: "The right reports can save a second trip.",
      blocks: [
        { type: "ul", items: [
          <>Biopsy or histopathology report, including immunohistochemistry if done.</>,
          <>CT, MRI, PET-CT or ultrasound reports and, where possible, the actual scan images or discs.</>,
          <>Operation notes, discharge summaries and previous treatment summaries.</>,
          <>Chemotherapy, radiation or hormone-therapy details if treatment has already started or finished.</>,
          <>Current medicine list, allergy history and important medical reports.</>,
          <>A family member or caregiver who helps you make decisions, if you want them present.</>,
        ] },
        { type: "p", children: <>For a detailed travel checklist, see <Link href="/plan-your-visit/">Plan your visit</Link>.</> },
      ],
    },
    {
      id: "confirmation-and-changes",
      num: "03",
      title: "Changing or cancelling an appointment",
      plain: "Early notice is courteous and practical.",
      blocks: [
        { type: "p", children: <>If you cannot attend, tell the clinic as early as possible by phone or WhatsApp. The team will offer the next suitable time. This is especially important for new consultations because enough time must be kept to review reports properly.</> },
        { type: "p", children: <>The clinic may also need to move an appointment if Dr Jaswal is managing a medical emergency, hospital duty, machine-related schedule or unavoidable absence. If that happens, the team will inform you as soon as reasonably possible and help rebook.</> },
      ],
    },
    {
      id: "late-arrival",
      num: "04",
      title: "Late arrival",
      plain: "The team will try to help, but a very late arrival may need a new slot.",
      blocks: [
        { type: "p", children: <>If you are delayed, call or message before the appointment time. The team will try to see you without making other patients wait unfairly, but you may need to wait or take another slot.</> },
        { type: "p", children: <>If you are travelling from outside Pune, keep buffer time for traffic and tell the clinic if a train or bus delay is likely.</> },
      ],
    },
    {
      id: "consultation-fees",
      num: "05",
      title: "Consultation fees and payment",
      plain: "Fees should be known before the consultation.",
      blocks: [
        { type: "p", children: <>The consultation fee is shared when you book or at registration. Payment methods and receipts are handled through the clinic or hospital’s normal billing process.</> },
        { type: "p", children: <>Hospital registration, imaging, laboratory tests, medicines, procedures, admissions and radiation treatment are usually billed separately by the treating centre. Always ask which charges are included in a particular estimate.</> },
      ],
    },
    {
      id: "treatment-estimates",
      num: "06",
      title: "Radiation treatment estimates",
      plain: "A radiation course should have a written estimate, but medical needs can change it.",
      blocks: [
        { type: "p", children: <>Before a planned radiation course, ask for a written estimate. A useful estimate should explain whether it includes planning CT, contouring, planning, verification, treatment sessions, reviews, imaging during treatment, consumables, admission or medicines.</> },
        { type: "p", children: <>The final cost can change if the treatment plan changes, extra imaging or admission is needed, side effects require additional care, or a different technique or number of sessions becomes medically appropriate. Material changes should be explained before they are made where reasonably possible.</> },
      ],
    },
    {
      id: "cancellations-and-refunds",
      num: "07",
      title: "Cancellations and refunds",
      plain: "A fair refund depends on what has already been done and what costs are already committed.",
      blocks: [
        { type: "p", children: <>If a service is cancelled before it is provided, a refund or adjustment is considered according to the payment stage, hospital policy and costs already incurred. The exact process depends on whether the payment was for consultation, imaging, planning, a radiation course, admission or another hospital service.</> },
        { type: "ul", items: [
          <><strong>Consultation:</strong> if the appointment is cancelled before the consultation and a payment was taken in advance, ask the clinic or hospital desk for the applicable refund or adjustment.</>,
          <><strong>Imaging or planning:</strong> once a scan, contrast study, mask-making, simulation or planning work has begun, costs already incurred may not be refundable.</>,
          <><strong>Radiation course:</strong> unused treatment sessions may be adjusted or refunded according to the treating centre’s billing policy after deducting services already provided.</>,
          <><strong>Medical reasons:</strong> if treatment must stop or change for medical reasons, the treating team and billing office should explain the adjustment process.</>,
          <><strong>Insurance or third-party payment:</strong> refunds may need to follow the insurer or third-party administrator’s process.</>,
        ] },
        { type: "p", children: <>Keep receipts and payment references. Refund timing can depend on the original payment method and the hospital’s accounts process. No refund policy can override statutory rights or written terms given at billing.</> },
      ],
    },
    {
      id: "missed-radiation-sessions",
      num: "08",
      title: "Missed radiation sessions and treatment gaps",
      plain: "Tell the treatment team before missing a session; do not decide on your own.",
      blocks: [
        { type: "p", children: <>Radiation schedules are planned carefully. An occasional machine-service delay or unavoidable personal emergency can happen, but repeated or unexplained gaps may affect treatment in some situations.</> },
        { type: "p", children: <>If you are unwell, travelling, or unable to attend, inform the treatment team as early as possible. They will advise whether the session can be rescheduled or whether review is needed. Billing adjustments, if any, follow the treating centre’s policy.</> },
      ],
    },
    {
      id: "insurance-and-documents",
      num: "09",
      title: "Insurance, reimbursement and documents",
      plain: "Ask early what documents your insurer will need.",
      blocks: [
        { type: "p", children: <>If you plan to use insurance, reimbursement or a government scheme, tell the hospital billing or insurance desk before treatment begins. Requirements can include pre-authorisation, diagnosis reports, estimates, identity documents, discharge summaries and itemised bills.</> },
        { type: "p", children: <>Approval, coverage and payment are decisions of the insurer or scheme, not the doctor. The clinic team can help with medical documents that are part of the normal care record, but cannot guarantee claim approval.</> },
      ],
    },
    {
      id: "questions",
      num: "Q",
      title: "Questions",
      plain: "Common booking and refund questions.",
      blocks: [
        { type: "details", items: [
          { q: "Can I book on WhatsApp?", a: <p>Yes. Send a short request and the team will confirm availability. Do not include detailed medical information until asked.</p> },
          { q: "Can someone else book for me?", a: <p>Yes. They should share the patient’s name, age, contact number, city, diagnosis or reason for visit, and their relationship to the patient.</p> },
          { q: "Will I definitely be seen at the exact time?", a: <p>The team tries to keep appointments on time, but consultations can run longer when reports are complex or a patient needs urgent attention.</p> },
          { q: "Are radiation sessions refundable if treatment stops?", a: <p>Unused sessions may be adjusted according to the treating centre’s billing policy, after deducting services already used. Ask the billing office for the written position.</p> },
          { q: "What if the machine is down?", a: <p>The treatment team will tell you how the schedule will be adjusted. Safety and correct treatment come first.</p> },
        ] },
      ],
    },
  ],
  ctaTitle: <>Tell us early. <em>We will help you re-plan.</em></>,
  ctaText: "If travel, health, cost or family circumstances change, message or call before missing the visit. It is easier to solve early.",
};

export default appointmentsRefunds;
