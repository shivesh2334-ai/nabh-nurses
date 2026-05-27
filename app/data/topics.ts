export type Category =
  | 'Patient Safety'
  | 'Infection Control'
  | 'Emergency & Fire'
  | 'Medication Safety'
  | 'Clinical Skills'
  | 'Documentation'
  | 'Waste Management'
  | 'Quality & Ethics';

export interface Resource {
  title: string;
  url: string;
  type: 'video' | 'reading';
  source: string;
}

export interface Topic {
  id: string;
  title: string;
  category: Category;
  nabh_standard: string;
  icon: string;
  keyPoints: string[];
  resources: Resource[];
  priority: 'Critical' | 'High' | 'Moderate';
}

export const topics: Topic[] = [
  {
    id: 'hand-hygiene',
    title: 'Hand Hygiene — WHO 5 Moments',
    category: 'Infection Control',
    nabh_standard: 'NABH HIC.1',
    icon: '🧼',
    priority: 'Critical',
    keyPoints: [
      'WHO 5 moments: before patient contact, before aseptic task, after body fluid exposure, after patient contact, after touching patient surroundings',
      'Handwash (water + soap) minimum 40–60 seconds; Hand-rub (ABHR) minimum 20–30 seconds',
      'Use ABHR for most clinical situations; soap & water mandatory when hands are visibly soiled or after C. difficile',
      'Correct technique: palm-to-palm, interdigital, backs of hands, thumbs, fingertips, wrists',
      'Remove rings, watches & wrist jewellery before clinical contact',
      'Nail length ≤ 2 mm; no artificial nails or nail polish in clinical areas',
      'Hand hygiene compliance audits conducted monthly; target ≥ 85%',
      'Skin care protocol: moisturiser use reduces dermatitis and improves compliance',
    ],
    resources: [
      {
        title: 'WHO My 5 Moments for Hand Hygiene — Official Poster & Guidelines',
        url: 'https://www.who.int/docs/default-source/infection-prevention-and-control/hand-hygiene/tools/my-5-moments-for-hand-hygiene-poster.pdf',
        type: 'reading',
        source: 'WHO',
      },
      {
        title: 'Hand Hygiene — WHO 5 Moments Official Training Video',
        url: 'https://www.youtube.com/watch?v=3PmVJQUCm4E',
        type: 'video',
        source: 'WHO YouTube',
      },
    ],
  },
  {
    id: 'bls-cpr',
    title: 'Basic Life Support (BLS) & CPR',
    category: 'Emergency & Fire',
    nabh_standard: 'NABH COP.3',
    icon: '❤️',
    priority: 'Critical',
    keyPoints: [
      'Chain of Survival: Early recognition → Call for help → Early CPR → Early defibrillation → Post-resuscitation care',
      'Adult CPR ratio: 30 compressions : 2 breaths; depth 5–6 cm; rate 100–120/min',
      'Compression-only CPR acceptable if rescuer untrained in ventilation',
      'AED: attach as soon as available; analyse and shock with minimal interruption to compressions',
      'Paediatric (1–8 yrs): 30:2 single rescuer, 15:2 two-rescuer; infant: 2-finger technique',
      'Check pulse for ≤ 10 seconds; if unsure — begin CPR immediately',
      'ROSC signs: palpable pulse, spontaneous breathing, eye opening',
      'All nurses must complete BLS certification every 2 years (AHA/NMC requirement)',
    ],
    resources: [
      {
        title: 'AHA BLS 2020 Guidelines — Official Summary',
        url: 'https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines',
        type: 'reading',
        source: 'American Heart Association',
      },
      {
        title: 'BLS CPR Adult — AHA 2020 Guidelines Official Video',
        url: 'https://www.youtube.com/watch?v=cosVBV96E2g',
        type: 'video',
        source: 'AHA YouTube',
      },
    ],
  },
  {
    id: 'fire-safety',
    title: 'Fire Safety & RACE/PASS Protocol',
    category: 'Emergency & Fire',
    nabh_standard: 'NABH FMS.5',
    icon: '🔥',
    priority: 'Critical',
    keyPoints: [
      'RACE: Rescue → Alarm → Contain → Extinguish/Evacuate',
      'PASS: Pull pin → Aim at base → Squeeze handle → Sweep side to side',
      'Know all fire exits, evacuation routes, and assembly point for your ward',
      'Horizontal evacuation first (same floor); vertical evacuation only if horizontal unsafe',
      'Never use lifts during fire evacuation',
      'Classes of fire: A (ordinary combustibles), B (flammable liquids), C (electrical), D (metals), K (cooking oils)',
      'Medical oxygen cylinders: store upright, secured with chain; keep away from heat sources',
      'Fire drills conducted every 6 months; all staff must participate',
      'Code Red = Fire emergency; announce overhead and call hospital emergency number',
    ],
    resources: [
      {
        title: 'NABH Fire & Safety Management Standards — 5th Edition',
        url: 'https://www.nabh.co/images/Standards/NABH-5th-Edition-Standards.pdf',
        type: 'reading',
        source: 'NABH India',
      },
      {
        title: 'RACE and PASS — Hospital Fire Safety Training Video',
        url: 'https://www.youtube.com/watch?v=OBnK6jEzc98',
        type: 'video',
        source: 'Hospital Safety Training',
      },
    ],
  },
  {
    id: 'medication-safety',
    title: 'Medication Safety & High-Alert Drugs',
    category: 'Medication Safety',
    nabh_standard: 'NABH MOM.1–6',
    icon: '💊',
    priority: 'Critical',
    keyPoints: [
      '5 Rights: Right Patient, Right Drug, Right Dose, Right Route, Right Time',
      'Extended 10 Rights include: Right Documentation, Right Reason, Right Response, Right to Refuse, Right Education',
      'LASA drugs: use TALL-MAN lettering; store separately with warning labels',
      'High-alert medications (HAMs): concentrated electrolytes, insulin, heparin, opioids, chemotherapy — double-check mandatory',
      'Concentrated KCl must NEVER be stored on wards; available only via pharmacy dispensing',
      'Independent double-check required for insulin, heparin, and all HAMs',
      'Medication reconciliation mandatory at admission, transfer, and discharge',
      'Report all medication errors and near-misses through incident reporting (no blame culture)',
      'Verbal/telephone orders must be read back; prohibited for chemotherapy',
    ],
    resources: [
      {
        title: 'ISMP High-Alert Medications in Acute Care — Official List',
        url: 'https://www.ismp.org/recommendations/high-alert-medications-acute-list',
        type: 'reading',
        source: 'ISMP',
      },
      {
        title: '10 Rights of Medication Administration — Nursing Tutorial',
        url: 'https://www.youtube.com/watch?v=GEd7RxzE7-A',
        type: 'video',
        source: 'RegisteredNurseRN',
      },
    ],
  },
  {
    id: 'infection-prevention',
    title: 'Standard & Transmission-Based Precautions',
    category: 'Infection Control',
    nabh_standard: 'NABH HIC.2–5',
    icon: '🦠',
    priority: 'Critical',
    keyPoints: [
      'Standard precautions apply to ALL patients: hand hygiene + PPE based on anticipated exposure',
      'PPE: don inner-to-outer; doff outer-to-inner (gloves last to remove)',
      'Airborne precautions (TB, measles, COVID-19): N95 respirator, negative pressure room, door closed',
      'Droplet precautions (influenza, pertussis): surgical mask within 1 metre, single room or cohorting',
      'Contact precautions (MRSA, VRE, C. diff): gown + gloves, dedicated equipment',
      'Sharps safety: never recap by two-hand technique; dispose in puncture-resistant container at 3/4 full',
      'Needle-stick injury: wash wound 5 min → report to occupational health → PEP within 72 hr if indicated',
      'Bundle approach for CLABSI, CAUTI, VAP prevention',
    ],
    resources: [
      {
        title: 'CDC Isolation Precautions Guidelines — Healthcare Settings',
        url: 'https://www.cdc.gov/infectioncontrol/guidelines/isolation/index.html',
        type: 'reading',
        source: 'CDC',
      },
      {
        title: 'PPE Donning & Doffing — WHO Official Training Video',
        url: 'https://www.youtube.com/watch?v=IKnHfCeHAGQ',
        type: 'video',
        source: 'WHO YouTube',
      },
    ],
  },
  {
    id: 'patient-identification',
    title: 'Patient Identification & Safety Goals',
    category: 'Patient Safety',
    nabh_standard: 'NABH IPSG.1',
    icon: '🪪',
    priority: 'Critical',
    keyPoints: [
      'Use minimum TWO identifiers: Full Name + Date of Birth (NOT room or bed number)',
      'ID wristband must be checked before every procedure, medication, blood product, and investigation',
      'Colour-coded wristbands: White = ID; Red = allergy; Yellow = fall risk; Purple = DNR',
      'Verbal confirmation alone insufficient; always cross-check with wristband and clinical record',
      'Label specimens at point of collection in front of patient; never pre-label tubes',
      'Pre-procedure time-out: confirm patient ID, procedure, site, allergies',
      'High-risk situations (unconscious, paediatric, confused): verify with family and medical record',
      'Misidentification incidents must be reported as sentinel events',
    ],
    resources: [
      {
        title: 'JCI IPSG Patient Identification Standard — Official Overview',
        url: 'https://www.jointcommission.org/resources/patient-safety-topics/national-patient-safety-goals/',
        type: 'reading',
        source: 'The Joint Commission',
      },
      {
        title: 'Patient Identification — Why It Matters in Healthcare',
        url: 'https://www.youtube.com/watch?v=2dHXLKlJgLs',
        type: 'video',
        source: 'Joint Commission YouTube',
      },
    ],
  },
  {
    id: 'fall-prevention',
    title: 'Fall Prevention & Morse Fall Scale',
    category: 'Patient Safety',
    nabh_standard: 'NABH IPSG.6',
    icon: '🚨',
    priority: 'High',
    keyPoints: [
      'Assess fall risk on admission using Morse Fall Scale (MFS); reassess every shift and after any fall',
      'MFS domains: History of falls (25), Secondary diagnosis (15), Ambulatory aid (0–30), IV line (20), Gait (0–30), Mental status (0–15) — Score ≥ 45 = high risk',
      'High-risk interventions: yellow wristband, bed lowest, side rails up, non-slip footwear, call bell in reach',
      'Environmental safety: clear path to bathroom, adequate lighting, remove clutter',
      'Hourly rounding reduces falls by up to 50%',
      'Fall-risk drugs: sedatives, antihypertensives, diuretics, opioids — review and minimise',
      'Post-fall protocol: assess injury → notify physician → incident report → RCA for recurrent falls',
      'Document all assessments, interventions, and patient/family education',
    ],
    resources: [
      {
        title: 'Morse Fall Scale Implementation Guide — AHRQ',
        url: 'https://www.ahrq.gov/patient-safety/settings/hospital/fall-prevention/toolkit/morse-fall-scale.html',
        type: 'reading',
        source: 'AHRQ',
      },
      {
        title: 'Fall Prevention in Hospitals — Nursing Interventions',
        url: 'https://www.youtube.com/watch?v=tPJFxnf_q5A',
        type: 'video',
        source: 'Nursing Education',
      },
    ],
  },
  {
    id: 'pressure-injury',
    title: 'Pressure Injury Prevention (Braden Scale)',
    category: 'Clinical Skills',
    nabh_standard: 'NABH COP.8',
    icon: '🩹',
    priority: 'High',
    keyPoints: [
      'Braden Scale: Sensory Perception, Moisture, Activity, Mobility, Nutrition, Friction & Shear — Score ≤18 = at risk',
      'NPUAP/EPUAP staging: Stage 1 (non-blanchable erythema) → Stage 2 → Stage 3 → Stage 4 → Unstageable → Deep Tissue',
      'Reposition bed-bound patients every 2 hours; use 30° tilt lateral positioning',
      'Pressure-redistribution mattresses for high-risk patients',
      'Heel offloading: foam wedge or heel-protection boots; heels must float free',
      'Skin assessment head-to-toe on admission and every shift; document with diagram/photo',
      'Nutrition: protein target 1.2–1.5 g/kg/day; supplement Vitamin C & Zinc if deficient',
      'Barrier cream for moisture-associated skin damage (MASD)',
    ],
    resources: [
      {
        title: 'NPIAP/EPUAP Pressure Injury Prevention & Treatment Guidelines 2019',
        url: 'https://npiap.com/page/2019Guidelines',
        type: 'reading',
        source: 'NPIAP',
      },
      {
        title: 'Pressure Ulcer Prevention — Braden Scale & Nursing Interventions',
        url: 'https://www.youtube.com/watch?v=WfhGdl0NqS4',
        type: 'video',
        source: 'RegisteredNurseRN',
      },
    ],
  },
  {
    id: 'biomedical-waste',
    title: 'Biomedical Waste Management (BMW 2016)',
    category: 'Waste Management',
    nabh_standard: 'NABH FMS.9',
    icon: '🗑️',
    priority: 'High',
    keyPoints: [
      'BMW Management Rules 2016 (MoEFCC) — legally mandatory for all healthcare facilities in India',
      'Yellow bag: anatomical/pathological waste, soiled dressings, expired medicines — incineration',
      'Red bag: contaminated recyclable plastics (IV sets, syringes without needle) — autoclave then recycle',
      'White puncture-proof container: sharps, needles, blades — shredding and burial',
      'Blue container: glassware, metallic implants — disinfection then recycling',
      'Black bag: general non-hazardous waste — municipal solid waste disposal',
      'Bins must not exceed 3/4 capacity; daily collection from wards mandatory',
      'Cytotoxic waste: separate yellow container labelled "Cytotoxic" — incineration only',
      'BMW log maintained and submitted to SPCB annually',
    ],
    resources: [
      {
        title: 'Bio-Medical Waste Management Rules 2016 — CPCB India Official',
        url: 'https://cpcb.nic.in/Bio-MedicalWaste.php',
        type: 'reading',
        source: 'CPCB India',
      },
      {
        title: 'Biomedical Waste Rules 2016 — Colour Coding & Segregation Guide',
        url: 'https://www.youtube.com/watch?v=wnF0Hm9RcbQ',
        type: 'video',
        source: 'Medical Education',
      },
    ],
  },
  {
    id: 'documentation',
    title: 'Nursing Documentation & Care Planning',
    category: 'Documentation',
    nabh_standard: 'NABH MOM.2 / COP.4',
    icon: '📋',
    priority: 'High',
    keyPoints: [
      'Documentation must be: accurate, complete, current, legible, timely, objective (DACCLT)',
      'Use approved abbreviations only; avoid "U" for units, "IU" for international units',
      'Never erase or use correction fluid; draw single line through error, initial, date, correct entry',
      'ADPIE nursing process: Assessment → Diagnosis → Planning → Implementation → Evaluation',
      'Fluid balance: all input & output recorded every hour in ICU; every 4 hr on wards',
      'Vital signs: minimum 4-hourly; immediately before and after procedures',
      'Nursing notes: objective, factual, include patient response and education given',
      'EHR/HIS: never share login credentials; each entry auto-timestamped',
    ],
    resources: [
      {
        title: 'Nursing Documentation Best Practices — American Nurses Association',
        url: 'https://www.nursingworld.org/practice-policy/scope-of-practice/',
        type: 'reading',
        source: 'ANA',
      },
      {
        title: 'Nursing Documentation — ADPIE Care Plan Tutorial',
        url: 'https://www.youtube.com/watch?v=jAXAGLHcTJM',
        type: 'video',
        source: 'NurseKillam YouTube',
      },
    ],
  },
  {
    id: 'blood-transfusion',
    title: 'Blood Transfusion Safety',
    category: 'Medication Safety',
    nabh_standard: 'NABH TRM.1–5',
    icon: '🩸',
    priority: 'Critical',
    keyPoints: [
      'Two-nurse double-check at bedside: patient name, UHID, blood group, donation number, expiry',
      'Blood must be collected from blood bank within 30 minutes of transfusion start',
      'Pre-transfusion vitals: HR, BP, Temp, SpO2 — repeat at 15 min and end of unit',
      'Transfusion reactions: Febrile non-haemolytic (most common), Acute haemolytic (most dangerous), TRALI, TACO',
      'On suspected reaction: STOP transfusion → keep IV access → notify physician → send bag + fresh sample to blood bank',
      'Packed Red Cells: ABO/Rh compatible; transfuse within 4 hours of opening',
      'FFP: ABO compatible; give within 30 min of thawing',
      'Platelets: ABO preferred; transfuse immediately; do not refrigerate',
    ],
    resources: [
      {
        title: 'WHO Clinical Transfusion Practice — Safe Blood Transfusion Manual',
        url: 'https://www.who.int/publications/i/item/9789241547543',
        type: 'reading',
        source: 'WHO',
      },
      {
        title: 'Blood Transfusion Nursing — Procedure, Reactions & Management',
        url: 'https://www.youtube.com/watch?v=9lXqTnP_Vds',
        type: 'video',
        source: 'RegisteredNurseRN',
      },
    ],
  },
  {
    id: 'surgical-safety',
    title: 'Surgical Safety — WHO Checklist',
    category: 'Patient Safety',
    nabh_standard: 'NABH COP.9 / IPSG.4',
    icon: '✂️',
    priority: 'Critical',
    keyPoints: [
      'WHO Surgical Safety Checklist: Sign In (before anaesthesia) → Time Out (before incision) → Sign Out (before leaving OT)',
      'Sign In: patient identity, consent signed, site marked, anaesthesia check, pulse oximeter functioning',
      'Time Out: ALL team pause — patient ID, procedure, site, antibiotic prophylaxis confirmed, imaging displayed',
      'Sign Out: procedure name confirmed, instrument/needle/sponge count correct, specimen labelled',
      'Site marking: surgeon marks with indelible marker; involves awake patient',
      'Antibiotic prophylaxis: administer within 60 min before incision (120 min for vancomycin)',
      'DVT prophylaxis: TED stockings and/or pharmacological per protocol',
      'Hypothermia prevention: warm IV fluids, forced-air warming, temperature monitoring',
    ],
    resources: [
      {
        title: 'WHO Surgical Safety Checklist — Implementation Manual',
        url: 'https://www.who.int/publications/i/item/9789241598590',
        type: 'reading',
        source: 'WHO',
      },
      {
        title: 'WHO Surgical Safety Checklist — Official Training Video',
        url: 'https://www.youtube.com/watch?v=OzGFMFPzZxg',
        type: 'video',
        source: 'WHO YouTube',
      },
    ],
  },
  {
    id: 'pain-management',
    title: 'Pain Assessment & Management',
    category: 'Clinical Skills',
    nabh_standard: 'NABH COP.6',
    icon: '😣',
    priority: 'High',
    keyPoints: [
      'Pain is the 5th vital sign — assess and document with every set of vitals',
      'NRS 0–10: for adults who can communicate; 0 = no pain, 10 = worst imaginable',
      'FLACC scale (Face, Legs, Activity, Cry, Consolability): for children < 3 yrs and non-verbal patients',
      'Wong-Baker FACES: for children 3–8 years',
      'CPOT (Critical-Care Pain Observation Tool): for intubated/sedated ICU patients',
      'WHO analgesic ladder: Step 1 (paracetamol/NSAIDs) → Step 2 (tramadol) → Step 3 (morphine)',
      'Reassess pain 30–60 min after oral analgesia; 15–30 min after IV/IM',
      'Non-pharmacological: positioning, ice/heat, distraction, relaxation, TENS',
    ],
    resources: [
      {
        title: 'IASP Pain Assessment Tools — Clinical Guidelines',
        url: 'https://www.iasp-pain.org/resources/pain-assessment-tools/',
        type: 'reading',
        source: 'IASP',
      },
      {
        title: 'Pain Assessment Scales — NRS, FLACC, FACES Nursing Tutorial',
        url: 'https://www.youtube.com/watch?v=gkAlCleek3o',
        type: 'video',
        source: 'RegisteredNurseRN',
      },
    ],
  },
  {
    id: 'patient-rights',
    title: 'Patient Rights & Informed Consent',
    category: 'Quality & Ethics',
    nabh_standard: 'NABH PRE.1–9',
    icon: '⚖️',
    priority: 'Moderate',
    keyPoints: [
      'NABH mandates Patient Rights display in local language + English in all clinical areas',
      'Core rights: information, respectful care, confidentiality, second opinion, refuse treatment',
      'Informed consent: information in understandable language; voluntary; documented',
      'Consent required for: surgery, invasive procedures, blood transfusion, anaesthesia, HIV testing, clinical trials',
      'Unconscious/incapacitated patients: consent from next of kin; emergency may proceed if life-threatening',
      'Right to privacy: curtains during examination; minimum necessary staff during procedures',
      'Grievance redressal: patients informed of complaint mechanism; resolve within 7 days',
      'End-of-life: advance directive/DNR wishes must be respected and documented',
    ],
    resources: [
      {
        title: 'NABH Patient Rights & Education Standards — 5th Edition',
        url: 'https://www.nabh.co/images/Standards/NABH-5th-Edition-Standards.pdf',
        type: 'reading',
        source: 'NABH India',
      },
      {
        title: 'Patient Rights in Indian Hospitals — Overview & Implementation',
        url: 'https://www.youtube.com/watch?v=kCMp6ZWQgPA',
        type: 'video',
        source: 'Healthcare Quality',
      },
    ],
  },
  {
    id: 'sepsis-management',
    title: 'Sepsis Recognition & Hour-1 Bundle',
    category: 'Clinical Skills',
    nabh_standard: 'NABH COP.7',
    icon: '🌡️',
    priority: 'Critical',
    keyPoints: [
      'Sepsis = life-threatening organ dysfunction from dysregulated host response to infection',
      'qSOFA bedside screen: altered mentation (GCS <15) + RR ≥22/min + SBP ≤100 mmHg — 2/3 = high risk',
      'Sepsis-3: suspected infection + SOFA score increase ≥2',
      'Septic shock: vasopressors to maintain MAP ≥65 + lactate >2 mmol/L despite fluid resuscitation',
      'Hour-1 bundle: measure lactate, 2 blood cultures, broad-spectrum antibiotics, 30 mL/kg crystalloid if hypotensive/lactate ≥4, vasopressors if MAP <65',
      'SBAR for escalation: Situation → Background → Assessment → Recommendation',
      'NEWS2 for continuous deterioration monitoring on general wards',
      'Reassess at 1 hr and 3 hrs; repeat lactate if initially elevated',
    ],
    resources: [
      {
        title: 'Surviving Sepsis Campaign International Guidelines 2021',
        url: 'https://www.survivingsepsis.org/guidelines/Pages/default.aspx',
        type: 'reading',
        source: 'Surviving Sepsis Campaign',
      },
      {
        title: 'Sepsis Recognition & Hour-1 Bundle — ICU Nursing Management',
        url: 'https://www.youtube.com/watch?v=8TBJzlN27bI',
        type: 'video',
        source: 'ICU Advantage',
      },
    ],
  },
  {
    id: 'incident-reporting',
    title: 'Incident Reporting & Quality Improvement',
    category: 'Quality & Ethics',
    nabh_standard: 'NABH QIS.3–4',
    icon: '📊',
    priority: 'High',
    keyPoints: [
      'Incident = any event that has or could have resulted in unintended harm to patient, visitor, or staff',
      'NABH mandates non-punitive, blame-free incident reporting (just culture)',
      'Categories: Sentinel event, Adverse event, Near-miss, No-harm event',
      'Sentinel events: report to NABH within 72 hours; conduct RCA within 45 days',
      'RCA (Root Cause Analysis): focuses on system failures using fishbone/Ishikawa diagram',
      'CAPA (Corrective & Preventive Action): documented and tracked to closure',
      'Key quality indicators: falls rate, pressure injury rate, medication error rate, HCAI rate',
      'PDCA cycle: Plan → Do → Check → Act — continuous quality improvement',
    ],
    resources: [
      {
        title: 'NABH Quality Improvement Standards — Accreditation Manual 5th Edition',
        url: 'https://www.nabh.co/nabh-standards.aspx',
        type: 'reading',
        source: 'NABH India',
      },
      {
        title: 'Incident Reporting — Root Cause Analysis & PDCA in Healthcare',
        url: 'https://www.youtube.com/watch?v=Nv5fJH2T2yg',
        type: 'video',
        source: 'Healthcare Quality',
      },
    ],
  },
];

export const categories: Category[] = [
  'Patient Safety',
  'Infection Control',
  'Emergency & Fire',
  'Medication Safety',
  'Clinical Skills',
  'Documentation',
  'Waste Management',
  'Quality & Ethics',
];

export const categoryColors: Record<Category, string> = {
  'Patient Safety': '#00c9a7',
  'Infection Control': '#7c3aed',
  'Emergency & Fire': '#ef4444',
  'Medication Safety': '#f59e0b',
  'Clinical Skills': '#3b82f6',
  'Documentation': '#10b981',
  'Waste Management': '#84cc16',
  'Quality & Ethics': '#f97316',
};

export const priorityColors = {
  Critical: '#ef4444',
  High: '#f59e0b',
  Moderate: '#10b981',
};
