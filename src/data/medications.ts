export interface Medication {
  id: number;
  name: string;
  genericName: string;
  category: string;
  symptoms: string[];
  disease: string;
  dosage: string;
  sideEffects: string[];
  precautions: string[];
  howToTake: string;
  purpose: string;
  description: string;
}

export const medications: Medication[] = [
  {
    id: 1,
    name: "Paracetamol (Tylenol)",
    genericName: "Acetaminophen",
    category: "Analgesic / Antipyretic",
    symptoms: ["Fever", "Headache", "Body Pain"],
    disease: "Common Fever & Pain",
    dosage: "500mg–1000mg every 4–6 hours (max 4g/day)",
    sideEffects: ["Nausea", "Liver damage (overdose)", "Allergic reactions"],
    precautions: ["Avoid alcohol", "Do not exceed recommended dose", "Consult doctor if liver disease"],
    howToTake: "Take orally with water, with or without food. Do not crush extended-release tablets.",
    purpose: "Relieves mild to moderate pain and reduces fever by acting on the brain's heat-regulating center.",
    description: "Paracetamol is one of the most commonly used over-the-counter medications worldwide for pain relief and fever reduction."
  },
  {
    id: 2,
    name: "Ibuprofen (Advil)",
    genericName: "Ibuprofen",
    category: "NSAID",
    symptoms: ["Headache", "Muscle Pain", "Joint Pain", "Inflammation"],
    disease: "Inflammatory Conditions & Pain",
    dosage: "200mg–400mg every 4–6 hours (max 1200mg/day OTC)",
    sideEffects: ["Stomach upset", "Heartburn", "Dizziness", "Kidney issues"],
    precautions: ["Take with food", "Avoid if allergic to aspirin", "Not for pregnant women in 3rd trimester"],
    howToTake: "Take orally with food or milk to reduce stomach irritation. Swallow whole with water.",
    purpose: "Reduces inflammation, pain, and fever by inhibiting prostaglandin synthesis.",
    description: "Ibuprofen is a nonsteroidal anti-inflammatory drug (NSAID) used for treating pain, fever, and inflammation."
  },
  {
    id: 3,
    name: "Amoxicillin",
    genericName: "Amoxicillin Trihydrate",
    category: "Antibiotic (Penicillin)",
    symptoms: ["Sore Throat", "Ear Pain", "Fever", "Cough"],
    disease: "Bacterial Infections (Throat, Ear, Respiratory)",
    dosage: "250mg–500mg every 8 hours for 7–14 days",
    sideEffects: ["Diarrhea", "Nausea", "Skin rash", "Allergic reactions"],
    precautions: ["Complete full course", "Inform doctor of penicillin allergy", "Store properly"],
    howToTake: "Take orally with or without food. Complete the entire prescribed course even if symptoms improve.",
    purpose: "Kills bacteria by inhibiting cell wall synthesis, treating various bacterial infections.",
    description: "Amoxicillin is a widely prescribed antibiotic effective against a broad range of bacterial infections."
  },
  {
    id: 4,
    name: "Cetirizine (Zyrtec)",
    genericName: "Cetirizine Hydrochloride",
    category: "Antihistamine",
    symptoms: ["Sneezing", "Runny Nose", "Itchy Eyes", "Skin Rash"],
    disease: "Allergic Rhinitis & Urticaria",
    dosage: "10mg once daily",
    sideEffects: ["Drowsiness", "Dry mouth", "Fatigue", "Headache"],
    precautions: ["Avoid driving if drowsy", "Avoid alcohol", "Consult doctor if pregnant"],
    howToTake: "Take orally once daily, preferably in the evening. Can be taken with or without food.",
    purpose: "Blocks histamine receptors to relieve allergy symptoms like sneezing, itching, and runny nose.",
    description: "Cetirizine is a second-generation antihistamine used to relieve allergy symptoms with less sedation than older antihistamines."
  },
  {
    id: 5,
    name: "Omeprazole (Prilosec)",
    genericName: "Omeprazole",
    category: "Proton Pump Inhibitor",
    symptoms: ["Heartburn", "Acid Reflux", "Stomach Pain", "Nausea"],
    disease: "GERD & Peptic Ulcers",
    dosage: "20mg–40mg once daily before breakfast",
    sideEffects: ["Headache", "Abdominal pain", "Diarrhea", "Vitamin B12 deficiency (long-term)"],
    precautions: ["Take 30 min before meals", "Not for long-term use without doctor advice", "May interact with blood thinners"],
    howToTake: "Take 30 minutes before the first meal of the day. Swallow whole, do not crush or chew.",
    purpose: "Reduces stomach acid production by blocking the proton pump in stomach lining cells.",
    description: "Omeprazole is a proton pump inhibitor that dramatically decreases acid production in the stomach."
  },
  {
    id: 6,
    name: "Metformin (Glucophage)",
    genericName: "Metformin Hydrochloride",
    category: "Antidiabetic",
    symptoms: ["Frequent Urination", "Excessive Thirst", "Fatigue", "Blurred Vision"],
    disease: "Type 2 Diabetes Mellitus",
    dosage: "500mg–2000mg daily in divided doses",
    sideEffects: ["Nausea", "Diarrhea", "Stomach upset", "Lactic acidosis (rare)"],
    precautions: ["Monitor blood sugar", "Avoid excessive alcohol", "Inform doctor before surgery"],
    howToTake: "Take with meals to reduce stomach upset. Start with low dose and increase gradually.",
    purpose: "Lowers blood glucose by decreasing liver glucose production and improving insulin sensitivity.",
    description: "Metformin is the first-line medication for type 2 diabetes, helping control blood sugar levels."
  },
  {
    id: 7,
    name: "Amlodipine (Norvasc)",
    genericName: "Amlodipine Besylate",
    category: "Calcium Channel Blocker",
    symptoms: ["High Blood Pressure", "Chest Pain", "Dizziness", "Shortness of Breath"],
    disease: "Hypertension & Angina",
    dosage: "5mg–10mg once daily",
    sideEffects: ["Swelling in ankles", "Dizziness", "Flushing", "Fatigue"],
    precautions: ["Do not stop abruptly", "Monitor blood pressure regularly", "Avoid grapefruit"],
    howToTake: "Take once daily at the same time each day, with or without food.",
    purpose: "Relaxes blood vessels and improves blood flow by blocking calcium channels in heart and vessel walls.",
    description: "Amlodipine is used to treat high blood pressure and chest pain (angina) by relaxing blood vessels."
  },
  {
    id: 8,
    name: "Azithromycin (Zithromax)",
    genericName: "Azithromycin",
    category: "Macrolide Antibiotic",
    symptoms: ["Cough", "Fever", "Sore Throat", "Difficulty Breathing"],
    disease: "Respiratory Tract Infections",
    dosage: "500mg day 1, then 250mg days 2–5",
    sideEffects: ["Diarrhea", "Nausea", "Abdominal pain", "Hearing changes"],
    precautions: ["Complete full course", "Take on empty stomach or with food", "Report irregular heartbeat"],
    howToTake: "Take 1 hour before or 2 hours after meals. Complete the full 5-day course.",
    purpose: "Stops bacterial growth by interfering with protein synthesis in bacteria.",
    description: "Azithromycin is a broad-spectrum antibiotic commonly prescribed for respiratory and skin infections."
  },
  {
    id: 9,
    name: "Salbutamol (Ventolin)",
    genericName: "Albuterol Sulfate",
    category: "Bronchodilator",
    symptoms: ["Wheezing", "Shortness of Breath", "Chest Tightness", "Cough"],
    disease: "Asthma & COPD",
    dosage: "2 puffs every 4–6 hours as needed",
    sideEffects: ["Tremor", "Rapid heartbeat", "Headache", "Nervousness"],
    precautions: ["Do not exceed prescribed puffs", "Rinse mouth after use", "Carry inhaler always"],
    howToTake: "Shake inhaler, exhale fully, inhale deeply while pressing the canister, hold breath 10 seconds.",
    purpose: "Relaxes airway muscles to open breathing passages and relieve bronchospasm.",
    description: "Salbutamol is a quick-relief bronchodilator used to treat acute asthma symptoms and breathing difficulties."
  },
  {
    id: 10,
    name: "Loperamide (Imodium)",
    genericName: "Loperamide Hydrochloride",
    category: "Antidiarrheal",
    symptoms: ["Diarrhea", "Stomach Cramps", "Nausea"],
    disease: "Acute & Chronic Diarrhea",
    dosage: "4mg initially, then 2mg after each loose stool (max 16mg/day)",
    sideEffects: ["Constipation", "Dizziness", "Nausea", "Abdominal cramps"],
    precautions: ["Do not use if bloody diarrhea", "Stay hydrated", "Not for children under 2"],
    howToTake: "Take orally with water. Take first dose after the first loose stool, then after each subsequent loose stool.",
    purpose: "Slows intestinal movement to reduce frequency of bowel movements and make stool less watery.",
    description: "Loperamide is an effective antidiarrheal that works by slowing gut motility."
  },
  {
    id: 11,
    name: "Diclofenac (Voltaren)",
    genericName: "Diclofenac Sodium",
    category: "NSAID",
    symptoms: ["Joint Pain", "Back Pain", "Muscle Pain", "Inflammation"],
    disease: "Arthritis & Musculoskeletal Pain",
    dosage: "50mg 2–3 times daily or 75mg twice daily",
    sideEffects: ["Stomach ulcer", "Heartburn", "Dizziness", "Elevated liver enzymes"],
    precautions: ["Take with food", "Avoid in heart disease", "Monitor liver function"],
    howToTake: "Take with food or milk. Do not lie down for 10 minutes after taking. Swallow whole.",
    purpose: "Reduces substances in the body that cause pain and inflammation.",
    description: "Diclofenac is a potent NSAID used for treating inflammatory joint conditions and acute pain."
  },
  {
    id: 12,
    name: "Metoprolol (Lopressor)",
    genericName: "Metoprolol Tartrate",
    category: "Beta Blocker",
    symptoms: ["High Blood Pressure", "Chest Pain", "Rapid Heartbeat", "Anxiety"],
    disease: "Hypertension & Heart Conditions",
    dosage: "25mg–100mg twice daily",
    sideEffects: ["Fatigue", "Dizziness", "Cold hands/feet", "Depression"],
    precautions: ["Do not stop suddenly", "Monitor heart rate", "Avoid in asthma patients"],
    howToTake: "Take with or immediately after meals. Take at the same times each day.",
    purpose: "Slows heart rate and reduces blood pressure by blocking beta-adrenergic receptors.",
    description: "Metoprolol is a selective beta-blocker used to treat high blood pressure, angina, and heart failure."
  },
  {
    id: 13,
    name: "Fluconazole (Diflucan)",
    genericName: "Fluconazole",
    category: "Antifungal",
    symptoms: ["Skin Rash", "Itching", "White Patches", "Nail Discoloration"],
    disease: "Fungal Infections (Candidiasis, Ringworm)",
    dosage: "150mg single dose or 50–200mg daily for 7–14 days",
    sideEffects: ["Nausea", "Headache", "Abdominal pain", "Liver enzyme changes"],
    precautions: ["Inform doctor of liver disease", "May interact with other medications", "Complete full course"],
    howToTake: "Take orally with or without food. For vaginal candidiasis, a single 150mg dose is usually sufficient.",
    purpose: "Kills fungi by disrupting their cell membrane, treating various fungal infections.",
    description: "Fluconazole is a widely used antifungal medication effective against various types of fungal infections."
  },
  {
    id: 14,
    name: "Loratadine (Claritin)",
    genericName: "Loratadine",
    category: "Antihistamine",
    symptoms: ["Sneezing", "Runny Nose", "Itchy Eyes", "Watery Eyes"],
    disease: "Seasonal Allergies (Hay Fever)",
    dosage: "10mg once daily",
    sideEffects: ["Headache", "Drowsiness (rare)", "Dry mouth", "Fatigue"],
    precautions: ["Non-drowsy but may cause drowsiness in some", "Safe for most adults", "Consult doctor if pregnant"],
    howToTake: "Take once daily on an empty stomach or with food. Can be taken morning or evening.",
    purpose: "Blocks histamine to relieve allergy symptoms without significant drowsiness.",
    description: "Loratadine is a non-drowsy antihistamine for treating seasonal allergy symptoms."
  },
  {
    id: 15,
    name: "Pantoprazole (Protonix)",
    genericName: "Pantoprazole Sodium",
    category: "Proton Pump Inhibitor",
    symptoms: ["Heartburn", "Acid Reflux", "Stomach Pain", "Difficulty Swallowing"],
    disease: "GERD & Erosive Esophagitis",
    dosage: "40mg once daily for 4–8 weeks",
    sideEffects: ["Headache", "Diarrhea", "Nausea", "Joint pain"],
    precautions: ["Take before breakfast", "Long-term use may cause magnesium deficiency", "Report bone pain"],
    howToTake: "Take 30 minutes before breakfast. Swallow whole with water, do not crush or chew.",
    purpose: "Suppresses gastric acid secretion by inhibiting the hydrogen-potassium ATPase enzyme.",
    description: "Pantoprazole is a PPI used for treating acid-related conditions of the stomach and esophagus."
  },
  {
    id: 16,
    name: "Ciprofloxacin (Cipro)",
    genericName: "Ciprofloxacin Hydrochloride",
    category: "Fluoroquinolone Antibiotic",
    symptoms: ["Burning Urination", "Frequent Urination", "Fever", "Lower Abdominal Pain"],
    disease: "Urinary Tract Infections (UTI)",
    dosage: "250mg–500mg twice daily for 3–14 days",
    sideEffects: ["Nausea", "Diarrhea", "Dizziness", "Tendon problems"],
    precautions: ["Avoid dairy products near dose time", "Stay hydrated", "Avoid sun exposure"],
    howToTake: "Take with a full glass of water. Avoid antacids 2 hours before or 6 hours after. Complete full course.",
    purpose: "Kills bacteria by inhibiting DNA gyrase, treating various bacterial infections.",
    description: "Ciprofloxacin is a broad-spectrum antibiotic commonly used for urinary tract and respiratory infections."
  },
  {
    id: 17,
    name: "Atorvastatin (Lipitor)",
    genericName: "Atorvastatin Calcium",
    category: "Statin (HMG-CoA Reductase Inhibitor)",
    symptoms: ["High Cholesterol", "Chest Pain", "Fatigue"],
    disease: "Hyperlipidemia & Cardiovascular Risk",
    dosage: "10mg–80mg once daily",
    sideEffects: ["Muscle pain", "Liver enzyme elevation", "Digestive problems", "Memory issues"],
    precautions: ["Regular liver function tests", "Report muscle pain immediately", "Avoid grapefruit juice"],
    howToTake: "Take once daily at any time, with or without food. Take at the same time each day.",
    purpose: "Lowers LDL cholesterol and triglycerides by inhibiting cholesterol synthesis in the liver.",
    description: "Atorvastatin is one of the most prescribed statins for lowering cholesterol and reducing cardiovascular risk."
  },
  {
    id: 18,
    name: "Ondansetron (Zofran)",
    genericName: "Ondansetron",
    category: "Antiemetic",
    symptoms: ["Nausea", "Vomiting", "Stomach Upset"],
    disease: "Nausea & Vomiting",
    dosage: "4mg–8mg every 8 hours as needed",
    sideEffects: ["Headache", "Constipation", "Dizziness", "Fatigue"],
    precautions: ["May cause QT prolongation", "Inform doctor of heart conditions", "Take as directed"],
    howToTake: "Take 30 minutes before meals or as directed. Can be placed on tongue to dissolve (ODT form).",
    purpose: "Blocks serotonin receptors in the brain to prevent nausea and vomiting.",
    description: "Ondansetron is a powerful antiemetic used to prevent nausea and vomiting from various causes."
  },
  {
    id: 19,
    name: "Dextromethorphan (Robitussin)",
    genericName: "Dextromethorphan Hydrobromide",
    category: "Antitussive (Cough Suppressant)",
    symptoms: ["Dry Cough", "Throat Irritation", "Chest Discomfort"],
    disease: "Non-productive Cough",
    dosage: "10mg–20mg every 4 hours or 30mg every 6–8 hours",
    sideEffects: ["Drowsiness", "Dizziness", "Nausea", "Stomach upset"],
    precautions: ["Do not use with MAO inhibitors", "Avoid alcohol", "Not for productive cough"],
    howToTake: "Take orally with water. Use measuring device for liquid form. Do not exceed recommended dose.",
    purpose: "Suppresses cough reflex by acting on the cough center in the brain.",
    description: "Dextromethorphan is a common OTC cough suppressant for dry, non-productive coughs."
  },
  {
    id: 20,
    name: "Ranitidine (Zantac)",
    genericName: "Famotidine (replacement)",
    category: "H2 Receptor Antagonist",
    symptoms: ["Heartburn", "Indigestion", "Stomach Pain", "Acid Reflux"],
    disease: "Peptic Ulcer & Dyspepsia",
    dosage: "20mg–40mg once or twice daily",
    sideEffects: ["Headache", "Dizziness", "Constipation", "Diarrhea"],
    precautions: ["Take before meals for best effect", "Inform doctor of kidney disease", "Short-term use recommended"],
    howToTake: "Take 15–60 minutes before meals or at bedtime. Swallow with water.",
    purpose: "Reduces stomach acid production by blocking histamine H2 receptors in stomach lining.",
    description: "H2 blockers like Famotidine reduce stomach acid for relief of heartburn and ulcer symptoms."
  },
  {
    id: 21,
    name: "Prednisone",
    genericName: "Prednisone",
    category: "Corticosteroid",
    symptoms: ["Inflammation", "Skin Rash", "Joint Pain", "Difficulty Breathing"],
    disease: "Severe Allergies, Autoimmune Disorders",
    dosage: "5mg–60mg daily depending on condition",
    sideEffects: ["Weight gain", "Mood changes", "Increased blood sugar", "Weakened bones"],
    precautions: ["Do not stop abruptly", "Taper dose gradually", "Monitor blood sugar"],
    howToTake: "Take with food in the morning. Follow tapering schedule as prescribed by doctor.",
    purpose: "Suppresses immune response and reduces inflammation throughout the body.",
    description: "Prednisone is a corticosteroid used for various inflammatory and autoimmune conditions."
  },
  {
    id: 22,
    name: "Lisinopril (Zestril)",
    genericName: "Lisinopril",
    category: "ACE Inhibitor",
    symptoms: ["High Blood Pressure", "Shortness of Breath", "Swelling", "Fatigue"],
    disease: "Hypertension & Heart Failure",
    dosage: "10mg–40mg once daily",
    sideEffects: ["Dry cough", "Dizziness", "Hyperkalemia", "Angioedema"],
    precautions: ["Monitor kidney function", "Avoid potassium supplements", "Not safe in pregnancy"],
    howToTake: "Take once daily at the same time, with or without food. Stay hydrated.",
    purpose: "Lowers blood pressure by inhibiting angiotensin-converting enzyme, relaxing blood vessels.",
    description: "Lisinopril is an ACE inhibitor widely used for hypertension and heart failure management."
  },
  {
    id: 23,
    name: "Montelukast (Singulair)",
    genericName: "Montelukast Sodium",
    category: "Leukotriene Receptor Antagonist",
    symptoms: ["Wheezing", "Sneezing", "Runny Nose", "Shortness of Breath"],
    disease: "Asthma & Allergic Rhinitis",
    dosage: "10mg once daily in the evening",
    sideEffects: ["Headache", "Stomach pain", "Mood changes", "Dream abnormalities"],
    precautions: ["Take in the evening", "Report mood changes immediately", "Not for acute asthma attacks"],
    howToTake: "Take once daily in the evening, with or without food. Chew the chewable tablet before swallowing.",
    purpose: "Blocks leukotrienes that cause airway inflammation, swelling, and mucus production.",
    description: "Montelukast helps prevent asthma symptoms and treat allergic rhinitis by blocking inflammatory substances."
  },
  {
    id: 24,
    name: "Gabapentin (Neurontin)",
    genericName: "Gabapentin",
    category: "Anticonvulsant / Neuropathic Pain",
    symptoms: ["Nerve Pain", "Tingling", "Numbness", "Burning Sensation"],
    disease: "Neuropathic Pain & Epilepsy",
    dosage: "300mg–3600mg daily in divided doses",
    sideEffects: ["Drowsiness", "Dizziness", "Weight gain", "Swelling"],
    precautions: ["Do not stop suddenly", "Avoid alcohol", "May impair driving"],
    howToTake: "Take orally with or without food. Space doses evenly throughout the day. Swallow whole.",
    purpose: "Modifies nerve signal transmission to reduce pain and prevent seizures.",
    description: "Gabapentin treats neuropathic pain and seizures by affecting nerve signal transmission."
  },
  {
    id: 25,
    name: "Sertraline (Zoloft)",
    genericName: "Sertraline Hydrochloride",
    category: "SSRI Antidepressant",
    symptoms: ["Depression", "Anxiety", "Insomnia", "Loss of Appetite"],
    disease: "Major Depressive Disorder & Anxiety",
    dosage: "50mg–200mg once daily",
    sideEffects: ["Nausea", "Insomnia", "Sexual dysfunction", "Weight changes"],
    precautions: ["Takes 2–4 weeks for full effect", "Do not stop abruptly", "Monitor for suicidal thoughts"],
    howToTake: "Take once daily, morning or evening, with or without food. Be consistent with timing.",
    purpose: "Increases serotonin levels in the brain to improve mood, anxiety, and emotional well-being.",
    description: "Sertraline is a widely prescribed SSRI antidepressant for depression and anxiety disorders."
  },
  {
    id: 26,
    name: "Levothyroxine (Synthroid)",
    genericName: "Levothyroxine Sodium",
    category: "Thyroid Hormone",
    symptoms: ["Fatigue", "Weight Gain", "Cold Sensitivity", "Dry Skin"],
    disease: "Hypothyroidism",
    dosage: "25mcg–200mcg once daily",
    sideEffects: ["Palpitations", "Weight loss", "Insomnia", "Tremor"],
    precautions: ["Take on empty stomach", "Wait 30–60 min before eating", "Regular thyroid tests"],
    howToTake: "Take on an empty stomach, 30–60 minutes before breakfast, with a full glass of water.",
    purpose: "Replaces deficient thyroid hormone to normalize metabolism and energy levels.",
    description: "Levothyroxine is the standard treatment for hypothyroidism, replacing the thyroid hormone T4."
  },
  {
    id: 27,
    name: "Losartan (Cozaar)",
    genericName: "Losartan Potassium",
    category: "ARB (Angiotensin II Receptor Blocker)",
    symptoms: ["High Blood Pressure", "Swelling", "Fatigue", "Dizziness"],
    disease: "Hypertension & Diabetic Nephropathy",
    dosage: "25mg–100mg once daily",
    sideEffects: ["Dizziness", "Back pain", "Nasal congestion", "Hyperkalemia"],
    precautions: ["Monitor kidney function", "Avoid potassium supplements", "Not safe in pregnancy"],
    howToTake: "Take once daily with or without food. Take at the same time each day.",
    purpose: "Blocks angiotensin II receptors to relax blood vessels and lower blood pressure.",
    description: "Losartan is an ARB used to treat high blood pressure and protect kidneys in diabetic patients."
  },
  {
    id: 28,
    name: "Clopidogrel (Plavix)",
    genericName: "Clopidogrel Bisulfate",
    category: "Antiplatelet Agent",
    symptoms: ["Chest Pain", "Numbness", "Shortness of Breath"],
    disease: "Heart Attack & Stroke Prevention",
    dosage: "75mg once daily",
    sideEffects: ["Bleeding", "Bruising", "Stomach upset", "Headache"],
    precautions: ["Inform surgeon before procedures", "Watch for unusual bleeding", "Avoid with omeprazole"],
    howToTake: "Take once daily with or without food. Do not stop without consulting your doctor.",
    purpose: "Prevents blood clots by inhibiting platelet aggregation, reducing risk of heart attack and stroke.",
    description: "Clopidogrel is an antiplatelet drug used to prevent cardiovascular events in at-risk patients."
  },
  {
    id: 29,
    name: "Alprazolam (Xanax)",
    genericName: "Alprazolam",
    category: "Benzodiazepine (Anxiolytic)",
    symptoms: ["Anxiety", "Panic Attacks", "Insomnia", "Restlessness"],
    disease: "Anxiety Disorders & Panic Disorder",
    dosage: "0.25mg–0.5mg three times daily",
    sideEffects: ["Drowsiness", "Memory impairment", "Dependence", "Dizziness"],
    precautions: ["Habit-forming", "Do not stop abruptly", "Avoid alcohol", "Short-term use only"],
    howToTake: "Take as prescribed, usually 2–3 times daily. Do not increase dose without doctor approval.",
    purpose: "Enhances GABA activity in the brain to produce calming effects and reduce anxiety.",
    description: "Alprazolam is a benzodiazepine for short-term relief of severe anxiety and panic attacks. Controlled substance."
  },
  {
    id: 30,
    name: "Metronidazole (Flagyl)",
    genericName: "Metronidazole",
    category: "Antibiotic / Antiprotozoal",
    symptoms: ["Diarrhea", "Stomach Pain", "Nausea", "Bloating"],
    disease: "Bacterial & Parasitic Infections (GI)",
    dosage: "250mg–500mg three times daily for 7–10 days",
    sideEffects: ["Metallic taste", "Nausea", "Dark urine", "Headache"],
    precautions: ["Absolutely no alcohol", "Complete full course", "May cause dark urine (harmless)"],
    howToTake: "Take with food to reduce stomach upset. Avoid alcohol during treatment and 48 hours after.",
    purpose: "Kills bacteria and parasites by disrupting their DNA, treating various infections.",
    description: "Metronidazole treats bacterial and parasitic infections, particularly in the gastrointestinal tract."
  },
  {
    id: 31,
    name: "Warfarin (Coumadin)",
    genericName: "Warfarin Sodium",
    category: "Anticoagulant",
    symptoms: ["Blood Clots", "Swelling in Legs", "Chest Pain", "Shortness of Breath"],
    disease: "Deep Vein Thrombosis & Pulmonary Embolism",
    dosage: "Individualized, typically 2mg–10mg daily",
    sideEffects: ["Bleeding", "Bruising", "Hair loss", "Skin necrosis (rare)"],
    precautions: ["Regular INR monitoring", "Consistent vitamin K intake", "Many drug interactions"],
    howToTake: "Take at the same time each day. Regular blood tests (INR) required to monitor dosage.",
    purpose: "Prevents blood clots by interfering with vitamin K-dependent clotting factors.",
    description: "Warfarin is an oral anticoagulant used to prevent and treat blood clots. Requires careful monitoring."
  },
  {
    id: 32,
    name: "Insulin Glargine (Lantus)",
    genericName: "Insulin Glargine",
    category: "Long-acting Insulin",
    symptoms: ["High Blood Sugar", "Frequent Urination", "Excessive Thirst", "Fatigue"],
    disease: "Diabetes Mellitus (Type 1 & 2)",
    dosage: "Individualized, typically 10–80 units daily",
    sideEffects: ["Hypoglycemia", "Weight gain", "Injection site reactions", "Lipodystrophy"],
    precautions: ["Monitor blood sugar regularly", "Rotate injection sites", "Carry glucose tablets"],
    howToTake: "Inject subcutaneously once daily at the same time. Rotate injection sites. Do not mix with other insulins.",
    purpose: "Provides steady baseline insulin over 24 hours to control blood sugar levels.",
    description: "Insulin Glargine is a long-acting insulin used for daily blood sugar control in diabetic patients."
  },
  {
    id: 33,
    name: "Tramadol (Ultram)",
    genericName: "Tramadol Hydrochloride",
    category: "Opioid Analgesic",
    symptoms: ["Severe Pain", "Back Pain", "Post-surgical Pain"],
    disease: "Moderate to Severe Pain",
    dosage: "50mg–100mg every 4–6 hours (max 400mg/day)",
    sideEffects: ["Nausea", "Dizziness", "Constipation", "Drowsiness", "Dependence"],
    precautions: ["Habit-forming potential", "Do not combine with alcohol", "Avoid in seizure disorders"],
    howToTake: "Take orally with or without food. Start with lowest effective dose. Do not crush extended-release.",
    purpose: "Modifies pain perception in the brain by binding to opioid receptors and inhibiting neurotransmitter reuptake.",
    description: "Tramadol is a prescription opioid analgesic for moderate to moderately severe pain management."
  },
  {
    id: 34,
    name: "Furosemide (Lasix)",
    genericName: "Furosemide",
    category: "Loop Diuretic",
    symptoms: ["Swelling", "Shortness of Breath", "High Blood Pressure", "Weight Gain (fluid)"],
    disease: "Edema & Heart Failure",
    dosage: "20mg–80mg once or twice daily",
    sideEffects: ["Dehydration", "Low potassium", "Dizziness", "Increased urination"],
    precautions: ["Monitor electrolytes", "Take in the morning", "Stay hydrated", "Eat potassium-rich foods"],
    howToTake: "Take in the morning to avoid nighttime urination. Take with or without food.",
    purpose: "Removes excess fluid from the body by inhibiting sodium reabsorption in the kidneys.",
    description: "Furosemide is a potent diuretic used to treat fluid retention in heart failure, liver, and kidney disease."
  },
  {
    id: 35,
    name: "Clonazepam (Klonopin)",
    genericName: "Clonazepam",
    category: "Benzodiazepine (Anticonvulsant)",
    symptoms: ["Seizures", "Anxiety", "Panic Attacks", "Muscle Spasms"],
    disease: "Seizure Disorders & Panic Disorder",
    dosage: "0.5mg–2mg twice daily",
    sideEffects: ["Drowsiness", "Coordination problems", "Depression", "Dependence"],
    precautions: ["Habit-forming", "Do not stop suddenly", "Avoid alcohol", "May impair driving"],
    howToTake: "Take as prescribed, usually 2–3 times daily. Do not increase dose on your own.",
    purpose: "Enhances GABA activity to prevent seizures and reduce anxiety.",
    description: "Clonazepam is a benzodiazepine used for seizure control and panic disorder treatment."
  },
  {
    id: 36,
    name: "Doxycycline (Vibramycin)",
    genericName: "Doxycycline Hyclate",
    category: "Tetracycline Antibiotic",
    symptoms: ["Skin Rash", "Fever", "Cough", "Burning Urination"],
    disease: "Bacterial Infections (Skin, Respiratory, STIs)",
    dosage: "100mg twice daily for 7–14 days",
    sideEffects: ["Sun sensitivity", "Nausea", "Esophageal irritation", "Diarrhea"],
    precautions: ["Avoid sun exposure", "Take with plenty of water", "Do not lie down after taking"],
    howToTake: "Take with a full glass of water while sitting upright. Avoid dairy products near dose time.",
    purpose: "Inhibits bacterial protein synthesis to stop bacterial growth and treat infections.",
    description: "Doxycycline is a versatile tetracycline antibiotic used for various bacterial infections and acne."
  },
  {
    id: 37,
    name: "Hydroxychloroquine (Plaquenil)",
    genericName: "Hydroxychloroquine Sulfate",
    category: "Antimalarial / DMARD",
    symptoms: ["Joint Pain", "Skin Rash", "Fatigue", "Muscle Pain"],
    disease: "Rheumatoid Arthritis & Lupus",
    dosage: "200mg–400mg daily",
    sideEffects: ["Nausea", "Headache", "Dizziness", "Retinal toxicity (long-term)"],
    precautions: ["Regular eye exams", "Take with food", "Report vision changes immediately"],
    howToTake: "Take with food or milk to reduce stomach upset. Take at the same time each day.",
    purpose: "Modulates immune system activity to reduce inflammation in autoimmune conditions.",
    description: "Hydroxychloroquine is used for autoimmune conditions like lupus and rheumatoid arthritis."
  },
  {
    id: 38,
    name: "Esomeprazole (Nexium)",
    genericName: "Esomeprazole Magnesium",
    category: "Proton Pump Inhibitor",
    symptoms: ["Heartburn", "Acid Reflux", "Stomach Pain", "Chest Burning"],
    disease: "GERD & Zollinger-Ellison Syndrome",
    dosage: "20mg–40mg once daily",
    sideEffects: ["Headache", "Nausea", "Diarrhea", "Abdominal pain"],
    precautions: ["Take before meals", "Short-term use preferred", "May affect magnesium levels"],
    howToTake: "Take at least 1 hour before meals. Swallow capsule whole or open and sprinkle on applesauce.",
    purpose: "Blocks the final step of acid production in the stomach for powerful acid suppression.",
    description: "Esomeprazole is a potent PPI for treating acid reflux and related conditions."
  },
  {
    id: 39,
    name: "Meclizine (Antivert)",
    genericName: "Meclizine Hydrochloride",
    category: "Antiemetic / Antivertigo",
    symptoms: ["Dizziness", "Nausea", "Vomiting", "Motion Sickness"],
    disease: "Vertigo & Motion Sickness",
    dosage: "25mg–50mg once daily or as needed",
    sideEffects: ["Drowsiness", "Dry mouth", "Fatigue", "Blurred vision"],
    precautions: ["May impair driving", "Avoid alcohol", "Use caution in elderly"],
    howToTake: "Take 1 hour before travel for motion sickness. For vertigo, take as directed by doctor.",
    purpose: "Blocks signals to the brain's vomiting center and reduces vestibular stimulation.",
    description: "Meclizine is used for treating dizziness, vertigo, and motion sickness."
  },
  {
    id: 40,
    name: "Spironolactone (Aldactone)",
    genericName: "Spironolactone",
    category: "Potassium-sparing Diuretic",
    symptoms: ["Swelling", "High Blood Pressure", "Fatigue"],
    disease: "Heart Failure & Hypertension",
    dosage: "25mg–100mg daily",
    sideEffects: ["Hyperkalemia", "Breast tenderness", "Dizziness", "Drowsiness"],
    precautions: ["Monitor potassium levels", "Avoid potassium supplements", "Regular blood tests"],
    howToTake: "Take with food to increase absorption. Take in the morning or early afternoon.",
    purpose: "Blocks aldosterone to reduce fluid retention while preserving potassium levels.",
    description: "Spironolactone is a potassium-sparing diuretic used for heart failure, hypertension, and hormonal conditions."
  },
  {
    id: 41,
    name: "Acyclovir (Zovirax)",
    genericName: "Acyclovir",
    category: "Antiviral",
    symptoms: ["Blisters", "Skin Rash", "Tingling", "Burning Sensation"],
    disease: "Herpes Simplex & Varicella Zoster",
    dosage: "200mg–800mg 5 times daily for 5–10 days",
    sideEffects: ["Nausea", "Headache", "Diarrhea", "Kidney issues"],
    precautions: ["Stay well hydrated", "Start at first sign of outbreak", "Dose adjust for kidney disease"],
    howToTake: "Take with a full glass of water. Space doses evenly. Start treatment at the first sign of symptoms.",
    purpose: "Inhibits viral DNA replication to reduce severity and duration of viral infections.",
    description: "Acyclovir is an antiviral medication for treating herpes virus infections including cold sores and shingles."
  },
  {
    id: 42,
    name: "Naproxen (Aleve)",
    genericName: "Naproxen Sodium",
    category: "NSAID",
    symptoms: ["Headache", "Muscle Pain", "Menstrual Cramps", "Joint Pain"],
    disease: "Pain & Inflammatory Conditions",
    dosage: "220mg–550mg twice daily",
    sideEffects: ["Stomach upset", "Heartburn", "Drowsiness", "Bleeding risk"],
    precautions: ["Take with food", "Avoid if aspirin allergy", "Not for long-term use without doctor"],
    howToTake: "Take with food, milk, or antacid to reduce stomach irritation. Take with a full glass of water.",
    purpose: "Reduces prostaglandins to decrease pain, inflammation, and fever.",
    description: "Naproxen is a long-acting NSAID providing up to 12 hours of pain and inflammation relief."
  },
  {
    id: 43,
    name: "Duloxetine (Cymbalta)",
    genericName: "Duloxetine Hydrochloride",
    category: "SNRI Antidepressant",
    symptoms: ["Depression", "Anxiety", "Nerve Pain", "Muscle Pain"],
    disease: "Depression, Anxiety & Neuropathic Pain",
    dosage: "30mg–60mg once daily",
    sideEffects: ["Nausea", "Dry mouth", "Drowsiness", "Constipation"],
    precautions: ["Do not stop abruptly", "Monitor mood changes", "Avoid alcohol"],
    howToTake: "Take once daily with or without food. Swallow whole, do not crush or open capsule.",
    purpose: "Increases serotonin and norepinephrine levels to improve mood and reduce pain signals.",
    description: "Duloxetine is an SNRI used for depression, anxiety, diabetic nerve pain, and fibromyalgia."
  },
  {
    id: 44,
    name: "Calcium Carbonate (Tums)",
    genericName: "Calcium Carbonate",
    category: "Antacid / Calcium Supplement",
    symptoms: ["Heartburn", "Indigestion", "Stomach Upset", "Acid Reflux"],
    disease: "Dyspepsia & Calcium Deficiency",
    dosage: "500mg–1500mg as needed (max 7500mg/day)",
    sideEffects: ["Constipation", "Gas", "Bloating", "Hypercalcemia (excessive use)"],
    precautions: ["Do not take with certain antibiotics", "Chew thoroughly", "Not for long-term acid control"],
    howToTake: "Chew tablets completely before swallowing. Take after meals and at bedtime for heartburn.",
    purpose: "Neutralizes stomach acid on contact and provides supplemental calcium.",
    description: "Calcium Carbonate provides quick relief from heartburn and indigestion while supplementing calcium."
  },
  {
    id: 45,
    name: "Diphenhydramine (Benadryl)",
    genericName: "Diphenhydramine Hydrochloride",
    category: "Antihistamine (First-generation)",
    symptoms: ["Itching", "Skin Rash", "Sneezing", "Insomnia"],
    disease: "Allergies, Insomnia & Itching",
    dosage: "25mg–50mg every 4–6 hours",
    sideEffects: ["Drowsiness", "Dry mouth", "Dizziness", "Urinary retention"],
    precautions: ["Causes significant drowsiness", "Avoid driving", "Not for long-term sleep use"],
    howToTake: "Take orally with water. For sleep, take 30 minutes before bedtime. For allergies, take as needed.",
    purpose: "Blocks histamine receptors to relieve allergic symptoms and promote sleep.",
    description: "Diphenhydramine is a first-generation antihistamine used for allergies, itching, and as a sleep aid."
  },
  {
    id: 46,
    name: "Cephalexin (Keflex)",
    genericName: "Cephalexin",
    category: "Cephalosporin Antibiotic",
    symptoms: ["Skin Infection", "Fever", "Redness", "Swelling"],
    disease: "Skin & Soft Tissue Infections",
    dosage: "250mg–500mg every 6 hours for 7–14 days",
    sideEffects: ["Diarrhea", "Nausea", "Stomach pain", "Vaginal yeast infection"],
    precautions: ["Complete full course", "Inform doctor of penicillin allergy", "Take with food if stomach upset"],
    howToTake: "Take every 6 hours, with or without food. Complete the entire prescribed course.",
    purpose: "Kills bacteria by disrupting cell wall synthesis, effective against gram-positive bacteria.",
    description: "Cephalexin is a first-generation cephalosporin antibiotic commonly used for skin and urinary infections."
  },
  {
    id: 47,
    name: "Guaifenesin (Mucinex)",
    genericName: "Guaifenesin",
    category: "Expectorant",
    symptoms: ["Chest Congestion", "Productive Cough", "Mucus", "Difficulty Breathing"],
    disease: "Upper Respiratory Congestion",
    dosage: "200mg–400mg every 4 hours or 600–1200mg every 12 hours (ER)",
    sideEffects: ["Nausea", "Vomiting", "Dizziness", "Headache"],
    precautions: ["Drink plenty of fluids", "Do not crush extended-release tablets", "Not for chronic cough"],
    howToTake: "Take with a full glass of water. Drink extra fluids throughout the day to help loosen mucus.",
    purpose: "Thins and loosens mucus in the airways to make coughs more productive.",
    description: "Guaifenesin is an expectorant that helps clear chest congestion by thinning mucus."
  },
  {
    id: 48,
    name: "Metoclopramide (Reglan)",
    genericName: "Metoclopramide Hydrochloride",
    category: "Prokinetic / Antiemetic",
    symptoms: ["Nausea", "Vomiting", "Bloating", "Loss of Appetite"],
    disease: "Gastroparesis & Nausea",
    dosage: "5mg–10mg three times daily before meals",
    sideEffects: ["Drowsiness", "Restlessness", "Diarrhea", "Movement disorders"],
    precautions: ["Short-term use only (12 weeks max)", "Report involuntary movements", "Avoid in Parkinson's"],
    howToTake: "Take 30 minutes before meals and at bedtime. Do not use for more than 12 weeks.",
    purpose: "Speeds up stomach emptying and blocks nausea signals in the brain.",
    description: "Metoclopramide treats gastroparesis and nausea by improving gastric motility."
  },
  {
    id: 49,
    name: "Oxymetazoline (Afrin)",
    genericName: "Oxymetazoline Hydrochloride",
    category: "Nasal Decongestant",
    symptoms: ["Nasal Congestion", "Stuffy Nose", "Sinus Pressure", "Runny Nose"],
    disease: "Nasal Congestion & Sinusitis",
    dosage: "2–3 sprays in each nostril twice daily",
    sideEffects: ["Burning sensation", "Sneezing", "Rebound congestion", "Dryness"],
    precautions: ["Do not use more than 3 days", "Rebound congestion with overuse", "Not for children under 6"],
    howToTake: "Spray 2–3 times into each nostril. Do not use for more than 3 consecutive days.",
    purpose: "Constricts blood vessels in nasal passages to reduce swelling and congestion.",
    description: "Oxymetazoline is a fast-acting nasal decongestant spray for temporary relief of nasal congestion."
  },
  {
    id: 50,
    name: "Hydrocortisone Cream",
    genericName: "Hydrocortisone",
    category: "Topical Corticosteroid",
    symptoms: ["Itching", "Skin Rash", "Redness", "Inflammation"],
    disease: "Dermatitis, Eczema & Skin Irritation",
    dosage: "Apply thin layer to affected area 1–4 times daily",
    sideEffects: ["Skin thinning", "Burning at site", "Stretch marks", "Skin discoloration"],
    precautions: ["Do not use on face long-term", "Not for open wounds", "Use lowest effective amount"],
    howToTake: "Apply a thin layer to clean, dry affected skin. Rub in gently. Do not bandage tightly.",
    purpose: "Reduces inflammation, redness, and itching by suppressing local immune response in the skin.",
    description: "Hydrocortisone cream is a mild topical steroid for treating various skin irritations and inflammatory conditions."
  }
];

export const allSymptoms: string[] = Array.from(
  new Set(medications.flatMap(m => m.symptoms))
).sort();

export function searchBySymptoms(selectedSymptoms: string[]): Medication[] {
  if (selectedSymptoms.length === 0) return [];
  return medications
    .map(med => {
      const matchCount = med.symptoms.filter(s =>
        selectedSymptoms.some(sel => sel.toLowerCase() === s.toLowerCase())
      ).length;
      return { med, matchCount };
    })
    .filter(({ matchCount }) => matchCount > 0)
    .sort((a, b) => b.matchCount - a.matchCount)
    .map(({ med }) => med);
}

export function searchByName(query: string): Medication[] {
  const q = query.toLowerCase();
  return medications.filter(
    m =>
      m.name.toLowerCase().includes(q) ||
      m.genericName.toLowerCase().includes(q) ||
      m.category.toLowerCase().includes(q) ||
      m.disease.toLowerCase().includes(q)
  );
}

export function getMedicationById(id: number): Medication | undefined {
  return medications.find(m => m.id === id);
}
