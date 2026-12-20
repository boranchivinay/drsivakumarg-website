export interface TreatmentSeed {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  heroImage: string;
  summary: string;
  introduction: string;
  howItWorks: string;
  clinicalApplications: string[];
  treatmentPlanning: string;
  patientPreparation: string[];
  treatmentJourney: { step: string; detail: string }[];
  possibleSideEffects: string[];
  faqs: { q: string; a: string }[];
  seoTitle: string;
  seoDescription: string;
}

export interface CancerSeed {
  slug: string;
  name: string;
  heroImage: string;
  summary: string;
  overview: string;
  roleOfRadiation: string;
  commonTechniques: string[];
  multidisciplinaryNote: string;
  whatToExpect: string[];
  faqs: { q: string; a: string }[];
  seoTitle: string;
  seoDescription: string;
}

export interface BlogSeed {
  slug: string;
  title: string;
  category: string;
  tags: string[];
  excerpt: string;
  content: string;
  featuredImage: string;
  status: "PUBLISHED" | "DRAFT" | "SCHEDULED";
  publishedAt: string;
  seoTitle: string;
  seoDescription: string;
}

export const DEFAULT_SITE_SETTINGS: Record<string, string> = {
  doctor_name: "Dr. Siva Kumar G",
  qualifications: "MBBS, MD (Radiotherapy)",
  designation: "HOD & Consultant Radiation Oncologist",
  hospital_name: "Omega Hospitals, Banjara Hills, Hyderabad",
  hospital_address:
    "L/276A, Road No. 12, MLA Colony, Banjara Hills, Hyderabad, Telangana 500034",
  experience_summary: "Over 22 years of specialized clinical experience in Radiation Oncology",
  registration_number: "TSMC Reg. 41909 · AROI Member CM764",
  phone_primary: "+91 99892 59491",
  phone_hospital: "040 2555 2555",
  whatsapp_number: "919989259491",
  email_primary: "contact@drsivakumarg.com",
  opd_hours: "Monday – Saturday: 10:00 AM – 4:00 PM (Subject to hospital schedule)",
  announcement_items: JSON.stringify([
    "Precision Radiation Oncology Consultations at Omega Hospitals, Banjara Hills, Hyderabad",
    "Advanced IMRT, IGRT, RapidArc/VMAT, SRS, SRT, SBRT, ICRT & CyberKnife Radiosurgery",
    "Multidisciplinary Tumour Board Evaluation & Personalized Treatment Planning",
    "Appointments & Second Opinions: Call +91 99892 59491",
  ]),
  hero_heading: "Advanced Radiation Oncology. Precision in Every Treatment.",
  hero_subheading:
    "Personalised cancer care through advanced radiation therapy, precision treatment planning and a compassionate approach.",
  banner_01: "/images/banners/01-homepage-hero.webp",
  banner_02: "/images/banners/02-radiation-oncology.webp",
  banner_03: "/images/banners/03-advanced-radiation-technology.webp",
  banner_04: "/images/banners/04-patient-care.webp",
  banner_05: "/images/banners/05-cancer-treatment.webp",
  social_instagram: "",
  social_facebook: "",
  social_youtube: "",
  social_linkedin: "",
  ga4_id: "",
  gtm_id: "",
  gsc_verification: "",
};

export const TREATMENTS_SEED: TreatmentSeed[] = [
  {
    slug: "radiation-oncology",
    name: "Radiation Oncology",
    shortName: "Radiation Oncology",
    category: "Core Specialty",
    heroImage: "/images/banners/02-radiation-oncology.webp",
    summary:
      "Comprehensive, evidence-based radiation therapy designed to target cancer cells with sub-millimeter precision while protecting surrounding healthy organs.",
    introduction:
      "Radiation Oncology is a specialized medical discipline that uses carefully measured, high-energy radiation beams to destroy or control malignant cells. Modern radiation therapy is tailored to each individual's tumour anatomy, stage, and overall health within a multidisciplinary cancer care plan.",
    howItWorks:
      "Targeted ionizing radiation damages the DNA within rapidly dividing cancer cells, preventing them from multiplying. Using advanced imaging, 3D contouring, and computer-optimized beam shaping, high therapeutic doses are concentrated within the tumour volume while dose to nearby healthy organs is minimized.",
    clinicalApplications: [
      "Curative (definitive) treatment for localized solid tumours",
      "Adjuvant therapy following surgery to reduce local recurrence risk",
      "Neoadjuvant therapy before surgery to shrink tumours",
      "Palliative radiation for symptom relief and quality-of-life preservation",
    ],
    treatmentPlanning:
      "Every treatment begins with a comprehensive clinical evaluation, review of pathology and imaging (CT, MRI, or PET-CT), followed by dedicated CT simulation, custom immobilization, organ-at-risk contouring, and rigorous medical physics quality assurance.",
    patientPreparation: [
      "Bring all biopsy reports, operative notes, and prior imaging (DICOM/films)",
      "Carry a complete list of current medications and medical history",
      "Follow specific hydration, fasting, or skin-care guidance provided during simulation",
    ],
    treatmentJourney: [
      { step: "1. Consultation & Tumour Board", detail: "Clinical evaluation and multidisciplinary review to determine if radiation therapy is appropriate." },
      { step: "2. Simulation & Imaging", detail: "Precision CT simulation and custom immobilization device preparation." },
      { step: "3. Computerized Planning & QA", detail: "Target contouring, dosimetry optimization, and physics safety verification." },
      { step: "4. Daily Treatment Delivery", detail: "Painless, image-guided outpatient sessions typically lasting 10–20 minutes." },
      { step: "5. Follow-up & Supportive Care", detail: "Weekly on-treatment reviews and structured post-treatment surveillance." },
    ],
    possibleSideEffects: [
      "Side effects are localized to the treated region and vary by site and dose",
      "Mild temporary fatigue or localized skin redness may occur during treatment",
      "Site-specific supportive medications and nutrition guidance are provided throughout care",
    ],
    faqs: [
      { q: "Is radiation therapy painful?", a: "No. External beam radiation delivery itself is completely painless, similar to having a routine X-ray or CT scan." },
      { q: "Will I become radioactive after external beam treatment?", a: "No. External beam radiation does not remain in your body, and you can safely be around family members immediately after sessions." },
    ],
    seoTitle: "Radiation Oncology in Hyderabad | Dr. Siva Kumar G",
    seoDescription: "Comprehensive Radiation Oncology care in Hyderabad by Dr. Siva Kumar G (MBBS, MD Radiotherapy) at Omega Hospitals.",
  },
  {
    slug: "imrt",
    name: "IMRT — Intensity Modulated Radiation Therapy",
    shortName: "IMRT",
    category: "External Beam Therapy",
    heroImage: "/images/banners/03-advanced-radiation-technology.webp",
    summary:
      "Computer-controlled beamlets sculpt radiation dose around complex tumour shapes while sparing adjacent critical organs.",
    introduction:
      "Intensity Modulated Radiation Therapy (IMRT) is an advanced form of conformal radiotherapy that modulates the intensity of radiation across multiple beam angles using computer-controlled multileaf collimators.",
    howItWorks:
      "Instead of delivering a uniform radiation field, IMRT divides each beam into hundreds of tiny beamlets of varying intensities. This allows the dose distribution to wrap tightly around concave or irregular tumours positioned close to sensitive structures such as the spinal cord, salivary glands, optic nerves, or rectum.",
    clinicalApplications: [
      "Head and neck cancers (preserving salivary gland and swallowing function)",
      "Prostate cancer (protecting bladder and rectum)",
      "Central nervous system and skull-base tumours",
      "Gynaecological, gastrointestinal, and thoracic malignancies",
    ],
    treatmentPlanning:
      "Inverse treatment planning algorithms calculate optimal beamlet intensities from high-resolution CT/MRI fusion scans, followed by patient-specific dosimetric verification before the first session.",
    patientPreparation: [
      "Custom thermoplastic mask or body cradle created during simulation",
      "Site-specific bladder/bowel preparation protocols where indicated",
      "Avoid unapproved creams or lotions on the treatment skin area",
    ],
    treatmentJourney: [
      { step: "1. Target & Organ Contouring", detail: "Detailed delineation of tumour volume and nearby organs at risk." },
      { step: "2. Inverse Dosimetry", detail: "Optimization of beam angles and intensities for maximum sparing." },
      { step: "3. Physics Quality Assurance", detail: "Pre-treatment verification of every planned beam." },
      { step: "4. Daily Fractionated Sessions", detail: "Outpatient sessions over several weeks with weekly clinical reviews." },
    ],
    possibleSideEffects: [
      "Mild fatigue and localized skin sensitivity",
      "Site-specific effects such as temporary dry mouth (head & neck) or urinary frequency (pelvis)",
      "Most acute effects are manageable and gradually improve after therapy",
    ],
    faqs: [
      { q: "How does IMRT differ from conventional 3D radiotherapy?", a: "IMRT dynamically varies beam intensity across each field, enabling far steeper dose fall-off near critical organs." },
      { q: "How long does each IMRT session take?", a: "Typically 15 to 20 minutes in the treatment room, including positioning and imaging checks." },
    ],
    seoTitle: "IMRT Treatment in Hyderabad | Dr. Siva Kumar G",
    seoDescription: "Precision Intensity Modulated Radiation Therapy (IMRT) in Hyderabad by Dr. Siva Kumar G, HOD & Consultant Radiation Oncologist.",
  },
  {
    slug: "igrt",
    name: "IGRT — Image Guided Radiation Therapy",
    shortName: "IGRT",
    category: "External Beam Therapy",
    heroImage: "/images/banners/02-radiation-oncology.webp",
    summary:
      "Real-time imaging before and during treatment verifies exact tumour position to account for daily anatomical motion.",
    introduction:
      "Image Guided Radiation Therapy (IGRT) integrates high-resolution imaging directly onto the linear accelerator so the radiation team can visualize the tumour and surrounding anatomy immediately before each treatment session.",
    howItWorks:
      "Internal organs shift subtly from day to day due to breathing, digestion, or bladder filling. Cone-beam CT (CBCT) or kV imaging captures the exact target position on the treatment couch, allowing millimeter-level couch adjustments prior to beam delivery.",
    clinicalApplications: [
      "Tumours in mobile organs such as lung, liver, and pancreas",
      "Prostate and pelvic cancers subject to organ filling variations",
      "Head, neck, and spine tumours requiring tight safety margins",
      "High-dose stereotactic treatments (SRS/SBRT)",
    ],
    treatmentPlanning:
      "Reference CT simulation scans are matched digitally with daily on-board imaging to confirm alignment in six degrees of freedom before radiation delivery.",
    patientPreparation: [
      "Consistent daily preparation (e.g., bladder or meal timing) as instructed",
      "Comfortable clothing without metal fasteners in the treatment region",
      "Remain still and breathe calmly as guided during imaging",
    ],
    treatmentJourney: [
      { step: "1. Positioning", detail: "Alignment using custom immobilization and room lasers." },
      { step: "2. Pre-Treatment Imaging", detail: "Quick onboard CT/X-ray scan to verify internal anatomy." },
      { step: "3. Precision Couch Correction", detail: "Sub-millimeter positional adjustment before treatment begins." },
      { step: "4. Targeted Delivery", detail: "Radiation delivered accurately to the verified target." },
    ],
    possibleSideEffects: [
      "IGRT itself does not add pain; imaging uses very low diagnostic doses",
      "Reduced margins often help lower the risk of irritation to nearby healthy tissues",
      "Localized side effects depend on the anatomical site treated",
    ],
    faqs: [
      { q: "Is IGRT combined with IMRT or VMAT?", a: "Yes. IGRT is routinely paired with IMRT, RapidArc/VMAT, and SBRT to verify accuracy at every fraction." },
    ],
    seoTitle: "IGRT Treatment in Hyderabad | Dr. Siva Kumar G",
    seoDescription: "Image Guided Radiation Therapy (IGRT) in Hyderabad for sub-millimeter targeting accuracy by Dr. Siva Kumar G.",
  },
  {
    slug: "rapidarc-vmat",
    name: "RapidArc / VMAT",
    shortName: "RapidArc / VMAT",
    category: "External Beam Therapy",
    heroImage: "/images/banners/02-radiation-oncology.webp",
    summary:
      "Volumetric Modulated Arc Therapy delivers highly conformal radiation in continuous, rapid 360-degree rotations.",
    introduction:
      "RapidArc / Volumetric Modulated Arc Therapy (VMAT) is a next-generation radiation delivery technique that continuously rotates the linear accelerator around the patient while dynamically adjusting beam shape, dose rate, and rotation speed.",
    howItWorks:
      "By delivering radiation across one or more smooth rotational arcs rather than stopping at fixed angles, VMAT achieves highly conformal dose sculpting in significantly shorter daily session times — improving patient comfort and reducing intra-fraction movement.",
    clinicalApplications: [
      "Head and neck malignancies",
      "Prostate, cervical, and rectal cancers",
      "Brain, lung, and spine tumours",
      "Complex target volumes requiring rapid, high-precision delivery",
    ],
    treatmentPlanning:
      "Advanced 3D volumetric arc optimization balances target coverage with strict organ-sparing constraints, verified through comprehensive physics QA.",
    patientPreparation: [
      "Standard simulation and immobilization preparation",
      "Consistent daily routine as advised by the care team",
    ],
    treatmentJourney: [
      { step: "1. Simulation & Contouring", detail: "High-resolution 3D imaging and precision target mapping." },
      { step: "2. Arc Optimization", detail: "Continuous-arc dose calculation and quality verification." },
      { step: "3. Rapid Daily Delivery", detail: "Actual beam-on time is often completed in just 2–5 minutes." },
    ],
    possibleSideEffects: [
      "Similar localized profile to IMRT depending on treatment site",
      "Shorter time on the treatment table enhances patient comfort",
    ],
    faqs: [
      { q: "Why is shorter treatment time beneficial?", a: "Faster beam delivery reduces the chance of patient or internal organ movement during treatment and improves daily comfort." },
    ],
    seoTitle: "RapidArc & VMAT Radiation Therapy Hyderabad | Dr. Siva Kumar G",
    seoDescription: "Fast, conformal RapidArc and VMAT radiation therapy in Hyderabad under the care of Dr. Siva Kumar G.",
  },
  {
    slug: "srs",
    name: "SRS — Stereotactic Radiosurgery",
    shortName: "SRS",
    category: "Stereotactic Precision",
    heroImage: "/images/banners/03-advanced-radiation-technology.webp",
    summary:
      "Non-invasive, ultra-precise focused radiation for brain and intracranial lesions delivered without surgical incisions.",
    introduction:
      "Stereotactic Radiosurgery (SRS) delivers tightly focused, high-dose radiation beams from multiple angles to precisely ablate small intracranial tumours or vascular/functional targets—typically in a single outpatient session—without opening the skull.",
    howItWorks:
      "Dozens to hundreds of converging micro-beams intersect at the exact 3D coordinates of the intracranial lesion. Each individual beam passes harmlessly through normal brain tissue, while their intersection delivers a potent, sharply bounded therapeutic dose.",
    clinicalApplications: [
      "Select benign and malignant brain tumours (e.g., meningioma, acoustic neuroma)",
      "Limited brain metastases in appropriately selected patients",
      "Arteriovenous malformations (AVMs) and select functional indications",
    ],
    treatmentPlanning:
      "Thin-slice contrast MRI is fused with high-resolution planning CT to map critical neural pathways, brainstem, and optic apparatus with sub-millimeter accuracy.",
    patientPreparation: [
      "High-resolution MRI and CT simulation with frameless thermoplastic mask",
      "Review of current neurological medications with the oncology team",
      "Outpatient procedure; arrange a family companion for the day of treatment",
    ],
    treatmentJourney: [
      { step: "1. MRI-CT Fusion Planning", detail: "Sub-millimeter 3D target localization." },
      { step: "2. Non-Invasive Immobilization", detail: "Comfortable custom frameless mask for stability." },
      { step: "3. Single-Session Delivery", detail: "Painless outpatient radiosurgery with continuous imaging verification." },
      { step: "4. Scheduled MRI Follow-Up", detail: "Periodic imaging to monitor tumour response." },
    ],
    possibleSideEffects: [
      "Mild temporary fatigue or headache in some patients",
      "Localized swelling (edema) managed proactively with prescribed medications if needed",
      "No surgical incision, stitches, or general anesthesia recovery",
    ],
    faqs: [
      { q: "Is SRS an actual surgery?", a: "No. Despite the name 'radiosurgery,' there is no incision or knife—only ultra-precise radiation beams." },
    ],
    seoTitle: "Stereotactic Radiosurgery (SRS) Hyderabad | Dr. Siva Kumar G",
    seoDescription: "Non-invasive Stereotactic Radiosurgery (SRS) for brain lesions in Hyderabad by Dr. Siva Kumar G.",
  },
  {
    slug: "srt",
    name: "SRT — Stereotactic Radiotherapy",
    shortName: "SRT",
    category: "Stereotactic Precision",
    heroImage: "/images/banners/03-advanced-radiation-technology.webp",
    summary:
      "Fractionated stereotactic precision delivering focused intracranial radiation over 3–5 sessions for added tissue protection.",
    introduction:
      "Stereotactic Radiotherapy (SRT) uses the same sub-millimeter precision as SRS but divides the total dose across multiple short outpatient sessions (typically 2 to 5 fractions) when lesions are larger or adjacent to highly delicate neural structures.",
    howItWorks:
      "Fractionating the stereotactic dose allows healthy surrounding brain and cranial nerve cells time to repair between sessions while maintaining potent tumour control.",
    clinicalApplications: [
      "Larger intracranial lesions or post-surgical tumour cavities",
      "Skull-base tumours adjacent to optic nerves or brainstem",
      "Select pituitary and acoustic lesions",
    ],
    treatmentPlanning:
      "MRI-CT fused planning with frameless stereotactic immobilization and onboard image guidance before every session.",
    patientPreparation: [
      "Custom frameless stereotactic mask fitting at simulation",
      "Continue prescribed medications unless advised otherwise",
    ],
    treatmentJourney: [
      { step: "1. Multidisciplinary Evaluation", detail: "Selecting single-session SRS vs fractionated SRT based on size and location." },
      { step: "2. High-Resolution Mapping", detail: "MRI fusion and neural pathway protection." },
      { step: "3. Short Course (3–5 Sessions)", detail: "Painless outpatient visits with rapid return to normal routine." },
    ],
    possibleSideEffects: [
      "Generally well tolerated; mild transient fatigue or localized scalp sensitivity",
      "Lower risk to adjacent optic or brainstem structures compared to single-fraction high dose",
    ],
    faqs: [
      { q: "When is SRT preferred over single-session SRS?", a: "SRT is typically chosen when a lesion is larger or lies very close to critical structures such as the optic chiasm or brainstem." },
    ],
    seoTitle: "Stereotactic Radiotherapy (SRT) Hyderabad | Dr. Siva Kumar G",
    seoDescription: "Fractionated Stereotactic Radiotherapy (SRT) in Hyderabad by Dr. Siva Kumar G, HOD Radiation Oncology.",
  },
  {
    slug: "sbrt",
    name: "SBRT — Stereotactic Body Radiation Therapy",
    shortName: "SBRT",
    category: "Stereotactic Precision",
    heroImage: "/images/banners/02-radiation-oncology.webp",
    summary:
      "Ultra-targeted, high-precision body radiotherapy completed in 3 to 5 sessions for select lung, liver, spine, and prostate tumours.",
    introduction:
      "Stereotactic Body Radiation Therapy (SBRT)—also known as SABR—delivers highly concentrated, ablative doses of radiation to well-defined tumours outside the brain over a concise course of typically 1 to 5 outpatient sessions.",
    howItWorks:
      "Combining 4D motion management, onboard image guidance, and steep dose gradients, SBRT focuses intense radiation directly on the tumour while rapidly dropping off dose to adjacent healthy lung, liver, bowel, or spinal cord tissue.",
    clinicalApplications: [
      "Early-stage or medically inoperable lung cancers",
      "Select primary or metastatic liver lesions",
      "Localized prostate cancer (select candidates)",
      "Spinal, pancreatic, and oligometastatic tumours",
    ],
    treatmentPlanning:
      "4D-CT motion assessment, respiratory gating or tracking where needed, multi-modality imaging fusion, and strict physics verification.",
    patientPreparation: [
      "Breathing coaching or motion-tracking assessment during simulation",
      "Site-specific fasting or hydration instructions",
    ],
    treatmentJourney: [
      { step: "1. Eligibility Assessment", detail: "Confirming tumour size, location, and multidisciplinary suitability." },
      { step: "2. 4D Simulation & Planning", detail: "Accounting for organ motion during breathing." },
      { step: "3. 3–5 Focused Sessions", detail: "Completed over 1–2 weeks instead of 5–7 weeks of conventional therapy." },
    ],
    possibleSideEffects: [
      "Temporary mild fatigue",
      "Site-specific effects carefully monitored by your radiation oncologist",
    ],
    faqs: [
      { q: "Is every patient a candidate for SBRT?", a: "No. SBRT is suited for well-defined, localized tumours of specific sizes and locations; suitability is determined individually." },
    ],
    seoTitle: "SBRT Treatment in Hyderabad | Dr. Siva Kumar G",
    seoDescription: "Precision Stereotactic Body Radiation Therapy (SBRT) in Hyderabad for lung, liver, spine, and prostate tumours.",
  },
  {
    slug: "icrt",
    name: "ICRT — Intracavitary Radiation Therapy (Brachytherapy)",
    shortName: "ICRT / Brachytherapy",
    category: "Internal Radiation",
    heroImage: "/images/banners/05-cancer-treatment.webp",
    summary:
      "Targeted internal radiation placing a temporary micro-source directly beside the tumour for high local control with rapid dose fall-off.",
    introduction:
      "Intracavitary Radiation Therapy (ICRT) is a specialized form of High-Dose-Rate (HDR) Brachytherapy in which a miniature radiation source is guided temporarily through a specialized applicator into a body cavity right next to the tumour.",
    howItWorks:
      "Because radiation intensity drops sharply with distance, placing the source directly at the tumour site delivers a potent curative boost to cancer cells while significantly sparing nearby organs such as the bladder and rectum.",
    clinicalApplications: [
      "Cervical cancer (an essential cornerstone of curative management)",
      "Endometrial / uterine cancers (vaginal vault or intracavitary therapy)",
      "Select gynaecological and luminal malignancies",
    ],
    treatmentPlanning:
      "3D Image-Guided Brachytherapy (CT/MRI-based planning) ensures the radiation dose conforms precisely to the residual tumour volume while verifying safe limits for bladder, rectum, and bowel.",
    patientPreparation: [
      "Pre-procedure clinical evaluation and fasting instructions if sedation/anesthesia is planned",
      "Bowel preparation as guided by the clinical team",
    ],
    treatmentJourney: [
      { step: "1. Applicator Placement", detail: "Performed comfortably under appropriate analgesia or anesthesia." },
      { step: "2. 3D Image-Guided Planning", detail: "CT/MRI scan to customize dose distribution." },
      { step: "3. Short HDR Delivery", detail: "Automated computer-controlled delivery lasting minutes; source is fully removed afterward." },
      { step: "4. Same-Day Recovery", detail: "Most patients return home the same day with zero residual radioactivity." },
    ],
    possibleSideEffects: [
      "Mild temporary pelvic cramping or urinary/bowel urgency",
      "Supportive medications and post-procedure care guidance are provided",
    ],
    faqs: [
      { q: "Does any radioactive material stay inside my body after HDR ICRT?", a: "No. In HDR brachytherapy, the miniature source is completely retracted into the safe unit at the end of the brief session." },
    ],
    seoTitle: "ICRT & Brachytherapy in Hyderabad | Dr. Siva Kumar G",
    seoDescription: "Image-guided Intracavitary Radiation Therapy (ICRT) and HDR Brachytherapy in Hyderabad by Dr. Siva Kumar G.",
  },
  {
    slug: "cyberknife",
    name: "CyberKnife Radiosurgery",
    shortName: "CyberKnife",
    category: "Robotic Radiosurgery",
    heroImage: "/images/banners/02-radiation-oncology.webp",
    summary:
      "Non-invasive robotic radiosurgery with continuous real-time tumour tracking and sub-millimeter precision across the whole body.",
    introduction:
      "CyberKnife Radiosurgery is a dedicated, non-invasive robotic radiation delivery system capable of tracking tumour movement continuously in real time and delivering hundreds of ultra-precise, non-coplanar radiation beams without surgical incisions or rigid head frames.",
    howItWorks:
      "A compact linear accelerator mounted on a highly articulated robotic arm moves smoothly around the patient, guided by continuous X-ray imaging and respiratory synchronization. If the tumour shifts slightly with breathing, the robotic arm adjusts its aim automatically in real time.",
    clinicalApplications: [
      "Intracranial tumours, brain metastases, and trigeminal neuralgia",
      "Spinal tumours close to the spinal cord",
      "Select lung, liver, pancreatic, kidney, and prostate tumours",
      "Re-irradiation of select recurrent tumours where precision is critical",
    ],
    treatmentPlanning:
      "High-resolution CT/MRI/PET fusion with multi-beam non-isocentric inverse planning tailored to each lesion's geometry and motion profile.",
    patientPreparation: [
      "Comfortable outpatient simulation; no invasive head frame required",
      "Fiducial marker assessment only if clinically required for specific soft-tissue organs",
    ],
    treatmentJourney: [
      { step: "1. Clinical Evaluation", detail: "Reviewing suitability for robotic radiosurgery vs other modalities." },
      { step: "2. High-Precision Planning", detail: "Multi-angle robotic trajectory design and QA." },
      { step: "3. 1–5 Outpatient Sessions", detail: "Painless sessions (typically 30–60 min) with immediate return to daily life." },
    ],
    possibleSideEffects: [
      "Non-invasive with minimal disruption to daily routine",
      "Mild temporary fatigue or site-specific reactions monitored closely during follow-up",
    ],
    faqs: [
      { q: "Is CyberKnife a surgical robot that cuts tissue?", a: "No. CyberKnife is completely non-invasive—it uses focused radiation beams rather than incisions or scalpels." },
    ],
    seoTitle: "CyberKnife Radiosurgery in Hyderabad | Dr. Siva Kumar G",
    seoDescription: "Non-invasive CyberKnife robotic radiosurgery in Hyderabad with Dr. Siva Kumar G, HOD & Consultant Radiation Oncologist.",
  },
  {
    slug: "respiratory-gated-radiation",
    name: "Respiratory Gated Radiation Therapy",
    shortName: "Respiratory Gating",
    category: "Motion Management",
    heroImage: "/images/banners/03-advanced-radiation-technology.webp",
    summary:
      "Synchronizes radiation delivery with the patient's natural breathing cycle to protect the heart, lungs, and upper abdominal organs.",
    introduction:
      "Tumours in the chest and upper abdomen move continuously as a patient breathes. Respiratory Gated Radiation Therapy tracks the breathing cycle and activates the radiation beam only during the exact phase when the tumour is in the optimal target window.",
    howItWorks:
      "Infrared cameras or surface sensors monitor chest-wall motion continuously. When the patient's breath enters the pre-defined gating window, the linear accelerator delivers radiation; if breathing moves outside the window, the beam pauses automatically within milliseconds.",
    clinicalApplications: [
      "Left-sided breast cancer (protecting the heart and coronary arteries)",
      "Lung tumours that move significantly with respiration",
      "Liver and upper abdominal tumours",
    ],
    treatmentPlanning:
      "4D-CT imaging captures tumour motion across all phases of the breathing cycle to define the safest, most reproducible gating window.",
    patientPreparation: [
      "Brief, relaxed breathing coaching prior to CT simulation",
      "Comfortable positioning with visual or audio breathing guidance",
    ],
    treatmentJourney: [
      { step: "1. 4D Breathing Assessment", detail: "Measuring tumour excursion during quiet breathing." },
      { step: "2. Gating Window Selection", detail: "Setting precise thresholds for automatic beam-on/beam-off control." },
      { step: "3. Synchronized Delivery", detail: "Automatic beam pausing ensures constant healthy-organ safety." },
    ],
    possibleSideEffects: [
      "Significantly lowers unintended radiation exposure to heart and healthy lung tissue",
      "Sessions may take a few extra minutes to align with natural breathing",
    ],
    faqs: [
      { q: "What happens if I cough or take a deeper breath during treatment?", a: "The gating system automatically pauses the radiation beam instantaneously until your breathing returns to the safe window." },
    ],
    seoTitle: "Respiratory Gated Radiation Therapy Hyderabad | Dr. Siva Kumar G",
    seoDescription: "Motion-synchronized Respiratory Gated Radiation Therapy in Hyderabad for breast, lung, and liver cancer care.",
  },
  {
    slug: "real-time-position-management",
    name: "Real-Time Position Management (RPM)",
    shortName: "Real-Time Position Mgmt",
    category: "Motion Management",
    heroImage: "/images/banners/03-advanced-radiation-technology.webp",
    summary:
      "Continuous infrared optical tracking monitors patient position and respiratory waveforms throughout simulation and delivery.",
    introduction:
      "Real-Time Position Management (RPM) is a non-invasive, video-based optical tracking system that monitors respiratory motion and body position continuously, enabling high-precision gated radiotherapy and 4D imaging.",
    howItWorks:
      "A lightweight reflective marker block rests gently on the patient's chest or abdomen while an infrared camera tracks its vertical movement in real time, generating a precise waveform synchronized with both the CT scanner and linear accelerator.",
    clinicalApplications: [
      "4D-CT simulation for thoracic and abdominal tumours",
      "Deep Inspiration Breath-Hold (DIBH) verification for breast cancer",
      "Gated SBRT for moving lung and liver lesions",
    ],
    treatmentPlanning:
      "RPM waveform data is linked directly to 4D-CT reconstruction and treatment delivery tolerances.",
    patientPreparation: [
      "Non-invasive and painless; lightweight marker block placed on the abdomen/chest",
      "Wear comfortable two-piece clothing for easy positioning",
    ],
    treatmentJourney: [
      { step: "1. Waveform Baseline", detail: "Recording natural breathing pattern during simulation." },
      { step: "2. 4D Synchronization", detail: "Linking CT images to exact breathing phases." },
      { step: "3. Continuous Tracking", detail: "Live monitoring at every treatment session." },
    ],
    possibleSideEffects: [
      "Completely non-invasive optical tracking with zero added radiation or discomfort",
    ],
    faqs: [
      { q: "Is RPM invasive?", a: "Not at all. It uses an external infrared camera and a tiny lightweight reflector placed gently on the skin or clothing." },
    ],
    seoTitle: "Real-Time Position Management (RPM) Radiotherapy | Dr. Siva Kumar G",
    seoDescription: "Precision Real-Time Position Management (RPM) motion tracking during radiation therapy in Hyderabad.",
  },
  {
    slug: "breath-hold-techniques",
    name: "Breath-Hold Techniques (DIBH)",
    shortName: "Breath-Hold (DIBH)",
    category: "Motion Management",
    heroImage: "/images/banners/04-patient-care.webp",
    summary:
      "Deep Inspiration Breath-Hold gently expands the lungs to move the heart safely away from the radiation beam during left-sided breast therapy.",
    introduction:
      "Deep Inspiration Breath-Hold (DIBH) is a simple, patient-friendly technique in which you take a comfortable deep breath and hold it for 15–20 seconds at a time while radiation is delivered—naturally moving the heart downward and away from the chest wall.",
    howItWorks:
      "As the lungs fill with air during a deep breath, the chest wall lifts forward and the heart shifts posteriorly and inferiorly. Continuous optical tracking confirms the exact breath-hold level before enabling the radiation beam.",
    clinicalApplications: [
      "Left-sided breast cancer (cardiac-sparing radiotherapy)",
      "Select mediastinal lymphoma and thoracic tumours",
      "Select upper abdominal tumours near the diaphragm",
    ],
    treatmentPlanning:
      "Both free-breathing and deep-inspiration CT scans may be evaluated to confirm optimal cardiac and pulmonary sparing.",
    patientPreparation: [
      "Gentle, easy practice of 15–20 second comfortable breath-holds at home prior to simulation",
      "No strenuous effort required—normal comfortable inhalation is sufficient",
    ],
    treatmentJourney: [
      { step: "1. Coaching & Comfort Check", detail: "Friendly coaching to find a relaxed, repeatable breath-hold." },
      { step: "2. DIBH CT Simulation", detail: "Capturing cardiac-sparing anatomy for planning." },
      { step: "3. Guided Delivery", detail: "Short 15–20 second holds with automatic beam safety interlocks." },
    ],
    possibleSideEffects: [
      "Markedly reduces radiation dose to the heart and left anterior descending coronary artery",
      "Completely painless and empowering for patients",
    ],
    faqs: [
      { q: "What if I can't hold my breath for long?", a: "Most holds are only 15–20 seconds, and the beam pauses immediately whenever you exhale so you are always in control." },
    ],
    seoTitle: "Breath-Hold Radiotherapy (DIBH) for Breast Cancer | Dr. Siva Kumar G",
    seoDescription: "Heart-sparing Deep Inspiration Breath-Hold (DIBH) radiation therapy in Hyderabad by Dr. Siva Kumar G.",
  },
  {
    slug: "precision-treatment-planning",
    name: "Precision Radiation Treatment Planning",
    shortName: "Precision Planning",
    category: "Clinical Dosimetry",
    heroImage: "/images/banners/03-advanced-radiation-technology.webp",
    summary:
      "Multi-modality imaging fusion, meticulous organ-at-risk contouring, and independent physics QA behind every safe treatment.",
    introduction:
      "The true quality of radiation therapy is determined long before the first beam is turned on. Precision Radiation Treatment Planning combines clinical oncology expertise, diagnostic imaging fusion (CT, MRI, PET-CT), and medical physics verification to design a custom 3D dose blueprint for every patient.",
    howItWorks:
      "Dr. Siva Kumar G personally reviews diagnostic scans, defines microscopic and gross tumour targets, outlines every nearby healthy organ, and collaborates with medical physicists to optimize and verify the treatment plan before approval.",
    clinicalApplications: [
      "All external beam techniques (IMRT, IGRT, VMAT, SRS, SRT, SBRT, CyberKnife)",
      "3D Image-Guided Brachytherapy (ICRT)",
      "Adaptive re-planning when tumour shrinkage or weight changes occur during treatment",
    ],
    treatmentPlanning:
      "Follows international contouring guidelines (RTOG/ESTRO), strict organ-dose constraints, and independent phantom/software quality assurance.",
    patientPreparation: [
      "Share all prior PET-CT, MRI, CT, and surgical pathology reports",
      "Allow 3–7 working days between simulation and first treatment for thorough planning and safety QA",
    ],
    treatmentJourney: [
      { step: "1. Multi-Modality Fusion", detail: "Aligning PET-CT and MRI onto the planning CT." },
      { step: "2. Contouring & Prescription", detail: "Physician-led target and organ-at-risk mapping." },
      { step: "3. Plan Optimization & QA", detail: "Dosimetry calculation and independent safety verification." },
    ],
    possibleSideEffects: [
      "Rigorous planning directly minimizes unnecessary tissue exposure and long-term toxicity",
    ],
    faqs: [
      { q: "Why does treatment start a few days after the planning scan?", a: "Those days are dedicated to custom 3D target contouring, computer optimization, physician approval, and medical physics safety checks." },
    ],
    seoTitle: "Precision Radiation Treatment Planning Hyderabad | Dr. Siva Kumar G",
    seoDescription: "Individualized 3D radiation treatment planning, PET-MRI fusion, and physics QA by Dr. Siva Kumar G.",
  },
];

export const CANCERS_SEED: CancerSeed[] = [
  {
    slug: "breast-cancer",
    name: "Breast Cancer",
    heroImage: "/images/banners/05-cancer-treatment.webp",
    summary:
      "Organ-preserving, cardiac-sparing radiation therapy tailored to stage, surgical approach, and individual biology.",
    overview:
      "Breast cancer management is multidisciplinary, combining surgery, systemic therapy (chemotherapy, endocrine, or targeted therapy), and radiation therapy based on stage and pathology. Radiation therapy is not required for every patient, and decisions are made individually.",
    roleOfRadiation:
      "Following breast-conserving surgery (lumpectomy) or in select post-mastectomy situations, precision radiation significantly lowers the risk of local recurrence while preserving cosmetic outcomes. For left-sided breast cancer, Deep Inspiration Breath-Hold (DIBH) helps protect the heart.",
    commonTechniques: ["IMRT", "RapidArc / VMAT", "Breath-Hold (DIBH)", "IGRT"],
    multidisciplinaryNote:
      "Every case is evaluated alongside surgical and medical oncologists to determine whether radiation is beneficial and the optimal hypofractionated or standard schedule.",
    whatToExpect: [
      "Dedicated CT simulation with comfortable arm support",
      "Cardiac-sparing breath-hold coaching for left-sided cases",
      "Typical courses range from 3 to 5 weeks depending on clinical indication",
      "Gentle skin-care support and weekly clinical check-ins",
    ],
    faqs: [
      { q: "Does everyone with breast cancer need radiation?", a: "No. Need for radiation depends on the type of surgery, tumour size, lymph node status, and pathology." },
    ],
    seoTitle: "Breast Cancer Radiation Therapy Hyderabad | Dr. Siva Kumar G",
    seoDescription: "Heart-sparing breast cancer radiation therapy (IMRT, DIBH) in Hyderabad by Dr. Siva Kumar G.",
  },
  {
    slug: "head-and-neck-cancer",
    name: "Head and Neck Cancer",
    heroImage: "/images/banners/03-advanced-radiation-technology.webp",
    summary:
      "Precision IMRT & IGRT designed to achieve strong local control while protecting speech, swallowing, and salivary function.",
    overview:
      "Head and neck cancers encompass malignancies of the oral cavity, throat (pharynx), voice box (larynx), sinuses, and salivary glands. Treatment is planned by a multidisciplinary team balancing cure with functional preservation.",
    roleOfRadiation:
      "Radiation therapy may serve as primary curative treatment (often with chemotherapy) for organ preservation, or as adjuvant therapy after surgery when high-risk pathological features are present.",
    commonTechniques: ["IMRT", "IGRT", "RapidArc / VMAT", "Precision Planning"],
    multidisciplinaryNote:
      "Pre-treatment dental evaluation, nutritional counselling, and speech/swallowing care are integrated early for smoother recovery.",
    whatToExpect: [
      "Custom lightweight thermoplastic head-and-shoulder mask for millimeter stability",
      "Salivary-gland and swallowing-structure sparing IMRT/VMAT planning",
      "Close weekly monitoring for mucositis, nutrition, and hydration",
    ],
    faqs: [
      { q: "How does IMRT help in head and neck cancer?", a: "IMRT sharply reduces dose to the parotid salivary glands, spinal cord, and swallowing muscles, helping preserve long-term quality of life." },
    ],
    seoTitle: "Head and Neck Cancer Radiation Therapy Hyderabad | Dr. Siva Kumar G",
    seoDescription: "Organ-preserving IMRT and IGRT for head and neck cancers in Hyderabad by Dr. Siva Kumar G.",
  },
  {
    slug: "lung-cancer",
    name: "Lung Cancer",
    heroImage: "/images/banners/02-radiation-oncology.webp",
    summary:
      "Motion-managed SBRT, IMRT, and IGRT accounting for breathing dynamics to target lung tumours accurately.",
    overview:
      "Lung cancer treatment depends on histology (non-small cell vs small cell), stage, molecular profile, and lung function. Multidisciplinary tumour board review guides whether surgery, systemic therapy, radiation, or a combination is most appropriate.",
    roleOfRadiation:
      "For medically inoperable early-stage lung tumours, SBRT offers a focused non-invasive option. In locally advanced disease, precision IMRT/IGRT combined with systemic therapy plays a central role.",
    commonTechniques: ["SBRT", "Respiratory Gating", "IGRT", "IMRT", "CyberKnife"],
    multidisciplinaryNote:
      "4D-CT motion assessment ensures tumour movement during breathing is mapped accurately while sparing healthy lung and heart tissue.",
    whatToExpect: [
      "4D-CT breathing assessment during simulation",
      "3–5 focused sessions for SBRT candidates, or fractionated IMRT for locally advanced stages",
      "Regular pulmonary symptom monitoring throughout care",
    ],
    faqs: [
      { q: "Can lung tumours be treated without surgery?", a: "In select early-stage patients who cannot or prefer not to undergo surgery, SBRT may be evaluated as a non-invasive curative option." },
    ],
    seoTitle: "Lung Cancer Radiation Therapy Hyderabad | Dr. Siva Kumar G",
    seoDescription: "4D motion-managed SBRT, IGRT, and IMRT for lung cancer in Hyderabad by Dr. Siva Kumar G.",
  },
  {
    slug: "prostate-cancer",
    name: "Prostate Cancer",
    heroImage: "/images/banners/05-cancer-treatment.webp",
    summary:
      "Image-guided IMRT, VMAT, and select SBRT protocols protecting bladder, bowel, and quality of life.",
    overview:
      "Prostate cancer ranges from slow-growing localized disease—where active surveillance may be appropriate—to higher-risk stages requiring definitive surgery or precision radiation with or without hormone therapy.",
    roleOfRadiation:
      "Modern IGRT-guided IMRT/VMAT and, for select localized cases, SBRT/CyberKnife deliver high curative doses to the prostate while verifying daily bladder and rectal alignment to minimize urinary and bowel side effects.",
    commonTechniques: ["IGRT", "IMRT", "RapidArc / VMAT", "SBRT", "CyberKnife"],
    multidisciplinaryNote:
      "Treatment choice is individualized based on PSA, Gleason grade, MRI staging, urinary health, and patient preference.",
    whatToExpect: [
      "Simple daily bladder and bowel consistency protocol",
      "Daily onboard imaging before each radiation fraction",
      "Outpatient sessions with minimal disruption to work or daily routine",
    ],
    faqs: [
      { q: "How does daily imaging help in prostate radiation?", a: "Because the prostate sits between the bladder and rectum, daily IGRT ensures millimeter-level accuracy before every session." },
    ],
    seoTitle: "Prostate Cancer Radiation Therapy Hyderabad | Dr. Siva Kumar G",
    seoDescription: "Precision IGRT, IMRT, VMAT, and SBRT for prostate cancer in Hyderabad by Dr. Siva Kumar G.",
  },
  {
    slug: "cervical-cancer",
    name: "Cervical Cancer",
    heroImage: "/images/banners/05-cancer-treatment.webp",
    summary:
      "Combined precision pelvic IMRT/IGRT and 3D Image-Guided Intracavitary Brachytherapy (ICRT).",
    overview:
      "Cervical cancer management depends on clinical stage and imaging. Early stages may be treated with surgery, while locally advanced cervical cancer is commonly managed with combined external beam radiation, concurrent chemotherapy, and brachytherapy.",
    roleOfRadiation:
      "External beam IMRT/IGRT treats the cervix and pelvic lymph nodes while sparing bowel and bone marrow, followed by 3D image-guided ICRT (brachytherapy) to deliver a focused curative boost directly to the cervix.",
    commonTechniques: ["IMRT", "IGRT", "ICRT / Brachytherapy", "RapidArc / VMAT"],
    multidisciplinaryNote:
      "Coordinated care with gynaecologic and medical oncology teams ensures timely completion of the entire treatment course.",
    whatToExpect: [
      "Outpatient external beam radiation over ~5 weeks",
      "Followed by 3–4 image-guided HDR ICRT brachytherapy sessions",
      "Compassionate, dignified supportive care throughout recovery",
    ],
    faqs: [
      { q: "Why is ICRT brachytherapy important in cervical cancer?", a: "ICRT allows a high localized dose directly to the cervix with rapid dose fall-off, which is crucial for optimal local control." },
    ],
    seoTitle: "Cervical Cancer Radiation & ICRT Hyderabad | Dr. Siva Kumar G",
    seoDescription: "Precision IMRT, IGRT, and HDR ICRT brachytherapy for cervical cancer in Hyderabad by Dr. Siva Kumar G.",
  },
  {
    slug: "brain-tumours",
    name: "Brain Tumours",
    heroImage: "/images/banners/03-advanced-radiation-technology.webp",
    summary:
      "Sub-millimeter SRS, SRT, CyberKnife, and conformal IMRT protecting neurocognitive and sensory pathways.",
    overview:
      "Brain tumours include primary benign and malignant lesions as well as secondary metastases. Management is guided by neurosurgery, neuroradiology, pathology, and radiation oncology working together.",
    roleOfRadiation:
      "Depending on tumour type, size, and location, precision SRS/SRT, CyberKnife radiosurgery, or fractionated IMRT/VMAT is used to control tumour growth while sparing the brainstem, optic nerves, and hippocampus.",
    commonTechniques: ["SRS", "SRT", "CyberKnife", "IMRT", "IGRT"],
    multidisciplinaryNote:
      "MRI-CT fusion planning enables millimeter-level accuracy with comfortable frameless immobilization.",
    whatToExpect: [
      "Non-invasive custom thermoplastic mask",
      "Single-session SRS, short-course SRT (3–5 sessions), or conventional fractionated schedules as clinically indicated",
      "Structured MRI surveillance after treatment",
    ],
    faqs: [
      { q: "Will radiation cause complete hair loss?", a: "With highly focused SRS/SRT, hair loss is minimal or absent; with larger fields, localized thinning may occur and usually recovers." },
    ],
    seoTitle: "Brain Tumour Radiation & SRS/SRT Hyderabad | Dr. Siva Kumar G",
    seoDescription: "Precision SRS, SRT, CyberKnife, and IMRT for brain tumours in Hyderabad by Dr. Siva Kumar G.",
  },
  {
    slug: "gastrointestinal-cancers",
    name: "Gastrointestinal Cancers",
    heroImage: "/images/banners/02-radiation-oncology.webp",
    summary:
      "Conformal IMRT and IGRT for oesophageal, rectal, anal, and select gastric cancers within multidisciplinary protocols.",
    overview:
      "Gastrointestinal malignancies include cancers of the oesophagus, stomach, colon, rectum, and anal canal. Radiation therapy is selectively integrated based on tumour site and stage.",
    roleOfRadiation:
      "In locally advanced rectal and oesophageal cancers, preoperative chemoradiation can shrink tumours to improve surgical outcomes; in anal cancer, organ-preserving chemoradiation is often the primary treatment.",
    commonTechniques: ["IMRT", "IGRT", "RapidArc / VMAT", "Precision Planning"],
    multidisciplinaryNote:
      "Close collaboration with GI surgical oncologists and medical oncologists ensures coordinated sequencing.",
    whatToExpect: [
      "Bowel- and bladder-sparing IMRT/VMAT planning",
      "Dietary and hydration guidance tailored to GI comfort",
      "Weekly clinical monitoring throughout treatment",
    ],
    faqs: [
      { q: "Is radiation used for all GI cancers?", a: "No. For example, colon cancer is primarily managed with surgery and chemotherapy, whereas rectal, anal, and oesophageal cancers frequently benefit from precision radiation." },
    ],
    seoTitle: "GI Cancer Radiation Therapy Hyderabad | Dr. Siva Kumar G",
    seoDescription: "Precision IMRT and IGRT for oesophageal, rectal, and GI cancers in Hyderabad by Dr. Siva Kumar G.",
  },
  {
    slug: "liver-cancer",
    name: "Liver Cancer",
    heroImage: "/images/banners/03-advanced-radiation-technology.webp",
    summary:
      "Motion-tracked SBRT and CyberKnife protocols delivering focused ablative doses while preserving healthy liver reserve.",
    overview:
      "Primary liver cancer (hepatocellular carcinoma) and select liver metastases require careful evaluation of underlying liver function alongside surgical, interventional radiology, and systemic options.",
    roleOfRadiation:
      "When surgery or ablation is not feasible, respiratory-gated SBRT or CyberKnife can deliver focused radiation in 3–5 sessions while strictly protecting uninvolved liver parenchyma.",
    commonTechniques: ["SBRT", "CyberKnife", "Respiratory Gating", "IGRT"],
    multidisciplinaryNote:
      "Liver function tests and multiphase MRI/CT imaging guide safe dose thresholds for every patient.",
    whatToExpect: [
      "4D motion management and breath-hold or gating evaluation",
      "Concise 3–5 outpatient sessions for eligible patients",
      "Periodic lab and imaging follow-up",
    ],
    faqs: [
      { q: "Can radiation be given safely if I have underlying cirrhosis?", a: "Suitability depends closely on liver reserve (Child-Pugh score) and tumour size; each case is assessed individually." },
    ],
    seoTitle: "Liver Cancer SBRT & CyberKnife Hyderabad | Dr. Siva Kumar G",
    seoDescription: "Precision SBRT and motion-managed radiation therapy for liver cancer in Hyderabad by Dr. Siva Kumar G.",
  },
  {
    slug: "pancreatic-cancer",
    name: "Pancreatic Cancer",
    heroImage: "/images/banners/03-advanced-radiation-technology.webp",
    summary:
      "Highly conformal IMRT/IGRT and select SBRT carefully protecting adjacent stomach and duodenum.",
    overview:
      "Pancreatic cancer requires coordinated multidisciplinary planning involving GI surgical oncology, medical oncology, and radiation oncology.",
    roleOfRadiation:
      "Radiation therapy may be considered in borderline-resectable or locally advanced disease to improve local control or relieve pain, using strict organ-sparing planning around the bowel and stomach.",
    commonTechniques: ["IMRT", "IGRT", "SBRT", "Respiratory Gating"],
    multidisciplinaryNote:
      "Treatment is always sequenced carefully with systemic therapy and surgical reassessment.",
    whatToExpect: [
      "Motion-managed simulation and contrast-enhanced target mapping",
      "Dedicated nutritional and supportive symptom management",
    ],
    faqs: [
      { q: "When is radiation considered in pancreatic cancer?", a: "It is evaluated selectively for locally advanced, borderline-resectable, or symptomatic cases within a multidisciplinary plan." },
    ],
    seoTitle: "Pancreatic Cancer Radiation Therapy Hyderabad | Dr. Siva Kumar G",
    seoDescription: "Precision IMRT, IGRT, and SBRT for pancreatic cancer in Hyderabad by Dr. Siva Kumar G.",
  },
  {
    slug: "lymphoma",
    name: "Lymphoma",
    heroImage: "/images/banners/05-cancer-treatment.webp",
    summary:
      "Low-dose, Involved-Site Radiation Therapy (ISRT) tailored to PET-CT response with cardiac and organ sparing.",
    overview:
      "Lymphomas (Hodgkin and Non-Hodgkin) are primarily treated with systemic therapies, with precision radiation playing a targeted consolidation or curative role in specific subtypes and stages.",
    roleOfRadiation:
      "Modern Involved-Site Radiation Therapy (ISRT) uses lower doses and smaller, PET-CT-guided volumes—paired with DIBH for chest involvement—to maximize cure while minimizing long-term risk.",
    commonTechniques: ["IMRT", "IGRT", "Breath-Hold (DIBH)", "Precision Planning"],
    multidisciplinaryNote:
      "Planned closely with hemato-oncologists using pre- and post-chemotherapy PET-CT fusion.",
    whatToExpect: [
      "PET-CT guided target delineation",
      "Shorter, gentler low-dose courses compared to solid tumours",
      "Long-term survivorship follow-up guidance",
    ],
    faqs: [
      { q: "Why are radiation fields smaller for lymphoma today?", a: "Modern PET-CT imaging and Involved-Site Radiation Therapy allow precise targeting of only originally involved regions." },
    ],
    seoTitle: "Lymphoma Radiation Therapy (ISRT) Hyderabad | Dr. Siva Kumar G",
    seoDescription: "PET-CT guided Involved-Site Radiation Therapy (ISRT) for lymphoma in Hyderabad by Dr. Siva Kumar G.",
  },
];

export const BLOGS_SEED: BlogSeed[] = [
  {
    slug: "understanding-imrt-vs-igrt-patient-guide",
    title: "IMRT vs IGRT: How Precision Radiation Protects Healthy Organs",
    category: "Radiation Technology",
    tags: ["IMRT", "IGRT", "Patient Education", "Precision Oncology"],
    excerpt:
      "A clear, reassuring explanation of how Intensity Modulated and Image Guided Radiation Therapy work together to target tumours safely.",
    content: `## Why Precision Matters in Modern Radiation Oncology

When patients hear the words "radiation therapy," their first concern is almost always the same: *Will it harm my healthy organs?* Over the past two decades, advances in imaging and computer-guided beam shaping have transformed radiation oncology into an extraordinarily precise medical discipline.

### What IMRT Does: Sculpting the Dose
Intensity Modulated Radiation Therapy (IMRT) uses computer-controlled tungsten leaves inside the linear accelerator to shape radiation into hundreds of micro-beamlets. Rather than treating a square block of tissue, IMRT wraps the therapeutic dose tightly around the 3D contour of the tumour—creating a sharp drop-off right next to sensitive organs like the spinal cord, salivary glands, or bladder.

### What IGRT Does: Verifying Position Every Day
Even the most sculpted plan requires exact alignment. Image Guided Radiation Therapy (IGRT) takes a quick, low-dose onboard scan immediately before each session to verify the internal position of the tumour. If breathing or digestion has shifted an organ by even two millimeters, the treatment couch adjusts automatically before the beam turns on.

### Working Together for Safer Care
In modern practice, IMRT and IGRT are rarely either/or choices—they work hand in hand. Your radiation oncologist determines the exact combination based on your tumour type, location, and overall treatment goals.`,
    featuredImage: "/images/banners/02-radiation-oncology.webp",
    status: "PUBLISHED",
    publishedAt: "2026-11-12T09:00:00Z",
    seoTitle: "IMRT vs IGRT Explained for Patients | Dr. Siva Kumar G",
    seoDescription: "Understand the difference between IMRT and IGRT and how they work together to protect healthy organs during cancer treatment.",
  },
  {
    slug: "preparing-for-your-first-radiation-oncology-consultation",
    title: "What to Bring & Expect at Your First Radiation Oncology Consultation",
    category: "Patient Guide",
    tags: ["First Consultation", "Treatment Planning", "Supportive Care"],
    excerpt:
      "A practical checklist of medical reports, questions to ask, and step-by-step insight into how a personalized radiation plan is created.",
    content: `## Walking Into Your First Consultation with Clarity

A cancer diagnosis brings many new terms and decisions. Knowing what to bring to your first radiation oncology consultation helps your doctor give you clear, comprehensive guidance from day one.

### Essential Records to Carry
- **Biopsy & Histopathology Reports** (including immunohistochemistry or molecular markers)
- **Diagnostic Imaging** (CT, MRI, or PET-CT reports and CDs/DICOM links)
- **Surgical & Discharge Summaries** (if you have already undergone surgery)
- **Chemotherapy Records** and a list of current daily medications

### What Happens During the Visit
Dr. Siva Kumar G reviews your complete clinical picture, discusses whether radiation therapy is indicated for your stage and cancer type, explains the expected number of sessions and potential localized side effects, and answers every question from you and your family.

### Remember: Treatment Does Not Start the Same Day
After you decide to proceed, a dedicated CT simulation and several days of meticulous 3D planning and medical physics quality assurance take place to ensure your treatment is completely customized and safe.`,
    featuredImage: "/images/banners/04-patient-care.webp",
    status: "PUBLISHED",
    publishedAt: "2026-11-24T09:00:00Z",
    seoTitle: "First Radiation Oncology Consultation Checklist | Dr. Siva Kumar G",
    seoDescription: "Prepare for your radiation oncology consultation with this practical checklist of reports, questions, and next steps.",
  },
  {
    slug: "deep-inspiration-breath-hold-protecting-heart-breast-cancer",
    title: "How Breath-Hold (DIBH) Protects the Heart During Left-Sided Breast Radiation",
    category: "Breast Cancer Care",
    tags: ["DIBH", "Breast Cancer", "Cardiac Sparing", "Motion Management"],
    excerpt:
      "Learn how a simple 15-second comfortable breath-hold uses natural anatomy to move the heart safely away from the radiation beam.",
    content: `## Protecting Long-Term Heart Health

For patients undergoing radiation therapy for left-sided breast cancer, protecting the heart and coronary arteries is a top priority. Deep Inspiration Breath-Hold (DIBH) is a remarkably simple, non-invasive technique that achieves this naturally.

### How the Anatomy Shifts
When you take a gentle deep breath and hold it, your lungs expand and naturally push the heart downward and away from the left chest wall. Optical surface sensors track your chest position in real time; the linear accelerator delivers radiation only while your breath-hold is within the verified safe zone.

### Comfortable & Patient-Controlled
Each hold lasts only 15 to 20 seconds, and the radiation beam pauses instantaneously if you exhale. Most patients find DIBH easy to learn during simulation and reassuring to know their heart is actively protected at every session.`,
    featuredImage: "/images/banners/03-advanced-radiation-technology.webp",
    status: "PUBLISHED",
    publishedAt: "2026-12-03T09:00:00Z",
    seoTitle: "DIBH Breath-Hold Radiation for Left-Sided Breast Cancer | Dr. Siva Kumar G",
    seoDescription: "How Deep Inspiration Breath-Hold (DIBH) reduces heart radiation exposure during left-sided breast cancer therapy.",
  },
  {
    slug: "stereotactic-radiosurgery-srs-sbrt-explained",
    title: "SRS, SRT & SBRT: Understanding High-Precision Stereotactic Radiation",
    category: "Radiation Technology",
    tags: ["SRS", "SRT", "SBRT", "CyberKnife"],
    excerpt:
      "When can focused stereotactic radiation replace weeks of daily sessions? A balanced medical overview of eligibility, benefits, and safety.",
    content: `## Sub-Millimeter Accuracy in Fewer Sessions

Stereotactic radiation techniques—**SRS** (brain, single session), **SRT** (brain, 3–5 sessions), and **SBRT** (body sites such as lung, liver, spine, or prostate)—deliver highly concentrated radiation with millimeter accuracy.

### Who Is a Candidate?
Stereotactic therapy is not suited for every tumour. It is evaluated carefully for well-defined, localized lesions where steep dose gradients can safely spare adjacent critical structures. For larger or more diffuse regions, conventional fractionated IMRT or VMAT remains the safer, more effective choice.

### Multidisciplinary Evaluation Comes First
Selecting the right technology is never about choosing the newest machine—it is about matching the right evidence-based technique to your exact diagnosis.`,
    featuredImage: "/images/banners/05-cancer-treatment.webp",
    status: "PUBLISHED",
    publishedAt: "2026-12-14T09:00:00Z",
    seoTitle: "SRS, SRT & SBRT Explained | Dr. Siva Kumar G",
    seoDescription: "Balanced patient guide to Stereotactic Radiosurgery (SRS), SRT, and SBRT by Dr. Siva Kumar G in Hyderabad.",
  },
];

export const FAQS_SEED: { category: string; question: string; answer: string }[] = [
  {
    category: "General",
    question: "Is radiation therapy painful?",
    answer: "No. External beam radiation therapy is completely painless—you will neither see nor feel the radiation beams during your session, similar to having a routine X-ray or CT scan.",
  },
  {
    category: "General",
    question: "Will I be radioactive after external beam radiation sessions?",
    answer: "No. External beam radiation passes through the body and leaves no radioactivity behind. You can safely spend time with family, children, and pregnant relatives immediately afterward.",
  },
  {
    category: "General",
    question: "How long does each daily radiation treatment take?",
    answer: "Most outpatient sessions take 10 to 20 minutes from entering the room to leaving, with actual beam delivery often lasting only 2 to 5 minutes.",
  },
  {
    category: "Planning",
    question: "Why is there a gap between CT simulation and my first treatment?",
    answer: "Between simulation and day one, Dr. Siva Kumar G and the medical physics team carefully fuse diagnostic scans, contour the tumour and healthy organs, optimize beam angles, and perform independent safety checks on your custom plan.",
  },
  {
    category: "Planning",
    question: "Does every cancer patient require radiation therapy?",
    answer: "No. Cancer care is individualized through multidisciplinary tumour board review. Depending on cancer type, stage, and pathology, radiation may be recommended alone, alongside chemotherapy/surgery, or not required at all.",
  },
  {
    category: "Appointments",
    question: "How can I book a consultation or second opinion with Dr. Siva Kumar G?",
    answer: "You can book directly through the online Appointment form on this website, call +91 99892 59491, or message via WhatsApp. Please bring all biopsy reports and imaging scans to your visit.",
  },
  {
    category: "Side Effects",
    question: "What side effects should I expect during radiation therapy?",
    answer: "Side effects are localized to the area being treated and vary by site and dose. Mild fatigue or localized skin sensitivity is common; your care team reviews you weekly to manage symptoms proactively.",
  },
  {
    category: "Technology",
    question: "How do you decide between IMRT, VMAT, SBRT, CyberKnife, or ICRT?",
    answer: "Technology selection is guided strictly by tumour anatomy, motion, stage, and international clinical guidelines—always prioritizing maximum tumour control with the safest organ-sparing profile.",
  },
];
