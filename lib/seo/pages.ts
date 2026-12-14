/**
 * Central SEO/AEO route catalogue. Titles, descriptions, FAQs, schema entities,
 * sitemap priorities and OG copy all come from this one file.
 */
import { patientGuides, patientGuidePath } from "../patient-guides";

export type SeoKind = "home" | "about" | "contact" | "collection" | "condition" | "technique" | "guide" | "service" | "legal";

export type SeoFaq = { q: string; a: string };

export type SeoPage = {
  path: string;
  slug: string;
  kind: SeoKind;
  title: string;
  description: string;
  medicalAbout?: string;
  alternateNames?: string[];
  keywords?: string[];
  faqs?: SeoFaq[];
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
  dateModified: string;
  datePublished?: string;
  lastReviewed?: string;
  breadcrumb?: string;
  og?: [string, string, string];
};

export const seoPages: SeoPage[] = [
  {
    "path": "/",
    "title": "Dr Gaurav Jaswal, Radiation Oncologist in Pune",
    "description": "Radiation therapy explained in plain words by Dr Gaurav Jaswal, MD Radiation Oncology, in Talegaon Dabhade and Wagholi, Pune.",
    "kind": "home",
    "slug": "home",
    "keywords": [
      "radiation oncologist Pune",
      "Dr Gaurav Jaswal",
      "radiation therapy Pune",
      "cancer treatment Talegaon Dabhade"
    ],
    "priority": 1.0,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-07",
    "og": [
      "Radiation oncologist · Pune",
      "Radiation therapy, precisely explained.",
      "MBBS, MD Radiation Oncology · Talegaon Dabhade and Wagholi, Pune"
    ],
    "faqs": [
      {
        "q": "I am scared of the machine.",
        "a": "The machine is large, but it never touches you. You lie on a padded couch, the team watches you on camera the whole time, and you can raise a hand to stop at any moment."
      },
      {
        "q": "Will it hurt?",
        "a": "You will not feel the radiation beam. Some effects, such as tiredness or redness of the skin in the treated area, can build up over the weeks. Dr Jaswal checks for them every week."
      },
      {
        "q": "Will I lose my hair?",
        "a": "Only where the area being treated has hair. Radiation to the chest or pelvis does not affect the hair on your head."
      },
      {
        "q": "Can my family stay with me?",
        "a": "Yes, in the consultation and in the waiting area. For the few minutes of treatment you are alone in the room, but you are seen on camera and heard on the intercom."
      },
      {
        "q": "I do not understand my reports.",
        "a": "Yes. Dr Jaswal goes through each report with you in plain words and answers the questions your family brings."
      },
      {
        "q": "Will I be radioactive at home?",
        "a": "Not with external beam radiation. You can hug your grandchildren straight after a session. After brachytherapy the source is removed before you leave."
      }
    ]
  },
  {
    "path": "/about/",
    "title": "About Dr Gaurav Jaswal, Radiation Oncologist in Pune",
    "description": "Training, registration, career journey, expertise, research and patient-care approach of Dr Gaurav Jaswal, radiation oncologist in Pune.",
    "kind": "about",
    "slug": "about",
    "keywords": [
      "Dr Gaurav Jaswal biography",
      "radiation oncologist credentials Pune",
      "radiation oncology Talegaon Dabhade"
    ],
    "priority": 0.8,
    "changeFrequency": "yearly",
    "dateModified": "2026-12-07",
    "og": [
      "About the doctor",
      "Precise with the tumour. Patient with the person.",
      "MBBS, MD Radiation Oncology · Reg. 39158"
    ]
  },
  {
    "path": "/treatments/",
    "title": "Radiation Therapy Treatments in Pune | Dr Gaurav Jaswal",
    "description": "Plain-language guides to radiation therapy for major cancers and modern techniques including IMRT, VMAT, IGRT, SRS, SBRT and brachytherapy.",
    "kind": "collection",
    "slug": "treatments",
    "keywords": [
      "radiation therapy treatments Pune",
      "IMRT VMAT IGRT Pune",
      "brachytherapy Pune"
    ],
    "priority": 0.9,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-07",
    "og": [
      "Treatment guides",
      "Radiation therapy treatments, explained.",
      "Cancer types · Techniques · What to expect"
    ]
  },
  {
    "path": "/head-and-neck-cancer/",
    "title": "Head & Neck Cancer Radiation in Pune | Dr Gaurav Jaswal",
    "description": "Radiation for mouth, tongue, throat and voice-box cancers, with modern planning to protect speech, swallowing, taste and daily life.",
    "kind": "condition",
    "slug": "head-and-neck-cancer",
    "medicalAbout": "Head and neck cancer",
    "alternateNames": [
      "mouth cancer",
      "tongue cancer",
      "throat cancer",
      "laryngeal cancer",
      "voice box cancer"
    ],
    "keywords": [
      "Head and neck cancer",
      "radiation oncology Pune",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.9,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-07",
    "lastReviewed": "2026-12-07",
    "breadcrumb": "Treatments",
    "og": [
      "Head and neck cancer",
      "Head & Neck Cancer Radiation in Pune",
      "Radiation for mouth, tongue, throat and voice-box cancers, with modern planning to protect speech, swallowing, taste and daily life."
    ],
    "faqs": [
      {
        "q": "Will I lose my voice?",
        "a": "For most people, no. In early voice box cancer, radiation is often chosen because it keeps a natural voice. The voice may be hoarse during treatment and usually improves over the following weeks."
      },
      {
        "q": "Why do I need a mask?",
        "a": "A thin mesh mask, made to your shape, holds your head in exactly the same position each day. It has holes for breathing and you can see through it. Most people get used to it within a few sessions."
      },
      {
        "q": "Will I need a feeding tube?",
        "a": "Some people do, if swallowing becomes too painful to eat enough. It is temporary and is removed once you can eat again. Keeping your weight up is an important part of treatment."
      },
      {
        "q": "Will my sense of taste come back?",
        "a": "Taste usually starts to return a few weeks after treatment and keeps improving for several months."
      },
      {
        "q": "Can I keep working?",
        "a": "Many people work through the first weeks. Most need more rest in the second half of treatment and the weeks after."
      },
      {
        "q": "How soon can I eat normally again?",
        "a": "Most people can eat soft food throughout treatment with medicine for pain. Swallowing usually improves over four to eight weeks after the last session, and most people return to a near normal diet over the following months, helped by swallowing exercises."
      }
    ]
  },
  {
    "path": "/breast-cancer/",
    "title": "Breast Cancer Radiation in Pune | Dr Gaurav Jaswal",
    "description": "Breast cancer radiation after surgery explained, including one-to-three-week courses, heart-sparing planning, side effects and self-care.",
    "kind": "condition",
    "slug": "breast-cancer",
    "medicalAbout": "Breast cancer",
    "alternateNames": [
      "breast cancer radiation",
      "post mastectomy radiation",
      "breast conservation radiotherapy"
    ],
    "keywords": [
      "Breast cancer",
      "radiation oncology Pune",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.9,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-07",
    "lastReviewed": "2026-12-07",
    "breadcrumb": "Treatments",
    "og": [
      "Breast cancer",
      "Breast Cancer Radiation in Pune",
      "Breast cancer radiation after surgery explained, including one-to-three-week courses, heart-sparing planning, side effects and self-care."
    ],
    "faqs": [
      {
        "q": "Will radiation make me lose my hair?",
        "a": "No. Radiation to the breast does not cause hair loss from your head. You may lose some hair in the armpit if it is in the treated area."
      },
      {
        "q": "Why only one to three weeks when others had six?",
        "a": "Large studies have shown that fewer, slightly larger doses work as well as the older six-week schedules for many women, with similar side effects. Your schedule depends on your surgery and pathology report."
      },
      {
        "q": "Can I breastfeed after treatment?",
        "a": "The treated breast usually makes little or no milk afterwards. The other breast is not affected. Please discuss your plans with us."
      },
      {
        "q": "Is it safe for my heart?",
        "a": "Modern planning keeps the heart dose very low. For left-sided cancers, techniques such as breath-hold may be used to move the heart further away."
      },
      {
        "q": "When does radiation start after surgery?",
        "a": "Usually 3 to 6 weeks after surgery once the wound has healed, or after chemotherapy if you need it."
      },
      {
        "q": "Can I wear deodorant during treatment?",
        "a": "Many centres now allow a gentle, non-metallic deodorant on unbroken skin. Avoid it if the skin in the armpit becomes sore or broken, and ask us which products are suitable."
      }
    ]
  },
  {
    "path": "/cervical-cancer/",
    "title": "Cervical Cancer Radiation in Pune | Dr Gaurav Jaswal",
    "description": "Cervical cancer treatment with external radiation, chemotherapy and essential HDR brachytherapy, explained clearly by Dr Gaurav Jaswal.",
    "kind": "condition",
    "slug": "cervical-cancer",
    "medicalAbout": "Cervical cancer",
    "alternateNames": [
      "cervix cancer",
      "uterine cervix cancer",
      "cervical cancer brachytherapy"
    ],
    "keywords": [
      "Cervical cancer",
      "radiation oncology Pune",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.9,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-07",
    "lastReviewed": "2026-12-07",
    "breadcrumb": "Treatments",
    "og": [
      "Cervical cancer",
      "Cervical Cancer Radiation in Pune",
      "Cervical cancer treatment with external radiation, chemotherapy and essential HDR brachytherapy, explained clearly by Dr Gaurav Jaswal."
    ],
    "faqs": [
      {
        "q": "Is brachytherapy painful?",
        "a": "The applicator is usually placed under anaesthesia or sedation, so you do not feel the procedure. Some women feel mild discomfort afterwards, which settles quickly."
      },
      {
        "q": "Will I be radioactive after brachytherapy?",
        "a": "No. The source is removed before you go home, so you are safe to be with children and family."
      },
      {
        "q": "Can I skip brachytherapy?",
        "a": "It is a very important part of treatment for cervical cancer. External beam alone cannot safely give the dose that brachytherapy does."
      },
      {
        "q": "Will I be able to have sex after treatment?",
        "a": "Yes, for most women, once healing is complete. A dilator helps keep the vagina comfortable. Please ask us anything; these questions are welcome."
      },
      {
        "q": "Should my daughter be vaccinated?",
        "a": "HPV vaccination in girls protects against most cervical cancers. Regular screening is still important for adult women."
      },
      {
        "q": "How long is the whole treatment?",
        "a": "External beam and chemotherapy take about five weeks, and brachytherapy is usually completed within one to two weeks after that. Most women finish all treatment within about eight weeks, which matters because delays can make treatment less effective."
      }
    ]
  },
  {
    "path": "/lung-cancer/",
    "title": "Lung Cancer Radiation in Pune | Dr Gaurav Jaswal",
    "description": "Radiation for lung cancer at every stage, including precise SBRT for small cancers, chemoradiation and treatment to ease breathlessness or pain.",
    "kind": "condition",
    "slug": "lung-cancer",
    "medicalAbout": "Lung cancer",
    "alternateNames": [
      "lung tumour radiation",
      "SBRT lung cancer",
      "non small cell lung cancer"
    ],
    "keywords": [
      "Lung cancer",
      "radiation oncology Pune",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.9,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-07",
    "lastReviewed": "2026-12-07",
    "breadcrumb": "Treatments",
    "og": [
      "Lung cancer",
      "Lung Cancer Radiation in Pune",
      "Radiation for lung cancer at every stage, including precise SBRT for small cancers, chemoradiation and treatment to ease breathlessness or pain."
    ],
    "faqs": [
      {
        "q": "Is SBRT as good as surgery?",
        "a": "For selected small, early lung cancers, especially in people at higher risk from surgery, SBRT is an established option. The right choice depends on your health and scans, and we discuss it with the surgeon."
      },
      {
        "q": "Will radiation make my breathing worse?",
        "a": "Planning limits the dose to healthy lung. Some people notice more breathlessness for a while, and a small number develop inflammation that is treated with medicine."
      },
      {
        "q": "How do you treat a tumour that moves?",
        "a": "A planning scan records how the tumour moves with breathing. The plan covers that movement, and a scan before each session checks the position."
      },
      {
        "q": "Can I have immunotherapy too?",
        "a": "Yes. For many people with locally advanced lung cancer, immunotherapy after chemoradiation is advised."
      },
      {
        "q": "What if I have never smoked?",
        "a": "Lung cancer in non-smokers is common in India. Testing the tumour for gene changes is especially important, as targeted tablets may help."
      },
      {
        "q": "Can radiation be repeated if the cancer comes back?",
        "a": "Sometimes. It depends on where the cancer returns and how much dose the area has already received. Modern techniques make repeat treatment possible in selected situations."
      },
      {
        "q": "Does radiation cause lung cancer to spread?",
        "a": "No. Radiation does not cause cancer to spread. It damages cancer cells in the area treated, and is often used to control cancer that has spread elsewhere."
      }
    ]
  },
  {
    "path": "/prostate-cancer/",
    "title": "Prostate Cancer Radiation in Pune | Dr Gaurav Jaswal",
    "description": "Image-guided prostate cancer radiation explained, including bladder preparation, hormone therapy, side effects, PSA follow-up and SBRT for selected men.",
    "kind": "condition",
    "slug": "prostate-cancer",
    "medicalAbout": "Prostate cancer",
    "alternateNames": [
      "prostate radiotherapy",
      "IGRT prostate",
      "SBRT prostate cancer"
    ],
    "keywords": [
      "Prostate cancer",
      "radiation oncology Pune",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.9,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-07",
    "lastReviewed": "2026-12-07",
    "breadcrumb": "Treatments",
    "og": [
      "Prostate cancer",
      "Prostate Cancer Radiation in Pune",
      "Image-guided prostate cancer radiation explained, including bladder preparation, hormone therapy, side effects, PSA follow-up and SBRT for selected men."
    ],
    "faqs": [
      {
        "q": "Is radiation as good as surgery?",
        "a": "For many men with localised prostate cancer, radiation and surgery give similar control of the cancer. They differ in side effects, so the choice depends on your health and priorities."
      },
      {
        "q": "Why must my bladder be full?",
        "a": "A comfortably full bladder lifts part of it and the bowel away from the high dose area and keeps the prostate position steady."
      },
      {
        "q": "Will I be incontinent?",
        "a": "Leaking urine is uncommon after radiation. You may need to go more often during treatment, which usually settles."
      },
      {
        "q": "Do I need hormone therapy?",
        "a": "It depends on your risk group. For intermediate and high risk cancers, hormones improve the results of radiation."
      },
      {
        "q": "How do we know it worked?",
        "a": "Your PSA blood test falls slowly over months to years. We check it regularly at follow-up."
      },
      {
        "q": "Can I have radiation if I already have urinary problems?",
        "a": "Often yes, but significant blockage may need treatment first, because radiation can make symptoms worse for a few weeks. We assess your urinary symptoms before planning."
      },
      {
        "q": "Will I need to avoid my family during treatment?",
        "a": "No. External beam radiation does not make you radioactive, so you can be close to your partner, children and grandchildren throughout treatment."
      }
    ]
  },
  {
    "path": "/brain-tumours/",
    "title": "Brain Tumour Radiation in Pune | Dr Gaurav Jaswal",
    "description": "Radiation for brain tumours and brain metastases, including stereotactic radiosurgery, memory-sparing approaches, steroids, recovery and follow-up MRI.",
    "kind": "condition",
    "slug": "brain-tumours",
    "medicalAbout": "Brain tumours",
    "alternateNames": [
      "brain metastases",
      "glioma",
      "brain radiosurgery",
      "SRS brain tumour"
    ],
    "keywords": [
      "Brain tumours",
      "radiation oncology Pune",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.9,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-07",
    "lastReviewed": "2026-12-07",
    "breadcrumb": "Treatments",
    "og": [
      "Brain tumours",
      "Brain Tumour Radiation in Pune",
      "Radiation for brain tumours and brain metastases, including stereotactic radiosurgery, memory-sparing approaches, steroids, recovery and follow-up MRI."
    ],
    "faqs": [
      {
        "q": "Is SRS surgery?",
        "a": "No. Despite the name, there is no cut. Many beams meet precisely at the tumour. You go home the same day."
      },
      {
        "q": "Will I lose my hair?",
        "a": "Only where the beams pass. With SRS, hair loss is often minimal. With whole brain radiation, most hair falls out and usually grows back over a few months."
      },
      {
        "q": "Will my memory be affected?",
        "a": "SRS has little effect on memory. For whole brain radiation, techniques that spare the memory areas and certain medicines can lower the risk."
      },
      {
        "q": "Why do I need steroids?",
        "a": "They reduce swelling around the tumour, which eases headaches and other symptoms."
      },
      {
        "q": "How will we know it worked?",
        "a": "An MRI a few weeks to months later shows how the tumour has responded."
      },
      {
        "q": "Can SRS be repeated if new spots appear?",
        "a": "Yes. One of the advantages of SRS is that new spots can often be treated later, while still protecting the rest of the brain."
      },
      {
        "q": "Is it safe to have SRS more than once?",
        "a": "Often yes. New spots can be treated with SRS later. The plan takes into account any earlier treatment so the brain stays within safe limits."
      },
      {
        "q": "Will I need to stay in hospital for brain radiation?",
        "a": "Most people come as day patients and go home after each session. If symptoms such as seizures or severe headaches are not controlled, a short stay may be advised."
      },
      {
        "q": "Can I work during treatment?",
        "a": "Some people continue light work, especially with SRS. Longer courses can cause tiredness, so plan for rest. Driving may not be allowed after seizures; please ask us before driving."
      }
    ]
  },
  {
    "path": "/gi-cancers/",
    "title": "GI Cancer Radiation in Pune | Dr Gaurav Jaswal",
    "description": "Radiation with chemotherapy for food pipe, rectum, anus, stomach and pancreas cancers, including treatment before surgery and watch-and-wait pathways.",
    "kind": "condition",
    "slug": "gi-cancers",
    "medicalAbout": "Gastrointestinal cancers",
    "alternateNames": [
      "rectal cancer radiation",
      "anal cancer chemoradiation",
      "oesophageal cancer radiation",
      "stomach cancer radiation"
    ],
    "keywords": [
      "Gastrointestinal cancers",
      "radiation oncology Pune",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.9,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-07",
    "lastReviewed": "2026-12-07",
    "breadcrumb": "Treatments",
    "og": [
      "Gastrointestinal cancers",
      "GI Cancer Radiation in Pune",
      "Radiation with chemotherapy for food pipe, rectum, anus, stomach and pancreas cancers, including treatment before surgery and watch-and-wait pathways."
    ],
    "faqs": [
      {
        "q": "Will I need a stoma?",
        "a": "For anal cancer, chemoradiation avoids a permanent stoma for most people. For rectal cancer, it depends on the tumour position and your surgery."
      },
      {
        "q": "Why radiation before surgery?",
        "a": "Treating first shrinks the tumour, making it easier to remove completely and lowering the chance of it returning."
      },
      {
        "q": "What is short course radiation?",
        "a": "Five sessions in one week before surgery for selected rectal cancers. It is convenient and well studied."
      },
      {
        "q": "Can I eat normally?",
        "a": "Most people can, with some changes. We give you a diet plan that suits the area treated."
      },
      {
        "q": "Will my bowel go back to normal?",
        "a": "Most effects settle in weeks. Some changes in bowel habit after rectal treatment can last, and there are good ways to manage them."
      },
      {
        "q": "What is watch and wait for rectal cancer?",
        "a": "For some people whose rectal tumour disappears completely after chemoradiation, close monitoring instead of immediate surgery may be possible. It needs careful, regular checks and is discussed with your surgeon."
      },
      {
        "q": "Can I travel home between sessions?",
        "a": "Yes. Most people come for treatment as day patients and go home after each session. If you travel from outside Pune, ask us about planning your schedule and staying nearby."
      }
    ]
  },
  {
    "path": "/lymphoma-blood-cancers/",
    "title": "Lymphoma Radiation in Pune | Dr Gaurav Jaswal",
    "description": "Lower-dose radiation for lymphoma and selected blood cancers, often after chemotherapy, with clear guidance on side effects, fertility and follow-up.",
    "kind": "condition",
    "slug": "lymphoma-blood-cancers",
    "medicalAbout": "Lymphoma and blood cancers",
    "alternateNames": [
      "lymphoma radiation",
      "Hodgkin lymphoma radiotherapy",
      "blood cancer radiation"
    ],
    "keywords": [
      "Lymphoma and blood cancers",
      "radiation oncology Pune",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.9,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-07",
    "lastReviewed": "2026-12-07",
    "breadcrumb": "Treatments",
    "og": [
      "Lymphoma and blood cancers",
      "Lymphoma Radiation in Pune",
      "Lower-dose radiation for lymphoma and selected blood cancers, often after chemotherapy, with clear guidance on side effects, fertility and follow-up."
    ],
    "faqs": [
      {
        "q": "Why do I need radiation after my chemotherapy worked?",
        "a": "Radiation to the areas that were affected lowers the chance of the lymphoma returning there, sometimes allowing fewer chemotherapy cycles."
      },
      {
        "q": "Will it make me feel very ill?",
        "a": "Most people have mild side effects, because lymphoma needs lower doses than many other cancers."
      },
      {
        "q": "Can I have children after treatment?",
        "a": "Radiation away from the pelvis does not usually affect fertility. Chemotherapy might, so discuss it with your team before treatment."
      },
      {
        "q": "How long are the sessions?",
        "a": "Usually 10 to 15 minutes, with the beam on for only a few minutes."
      },
      {
        "q": "What happens after treatment?",
        "a": "A scan after a few months checks the response, and you will have regular follow-up for some years."
      },
      {
        "q": "Is radiation used for leukaemia or myeloma?",
        "a": "In myeloma, radiation eases bone pain and treats single bone lesions. In leukaemia, it is used in selected situations, such as before a bone marrow transplant. Medicines are the main treatment for both."
      },
      {
        "q": "Will I feel radiation during treatment?",
        "a": "No. You cannot see or feel the beam. Sessions are quiet and painless, and you can drive home afterwards if you feel well."
      },
      {
        "q": "Does radiation weaken my immune system?",
        "a": "Radiation to a small area has only a small effect on blood counts. Your counts may already be low after chemotherapy, so we check them and advise you on avoiding infection during treatment."
      },
      {
        "q": "Can lymphoma come back after radiation?",
        "a": "Radiation lowers the chance of lymphoma returning in the treated area. If it comes back elsewhere, other treatments are available, and your team will follow you closely with scans and check-ups."
      }
    ]
  },
  {
    "path": "/bone-palliative-radiation/",
    "title": "Palliative Radiation in Pune | Dr Gaurav Jaswal",
    "description": "Short-course radiation for bone pain, bleeding, pressure symptoms and spinal cord compression, focused on comfort and urgent relief.",
    "kind": "condition",
    "slug": "bone-palliative-radiation",
    "medicalAbout": "Bone metastases and palliative radiation",
    "alternateNames": [
      "bone metastases radiation",
      "palliative radiotherapy",
      "spinal cord compression radiation",
      "cancer pain radiation"
    ],
    "keywords": [
      "Bone metastases and palliative radiation",
      "radiation oncology Pune",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.9,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-07",
    "lastReviewed": "2026-12-07",
    "breadcrumb": "Treatments",
    "og": [
      "Bone metastases and palliative radiation",
      "Palliative Radiation in Pune",
      "Short-course radiation for bone pain, bleeding, pressure symptoms and spinal cord compression, focused on comfort and urgent relief."
    ],
    "faqs": [
      {
        "q": "Will one session really help?",
        "a": "For bone pain, a single session works as well as longer courses for most people. If pain returns, treatment can often be repeated."
      },
      {
        "q": "How soon will the pain ease?",
        "a": "Many people notice improvement within one to four weeks."
      },
      {
        "q": "Is it worth it if the cancer is advanced?",
        "a": "Yes. Palliative radiation is one of the most effective ways to improve comfort, and it is quick and well tolerated."
      },
      {
        "q": "What is a pain flare?",
        "a": "A temporary increase in pain for a day or two after treatment. Extra painkillers or a steroid tablet help."
      },
      {
        "q": "What is spinal cord compression?",
        "a": "When cancer presses on the spinal cord, causing back pain with leg weakness, numbness or bladder problems. It needs urgent treatment. Call 108 or 112, or go to an emergency department."
      },
      {
        "q": "Can palliative radiation be given with chemotherapy?",
        "a": "Often yes, though some chemotherapy may be paused for a few days around treatment. Your oncologists plan the timing together."
      },
      {
        "q": "Will I need to stay in hospital?",
        "a": "Usually not. Most palliative treatments are given as day visits. People who are unwell or in severe pain may be admitted for comfort and pain control."
      },
      {
        "q": "Does radiation stop the cancer growing?",
        "a": "In the treated area, radiation often controls the cancer for many months, which is why pain improves. It does not treat cancer elsewhere in the body, so other treatments may continue alongside it."
      },
      {
        "q": "Is palliative radiation the same as giving up?",
        "a": "No. It is active treatment that aims to make you feel better. Many people continue chemotherapy, hormones or other medicines, and palliative radiation helps them live more comfortably."
      }
    ]
  },
  {
    "path": "/imrt-vmat/",
    "title": "IMRT & VMAT Radiotherapy in Pune | Dr Gaurav Jaswal",
    "description": "IMRT and VMAT explained: how shaped beams and rotating treatment protect healthy organs while covering the tumour accurately.",
    "kind": "technique",
    "slug": "imrt-vmat",
    "medicalAbout": "Intensity-modulated radiotherapy and volumetric modulated arc therapy",
    "alternateNames": [
      "IMRT",
      "VMAT",
      "intensity modulated radiation therapy",
      "volumetric modulated arc therapy"
    ],
    "keywords": [
      "Intensity-modulated radiotherapy and volumetric modulated arc therapy",
      "radiotherapy technique Pune",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.9,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-07",
    "lastReviewed": "2026-12-07",
    "breadcrumb": "Treatments",
    "og": [
      "Intensity-modulated radiotherapy and volumetric modulated arc therapy",
      "IMRT & VMAT Radiotherapy in Pune",
      "IMRT and VMAT explained: how shaped beams and rotating treatment protect healthy organs while covering the tumour accurately."
    ],
    "faqs": [
      {
        "q": "Is IMRT stronger than normal radiation?",
        "a": "The total dose is usually similar. The difference is where it goes: IMRT puts more of it on the tumour and less on healthy tissue."
      },
      {
        "q": "Why does planning take longer?",
        "a": "The computer calculates thousands of beam shapes, and every plan is checked by the physics team before treatment begins. This usually takes one to two weeks."
      },
      {
        "q": "Which is better, IMRT or VMAT?",
        "a": "Both shape the dose in a similar way. VMAT is often faster because the machine treats while it moves. Dr Jaswal chooses the one that suits your plan best."
      },
      {
        "q": "Will I feel the leaves moving?",
        "a": "No. You may hear a soft whirring as the leaves and the machine move, but nothing touches you."
      },
      {
        "q": "Is IMRT used for every patient?",
        "a": "No. For simple shapes or short palliative courses, a simpler plan can be just as good and quicker to start. The technique is chosen for each patient."
      },
      {
        "q": "Does IMRT make treatment shorter?",
        "a": "The number of sessions depends on the cancer and the dose, not on the technique. VMAT can make each session a few minutes quicker."
      },
      {
        "q": "Can I see my plan?",
        "a": "Yes. Ask at your planning review and we can show you the colour dose map on your own scan and explain what each colour means."
      },
      {
        "q": "How is the dose to each organ decided?",
        "a": "International guidelines set safe dose limits for organs such as the spinal cord, lungs, salivary glands and bowel. Your plan is checked against each limit before it is approved."
      }
    ]
  },
  {
    "path": "/igrt/",
    "title": "IGRT Radiotherapy in Pune | Dr Gaurav Jaswal",
    "description": "Image-guided radiotherapy explained: daily scans, position correction, bladder preparation and why small movements matter during radiation.",
    "kind": "technique",
    "slug": "igrt",
    "medicalAbout": "Image-guided radiotherapy",
    "alternateNames": [
      "IGRT",
      "image guided radiation therapy",
      "daily imaging radiotherapy"
    ],
    "keywords": [
      "Image-guided radiotherapy",
      "radiotherapy technique Pune",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.9,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-07",
    "lastReviewed": "2026-12-07",
    "breadcrumb": "Treatments",
    "og": [
      "Image-guided radiotherapy",
      "IGRT Radiotherapy in Pune",
      "Image-guided radiotherapy explained: daily scans, position correction, bladder preparation and why small movements matter during radiation."
    ],
    "faqs": [
      {
        "q": "Does the extra scan add radiation?",
        "a": "A small amount, far lower than the treatment dose. It is worth it because it allows a smaller margin of healthy tissue to be treated."
      },
      {
        "q": "Why do I need a full bladder every day?",
        "a": "A consistent bladder helps keep the prostate or cervix in the same place, so less correction is needed and nearby organs are spared."
      },
      {
        "q": "What if my weight changes?",
        "a": "Weight loss can change your shape and the fit of a mask. The images show this, and the plan can be adapted if needed."
      },
      {
        "q": "Is IGRT a separate treatment?",
        "a": "No. It is a check built into your treatment sessions."
      },
      {
        "q": "Will every session include a scan?",
        "a": "For most precise treatments, yes. For some simpler plans, imaging may be done on the first few days and then weekly. Your team will tell you."
      },
      {
        "q": "Can my family see the images?",
        "a": "Ask the radiation therapist after your session. We are usually happy to explain what the scan shows."
      },
      {
        "q": "How long does the matching take?",
        "a": "Usually one to three minutes. The team will tell you when the beam is about to start. Breathing normally and staying relaxed helps."
      },
      {
        "q": "Do I need markers placed?",
        "a": "Only for some treatments, most often prostate cancer. Tiny gold markers can be placed in a short procedure before planning so the prostate shows up clearly on every image. Dr Jaswal will explain if this would help you, what the procedure involves and how long it takes to settle before your planning scan."
      }
    ]
  },
  {
    "path": "/srs-sbrt/",
    "title": "SRS & SBRT Radiotherapy in Pune | Dr Gaurav Jaswal",
    "description": "Stereotactic radiosurgery and stereotactic body radiation therapy explained, including one-to-five-session treatment, preparation and safety.",
    "kind": "technique",
    "slug": "srs-sbrt",
    "medicalAbout": "Stereotactic radiosurgery and stereotactic body radiation therapy",
    "alternateNames": [
      "SRS",
      "SBRT",
      "stereotactic radiosurgery",
      "stereotactic body radiotherapy"
    ],
    "keywords": [
      "Stereotactic radiosurgery and stereotactic body radiation therapy",
      "radiotherapy technique Pune",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.9,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-07",
    "lastReviewed": "2026-12-07",
    "breadcrumb": "Treatments",
    "og": [
      "Stereotactic radiosurgery and stereotactic body radiation therapy",
      "SRS & SBRT Radiotherapy in Pune",
      "Stereotactic radiosurgery and stereotactic body radiation therapy explained, including one-to-five-session treatment, preparation and safety."
    ],
    "faqs": [
      {
        "q": "Is SRS surgery?",
        "a": "No. There is no cut or anaesthesia. It is called radiosurgery because it is so precise."
      },
      {
        "q": "Why only a few sessions?",
        "a": "The dose is so focused that it can be given in a few large sessions safely, which is very effective for small targets."
      },
      {
        "q": "Can SRS be repeated?",
        "a": "Often yes, for new spots, because the dose to the rest of the brain or body is low."
      },
      {
        "q": "What does it feel like?",
        "a": "Nothing during treatment. You need to lie very still, often in a mask or body cushion. Tell us if you need pain relief to lie comfortably."
      },
      {
        "q": "Do I need a frame screwed to my head?",
        "a": "Not usually. Modern SRS often uses a custom mask together with image guidance to reach the required accuracy."
      },
      {
        "q": "Can SBRT be repeated?",
        "a": "Sometimes, for a new spot in a different place. Whether an area can be treated again depends on what it has received before."
      },
      {
        "q": "Will I need to stay in hospital?",
        "a": "Usually not. Most people go home the same day. You may want someone to accompany you on the day of a brain treatment, and it is wise not to drive afterwards. If you feel unwell in the days that follow, such as headache, nausea or new weakness, call us straight away."
      },
      {
        "q": "How do I prepare for SRS or SBRT?",
        "a": "You will have a planning scan, and often an MRI fused with it, about one to two weeks before treatment. For lung or liver treatment, the team may also check how the target moves as you breathe. Wear comfortable clothes on the day, take your usual medicines unless told otherwise, and bring a list of everything you take."
      }
    ]
  },
  {
    "path": "/brachytherapy/",
    "title": "Brachytherapy in Pune | Dr Gaurav Jaswal",
    "description": "High-dose-rate brachytherapy explained: internal radiation through an applicator, especially for cervical cancer, with safety and session details.",
    "kind": "technique",
    "slug": "brachytherapy",
    "medicalAbout": "High-dose-rate brachytherapy",
    "alternateNames": [
      "HDR brachytherapy",
      "internal radiation",
      "cervical cancer brachytherapy"
    ],
    "keywords": [
      "High-dose-rate brachytherapy",
      "radiotherapy technique Pune",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.9,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-07",
    "lastReviewed": "2026-12-07",
    "breadcrumb": "Treatments",
    "og": [
      "High-dose-rate brachytherapy",
      "Brachytherapy in Pune",
      "High-dose-rate brachytherapy explained: internal radiation through an applicator, especially for cervical cancer, with safety and session details."
    ],
    "faqs": [
      {
        "q": "Is it painful?",
        "a": "The applicator is placed under anaesthesia or sedation, so you do not feel the procedure. You may have mild discomfort afterwards, which settles quickly."
      },
      {
        "q": "Will I be radioactive?",
        "a": "No. The source is removed before you leave the room. You can be with children and family straight away."
      },
      {
        "q": "Why several sessions?",
        "a": "Splitting the dose into a few sessions lets healthy tissue recover between them. Dr Jaswal’s own research compared two brachytherapy schedules for cervical cancer."
      },
      {
        "q": "Do I stay in hospital?",
        "a": "Usually not. Most women go home the same day once recovered from anaesthesia."
      },
      {
        "q": "How many sessions are there?",
        "a": "For cervical cancer, commonly three or four sessions, often a week apart. Other sites vary, and Dr Jaswal will explain your schedule."
      },
      {
        "q": "Can I eat before the procedure?",
        "a": "If an anaesthetic is planned, you will be asked not to eat for some hours beforehand, usually from midnight for a morning procedure. Clear fluids may be allowed for a little longer. The team will give you exact written instructions, including which of your usual medicines to take."
      },
      {
        "q": "Can I go home the same day?",
        "a": "Most people having HDR brachytherapy go home a few hours after the session once the anaesthetic has worn off. You should not drive that day, so please bring a family member or friend. Some treatments need a short hospital stay, and the team will let you know in advance."
      }
    ]
  },
  {
    "path": "/your-treatment/",
    "title": "What to Expect from Radiation Treatment | Dr Gaurav Jaswal",
    "description": "Every stage of radiation treatment explained, from first consultation and planning scan to daily sessions, weekly reviews and follow-up.",
    "kind": "guide",
    "slug": "your-treatment",
    "medicalAbout": "Radiation therapy",
    "keywords": [
      "radiation treatment process",
      "what to expect radiotherapy",
      "radiation planning scan"
    ],
    "priority": 0.85,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-07",
    "lastReviewed": "2026-12-07",
    "og": [
      "Patient guide",
      "What to expect from radiation treatment.",
      "Consultation · Planning · Treatment · Follow-up"
    ],
    "faqs": [
      {
        "q": "Do I need a referral letter?",
        "a": "No. You can message or call directly. If another doctor referred you, please bring the letter and their notes."
      },
      {
        "q": "How soon can treatment start?",
        "a": "Usually one to two weeks after the planning scan, because each plan is built and checked carefully. For urgent problems such as pain, bleeding or pressure on the spinal cord, treatment can often begin sooner."
      },
      {
        "q": "Can I bring a family member into the consultation?",
        "a": "Yes, please do. A family member can help remember what was said, ask questions you may forget and support you through the weeks ahead."
      },
      {
        "q": "Should I stop my medicines before planning?",
        "a": "Do not stop anything on your own. Bring the full list to the consultation and Dr Jaswal will tell you what to continue."
      },
      {
        "q": "What if I miss a day?",
        "a": "Try not to, because long gaps can make treatment less effective. If you must miss a session, tell the team as early as possible. Missed days are usually added at the end."
      },
      {
        "q": "Can I keep working?",
        "a": "Many people do, especially in the first weeks. Tiredness builds slowly through the course, so plan lighter days towards the end."
      },
      {
        "q": "Will I lose my hair?",
        "a": "Only in the area being treated. Treatment to the breast, chest or pelvis does not make the hair on your head fall out."
      },
      {
        "q": "Is it safe to be near children during treatment?",
        "a": "Yes. External beam radiation does not make you radioactive. Hugs are safe, every day."
      },
      {
        "q": "When will I know if it has worked?",
        "a": "Radiation keeps working after the last session, so the response is usually checked with an examination or a scan two to three months later."
      },
      {
        "q": "Can I eat normally during treatment?",
        "a": "Yes, unless the team advises otherwise. Small, frequent meals with enough protein help keep your weight steady. If eating becomes painful, tell the team early, as there is a lot that can help."
      },
      {
        "q": "Will I need more tests later?",
        "a": "Usually yes. Follow-up visits may include an examination, blood tests or scans at set times. Bring every new report to each visit so changes can be compared."
      },
      {
        "q": "Who do I call if something changes after treatment?",
        "a": "Call or message the clinic. For a medical emergency, call 108 or 112 or go to the nearest emergency department."
      }
    ]
  },
  {
    "path": "/plan-your-visit/",
    "title": "Plan Your Visit to Dr Gaurav Jaswal in Pune",
    "description": "OPD days and hours, directions to the Talegaon Dabhade, routes from Pune and Maharashtra, what to bring and how to plan a longer stay.",
    "kind": "guide",
    "slug": "plan-your-visit",
    "keywords": [
      "Talegaon Dabhade directions",
      "radiation oncologist Talegaon Dabhade",
      "cancer treatment travel Pune"
    ],
    "priority": 0.8,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-07",
    "og": [
      "Plan your visit",
      "Where to go, which day, what to bring.",
      "Talegaon Dabhade · Wagholi · Travel planner"
    ],
    "faqs": [
      {
        "q": "Is there parking at the centre?",
        "a": "Please ask the help desk when you book, so they can tell you where to park on the day."
      },
      {
        "q": "Which train station is nearest?",
        "a": "Talegaon station on the Pune Lonavala suburban line. The centre is a short auto ride away."
      },
      {
        "q": "Can I come straight from out of town for the first visit?",
        "a": "Yes. Send your reports on WhatsApp first and the team will suggest the best day, so tests can be done on the same trip where possible."
      },
      {
        "q": "Do you see patients on Sundays?",
        "a": "No. The OPD in Talegaon Dabhade runs Monday and Wednesday to Saturday, and the Wagholi OPD is on Tuesdays, 9:30 am to 6 pm."
      },
      {
        "q": "Is there a place to stay near the centre?",
        "a": "There are lodges and rented rooms in Talegaon Dabhade and nearby. The help desk can share options that other families have used. Book something on a quiet road with easy auto access."
      },
      {
        "q": "What if I need to travel home mid-course?",
        "a": "Talk to Dr Jaswal first. Short breaks can sometimes be planned around weekends, but unplanned gaps in treatment are best avoided."
      },
      {
        "q": "Can I get my reports reviewed before deciding to travel?",
        "a": "Yes. Send them on WhatsApp. If a second opinion is all you need, it can often be given after reviewing the reports, and a visit planned only if it will help."
      },
      {
        "q": "Can someone come with me?",
        "a": "Yes, and we encourage it, especially for the first consultation and the weekly reviews."
      }
    ]
  },
  {
    "path": "/second-opinion/",
    "title": "Cancer Second Opinion in Pune | Dr Gaurav Jaswal",
    "description": "Get a careful second opinion on a cancer diagnosis or radiation plan, with clear guidance on which reports to send and what the review covers.",
    "kind": "service",
    "slug": "second-opinion",
    "medicalAbout": "Radiation oncology second opinion",
    "keywords": [
      "cancer second opinion Pune",
      "radiation treatment second opinion",
      "oncology opinion WhatsApp"
    ],
    "priority": 0.8,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-07",
    "lastReviewed": "2026-12-07",
    "og": [
      "Second opinion",
      "A careful second look at your reports and plan.",
      "Send reports on WhatsApp before you travel"
    ]
  },
  {
    "path": "/talks/",
    "title": "Talks and community | Dr Gaurav Jaswal, Radiation Oncologist, Pune",
    "description": "Cancer awareness talks and community events with Dr Gaurav Jaswal: a men's health talk on prostate and testicular cancer in Pune, the Nageshwar Hospital inauguration in Pabal, and a Hindi video on rectal cancer.",
    "kind": "guide",
    "slug": "talks",
    "keywords": [
      "cancer awareness talks Pune",
      "Dr Gaurav Jaswal talks",
      "cancer community events Pune"
    ],
    "priority": 0.6,
    "changeFrequency": "weekly",
    "dateModified": "2026-12-10",
    "lastReviewed": "2026-12-10",
    "og": [
      "Talks and community",
      "Cancer care starts before the clinic.",
      "Talks, events and videos"
    ]
  },
  {
    "path": "/contact/",
    "title": "Contact Dr Gaurav Jaswal, Radiation Oncologist in Pune",
    "description": "Book a consultation with Dr Gaurav Jaswal by WhatsApp or phone. OPD in Talegaon Dabhade and Wagholi, Pune, 9:30 am to 6 pm.",
    "kind": "contact",
    "slug": "contact",
    "keywords": [
      "radiation oncologist appointment Pune",
      "Dr Gaurav Jaswal contact",
      "radiation oncologist appointment Talegaon"
    ],
    "priority": 0.85,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-07",
    "og": [
      "Contact and booking",
      "Book a consultation on WhatsApp.",
      "Talegaon Dabhade · Wagholi · +91 70095 21950"
    ]
  },
  {
    "path": "/privacy-policy/",
    "title": "Privacy Policy | Dr Gaurav Jaswal",
    "description": "How personal and health information is collected, used, protected and corrected across the website, WhatsApp, appointments and cancer care.",
    "kind": "legal",
    "slug": "privacy-policy",
    "keywords": [
      "Privacy policy",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.25,
    "changeFrequency": "yearly",
    "dateModified": "2026-12-08",
    "og": [
      "Privacy policy",
      "Privacy Policy",
      "How personal and health information is collected, used, protected and corrected across the website, WhatsApp, appointments and cancer care."
    ]
  },
  {
    "path": "/terms/",
    "title": "Terms of Use | Dr Gaurav Jaswal",
    "description": "Terms governing use of this radiation oncology website, including educational boundaries, appointments, content use, liability and professional context.",
    "kind": "legal",
    "slug": "terms",
    "keywords": [
      "Terms of use",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.25,
    "changeFrequency": "yearly",
    "dateModified": "2026-12-08",
    "og": [
      "Terms of use",
      "Terms of Use",
      "Terms governing use of this radiation oncology website, including educational boundaries, appointments, content use, liability and professional context."
    ]
  },
  {
    "path": "/medical-disclaimer/",
    "title": "Medical Disclaimer | Dr Gaurav Jaswal",
    "description": "Important medical disclaimer: educational information, no personal advice, no outcome guarantee, and when to seek urgent care.",
    "kind": "legal",
    "slug": "medical-disclaimer",
    "keywords": [
      "Medical disclaimer",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.25,
    "changeFrequency": "yearly",
    "dateModified": "2026-12-08",
    "og": [
      "Medical disclaimer",
      "Medical Disclaimer",
      "Important medical disclaimer: educational information, no personal advice, no outcome guarantee, and when to seek urgent care."
    ]
  },
  {
    "path": "/editorial-policy/",
    "title": "Editorial & Medical Review Policy | Dr Gaurav Jaswal",
    "description": "How medical content is written, evidenced, medically reviewed, corrected and how AI-generated material is disclosed on this website.",
    "kind": "legal",
    "slug": "editorial-policy",
    "keywords": [
      "Editorial policy",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.25,
    "changeFrequency": "yearly",
    "dateModified": "2026-12-08",
    "og": [
      "Editorial policy",
      "Editorial & Medical Review Policy",
      "How medical content is written, evidenced, medically reviewed, corrected and how AI-generated material is disclosed on this website."
    ]
  },
  {
    "path": "/patient-rights/",
    "title": "Patient Rights | Dr Gaurav Jaswal",
    "description": "Patient rights at this radiation oncology practice: dignity, information, consent, privacy, records, second opinions, costs and complaints.",
    "kind": "legal",
    "slug": "patient-rights",
    "keywords": [
      "Patient rights",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.25,
    "changeFrequency": "yearly",
    "dateModified": "2026-12-08",
    "og": [
      "Patient rights",
      "Patient Rights",
      "Patient rights at this radiation oncology practice: dignity, information, consent, privacy, records, second opinions, costs and complaints."
    ]
  },
  {
    "path": "/appointments-and-refunds/",
    "title": "Appointments & Refunds | Dr Gaurav Jaswal",
    "description": "How appointments, confirmations, rescheduling, consultation fees, treatment estimates, cancellations and refunds are handled.",
    "kind": "legal",
    "slug": "appointments-and-refunds",
    "keywords": [
      "Appointments and refunds",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.25,
    "changeFrequency": "yearly",
    "dateModified": "2026-12-08",
    "og": [
      "Appointments and refunds",
      "Appointments & Refunds",
      "How appointments, confirmations, rescheduling, consultation fees, treatment estimates, cancellations and refunds are handled."
    ]
  },
  {
    "path": "/accessibility/",
    "title": "Accessibility | Dr Gaurav Jaswal",
    "description": "Accessibility information for the website and clinics, including text size, keyboard use, screen readers, reduced motion and reporting barriers.",
    "kind": "legal",
    "slug": "accessibility",
    "keywords": [
      "Accessibility",
      "Dr Gaurav Jaswal"
    ],
    "priority": 0.25,
    "changeFrequency": "yearly",
    "dateModified": "2026-12-08",
    "og": [
      "Accessibility",
      "Accessibility",
      "Accessibility information for the website and clinics, including text size, keyboard use, screen readers, reduced motion and reporting barriers."
    ]
  },
  {
    "path": "/patient-guides/",
    "title": "Patient Guides on Radiation Treatment Decisions | Dr Gaurav Jaswal",
    "description": "Plain-language patient guides on choosing a radiation oncologist, understanding specialist roles, second opinions, plan reviews and radiation hospitals in Pune.",
    "kind": "collection",
    "slug": "patient-guides",
    "keywords": [
      "patient guides radiation therapy",
      "radiation oncologist Pune questions",
      "radiotherapy patient guide Pune"
    ],
    "priority": 0.85,
    "changeFrequency": "monthly",
    "dateModified": "2026-12-05",
    "datePublished": "2026-12-01",
    "og": [
      "Patient guides",
      "Questions worth asking before radiation.",
      "Clear answers on doctors, hospitals, treatment plans and second opinions in Pune."
    ]
  },
  ...patientGuides.map((guide) => ({
    path: patientGuidePath(guide.slug),
    title: guide.seoTitle,
    description: guide.description,
    kind: "guide" as const,
    slug: guide.slug,
    keywords: guide.keywords,
    faqs: guide.faqs,
    priority: 0.8,
    changeFrequency: "monthly" as const,
    dateModified: guide.published,
    datePublished: guide.published,
    lastReviewed: guide.published,
    breadcrumb: "Patient Guides",
    og: [guide.category, guide.seoTitle, guide.description] as [string, string, string],
  }))
];

export const seoPageByPath = new Map(seoPages.map((page) => [page.path, page]));

export function getSeoPage(path: string): SeoPage {
  const page = seoPageByPath.get(path);
  if (!page) throw new Error(`Missing SEO catalogue entry for ${path}`);
  return page;
}

export const publicSeoPages = seoPages;
