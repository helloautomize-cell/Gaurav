import doINeedRadiationTherapy from "./patient-guide-pages/do-i-need-radiation-therapy";
import radiationTherapyWithoutSurgery from "./patient-guide-pages/radiation-therapy-without-surgery";
import isRadiationTherapyPainful from "./patient-guide-pages/is-radiation-therapy-painful";
import radiationTherapySideEffects from "./patient-guide-pages/radiation-therapy-side-effects";
import surgeryOrRadiotherapyForCancer from "./patient-guide-pages/surgery-or-radiotherapy-for-cancer";
import imrtVsIgrtVsVmat from "./patient-guide-pages/imrt-vs-igrt-vs-vmat";
import imrtTreatmentPune from "./patient-guide-pages/imrt-treatment-pune";
import imrtVsConventionalRadiotherapy from "./patient-guide-pages/imrt-vs-conventional-radiotherapy";
import vmatVsConventionalRadiotherapy from "./patient-guide-pages/vmat-vs-conventional-radiotherapy";
import igrtRadiationAccuracy from "./patient-guide-pages/igrt-radiation-accuracy";
import srsSrtSbrtDifference from "./patient-guide-pages/srs-srt-sbrt-difference";
import sbrtFewerRadiationSessions from "./patient-guide-pages/sbrt-fewer-radiation-sessions";
import whoIsSuitableForStereotacticRadiotherapy from "./patient-guide-pages/who-is-suitable-for-stereotactic-radiotherapy";
import stereotacticRadiotherapyPune from "./patient-guide-pages/stereotactic-radiotherapy-pune";
import srsSbrtSecondOpinionPune from "./patient-guide-pages/srs-sbrt-second-opinion-pune";
import brachytherapyVsExternalRadiation from "./patient-guide-pages/brachytherapy-vs-external-radiation";
import isBrachytherapyPainful from "./patient-guide-pages/is-brachytherapy-painful";
import isBrachytherapyBetterThanRadiotherapy from "./patient-guide-pages/is-brachytherapy-better-than-radiotherapy";
import whoNeedsBrachytherapy from "./patient-guide-pages/who-needs-brachytherapy";
import brachytherapyTreatmentPune from "./patient-guide-pages/brachytherapy-treatment-pune";
import whatIsTomotherapyRadixact from "./patient-guide-pages/what-is-tomotherapy-radixact";
import tomotherapyVsImrt from "./patient-guide-pages/tomotherapy-vs-imrt";
import isTomotherapyMorePrecise from "./patient-guide-pages/is-tomotherapy-more-precise";
import tomotherapyTreatmentPune from "./patient-guide-pages/tomotherapy-treatment-pune";
import questionsBeforeTomotherapy from "./patient-guide-pages/questions-before-tomotherapy";

export type PatientGuideFaq = { q: string; a: string };

export type PatientGuide = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  keywords: string[];
  published: string;
  category: string;
  icon:
    | "stethoscope"
    | "team"
    | "secondOpinion"
    | "planReview"
    | "hospital"
    | "eligibility"
    | "withoutSurgery"
    | "treatmentRoom"
    | "sideEffects"
    | "decision"
    | "threeTechniques"
    | "mapPin"
    | "doseShape"
    | "arcTherapy"
    | "imageGuide"
    | "stereoCompare"
    | "fewerSessions"
    | "suitability"
    | "internalExternal"
    | "comfortStay"
    | "balance"
    | "ringMachine"
    | "versus"
    | "precisionTarget"
    | "travelRoute"
    | "questionList";
  excerpt: string;
  readingTime: number;
  content: string;
  faqs: PatientGuideFaq[];
  sources: string[];
};

const allPatientGuides: PatientGuide[] = [
  {
    "slug": "choose-radiation-oncologist-pune",
    "title": "How do I choose the right radiation oncologist for my cancer treatment in Pune?",
    "seoTitle": "Radiation Oncologist in Pune: How to Choose the Right One",
    "description": "Choosing a radiation oncologist in Pune: check training, experience with your cancer type, planning checks and follow-up. See what to ask before you book.",
    "keywords": [
      "radiation oncologist in Pune",
      "radiation oncologist near me",
      "radiation specialist Pune",
      "cancer radiation doctor Wagholi",
      "radiotherapy doctor Talegaon",
      "Pune mein radiation doctor",
      "radiation oncologist second opinion"
    ],
    "published": "2026-12-01",
    "category": "Choosing your doctor",
    "icon": "stethoscope",
    "excerpt": "To choose a radiation oncologist in Pune, check for a postgraduate qualification in radiation oncology, regular work with your type of cancer, clear answers about the aim of treatment, and a team that reviews you during and after the course. Daily travel also matters, because many courses run for several weeks.",
    "readingTime": 7,
    "content": "## Quick Answer\n\nTo choose a radiation oncologist in Pune, check for a postgraduate qualification in radiation oncology, regular work with your type of cancer, clear answers about the aim of treatment, and a team that reviews you during and after the course. Daily travel also matters, because many courses run for several weeks.\n\n## Key Points\n\n> - **Qualification:** look for MD or DNB in Radiation Oncology, or an equivalent recognised degree.\n> - **Fit:** ask how the doctor approaches your cancer site and stage.\n> - **Teamwork:** radiation is usually planned along with surgical and medical oncology.\n> - **Machine:** the technique should suit the tumour, and the newest name is not always needed.\n> - **Practicality:** distance, timings and follow-up affect whether you finish the course.\n\n## What should I check in a radiation oncologist in Pune?\n\nStart with training, then with how well the doctor explains your own case. A radiation oncologist decides whether radiation is advisable, what area to treat, how much dose to give and over how many sessions. Read [Dr. Gaurav Jaswal, radiation oncologist](/about/) for his qualifications and listed treatments before you meet.\n\nAt the first visit, notice whether the doctor asks for your biopsy report, scans and operation notes before giving an opinion. A good discussion covers the aim of treatment (cure, reducing the chance of return, or relief of symptoms), the alternatives, and the likely side effects.\n\nIf you are still unsure of the type of doctor required, the page on seeing a [radiation therapy specialist in Pune](/patient-guides/radiation-advised-which-doctor-pune/) explains how the roles differ.\n\n## How do experience, team and technology compare in importance?\n\nAll three count, but a machine cannot make up for a plan that is poorly thought through. Radiation work depends on the oncologist, medical physicist and radiation technologists checking one another. Ask who does these checks and how often images are taken to confirm your position.\n\n| What you are judging | Useful question | What a clear answer includes |\n|---|---|---|\n| Doctor | How often do you treat this cancer? | Approach by stage, and when you advise otherwise |\n| Team | Who checks the plan before day one? | Physicist verification and doctor approval |\n| Technique | Why this method for me? | Organs it protects and its limits |\n| Follow-up | Who sees me during treatment? | A scheduled review, usually weekly |\n\nTechniques such as IMRT mainly help by limiting dose to healthy tissue, which can reduce some side effects. Whether a technique also improves the chance of cure depends on the cancer, and no machine name can promise it.\n\n## How much should location and daily travel influence the choice?\n\nLocation matters more in radiotherapy than in a one-time operation. A course may mean five or six visits a week, so a two-hour ride each way through monsoon traffic or May heat can wear down both patient and family. When you shortlist a [radiation therapy hospital in Pune](/patient-guides/questions-before-choosing-radiation-hospital/), weigh travel time along with equipment.\n\nDr. Jaswal is Director and Consultant, Radiation Oncology, at Onco-Life Cancer Centre. Radiation sessions at the Wagholi centre run from Monday to Saturday, 8 am to 6 pm, with prior booking recommended. The Talegaon Dabhade centre, in Pune district, has a TomoTherapy Radixact system. Confirm which centre and machine would be used for your case.\n\n## What if I already have an opinion or a plan?\n\nYou can ask another specialist to look at it, and doing so is normal practice in cancer care. A [second opinion before radiotherapy](/patient-guides/second-opinion-before-radiotherapy/) is most useful when the advice surprised you, when surgery and radiation both seem possible, or when you have had radiation before. If a plan has already been prepared, a [radiation treatment plan review](/patient-guides/radiation-treatment-plan-review-pune/) needs the planning summary and dose details, in addition to reports.\n\nSome cancers need treatment to begin within a set window, especially after surgery, so tell each doctor your dates. If your doubt is more basic, such as \"[is radiation therapy right for my cancer](/second-opinion/)\", settle that first.\n\n## From the Clinic: an illustrative example\n\n*This is a composite teaching example, not a real patient.*\n\nA 58-year-old man from Shirur has been diagnosed with cancer of the voice box. His son has collected three centre names from relatives. Instead of comparing brochures, the family writes down the same four questions for each: the aim of treatment, whether chemotherapy is advised with it, who reviews him weekly, and where they would stay or how they would travel. Two answers turn out to be similar. Travel time and the clarity of the explanation decide it.\n\n## When to See a Doctor\n\nArrange a radiation oncology opinion soon if:\n\n- a biopsy has confirmed cancer and radiation has been mentioned\n- surgery is done and the report suggests further treatment\n- you were offered a choice between an operation and radiotherapy\n- pain from a known cancer in bone is not settling\n\nGo to emergency care the same day for new weakness in the legs, loss of bladder or bowel control, heavy bleeding, a seizure or difficulty breathing.\n\n## Doctor's Note\n\nBring every report, including old ones, and the actual scan images where possible. Write your questions down and take one family member who can listen while you talk. If an explanation is unclear, ask me to draw it. You should understand the reason for treatment before you agree to it.\n\n## FAQs\n\n### Is there a single best radiation oncologist in Pune?\nNo ranking can tell you that. The right doctor for you depends on your cancer, stage, general health and how far you can travel. Compare qualifications, familiarity with your cancer, willingness to explain alternatives and the follow-up arrangement. Online ratings alone say little about treatment quality.\n\n### Do I need a referral to meet a radiation oncologist?\nA referral helps but you can usually book directly. Carry the referring doctor's note if you have one, along with biopsy, imaging, blood tests and any discharge summary. The radiation oncologist may speak with your surgeon or medical oncologist before advising a plan.\n\n### Should my radiation and chemotherapy happen at the same place?\nIt is convenient but not always essential. When both are given together, the two teams must coordinate dates, blood counts and side effects closely. If they are at different places, ask who you should call for fever or poor intake, and make sure reports travel both ways.\n\n### Can I consult by video before travelling to Pune?\nYes. Video consultation is available as well as in-person visits. A video call suits report review and early questions. A physical examination and a planning CT scan still need a visit, so treat the call as a first step.\n\n### What should I carry to the first appointment?\nCarry the biopsy report, CT, MRI or PET-CT reports with images, operation and discharge notes, recent blood tests and your current medicine list. Mention any earlier radiation, a pacemaker or possible pregnancy. A single folder arranged by date saves time.\n\n### How do I judge cost before choosing?\nAsk each centre for a written estimate that states the technique, number of sessions, planning scans and what is excluded. Compare like with like, since a shorter course with a different technique is priced differently. Check scheme eligibility or insurance pre-authorisation before treatment starts.\n\n## Consult Dr. Gaurav Jaswal\n\nDr. Jaswal is a radiation oncologist with Onco-Life Cancer Centre, which has centres at Wagholi (Kesnand Road, Pune) and Talegaon Dabhade. Keep your reports ready and [book a consultation with Dr. Jaswal](/contact/#book), in person or by video. For appointments, call +91 70095 21950.",
    "faqs": [
      {
        "q": "Is there a single best radiation oncologist in Pune?",
        "a": "No ranking can tell you that. The right doctor for you depends on your cancer, stage, general health and how far you can travel. Compare qualifications, familiarity with your cancer, willingness to explain alternatives and the follow-up arrangement. Online ratings alone say little about treatment quality."
      },
      {
        "q": "Do I need a referral to meet a radiation oncologist?",
        "a": "A referral helps but you can usually book directly. Carry the referring doctor's note if you have one, along with biopsy, imaging, blood tests and any discharge summary. The radiation oncologist may speak with your surgeon or medical oncologist before advising a plan."
      },
      {
        "q": "Should my radiation and chemotherapy happen at the same place?",
        "a": "It is convenient but not always essential. When both are given together, the two teams must coordinate dates, blood counts and side effects closely. If they are at different places, ask who you should call for fever or poor intake, and make sure reports travel both ways."
      },
      {
        "q": "Can I consult by video before travelling to Pune?",
        "a": "Yes. Video consultation is available as well as in-person visits. A video call suits report review and early questions. A physical examination and a planning CT scan still need a visit, so treat the call as a first step."
      },
      {
        "q": "What should I carry to the first appointment?",
        "a": "Carry the biopsy report, CT, MRI or PET-CT reports with images, operation and discharge notes, recent blood tests and your current medicine list. Mention any earlier radiation, a pacemaker or possible pregnancy. A single folder arranged by date saves time."
      },
      {
        "q": "How do I judge cost before choosing?",
        "a": "Ask each centre for a written estimate that states the technique, number of sessions, planning scans and what is excluded. Compare like with like, since a shorter course with a different technique is priced differently. Check scheme eligibility or insurance pre-authorisation before treatment starts."
      }
    ],
    "sources": [
      "National Cancer Institute. Radiation Therapy to Treat Cancer. https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy",
      "National Cancer Institute. External Beam Radiation Therapy for Cancer. https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy/external-beam",
      "RadiologyInfo.org (ACR and RSNA). External Beam Therapy. https://www.radiologyinfo.org/en/info/ebt",
      "RadiologyInfo.org (ACR and RSNA). Intensity-Modulated Radiation Therapy. https://www.radiologyinfo.org/en/info/imrt",
      "Onco-Life Cancer Centre. Best Radiation Oncology Hospital in Pune. https://oncolifehospitals.com/our-services/radiation-oncology-in-pune/",
      "Onco-Life Cancer Centre. TomoTherapy Radiation in Pune. https://oncolifehospitals.com/our-services/radiation-oncology-tomotherapy/",
      "Onco-Life Cancer Centre. Dr. Gaurav Jaswal. https://oncolifehospitals.com/meet-our-specialists/dr-gaurav-jaswal/",
      "Dr. Gaurav Jaswal. About and Consultation pages. https://drgauravjaswal.com/about/"
    ]
  },
  {
    "slug": "radiation-advised-which-doctor-pune",
    "title": "My doctor has advised radiation therapy. Which specialist should I consult in Pune?",
    "seoTitle": "Radiation Therapy Specialist in Pune: Whom to Consult",
    "description": "The radiation therapy specialist in Pune to see is a radiation oncologist. Learn what happens at the first visit, which reports to carry and how to book.",
    "keywords": [
      "radiation therapy specialist in Pune",
      "radiotherapy doctor Pune",
      "radiation wala doctor",
      "cancer radiation specialist near me",
      "radiation oncologist Wagholi",
      "oncologist for radiotherapy Talegaon",
      "which doctor gives radiation"
    ],
    "published": "2026-12-02",
    "category": "First consultation",
    "icon": "team",
    "excerpt": "The radiation therapy specialist in Pune to consult is a radiation oncologist, the cancer doctor who confirms whether radiation suits your case, plans the area and dose, supervises treatment and follows you afterwards. A radiologist reads scans, and a medical oncologist gives chemotherapy and other drug treatment.",
    "readingTime": 7,
    "content": "## Quick Answer\n\nThe radiation therapy specialist in Pune to consult is a radiation oncologist, the cancer doctor who confirms whether radiation suits your case, plans the area and dose, supervises treatment and follows you afterwards. A radiologist reads scans, and a medical oncologist gives chemotherapy and other drug treatment.\n\n## Key Points\n\n> - **Right specialist:** a radiation oncologist, qualified as MD or DNB in the subject or equivalent.\n> - **Not the same:** radiologists and radiation oncologists do different work.\n> - **First visit:** history, examination and report review come before any machine.\n> - **Planning:** a CT simulation and a few days of planning usually precede session one.\n> - **Timing:** tell the doctor your surgery and chemotherapy dates.\n\n## Which radiation therapy specialist in Pune should I meet first?\n\nMeet a radiation oncologist, ideally soon after the advice is given. Your surgeon or physician may say radiotherapy, radiation, RT or EBRT, and all of these lead to the same specialist. The page on [Dr. Jaswal's clinical background](/about/) sets out the degree, current role and techniques listed, so you can check them before booking.\n\nIf you are comparing doctors, the guide to choosing a [radiation oncologist in Pune](/patient-guides/choose-radiation-oncologist-pune/) gives the points to weigh. Families often meet the medical oncologist first and assume that person also handles radiation. Ask directly, \"Who will plan my radiation?\" and fix a separate appointment with that doctor, so that planning does not wait until the last chemotherapy cycle is over.\n\n## Who else is involved in my radiation treatment?\n\nSeveral trained people work on each patient, although you will deal mostly with a few of them. Knowing their roles helps you direct questions correctly.\n\n| Person | What they do | Ask them about |\n|---|---|---|\n| Radiation oncologist | Decides and prescribes treatment, reviews you | Aim, sessions, side effects |\n| Medical physicist | Checks dose calculation and machine accuracy | Usually works behind the scenes |\n| Radiation technologist | Positions you and delivers each session | Timing, marks, comfort on the couch |\n| Oncology nurse | Skin, mouth and feeding care | Daily home care |\n| Dietitian | Weight and nutrition support | Soft diet, protein, fluids |\n\nFor head and neck treatment, a dental check is usually advised before planning. Teeth that are likely to give trouble are better treated early, with time to heal.\n\n## What happens at the first consultation?\n\nThe first visit is a discussion and examination, with no radiation given. The doctor goes through your biopsy and scans, examines you, and says whether radiation is advised, optional or unlikely to help. Sometimes more tests are needed before that can be answered.\n\nIf you agree to proceed, the next step is a simulation CT, where you lie in the exact treatment position. A mask or body mould may be made, and small skin marks are placed. The plan is then designed and checked, which takes some days. You are told the start date once this is done, and the daily timing is usually kept as steady as the machine schedule allows.\n\n## What if I am not fully convinced by the advice?\n\nSay so, and ask for the reasoning in plain words. If doubt remains, [a second opinion on radiation](/patient-guides/second-opinion-before-radiotherapy/) is reasonable, particularly where surgery, radiation or observation could each be considered. Those who already hold a prescription or planning summary can ask for [a review of your existing plan](/patient-guides/radiation-treatment-plan-review-pune/) instead of starting from the beginning.\n\nKeep an eye on the calendar. After surgery, the radiation team usually plans a start once the wound has healed, and for some cancers a long delay matters. Collecting opinions for weeks can cost more than it gains, so give each doctor your operation date at the start.\n\n## From the Clinic: an illustrative example\n\n*This is a composite teaching example, not a real patient.*\n\nA 46-year-old schoolteacher from Chakan has had a breast lump removed. Her discharge card says \"adjuvant RT\", and the family is unsure whether to return to the surgeon or find someone new. They book a radiation oncologist with the pathology report, operation notes and the chemotherapy plan. She learns that radiation will follow chemotherapy, so the visit is used to agree the order of treatment, check arm movement and plan leave from school.\n\n## When to See a Doctor\n\nBook a radiation oncology visit when:\n\n- your report or discharge summary mentions RT, EBRT, chemoradiation or brachytherapy\n- chemotherapy is under way and radiation is to follow\n- a scan shows cancer in a bone or the brain\n- you had radiation earlier and cancer has returned\n\nSeek care the same day for breathing difficulty, inability to swallow or drink, heavy bleeding, new limb weakness, a seizure, or severe headache with vomiting.\n\n## Doctor's Note\n\nCome early, even if radiation is months away in your sequence. I would rather see the original scans before chemotherapy changes them, and discuss teeth, nutrition or fertility while there is still time to act. A short visit then can prevent a hurried one later.\n\n## FAQs\n\n### Is a radiologist the same as a radiation oncologist?\nNo, they are different specialists. A radiologist interprets X-rays, ultrasound, CT and MRI, and may do image-guided biopsies. A radiation oncologist is a cancer doctor who uses radiation as treatment, writes the prescription and reviews you. For a course of radiotherapy, you need the second.\n\n### Can my family doctor decide whether I need radiation?\nYour family doctor can guide you and keep your overall health in view, but the radiation decision rests with a radiation oncologist, usually along with surgical and medical colleagues. Share the specialist's note with your family doctor so that diabetes, blood pressure and other conditions stay controlled.\n\n### Do I have to be admitted for radiation?\nMost external radiation is given as an outpatient. You come, receive the session and go home the same day. Admission may be advised if you are frail, receiving certain chemotherapy, unable to eat, or having some forms of brachytherapy. Ask about this before arranging leave.\n\n### How soon after surgery should I see the specialist?\nSee the radiation oncologist as soon as the final pathology report is available, usually while the wound is still healing. You need not wait for complete healing to have the discussion. Planning is timed around healing, drain removal and any chemotherapy your team has advised.\n\n### Which reports will the radiation doctor ask for?\nExpect to be asked for the biopsy or histopathology report, CT, MRI or PET-CT with images, operation notes, chemotherapy records and recent blood tests. Also bring details of diabetes, heart disease, a pacemaker, previous radiation and any chance of pregnancy.\n\n### Will the first visit commit me to treatment?\nNo. A consultation is for understanding your options. Treatment starts only after you have heard the aim, likely benefit and side effects, and have signed consent. You may ask for time to think, though the doctor should tell you how long a delay is sensible.\n\n## Consult Dr. Gaurav Jaswal\n\nDr. Gaurav Jaswal, MD (Radiation Oncology), is Director and Consultant at Onco-Life Cancer Centre, which has a centre in Wagholi, Pune and another at Talegaon Dabhade. To meet him, [request an appointment](/contact/#book) on +91 70095 21950 or through the contact page, and mention whether you prefer a clinic or video visit.",
    "faqs": [
      {
        "q": "Is a radiologist the same as a radiation oncologist?",
        "a": "No, they are different specialists. A radiologist interprets X-rays, ultrasound, CT and MRI, and may do image-guided biopsies. A radiation oncologist is a cancer doctor who uses radiation as treatment, writes the prescription and reviews you. For a course of radiotherapy, you need the second."
      },
      {
        "q": "Can my family doctor decide whether I need radiation?",
        "a": "Your family doctor can guide you and keep your overall health in view, but the radiation decision rests with a radiation oncologist, usually along with surgical and medical colleagues. Share the specialist's note with your family doctor so that diabetes, blood pressure and other conditions stay controlled."
      },
      {
        "q": "Do I have to be admitted for radiation?",
        "a": "Most external radiation is given as an outpatient. You come, receive the session and go home the same day. Admission may be advised if you are frail, receiving certain chemotherapy, unable to eat, or having some forms of brachytherapy. Ask about this before arranging leave."
      },
      {
        "q": "How soon after surgery should I see the specialist?",
        "a": "See the radiation oncologist as soon as the final pathology report is available, usually while the wound is still healing. You need not wait for complete healing to have the discussion. Planning is timed around healing, drain removal and any chemotherapy your team has advised."
      },
      {
        "q": "Which reports will the radiation doctor ask for?",
        "a": "Expect to be asked for the biopsy or histopathology report, CT, MRI or PET-CT with images, operation notes, chemotherapy records and recent blood tests. Also bring details of diabetes, heart disease, a pacemaker, previous radiation and any chance of pregnancy."
      },
      {
        "q": "Will the first visit commit me to treatment?",
        "a": "No. A consultation is for understanding your options. Treatment starts only after you have heard the aim, likely benefit and side effects, and have signed consent. You may ask for time to think, though the doctor should tell you how long a delay is sensible."
      }
    ],
    "sources": [
      "National Cancer Institute. Radiation Therapy to Treat Cancer. https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy",
      "National Cancer Institute. External Beam Radiation Therapy for Cancer. https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy/external-beam",
      "RadiologyInfo.org (ACR and RSNA). External Beam Therapy. https://www.radiologyinfo.org/en/info/ebt",
      "NHS. Radiotherapy. https://www.nhs.uk/conditions/radiotherapy/",
      "Onco-Life Cancer Centre. Dr. Gaurav Jaswal. https://oncolifehospitals.com/meet-our-specialists/dr-gaurav-jaswal/",
      "Dr. Gaurav Jaswal. About and Consultation pages. https://drgauravjaswal.com/about/"
    ]
  },
  {
    "slug": "second-opinion-before-radiotherapy",
    "title": "Should I get a second opinion before starting radiation treatment?",
    "seoTitle": "Second Opinion Before Radiotherapy: When Does It Help",
    "description": "A second opinion before radiotherapy can confirm the plan or show other options. Learn when to seek one, what to carry and how to book a review in Pune.",
    "keywords": [
      "second opinion before radiotherapy",
      "radiation second opinion Pune",
      "second opinion for radiation treatment",
      "cancer second opinion online",
      "radiotherapy se pehle second opinion",
      "oncologist second opinion Wagholi"
    ],
    "published": "2026-12-03",
    "category": "Second opinion",
    "icon": "secondOpinion",
    "excerpt": "Yes, a second opinion before radiotherapy is reasonable whenever you have doubts, face a choice between treatments, or have an unusual or recurrent cancer. It often confirms the first advice. Arrange it quickly, carry complete records, and ask your treating team how long treatment can safely wait.",
    "readingTime": 7,
    "content": "## Quick Answer\n\nYes, a second opinion before radiotherapy is reasonable whenever you have doubts, face a choice between treatments, or have an unusual or recurrent cancer. It often confirms the first advice. Arrange it quickly, carry complete records, and ask your treating team how long treatment can safely wait.\n\n## Key Points\n\n> - **Normal practice:** asking for another view is your choice and a normal step in cancer care.\n> - **Most useful:** when options differ in side effects or lifestyle impact.\n> - **Records:** pathology and scan images matter more than a verbal summary.\n> - **Time limit:** some situations cannot wait, so ask about safe delay.\n> - **Emergencies:** spinal cord pressure or heavy bleeding come before any second view.\n\n## When is a second opinion before radiotherapy worth it?\n\nIt is most worthwhile when the answer could change what you do. Examples include a choice between surgery and radiation, advice to repeat radiation to an area treated earlier, a rare tumour, or a recommendation that your family does not understand. Speaking with [our radiation oncology lead](/about/), or another qualified radiation oncologist, can test the reasoning behind the first advice.\n\nIt also helps when the technique is the sticking point. You may have been told that only one machine can treat you, or offered a long course when you had read about shorter ones. A fresh review can say whether shorter treatment has good evidence for your cancer and stage, which is true for some situations and not for others.\n\n## What can a second opinion change?\n\nIt may confirm the plan, adjust a detail, or suggest a different route. Confirmation is a useful result too, because you can then start without nagging doubt.\n\n| Possible outcome | What it means for you | Next step |\n|---|---|---|\n| Same advice | The approach has independent support | Choose the centre that you can attend daily |\n| Same treatment, different schedule or technique | Both may be acceptable | Ask what evidence and trade-offs apply |\n| Different treatment | The doctors weigh the case differently | Request a joint or tumour board discussion |\n| More tests needed | The stage is not yet clear | Complete them without delay |\n\nIf the two views differ, ask each doctor what finding would make them change their mind. Disagreement does not always mean that one is wrong, since evidence for some decisions is mixed.\n\n## How do I arrange it without losing time?\n\nCollect your records first, then book. Ask the first hospital for the histopathology report, slides or blocks if a pathology review is likely, scan images on disc or link, operation notes and the treatment summary. Ask the first hospital for copies of your records, in writing if needed.\n\nTell the first doctor openly. A simple sentence such as \"We would like one more view before we start\" is enough. General points on [choosing a radiation oncologist](/patient-guides/choose-radiation-oncologist-pune/) can help you decide whom to approach. If planning is already complete, [having your treatment plan checked](/patient-guides/radiation-treatment-plan-review-pune/) is a more focused exercise that needs the dose details as well.\n\n## What should I ask during the second visit?\n\nAsk about the decision itself, and keep the questions the same as the first time so that you can compare:\n\n- What is the aim of radiation in my case?\n- What happens if I choose not to have it?\n- Is there an alternative with similar results?\n- Which [radiation therapy side effects](/your-treatment/) are likely, and which are lasting?\n- How many sessions, and can the number be fewer?\n- By what date should treatment begin?\n\nIf you expect to be treated elsewhere, add a few [questions for the radiation hospital](/patient-guides/questions-before-choosing-radiation-hospital/) about daily reviews, image checks and the plan for machine breakdowns or holidays.\n\n## From the Clinic: an illustrative example\n\n*This is a composite teaching example, not a real patient.*\n\nA 67-year-old retired bank officer from Satara has early prostate cancer. One doctor has mentioned surgery; his daughter has read about radiation. He takes the biopsy report, PSA values and MRI for another opinion. The review does not name a winner. It sets out surgery, radiation with or without hormone treatment, and active surveillance as it applies to his risk group, with the urinary, bowel and sexual effects of each. He chooses after a week of thought.\n\n## When to See a Doctor\n\nSeek another view before consenting if:\n\n- you cannot explain to a relative why radiation was advised\n- two options were offered with little guidance\n- the same area has been irradiated before\n- your cancer type is uncommon\n\nDo not wait for a second opinion if there is new leg weakness, loss of bladder or bowel control, heavy bleeding, difficulty breathing, or severe headache with vomiting. Go to emergency care that day.\n\n## Doctor's Note\n\nA second opinion works when the records are complete. With only a one-page summary, I can offer general guidance and little more. Send the reports and images ahead if you can, and say what is worrying you most, because that is where we should begin.\n\n## FAQs\n\n### Will my doctor be upset if I take another opinion?\nMany cancer doctors are used to it, though reactions vary, and the choice is yours. Be straightforward, request your records politely and say that the family wants to understand the options. A doctor who explains calmly and helps with documents is behaving as one should.\n\n### Can a second opinion be done online?\nOften it can, as a video consultation with reports shared in advance. Both video and second opinion consultations are available. A physical examination may still be advised, particularly for tumours of the mouth, cervix, rectum or breast, where findings on examination affect the plan.\n\n### How long can I delay treatment while deciding?\nIt depends on the cancer, its stage and what treatment came before. Some situations allow a short wait while records are gathered, but fast-growing tumours do not. Ask your treating doctor for a latest start date and work backwards from it.\n\n### What if the two doctors disagree?\nAsk both to explain the benefit they expect and the harm they are trying to avoid. A tumour board, where surgical, medical and radiation oncologists discuss together, is helpful here. Your age, work, other illnesses and preferences can reasonably decide between two sound options.\n\n### Do I need to repeat my biopsy or scans?\nUsually not, if they are recent and of adequate quality. The new doctor may ask a pathologist to re-examine existing slides, or request fresh imaging when scans are old, incomplete or taken before major treatment. Ask why before agreeing to repeat any test.\n\n### Can I take a second opinion after treatment has started?\nYes, though changing midway needs care. Unplanned gaps can reduce the effect of radiation for some cancers. Keep attending while you seek advice, unless your doctor stops treatment. Carry the plan, prescription and dated record of sessions already given to the new doctor.\n\n## Consult Dr. Gaurav Jaswal\n\nSecond opinion consultations are available with Dr. Jaswal, in person or by video. You can [book a radiation oncology consultation](/contact/#book) and share your reports beforehand; he is Director and Consultant, Radiation Oncology, at Onco-Life Cancer Centre, including Wagholi, Pune. You can call +91 70095 21950.",
    "faqs": [
      {
        "q": "Will my doctor be upset if I take another opinion?",
        "a": "Many cancer doctors are used to it, though reactions vary, and the choice is yours. Be straightforward, request your records politely and say that the family wants to understand the options. A doctor who explains calmly and helps with documents is behaving as one should."
      },
      {
        "q": "Can a second opinion be done online?",
        "a": "Often it can, as a video consultation with reports shared in advance. Both video and second opinion consultations are available. A physical examination may still be advised, particularly for tumours of the mouth, cervix, rectum or breast, where findings on examination affect the plan."
      },
      {
        "q": "How long can I delay treatment while deciding?",
        "a": "It depends on the cancer, its stage and what treatment came before. Some situations allow a short wait while records are gathered, but fast-growing tumours do not. Ask your treating doctor for a latest start date and work backwards from it."
      },
      {
        "q": "What if the two doctors disagree?",
        "a": "Ask both to explain the benefit they expect and the harm they are trying to avoid. A tumour board, where surgical, medical and radiation oncologists discuss together, is helpful here. Your age, work, other illnesses and preferences can reasonably decide between two sound options."
      },
      {
        "q": "Do I need to repeat my biopsy or scans?",
        "a": "Usually not, if they are recent and of adequate quality. The new doctor may ask a pathologist to re-examine existing slides, or request fresh imaging when scans are old, incomplete or taken before major treatment. Ask why before agreeing to repeat any test."
      },
      {
        "q": "Can I take a second opinion after treatment has started?",
        "a": "Yes, though changing midway needs care. Unplanned gaps can reduce the effect of radiation for some cancers. Keep attending while you seek advice, unless your doctor stops treatment. Carry the plan, prescription and dated record of sessions already given to the new doctor."
      }
    ],
    "sources": [
      "American Cancer Society. Seeking a Second Opinion. https://www.cancer.org/cancer/managing-cancer/making-treatment-decisions/seeking-a-second-opinion.html",
      "National Cancer Institute. Radiation Therapy to Treat Cancer. https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy",
      "National Cancer Institute. Radiation Therapy Side Effects. https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy/side-effects",
      "Onco-Life Cancer Centre. Dr. Gaurav Jaswal. https://oncolifehospitals.com/meet-our-specialists/dr-gaurav-jaswal/",
      "Dr. Gaurav Jaswal. About and Consultation pages. https://drgauravjaswal.com/about/"
    ]
  },
  {
    "slug": "radiation-treatment-plan-review-pune",
    "title": "Can a radiation oncologist in Pune review my existing cancer treatment plan?",
    "seoTitle": "Radiation Treatment Plan Review in Pune: How It Works",
    "description": "A radiation treatment plan review is possible if you share dose details and scans. See what the doctor checks and how to arrange a review in Pune.",
    "keywords": [
      "radiation treatment plan review",
      "radiotherapy plan second opinion",
      "review cancer treatment plan Pune",
      "radiation plan check near me",
      "treatment plan ka second opinion",
      "DVH report review",
      "radiation oncologist Pune review"
    ],
    "published": "2026-12-04",
    "category": "Plan review",
    "icon": "planReview",
    "excerpt": "Yes. A radiation oncologist can do a radiation treatment plan review using your pathology, scans, prescription and planning documents. The review looks at whether radiation is indicated, whether the target, dose and schedule are reasonable, and how nearby organs are protected. A formal dose re-check may need the digital plan files.",
    "readingTime": 7,
    "content": "## Quick Answer\n\nYes. A radiation oncologist can do a radiation treatment plan review using your pathology, scans, prescription and planning documents. The review looks at whether radiation is indicated, whether the target, dose and schedule are reasonable, and how nearby organs are protected. A formal dose re-check may need the digital plan files.\n\n## Key Points\n\n> - **Possible:** plans made elsewhere can be reviewed, before or during treatment.\n> - **Two levels:** an opinion on the approach, and a technical look at the plan itself.\n> - **Documents:** prescription, plan summary and dose volume histogram help most.\n> - **Outcome:** many reviews end with no change.\n> - **Responsibility:** your treating oncologist remains in charge unless you transfer care.\n\n## What does a radiation treatment plan review include?\n\nIt begins with the medical question and only then moves to the technical plan. The reviewing doctor checks the diagnosis and stage, whether radiation fits current guidance, and whether it should be combined with chemotherapy or hormone treatment. [Dr. Gaurav Jaswal's profile](/about/) lists the main cancer areas covered, including breast, lung, head and neck, prostate, gynaecological and gastrointestinal cancers.\n\nNext comes the prescription: total dose, dose per session and number of sessions. If planning documents are available, the doctor can look at the areas marked for treatment and the dose reaching organs such as the spinal cord, lungs, heart, salivary glands, bowel or bladder. The aim is to find anything worth discussing with your treating team.\n\n## Which documents should I collect?\n\nAsk the planning centre for a complete set, since a prescription slip alone says too little. Use this as a checklist.\n\n| Document | Why it is needed |\n|---|---|\n| Histopathology and receptor or marker reports | Confirms cancer type and risk |\n| CT, MRI, PET-CT with images | Shows the extent before and after treatment |\n| Operation notes and chemotherapy record | Affects target and timing |\n| Radiation prescription | Dose, sessions and technique |\n| Plan report with dose volume histogram | Shows dose to target and organs |\n| DICOM planning files, if offered | Allows closer technical review |\n\nA dose volume histogram is a graph of how much of each organ receives how much radiation. You do not need to understand it; just ask for it by name.\n\n## What can and cannot be judged from outside?\n\nAn outside reviewer can comment on the approach and spot questions, but cannot see everything. Reading a printed summary does not show how the contours look on every CT slice, how the plan was verified on the machine, or how you are positioned each day.\n\nTwo good plans for the same patient may also differ. One team may prefer IMRT and another VMAT, with similar results. A difference in style is not an error. Where the reviewer has a real concern, the sensible course is for the two doctors to speak, or for you to take a written note back. If the choice of centre is still open, read about [comparing radiation centres](/patient-guides/questions-before-choosing-radiation-hospital/) too.\n\n## What happens after the review?\n\nYou should receive a clear view of whether to proceed, ask for clarification, or consider an alternative. If you decide to move your treatment, the new centre will normally do its own simulation CT and make a fresh plan. A plan from one machine is not simply copied to another.\n\nMidway transfers need more care. Bring the record of every session delivered, with dates, so that the remaining dose can be worked out and gaps kept short. Those still deciding on a doctor can read [how to pick your radiation specialist](/patient-guides/choose-radiation-oncologist-pune/), and those unsure of roles can check [which specialist handles radiation therapy](/patient-guides/radiation-advised-which-doctor-pune/).\n\n## From the Clinic: an illustrative example\n\n*This is a composite teaching example, not a real patient.*\n\nConsider a 49-year-old farmer from Chiplun planned for radiation after surgery for cancer of the cheek. His nephew works in another city and wants the plan checked before day one. The family brings the pathology report, pre-operative CT, prescription and plan printout. The review agrees with treating the operated area and neck, and suggests two questions for the treating doctor about the salivary gland dose and dental clearance. He starts on schedule at the original centre.\n\n## When to See a Doctor\n\nAsk for a plan review if:\n\n- the dose or number of sessions was never explained\n- you are being re-treated in a previously irradiated area\n- your health or weight has changed greatly since planning\n- you are shifting cities or centres midway\n\nDuring treatment, contact your own team the same day for fever (especially with chemotherapy), inability to drink, heavy bleeding, breathing difficulty or new weakness in the limbs.\n\n## Doctor's Note\n\nPlease do not stop or postpone sessions on your own while waiting for another view. If you have already started, tell me the number completed. A review is there to answer a doubt, and it should be arranged so that treatment does not suffer in the meantime.\n\n## FAQs\n\n### Will my current hospital share the plan with me?\nHospitals can usually give a treatment summary on request, and many will also export plan files, though practice differs. Ask in writing for the prescription, plan report, dose volume histogram and images. Digital planning files may take a few days to export, so request them early.\n\n### Can the review be done without me travelling?\nA review of reports can often begin through a video consultation, with documents sent beforehand. Some questions need examination, especially for mouth, breast, cervix or rectal tumours. The doctor will say if a visit is required before giving a firm opinion.\n\n### Will a review find mistakes in my plan?\nIt may find nothing to change, which is common and reassuring. Sometimes it raises a question about coverage, organ dose, timing or accompanying drugs. A question is a reason for the two teams to talk, and does not by itself mean the first plan is unsafe.\n\n### Does IMRT or VMAT on the plan mean it is good?\nThe label tells you how the dose is delivered, not whether the right area is being treated. IMRT and VMAT can reduce dose to normal tissue and some side effects. Quality also depends on accurate contouring, physics checks and daily positioning.\n\n### Can chemotherapy plans be reviewed in the same visit?\nA radiation oncologist can comment on how drug treatment fits with radiation, such as timing and combined side effects. Detailed advice on drug choice belongs with a medical oncologist. Bring the chemotherapy record so that both parts are seen together.\n\n### What does a plan review cost?\nConsultation and technical review charges vary between providers, so ask when you book. Mention whether you want an opinion on reports alone or a detailed look at planning files. If you later transfer treatment, request a separate written estimate for fresh planning and sessions.\n\n## Consult Dr. Gaurav Jaswal\n\nFor a review, [arrange a second opinion visit](/contact/#book) and carry the documents listed above. Dr. Jaswal is Director and Consultant, Radiation Oncology, at Onco-Life Cancer Centre; the Onco-Life centre in Pune is at Wagholi on Kesnand Road. For appointments, call +91 70095 21950.",
    "faqs": [
      {
        "q": "Will my current hospital share the plan with me?",
        "a": "Hospitals can usually give a treatment summary on request, and many will also export plan files, though practice differs. Ask in writing for the prescription, plan report, dose volume histogram and images. Digital planning files may take a few days to export, so request them early."
      },
      {
        "q": "Can the review be done without me travelling?",
        "a": "A review of reports can often begin through a video consultation, with documents sent beforehand. Some questions need examination, especially for mouth, breast, cervix or rectal tumours. The doctor will say if a visit is required before giving a firm opinion."
      },
      {
        "q": "Will a review find mistakes in my plan?",
        "a": "It may find nothing to change, which is common and reassuring. Sometimes it raises a question about coverage, organ dose, timing or accompanying drugs. A question is a reason for the two teams to talk, and does not by itself mean the first plan is unsafe."
      },
      {
        "q": "Does IMRT or VMAT on the plan mean it is good?",
        "a": "The label tells you how the dose is delivered, not whether the right area is being treated. IMRT and VMAT can reduce dose to normal tissue and some side effects. Quality also depends on accurate contouring, physics checks and daily positioning."
      },
      {
        "q": "Can chemotherapy plans be reviewed in the same visit?",
        "a": "A radiation oncologist can comment on how drug treatment fits with radiation, such as timing and combined side effects. Detailed advice on drug choice belongs with a medical oncologist. Bring the chemotherapy record so that both parts are seen together."
      },
      {
        "q": "What does a plan review cost?",
        "a": "Consultation and technical review charges vary between providers, so ask when you book. Mention whether you want an opinion on reports alone or a detailed look at planning files. If you later transfer treatment, request a separate written estimate for fresh planning and sessions."
      }
    ],
    "sources": [
      "National Cancer Institute. External Beam Radiation Therapy for Cancer. https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy/external-beam",
      "RadiologyInfo.org (ACR and RSNA). External Beam Therapy. https://www.radiologyinfo.org/en/info/ebt",
      "RadiologyInfo.org (ACR and RSNA). Intensity-Modulated Radiation Therapy. https://www.radiologyinfo.org/en/info/imrt",
      "Onco-Life Cancer Centre. Best Radiation Oncology Hospital in Pune. https://oncolifehospitals.com/our-services/radiation-oncology-in-pune/",
      "Dr. Gaurav Jaswal. About and Consultation pages. https://drgauravjaswal.com/about/"
    ]
  },
  {
    "slug": "questions-before-choosing-radiation-hospital",
    "title": "What questions should I ask before choosing a hospital for advanced radiation treatment?",
    "seoTitle": "Radiation Therapy Hospital in Pune: Questions to Ask",
    "description": "Before choosing a radiation therapy hospital in Pune, ask about the team, machine, image checks, support care and written cost. Use this list.",
    "keywords": [
      "radiation therapy hospital in Pune",
      "radiation therapy cost Pune",
      "advanced radiotherapy centre Pune",
      "TomoTherapy near Pune",
      "radiation hospital Wagholi",
      "radiotherapy ka kharcha",
      "MJPJAY radiation treatment"
    ],
    "published": "2026-12-05",
    "category": "Choosing a centre",
    "icon": "hospital",
    "excerpt": "Before choosing a radiation therapy hospital in Pune, ask who will plan and supervise treatment, why a particular technique suits you, how position and dose are checked, what support exists for side effects, and what the written estimate covers. Also ask what happens on holidays or machine breakdown.",
    "readingTime": 7,
    "content": "## Quick Answer\n\nBefore choosing a radiation therapy hospital in Pune, ask who will plan and supervise treatment, why a particular technique suits you, how position and dose are checked, what support exists for side effects, and what the written estimate covers. Also ask what happens on holidays or machine breakdown.\n\n## Key Points\n\n> - **People first:** radiation oncologist, medical physicist and trained technologists.\n> - **Technique:** ask what it protects in your case.\n> - **Continuity:** unplanned gaps in treatment should be actively managed.\n> - **Money:** get a written estimate and confirm scheme or insurance cover.\n> - **Daily life:** timings, travel and a place to stay affect completion.\n\n## What should I ask a radiation therapy hospital in Pune about its team and safety?\n\nAsk who is responsible for your plan and who you will meet each week. Check the doctor's degree, role and listed treatments, as in the profile of [Dr. Jaswal, Director of Radiation Oncology](/about/). Then ask the hospital these directly.\n\n- Who marks the tumour and organs on the planning scan?\n- Does a medical physicist verify the plan before the first session?\n- How often are images taken to check my position?\n- Who reviews me if I develop a reaction between scheduled visits?\n\nThe page on [what to look for in a radiation doctor](/patient-guides/choose-radiation-oncologist-pune/) goes further into judging the doctor. Staff should be able to answer without irritation.\n\n## Which technology questions are worth asking?\n\nAsk what problem the technology solves for your tumour. \"Advanced\" covers several different things, and not all patients need all of them.\n\n| Term | Plain meaning | Question to ask |\n|---|---|---|\n| IMRT or VMAT | Shapes dose around organs | Which organ are we sparing? |\n| IGRT | Imaging to confirm position | How often will you image me? |\n| SBRT | High dose to a body target in few sessions | Is my tumour suitable by size and site? |\n| SRS or SRT | Focused treatment for brain targets | At which centre and machine? |\n| Brachytherapy | Source placed in or near the tumour | Is it needed as part of my course? |\n\nIGRT is used along with IMRT or VMAT, so they are not rival choices. Read more on the [difference between IMRT IGRT and VMAT](/imrt-vmat/). Among Onco-Life centres, Wagholi has an Elekta Synergy linear accelerator with Agility and a Varian GammaMedPlus iX brachytherapy system, while Talegaon Dabhade has TomoTherapy Radixact with Synchrony motion tracking.\n\n## What should I ask about cost, schemes and insurance?\n\nAsk for a written estimate before the simulation scan. Published estimates for a course of radiotherapy at private hospitals in India vary widely, and they are not a quote from our centre. The figure for you depends on technique, number of sessions, planning scans, anaesthesia or applicators for brachytherapy, admission and any accompanying chemotherapy.\n\nIn Maharashtra, MJPJAY together with Ayushman Bharat PM-JAY offers eligible families up to ₹5 lakh per family per year for listed packages. Confirm that the centre is empanelled and that the package covers the technique advised. With private insurance, ask for pre-authorisation and which items you will pay yourself.\n\n## Which practical questions affect daily treatment?\n\nAsk about timings, delays and where help is available. A course can run for several weeks, and the family member who accompanies you has work and household duties too. Find out if a fixed slot is possible, how long a typical visit takes, and whether there is lodging nearby for outstation patients.\n\nCheck how missed sessions, public holidays and machine servicing are handled. Ask about diet advice, dressing care and pain relief. If you are still unsure of whom to meet, read about [the doctor to see after radiation is advised](/patient-guides/radiation-advised-which-doctor-pune/). If advice from one hospital leaves you uneasy, consider [getting another radiation oncologist's view](/patient-guides/second-opinion-before-radiotherapy/) before paying a deposit.\n\n## From the Clinic: an illustrative example\n\n*This is a composite teaching example, not a real patient.*\n\nA 55-year-old shopkeeper from Wagholi has rectal cancer and has been advised radiation with chemotherapy before surgery. His wife takes a notebook to two hospitals. She records the number of sessions, who gives the chemotherapy, what the estimate leaves out and whom to ring at night for loose motions or fever. One estimate looks lower until she notices that the planning scans are billed separately. She asks both for revised, itemised figures.\n\n## When to See a Doctor\n\nMeet a radiation oncologist to settle these questions if:\n\n- radiation has been advised and a start date is expected soon\n- two hospitals have proposed different techniques\n- cost is pushing you to consider skipping or shortening treatment\n\nSpeak to a doctor about that last point openly, as there may be an alternative schedule. Difficulty breathing, heavy bleeding, inability to drink or new limb weakness need same-day care and should not wait for hospital comparisons.\n\n## Doctor's Note\n\nA technique is worth paying more for when it offers a real gain for your tumour and its position. Ask me what that gain is. If it is small, you should hear that too, along with the simpler option, so that the family can spend wisely.\n\n## FAQs\n\n### Is the most expensive radiation technique the most effective?\nNot necessarily. Newer techniques are mainly proven to shape dose better and reduce certain side effects, which matters greatly for some sites. For others, a simpler method does the job well. Ask the doctor to compare the two for your own scan.\n\n### How many days will I need to visit the hospital?\nIt ranges from a single sitting to more than six weeks. The number depends on the cancer, aim of treatment and technique. Many longer courses are given five or six days a week. Get the planned count and dates before arranging leave or lodging.\n\n### Can I change hospitals after the planning scan?\nYou can, before treatment starts. The new hospital will usually repeat the simulation and prepare its own plan, which adds time and some cost. Ask the first hospital for records and an account of charges, and check that the shift does not delay treatment unduly.\n\n### Does a bigger hospital mean better radiation treatment?\nSize alone does not decide it. A smaller dedicated centre with a qualified team, physics checks and regular reviews can serve many patients well. Complex or rare cases may need extra services such as intensive care or paediatric support, so ask what is available.\n\n### What happens if the machine breaks down during my course?\nThe centre should have a stated policy, so ask before you begin. Find out how missed days are handled, who decides, and whether the plan or the end date changes. Do not assume missed days are simply added at the end, because for some cancers the overall treatment time matters.\n\n### Should I ask about side effect support before joining?\nYes, because it affects whether you complete the course comfortably. Ask about weekly reviews, nutrition advice, mouth and skin care, feeding tube support if relevant, and an out-of-hours contact. Find out where you would be admitted if a reaction became severe.\n\n## Consult Dr. Gaurav Jaswal\n\nBring your questions and reports to a consultation with Dr. Jaswal at Onco-Life Cancer Centre, with centres including Wagholi in Pune and Talegaon Dabhade in Pune district. You can [send your appointment request](/contact/#book) or telephone +91 70095 21950 to ask about timings and a written estimate.",
    "faqs": [
      {
        "q": "Is the most expensive radiation technique the most effective?",
        "a": "Not necessarily. Newer techniques are mainly proven to shape dose better and reduce certain side effects, which matters greatly for some sites. For others, a simpler method does the job well. Ask the doctor to compare the two for your own scan."
      },
      {
        "q": "How many days will I need to visit the hospital?",
        "a": "It ranges from a single sitting to more than six weeks. The number depends on the cancer, aim of treatment and technique. Many longer courses are given five or six days a week. Get the planned count and dates before arranging leave or lodging."
      },
      {
        "q": "Can I change hospitals after the planning scan?",
        "a": "You can, before treatment starts. The new hospital will usually repeat the simulation and prepare its own plan, which adds time and some cost. Ask the first hospital for records and an account of charges, and check that the shift does not delay treatment unduly."
      },
      {
        "q": "Does a bigger hospital mean better radiation treatment?",
        "a": "Size alone does not decide it. A smaller dedicated centre with a qualified team, physics checks and regular reviews can serve many patients well. Complex or rare cases may need extra services such as intensive care or paediatric support, so ask what is available."
      },
      {
        "q": "What happens if the machine breaks down during my course?",
        "a": "The centre should have a stated policy, so ask before you begin. Find out how missed days are handled, who decides, and whether the plan or the end date changes. Do not assume missed days are simply added at the end, because for some cancers the overall treatment time matters."
      },
      {
        "q": "Should I ask about side effect support before joining?",
        "a": "Yes, because it affects whether you complete the course comfortably. Ask about weekly reviews, nutrition advice, mouth and skin care, feeding tube support if relevant, and an out-of-hours contact. Find out where you would be admitted if a reaction became severe."
      }
    ],
    "sources": [
      "National Cancer Institute. External Beam Radiation Therapy for Cancer. https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy/external-beam",
      "RadiologyInfo.org (ACR and RSNA). External Beam Therapy. https://www.radiologyinfo.org/en/info/ebt",
      "RadiologyInfo.org (ACR and RSNA). Intensity-Modulated Radiation Therapy. https://www.radiologyinfo.org/en/info/imrt",
      "RadiologyInfo.org (ACR and RSNA). Image-Guided Radiation Therapy. https://www.radiologyinfo.org/en/info/igrt",
      "RadiologyInfo.org (ACR and RSNA). Stereotactic Radiosurgery and Stereotactic Body Radiotherapy. https://www.radiologyinfo.org/en/info/stereotactic",
      "American Cancer Society. Questions to Ask About Treatment. https://www.cancer.org/cancer/making-treatment-decisions/questions-to-ask-about-treatment.html",
      "Government of Maharashtra. Mahatma Jyotirao Phule Jan Arogya Yojana. https://www.jeevandayee.gov.in/MJPJAY/index.jsp",
      "Onco-Life Cancer Centre. Best Radiation Oncology Hospital in Pune. https://oncolifehospitals.com/our-services/radiation-oncology-in-pune/",
      "Onco-Life Cancer Centre. TomoTherapy Radiation in Pune. https://oncolifehospitals.com/our-services/radiation-oncology-tomotherapy/"
    ]
  },
  doINeedRadiationTherapy,
  radiationTherapyWithoutSurgery,
  isRadiationTherapyPainful,
  radiationTherapySideEffects,
  surgeryOrRadiotherapyForCancer,
  imrtVsIgrtVsVmat,
  imrtTreatmentPune,
  imrtVsConventionalRadiotherapy,
  vmatVsConventionalRadiotherapy,
  igrtRadiationAccuracy,
  srsSrtSbrtDifference,
  sbrtFewerRadiationSessions,
  whoIsSuitableForStereotacticRadiotherapy,
  stereotacticRadiotherapyPune,
  srsSbrtSecondOpinionPune,
  brachytherapyVsExternalRadiation,
  isBrachytherapyPainful,
  isBrachytherapyBetterThanRadiotherapy,
  whoNeedsBrachytherapy,
  brachytherapyTreatmentPune,
  whatIsTomotherapyRadixact,
  tomotherapyVsImrt,
  isTomotherapyMorePrecise,
  tomotherapyTreatmentPune,
  questionsBeforeTomotherapy,
];

export const patientGuides: PatientGuide[] = [...allPatientGuides].sort((a, b) => a.published.localeCompare(b.published));

export const patientGuideBySlug = new Map(patientGuides.map((guide) => [guide.slug, guide]));

export function getPatientGuide(slug: string): PatientGuide {
  const guide = patientGuideBySlug.get(slug);
  if (!guide) throw new Error(`Unknown patient guide: ${slug}`);
  return guide;
}

export function patientGuidePath(slug: string): string {
  return `/patient-guides/${slug}/`;
}

export function formatGuideDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
