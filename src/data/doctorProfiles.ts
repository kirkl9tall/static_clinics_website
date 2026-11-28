export interface LocalizedDoctorProfile {
  name: string;
  shortTitle: string;
  role: string;
  specialty: string;
  metaTitle: string;
  metaDescription: string;
  languages: string[];
  bio: string;
  philosophy: string;
  competencies: string[];
  education: string[];
  certifications: string[];
  memberships: string[];
  faqs: { question: string; answer: string }[];
}

export const doctorProfiles: Record<string, { de: LocalizedDoctorProfile; en: LocalizedDoctorProfile }> = {
  abuawad: {
    de: {
      name: "Dipl. Arzt Awad Abuawad",
      shortTitle: "Allgemeinmedizin FMH & Praxenleitung",
      role: "Leitender Arzt & Mitglied der Geschäftsleitung",
      specialty: "Allgemeine Innere Medizin & Notfallmedizin",
      metaTitle: "Dipl. Arzt Awad Abuawad – Hausarzt Altstetten & Wald ZH",
      metaDescription: "Dipl. Arzt Awad Abuawad: Praxenleitung & Hausarzt in Zürich Altstetten, Dübendorf, Winterthur & Praxis Felsenau Wald ZH. Notfall mit Notfallterminen. KVG anerkannt.",
      languages: ["Deutsch", "Arabisch"],
      bio: "Dipl. Arzt Awad Abuawad ist leitender Arzt und Mitbegründer des Praxisnetzwerks Praxen Jerumed sowie ärztlicher Leiter der Praxis Felsenau in Wald ZH. Mit über 20 Jahren klinischer Erfahrung in der Schweiz verbindet er erstklassige hausärztliche Grundversorgung mit moderner Akut- und Notfallmedizin. Neben seiner Tätigkeit in der Hausarztpraxis Zürich Altstetten (Badenerstrasse 621) und der Praxis Felsenau in Wald ZH leitet er die medizinische Organisation in den Praxen Dübendorf und Winterthur. Sein Anspruch ist eine ganzheitliche, verlässliche Patientenbetreuung, bei der der Mensch im Mittelpunkt steht – von der Vorsorgeuntersuchung über chronische Erkrankungen bis hin zur schnellen Notfallversorgung mit Notfallterminen.",
      philosophy: "Eine vertrauensvolle Arzt-Patienten-Beziehung basiert auf aufmerksamem Zuhören, schneller Diagnostik und transparenter Beratung. In unserem Praxisnetzwerk stellen wir sicher, dass jeder Patient ohne bürokratische Hürden zeitnah eine qualifizierte medizinische Behandlung erhält.",
      competencies: [
        "Umfassende hausärztliche Grundversorgung für Erwachsene und Jugendliche",
        "Akutbehandlung und Notfallversorgung nach Voranmeldung",
        "Diagnostik und Therapie chronischer Krankheiten (Bluthochdruck, Diabetes, Asthma)",
        "Praxiseigene Labordiagnostik mit sofortigen Ergebnissen (Blutbild, CRP, Troponin)",
        "Intravenöse Infusionstherapien (u.a. Eisenzentrum / Ferinject bei Ferritinmangel)",
        "Wundversorgung, Nahttechnik und kleinchirurgische Eingriffe",
        "Medizinische Check-ups und Vorsorgeuntersuchungen gemäss KVG",
        "Fahreignungsabklärungen Stufe 1 bis 3 (StVA)",
        "Mehrsprachige Konsultationen auf Deutsch und Arabisch (طبيب عام عربي في سويسرا)"
      ],
      education: [
        "BSc in Biomedical Sciences",
        "Medical Doctor MD",
        "PhD in OSH",
        "PGCert in Patient Safety"
      ],
      certifications: [
        "Diplom Allgemeinmedizin FMH",
        "Fähigkeitsausweis Praxislabor (KHM)",
                "Zertifikat Notfall- und Akutmedizin"
      ],
      memberships: [
        "Verbindung der Schweizer Ärztinnen und Ärzte (FMH)",
        "Ärztegesellschaft des Kantons Zürich (AGZ)",
        "Schweizerische Gesellschaft für Allgemeine Innere Medizin (SGAIM)"
      ],
      faqs: [
        {
          question: "Nimmt Dipl. Arzt Awad Abuawad neue Patientinnen und Patienten auf?",
          answer: "Ja, Dipl. Arzt Awad Abuawad nimmt an den Standorten Zürich Altstetten (Badenerstrasse 621), Praxis Felsenau in Wald ZH (Rosenthalstrasse 7a), Dübendorf und Winterthur neue Patientinnen und Patienten für die hausärztliche Betreuung auf. Termine können direkt online gebucht oder telefonisch vereinbart werden."
        },
        {
          question: "Kann ich mit Notfallterminen in die Sprechstunde kommen?",
          answer: "Ja, an allen Standorten von Praxen Jerumed bieten wir eine Walk-in Akutsprechstunde für dringliche Beschwerden, Schnittwunden, akute Infekte und Schmerzen an. Sie können während der Praxisöffnungszeiten nach Voranmeldung vorbeikommen."
        },
        {
          question: "Werden die Konsultationen von der Krankenkasse bezahlt?",
          answer: "Ja, die Behandlungen bei Dipl. Arzt Awad Abuawad fallen unter die obligatorische Krankenpflegeversicherung (KVG Grundversicherung) und werden von allen Schweizer Krankenkassen nach dem offiziellen TARMED-Tarif vergütet."
        },
        {
          question: "In welchen Sprachen findet die Behandlung statt?",
          answer: "Dipl. Arzt Awad Abuawad bietet Konsultationen fliessend auf Deutsch und Arabisch an, was insbesondere für arabischsprachige Patientinnen und Patienten eine kultursensible und präzise medizinische Aufklärung gewährleistet."
        }
      ]
    },
    en: {
      name: "Dipl. Arzt Awad Abuawad",
      shortTitle: "General Medicine FMH & Practice Director",
      role: "Medical Director & Executive Board Member",
      specialty: "General Internal Medicine & Urgent Care",
      metaTitle: "Dipl. Arzt Awad Abuawad – GP & Medical Director",
      metaDescription: "Dipl. Arzt Awad Abuawad: Medical Director & family doctor in Zurich Altstetten, Dübendorf, Winterthur & Praxis Felsenau Wald ZH. Multilingual care. KVG accepted.",
      languages: ["German", "Arabic", "English"],
      bio: "Dipl. Arzt Awad Abuawad is the Medical Director and co-founder of the Praxen Jerumed healthcare network as well as clinical director at Praxis Felsenau in Wald ZH. With over 20 years of clinical practice in Switzerland, he provides comprehensive family medicine with rapid urgent care by appointment. He oversees medical quality across clinics in Zurich Altstetten (Badenerstrasse 621), Praxis Felsenau (Rosenthalstrasse 7a, Wald ZH), Dübendorf, and Winterthur. His patient-centered philosophy emphasizes rapid diagnostic clarity, preventive health screening, and compassionate long-term care for acute illnesses and chronic conditions alike.",
      philosophy: "A trusting physician-patient relationship starts with active listening, clear diagnostics, and transparent communication. Our network ensures that every patient receives prompt, high-quality medical care without unnecessary bureaucratic barriers.",
      competencies: [
        "Comprehensive primary care and family medicine for adults and adolescents",
        "Walk-in urgent care consultations without prior appointment",
        "Management of chronic medical conditions (hypertension, diabetes, respiratory disease)",
        "On-site laboratory diagnostics with same-day results (blood counts, CRP, troponin)",
        "Intravenous infusion therapy (including Iron Centre / Ferinject infusions)",
        "Wound care, suture removal, and minor surgical procedures",
        "Driver fitness assessments levels 1 to 3 (StVA)",
        "Preventive health check-ups and medical travel consultations",
        "Multilingual medical consultations in German, Arabic, and English"
      ],
      education: [
        "BSc in Biomedical Sciences",
        "Medical Doctor MD",
        "PhD in OSH",
        "PGCert in Patient Safety"
      ],
      certifications: [
        "FMH Diploma in General Internal Medicine",
        "Certificate of Competence in Practice Laboratory (KHM)",
        "Certificate of Competence in Dose-Intensive X-Ray Diagnostics (KHM)",
        "Emergency Medicine & Acute Care Life Support"
      ],
      memberships: [
        "Swiss Medical Association (FMH)",
        "Medical Association of the Canton of Zurich (AGZ)",
        "Swiss Society of General Internal Medicine (SGAIM)"
      ],
      faqs: [
        {
          question: "Is Dipl. Arzt Awad Abuawad accepting new patients?",
          answer: "Yes, Dipl. Arzt Awad Abuawad is currently accepting new patients at our clinics in Zurich Altstetten, Praxis Felsenau in Wald ZH (Rosenthalstrasse 7a), Dübendorf, and Winterthur. Appointments can be scheduled online or by phone."
        },
        {
          question: "Can I be seen without a pre-scheduled appointment?",
          answer: "Yes, our clinics offer walk-in urgent care during opening hours for sudden medical issues, minor injuries, acute infections, and pain without needing an advance booking."
        },
        {
          question: "Are consultations covered by Swiss health insurance?",
          answer: "Yes, all consultations and diagnostic services are covered under standard Swiss mandatory basic health insurance (KVG / LAMal) and billed in accordance with the official Swiss TARMED fee structure."
        },
        {
          question: "Which languages are spoken during consultations?",
          answer: "Dipl. Arzt Awad Abuawad consults fluently in German, Arabic, and English, ensuring precise medical communication and personalized understanding for international and local patients."
        }
      ]
    }
  },
  rodriguez: {
    de: {
      name: "Dr. med. (RO) Saskia Rodriguez",
      shortTitle: "Allgemeinmedizin & Frauengesundheit",
      role: "Leitende Hausärztin Seefeld, Altstetten & Praxis Felsenau Wald ZH",
      specialty: "Allgemeinmedizin & Präventivmedizin",
      metaTitle: "Dr. med. Saskia Rodriguez – Hausärztin Seefeld & Wald ZH",
      metaDescription: "Dr. med. (RO) Saskia Rodriguez: Hausärztin in Zürich Seefeld, Altstetten & Praxis Felsenau Wald ZH. Frauengesundheit, Vorsorge & Mehrsprachigkeit. KVG anerkannt.",
      languages: ["Deutsch", "Spanisch", "Englisch", "Französisch", "Rumänisch"],
      bio: "Dr. med. (RO) Saskia Rodriguez ist eine erfahrene und engagierte Hausärztin in der Hausarztpraxis Seefeld (Seefeldstrasse 187, Kreis 8), in Zürich Altstetten sowie in der Praxis Felsenau in Wald ZH (Rosenthalstrasse 7a). Mit mehr als 12 Jahren medizinischer Berufserfahrung hat sie sich neben der allgemeinen hausärztlichen Grundversorgung auf Frauengesundheit, Präventivmedizin und ganzheitliche Vitalitätskonzepte spezialisiert. Durch ihre Mehrsprachigkeit betreut sie Patientinnen und Patienten aus der Schweiz und der internationalen Expat-Community auf Deutsch, Spanisch, Englisch, Französisch und Rumänisch.",
      philosophy: "Medizin bedeutet für mich, dem Menschen mit Empathie und wissenschaftlicher Präzision zu begegnen. Eine offene Atmosphäre und individuelle Vorsorgepläne stärken die langfristige Gesundheit und Lebensqualität meiner Patientinnen und Patienten.",
      competencies: [
        "Hausärztliche Grundversorgung und Familienmedizin für alle Altersgruppen",
        "Spezialisierte Sprechstunde für Frauengesundheit und hormonelle Balance",
        "Präventivmedizin, ganzheitliche Gesundheits-Check-ups und Vitalitätsberatung",
        "Diagnostik und Infusionstherapie bei Eisenmangelanämie (Ferinject)",
        "Behandlung akuter und chronischer Erkrankungen im ambulanten Bereich",
        "Fahreignungsabklärungen Stufe 1 bis 3 (StVA)",
        "Reisemedizinische Beratung und Impfstatus-Überprüfung",
        "Ultraschalldiagnostik und praxiseigene Notfallanalytik",
        "Mehrsprachige Betreuung für internationale Patientinnen (Doctora en Zúrich)"
      ],
      education: [
        "Studium der Humanmedizin mit Promotion zur Doktorin der Medizin (Dr. med.)",
        "Facharztausbildung in Allgemeinmedizin und ambulanter Grundversorgung",
        "Fortbildungen in gynäkologischer Primärversorgung und Hormondiagnostik",
        "Weiterbildungen in Ernährungsmedizin und Präventionsdiagnostik"
      ],
      certifications: [
        "Diplom Allgemeinmedizin",
        "Zertifikat Frauengesundheit in der Primärversorgung",
        "Fähigkeitsausweis Praxislabor (KHM)",
        "Fortbildungsdiplom der Schweizerischen Ärztegesellschaft (FMH)"
      ],
      memberships: [
        "European Lifestyle Medicine Organisation (Geneva)",
        "General Medical Council (UK)",
        "Medical Council Greece",
        "Medical Council Cyprus"
      ],
      faqs: [
        {
          question: "An welchen Standorten praktiziert Dr. med. Saskia Rodriguez?",
          answer: "Dr. Rodriguez führt Sprechstunden in der Hausarztpraxis Seefeld (Seefeldstrasse 187, 8008 Zürich), in der Praxis Felsenau in Wald ZH (Rosenthalstrasse 7a, 8636 Wald) und in der Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zürich)."
        },
        {
          question: "Bietet Dr. Rodriguez spezifische Behandlungen für Frauen an?",
          answer: "Ja, sie führt spezialisierte Beratungen zu Frauengesundheit, Menstruationsbeschwerden, hormoneller Umstellung, Eisenmangel sowie Vorsorge- und Krebsfrüherkennungsuntersuchungen durch."
        },
        {
          question: "Werden Konsultationen auf Spanisch oder Englisch angeboten?",
          answer: "Ja, Dr. Rodriguez spricht fliessend Spanisch, Deutsch, Englisch, Französisch und Rumänisch und betreut viele internationale Patientinnen und Expats in Zürich."
        },
        {
          question: "Sind die Leistungen über die Grundversicherung (KVG) abgedeckt?",
          answer: "Ja, alle hausärztlichen Konsultationen und medizinisch indizierten Untersuchungen werden über die Schweizer Grundversicherung (KVG) abgerechnet."
        }
      ]
    },
    en: {
      name: "Dr. med. (RO) Saskia Rodriguez",
      shortTitle: "General Medicine & Women's Health",
      role: "Lead Family Physician Seefeld, Altstetten & Praxis Felsenau Wald ZH",
      specialty: "General Practice & Preventive Medicine",
      metaTitle: "Dr. Saskia Rodriguez – Family Doctor Seefeld & Wald ZH",
      metaDescription: "Dr. med. (RO) Saskia Rodriguez: Family doctor in Zurich Seefeld, Altstetten & Praxis Felsenau Wald ZH. Women's health, check-ups & multilingual care. KVG covered.",
      languages: ["English", "Spanish", "German", "French", "Romanian"],
      bio: "Dr. med. (RO) Saskia Rodriguez is an experienced and compassionate general practitioner practicing at Hausarztpraxis Seefeld on Seefeldstrasse 187 (District 8), in Zurich Altstetten, and at Praxis Felsenau in Wald ZH (Rosenthalstrasse 7a). With over 12 years of clinical practice, she combines comprehensive family medicine with a dedicated focus on women's health, preventive screenings, and personalized wellness optimization. Fluent in five languages, she serves a diverse Swiss and international expat patient community in English, Spanish, German, French, and Romanian.",
      philosophy: "True healthcare combines scientific diligence with human empathy. I believe in fostering open communication so that patients feel genuinely understood and empowered to take proactive control of their health.",
      competencies: [
        "Comprehensive family healthcare and routine consultations for all ages",
        "Dedicated primary care for women's health and hormonal wellness",
        "Comprehensive executive health check-ups and longevity screening",
        "Iron deficiency diagnostics and intravenous Ferinject infusion therapy",
        "Management of acute medical illnesses and chronic lifestyle conditions",
        "Driver fitness assessments levels 1 to 3 (StVA)",
        "Travel vaccinations and international immunization planning",
        "In-clinic diagnostic laboratory workups and point-of-care testing",
        "Multilingual expat healthcare (Doctora que habla español en Zúrich)"
      ],
      education: [
        "Medical Degree with Doctorate in Medicine (Dr. med.)",
        "Postgraduate residency in General Practice and primary care",
        "Specialized clinical training in outpatient gynecological primary care",
        "Continuous education in preventive medicine and metabolic health"
      ],
      certifications: [
        "Diploma in General Medicine",
        "Primary Care Women's Health Certificate",
        "Certificate of Competence in Practice Laboratory (KHM)",
        "Continuing Medical Education Certificate (FMH)"
      ],
      memberships: [
        "European Lifestyle Medicine Organisation (Geneva)",
        "General Medical Council (UK)",
        "Medical Council Greece",
        "Medical Council Cyprus"
      ],
      faqs: [
        {
          question: "At which clinics does Dr. Saskia Rodriguez see patients?",
          answer: "Dr. Rodriguez consults at Hausarztpraxis Seefeld (Seefeldstrasse 187, 8008 Zurich), Praxis Felsenau in Wald ZH (Rosenthalstrasse 7a, 8636 Wald), and at Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zurich)."
        },
        {
          question: "Does Dr. Rodriguez offer specialized women's healthcare?",
          answer: "Yes, she provides dedicated consultations for women's health, menstrual concerns, menopause and hormonal transitions, iron deficiency fatigue, and annual preventive screenings."
        },
        {
          question: "Can I book a consultation in English or Spanish?",
          answer: "Yes, Dr. Rodriguez consults fluently in English, Spanish, German, French, and Romanian, making consultations comfortable and precise for expats and international residents."
        },
        {
          question: "Is treatment covered by Swiss health insurance (KVG / LAMal)?",
          answer: "Yes, all consultations and medically indicated diagnostics are covered under Swiss basic health insurance and billed via the standard TARMED system."
        }
      ]
    }
  },
  kassar: {
    de: {
      name: "PD Dr. med. Mohammad Kassar",
      shortTitle: "Facharzt Kardiologie & Allgemeine Innere Medizin FMH",
      role: "Leitender Kardiologe & Facharzt Innere Medizin",
      specialty: "Kardiologie & Allgemeine Innere Medizin",
      metaTitle: "PD Dr. med. Mohammad Kassar – Kardiologe FMH",
      metaDescription: "PD Dr. med. Mohammad Kassar: Kardiologe FMH & Facharzt für Allgemeine Innere Medizin in Zürich Altstetten (Badenerstrasse 621). KVG anerkannt.",
      languages: ["Deutsch", "Arabisch", "Englisch"],
      bio: "PD Dr. med. Mohammad Kassar ist habilitierter Facharzt für Kardiologie FMH und Allgemeine Innere Medizin FMH. In der Hausarztpraxis Zürich Altstetten an der Badenerstrasse 621 bietet er hochspezialisierte kardiovaskuläre Abklärungen direkt in der ambulanten Grundversorgung an. Mit über 16 Jahren klinischer und akademischer Erfahrung an renommierten Herzzentren behandelt er Patienten mit Bluthochdruck, Herzrhythmusstörungen, koronarer Herzkrankheit, Herzklappenfehlern und Herzinsuffizienz. Durch modernste nicht-invasive Diagnostik (u.a. Ruhe- und Belastungs-EKG, Langzeit-Blutdruckmessung, Echokardiographie) ermöglicht er eine lückenlose kardiologische Abklärung ohne lange Spitalwartezeiten.",
      philosophy: "Das Herz ist der Motor unseres Lebens. Prävention und frühzeitige kardiologische Abklärung verhindern schwerwiegende Folgeerkrankungen. Mein Ziel ist eine exakte, leitliniengerechte Diagnose gepaart mit individuellen, verständlichen Therapiekonzepten.",
      competencies: [
        "Umfassende kardiologische Fachabklärungen bei Brustschmerz, Atemnot und Schwindel",
        "Diagnostik und medikamentöse Einstellung von Bluthochdruck (Hypertonie)",
        "Ruhe-EKG, Belastungs-EKG (Ergometrie) und 24h-Holter-Langzeit-EKG",
        "24-Stunden-Blutdruckmessung (ABDM) zur präzisen Blutdruckoptimierung",
        "Diagnostik und Verlaufskontrolle von Herzrhythmusstörungen und Vorhofflimmern",
        "Präoperative kardiale Risikoabklärungen vor chirurgischen Eingriffen",
        "Kardiovaskuläre Vorsorgeuntersuchungen und Herzinfarkt-Prävention",
        "Mehrsprachige kardiologische Fachkonsultationen (Deutsch, Arabisch, Englisch)"
      ],
      education: [
        "Studium der Humanmedizin und Promotion zum Dr. med.",
        "Habilitation und Erteilung der Venia Legendi im Fach Kardiologie (Privatdozent)",
        "Facharzttitel Kardiologie FMH",
        "Facharzttitel Allgemeine Innere Medizin FMH",
        "Klinische Oberarzttätigkeit an universitären Herzzentren in der Schweiz"
      ],
      certifications: [
        "Facharzt Kardiologie FMH",
        "Facharzt Allgemeine Innere Medizin FMH",
        "Zertifikat Echokardiographie und hämodynamische Funktionsdiagnostik",
              ],
      memberships: [
        "European Lifestyle Medicine Organisation (Geneva)",
        "General Medical Council (UK)",
        "Medical Council Greece",
        "Medical Council Cyprus"
      ],
      faqs: [
        {
          question: "Benötige ich eine Überweisung für die kardiologische Sprechstunde?",
          answer: "Im Standard-Krankenkassenmodell (freie Arztwahl) können Sie direkt einen Termin bei PD Dr. Kassar vereinbaren. Im Hausarzt- oder Telmed-Modell lassen Sie sich bitte eine kurze Überweisung von Ihrem Hausarzt ausstellen."
        },
        {
          question: "Welche kardiologischen Untersuchungen werden vor Ort durchgeführt?",
          answer: "In der Praxis Altstetten führen wir Ruhe-EKGs, Belastungs-EKGs (Fahrradergometrie), Langzeit-EKGs, 24h-Blutdruckmessungen und kardiale Labordiagnostik (u.a. Troponin, NT-proBNP) direkt durch."
        },
        {
          question: "Werden die kardiologischen Untersuchungen von der Grundversicherung bezahlt?",
          answer: "Ja, alle kardiologischen Fachabklärungen bei PD Dr. med. Mohammad Kassar sind Pflichtleistungen der Schweizer Grundversicherung (KVG) und werden von allen Kassen übernommen."
        },
        {
          question: "Wie schnell erhalte ich einen Termin bei akuten Herzbeschwerden?",
          answer: "Bei dringlichen Beschwerden wie unklarem Brustdruck oder Herzrasen vergeben wir kurzfristige Termine. Im lebensbedrohlichen Notfall wählen Sie bitte sofort die Notrufnummer 144."
        }
      ]
    },
    en: {
      name: "PD Dr. med. Mohammad Kassar",
      shortTitle: "Specialist in Cardiology & General Internal Medicine FMH",
      role: "Lead Cardiologist & Internal Medicine Specialist",
      specialty: "Cardiovascular Diseases & Internal Medicine",
      metaTitle: "PD Dr. Mohammad Kassar – Cardiologist Zurich",
      metaDescription: "PD Dr. med. Mohammad Kassar: FMH Cardiologist & General Internal Medicine specialist in Zurich Altstetten (Badenerstrasse 621). KVG accepted.",
      languages: ["German", "Arabic", "English"],
      bio: "PD Dr. med. Mohammad Kassar is an academic cardiologist (Privatdozent) holding dual Swiss board certifications (FMH) in Cardiology and General Internal Medicine. Practicing at Hausarztpraxis Altstetten on Badenerstrasse 621 in Zurich, he provides advanced outpatient cardiovascular care without hospital delays. With over 16 years of academic and clinical experience, Dr. Kassar specializes in the evaluation and therapy of arterial hypertension, cardiac arrhythmias, coronary artery disease, heart failure, and preventive heart check-ups. His clinic is equipped with modern electrocardiography, stress testing, and continuous monitoring.",
      philosophy: "The heart is the vital engine of human health. Timely diagnosis, accurate risk stratification, and preventive cardiology significantly lower the risk of cardiovascular events. I strive to provide every patient with clear explanations and personalized, evidence-based care.",
      competencies: [
        "Specialized cardiovascular consultations for chest pain, palpitations, and dyspnea",
        "Clinical management and medication titration for arterial hypertension",
        "Resting ECG, exercise stress testing (ergometry), and 24h/48h Holter monitoring",
        "24-hour ambulatory blood pressure monitoring (ABPM)",
        "Diagnosis and management of atrial fibrillation and cardiac arrhythmias",
        "Preoperative cardiac risk evaluations prior to elective surgery",
        "Preventive heart health check-ups and cardiovascular risk assessment",
        "Multilingual consultations in German, Arabic, and English"
      ],
      education: [
        "Medical Degree and Doctorate in Human Medicine (Dr. med.)",
        "Habilitation (Venia Legendi) in Cardiology – University Level",
        "FMH Board Certification in Cardiology",
        "FMH Board Certification in General Internal Medicine",
        "Senior Attending Physician experience in major Swiss cardiovascular centers"
      ],
      certifications: [
        "FMH Board Certification in Cardiology",
        "FMH Board Certification in General Internal Medicine",
        "Echocardiography and Hemodynamic Diagnostics Certification",
        "Radiation Protection and Diagnostic X-Ray Certification (KHM)"
      ],
      memberships: [
        "European Lifestyle Medicine Organisation (Geneva)",
        "General Medical Council (UK)",
        "Medical Council Greece",
        "Medical Council Cyprus"
      ],
      faqs: [
        {
          question: "Do I need a referral to see PD Dr. Mohammad Kassar?",
          answer: "Under the standard Swiss insurance model (free choice of doctor), you can book directly. If you have a GP or Telmed policy, request a referral from your primary care provider."
        },
        {
          question: "Which cardiac diagnostic tests are performed on-site?",
          answer: "At our Altstetten clinic, we perform resting ECGs, exercise stress testing (ergometry), long-term Holter ECGs, 24h blood pressure monitoring, and cardiac blood biomarkers (Troponin, NT-proBNP)."
        },
        {
          question: "Are cardiology services covered by Swiss basic health insurance?",
          answer: "Yes, all specialized cardiac evaluations by PD Dr. Kassar are mandatory benefits under Swiss basic health insurance (KVG / LAMal) and billed via the standard TARMED tariff."
        },
        {
          question: "Can consultations be held in English or Arabic?",
          answer: "Yes, PD Dr. Kassar provides fluent consultations in German, Arabic, and English, catering to international professionals, diplomats, and local residents."
        }
      ]
    }
  },
  zahran: {
    de: {
      name: "Dr. med. Amin Zahran",
      shortTitle: "Facharzt für Allgemeinmedizin & Lehrarzt",
      role: "Leitender Hausarzt Winterthur",
      specialty: "Allgemeine Innere Medizin & Akademische Lehre",
      metaTitle: "Dr. med. Amin Zahran – Hausarzt Winterthur",
      metaDescription: "Dr. med. Amin Zahran: Facharzt für Allgemeinmedizin & Lehrarzt in der Hausarztpraxis Winterthur (Eichgutpraxis). KVG.",
      languages: ["Deutsch", "Arabisch", "Englisch"],
      bio: "Dr. med. Amin Zahran ist Facharzt für Allgemeinmedizin und anerkannter akademischer Lehrarzt. Er leitet die ärztliche Betreuung in der Hausarztpraxis Winterthur (Eichgutpraxis, Eichgutstrasse 1). Mit über 10 Jahren ärztlicher Berufserfahrung widmet er sich der fundierten medizinischen Grundversorgung von Familien, Senioren und Berufstätigen. Als akademischer Lehrarzt engagiert er sich aktiv in der Aus- und Weiterbildung künftiger Mediziner und legt besonderen Wert auf leitliniengerechte, gewissenhafte Diagnostik und patientennahe Behandlungswege.",
      philosophy: "Gute Allgemeinmedizin erfordert fachliche Sorgfalt, Geduld und Menschlichkeit. Als Hausarzt begleite ich meine Patientinnen und Patienten oft über viele Jahre – bei alltäglichen Infekten ebenso wie bei komplexen chronischen Diagnosen.",
      competencies: [
        "Umfassende hausärztliche Grundversorgung für Familien und Einzelpersonen",
        "Akutsprechstunde und Notfallbehandlung nach Voranmeldung",
        "Betreuung geriatrischer Patientinnen und Patienten sowie Heimbetreuung",
        "Chronikerprogramme für Hypertonie, Diabetes mellitus und COPD",
        "Präoperative Untersuchungen und postoperative Wundkontrolle",
        "Fahreignungsabklärungen Stufe 1 und Senioren-Fahrtauglichkeit",
        "In-House Diagnostik: Praxislabor, EKG und Spirometrie (Lungenfunktion)",
        "Mehrsprachige Sprechstunden auf Deutsch und Arabisch"
      ],
      education: [
        "Studium der Humanmedizin mit erfolgreichem Staatsexamen und Promotion",
        "Facharztweiterbildung in Allgemeinmedizin und ambulanter Innerer Medizin",
        "Ernennung zum akademischen Lehrarzt für Allgemeinmedizin",
        "Regelmässige Fortbildungen in Notfallmedizin, Geriatrie und Praxislabor"
      ],
      certifications: [
        "Facharzt für Allgemeinmedizin",
        "Anerkannter Lehrarzttitel für Allgemeinmedizin",
        "Fähigkeitsausweis Praxislabor (KHM)",
        "Zertifikat Fahreignungsuntersuchungen"
      ],
      memberships: [
        "European Lifestyle Medicine Organisation (Geneva)",
        "General Medical Council (UK)",
        "Medical Council Greece",
        "Medical Council Cyprus"
      ],
      faqs: [
        {
          question: "An welchen Tagen ist Dr. med. Amin Zahran erreichbar?",
          answer: "Dr. Zahran praktiziert in der Hausarztpraxis Winterthur (Eichgutstrasse 1, 8400 Winterthur). Genaue Sprechstundentage können Sie online im Buchungskalender einsehen."
        },
        {
          question: "Nimmt Dr. Zahran neue Patientinnen und Patienten auf?",
          answer: "Ja, in der Hausarztpraxis Winterthur nimmt Dr. Zahran neue Patientinnen und Patienten für die hausärztliche Betreuung auf."
        },
        {
          question: "Werden Fahrtauglichkeitsprüfungen für Senioren durchgeführt?",
          answer: "Ja, Dr. Zahran führt offizielle Fahreignungsabklärungen gemäss den Richtlinien des Strassenverkehrsamts (StVA) zuverlässig und unkompliziert durch."
        },
        {
          question: "Sind die Behandlungen kassenanerkannt?",
          answer: "Ja, sämtliche Konsultationen und Untersuchungen werden über die obligatorische Grundversicherung (KVG) aller Schweizer Krankenkassen abgerechnet."
        }
      ]
    },
    en: {
      name: "Dr. med. Amin Zahran",
      shortTitle: "General Practitioner & Academic Teaching Physician",
      role: "Lead Family Physician Winterthur",
      specialty: "General Internal Medicine & Medical Education",
      metaTitle: "Dr. Amin Zahran – General Practitioner Winterthur",
      metaDescription: "Dr. med. Amin Zahran: Board-certified GP and academic teaching physician at Hausarztpraxis Winterthur. KVG.",
      languages: ["German", "Arabic", "English"],
      bio: "Dr. med. Amin Zahran is a board-certified general practitioner and recognized academic teaching physician. He provides primary healthcare at Hausarztpraxis Winterthur (Eichgutstrasse 1). With over a decade of clinical experience, Dr. Zahran delivers thorough, continuous medical care for families, seniors, and working professionals. As an academic teaching physician, he trains junior physicians and emphasizes evidence-based clinical protocols, compassionate listening, and accessible primary healthcare.",
      philosophy: "High-quality family medicine requires clinical thoroughness, patience, and genuine empathy. As a family doctor, I walk alongside my patients over many years, handling acute issues as well as complex chronic conditions.",
      competencies: [
        "Comprehensive primary family healthcare for individuals and families",
        "Walk-in urgent consultations for acute infections and minor injuries",
        "Geriatric healthcare management and continuous home care coordination",
        "Chronic disease management (hypertension, diabetes, asthma, COPD)",
        "Pre-operative clearance exams and post-surgical wound care",
        "Senior driving fitness assessments for Swiss road traffic authorities",
        "In-clinic diagnostic services: point-of-care laboratory, ECG, and spirometry",
        "Multilingual medical consultations in German, Arabic, and English"
      ],
      education: [
        "Medical Degree in Human Medicine and Doctoral Dissertation (Dr. med.)",
        "Postgraduate residency in General Practice and outpatient medicine",
        "Accreditation as Academic Teaching Physician for Primary Care",
        "Continuous medical training in emergency care and geriatric medicine"
      ],
      certifications: [
        "Board Certification in General Medicine",
        "Academic Teaching Physician Credential",
        "Certificate of Competence in Practice Laboratory (KHM)",
        "Certified Road Traffic Fitness Examiner"
      ],
      memberships: [
        "European Lifestyle Medicine Organisation (Geneva)",
        "General Medical Council (UK)",
        "Medical Council Greece",
        "Medical Council Cyprus"
      ],
      faqs: [
        {
          question: "Where does Dr. Amin Zahran see patients?",
          answer: "Dr. Zahran practices at Hausarztpraxis Winterthur (Eichgutstrasse 1, 8400 Winterthur). Consultation hours are available in the online booking tool."
        },
        {
          question: "Is Dr. Zahran accepting new family medicine patients?",
          answer: "Yes, Dr. Zahran is welcoming new patients for ongoing general medical care at both Winterthur and Wald ZH locations."
        },
        {
          question: "Can I take my official senior driving fitness test here?",
          answer: "Yes, Dr. Zahran conducts official medical driving fitness examinations required by the Swiss Road Traffic Office (StVA) efficiently and conveniently."
        },
        {
          question: "Are consultations covered by Swiss basic insurance (KVG / LAMal)?",
          answer: "Yes, all medical treatments and diagnostic tests are fully covered under mandatory Swiss basic insurance across all insurance providers."
        }
      ]
    }
  },
  alsaaydeh: {
    de: {
      name: "Dr. med. Jamil Alsaaydeh",
      shortTitle: "Facharzt für Urologie & Kinderurologie FMH",
      role: "Leitender Urologe UroHealth Center Zug & Dübendorf",
      specialty: "Urologie, Prostatavorsorge & Kinderurologie",
      metaTitle: "Dr. med. Jamil Alsaaydeh – Urologe Zug & Dübendorf",
      metaDescription: "Dr. med. Jamil Alsaaydeh: Facharzt für Urologie & Belegarzt am UroHealth Center Zug und in Dübendorf. Vorsorge & Nierensteine. KVG.",
      languages: ["Deutsch", "Arabisch", "Englisch", "Russisch"],
      bio: "Dr. med. Jamil Alsaaydeh ist Facharzt für Urologie und Kinderurologie sowie erfahrener operativer Belegarzt. Am UroHealth Center an der Baarerstrasse 82 in Zug sowie am Standort Dübendorf bietet er eine hochspezialisierte urologische Versorgung für Männer, Frauen und Kinder an. Mit über 14 Jahren Facharzterfahrung deckt er das gesamte Spektrum von der Prostatakrebs-Vorsorge über die Behandlung von Nierensteinen und Blasenfunktionsstörungen bis hin zu minimal-invasiven urologischen Eingriffen und Vasektomien ab. Er verbindet modernste sonographische und endoskopische Diagnostik mit einer einfühlsamen, diskreten Beratung.",
      philosophy: "Urologische Erkrankungen berühren oft sehr persönliche und sensible Lebensbereiche. Mein Ziel ist eine angstfreie, diskrete Atmosphäre, in der wir auf Basis modernster Diagnostik die schonendste und wirksamste Therapie für Sie finden.",
      competencies: [
        "Umfassende urologische Vorsorgeuntersuchungen und Prostatadiagnostik (PSA, Ultraschall)",
        "Diagnostik und minimal-invasive Therapie von Nieren-, Harnleiter- und Blasensteinen",
        "Abklärung und Behandlung von Blasenentleerungsstörungen, Inkontinenz und Zystitis",
        "Spezialisierte Männergesundheit: Erektionsstörungen, Testosteronmangel, Andrologie",
        "Kinderurologische Abklärungen (Hodenhochstand, Phimose, Enuresis)",
        "Ambulante Vasektomie (Samenleiterunterbindung) in lokaler Betäubung",
        "Urologische Onkologie: Nachsorge bei Prostata-, Blasen- und Nierentumoren",
        "Mehrsprachige urologische Fachberatung (Deutsch, Arabisch, Englisch, Russisch)"
      ],
      education: [
        "Studium der Humanmedizin und Facharztweiterbildung Urologie",
        "Facharzttitel für Urologie mit Schwerpunkt operative Urologie",
        "Schwerpunktausbildung in Kinderurologie und urologischer Sonographie",
        "Langjährige Tätigkeit als Belegarzt an führenden Privatkliniken in der Schweiz"
      ],
      certifications: [
        "Facharzt für Urologie FMH",
        "Schwerpunktzertifikat Kinderurologie",
        "Fähigkeitsausweis Ultraschall Urologie (SGUM)",
              ],
      memberships: [
        "European Lifestyle Medicine Organisation (Geneva)",
        "General Medical Council (UK)",
        "Medical Council Greece",
        "Medical Council Cyprus"
      ],
      faqs: [
        {
          question: "An welchen Standorten führt Dr. Alsaaydeh Sprechstunden durch?",
          answer: "Dr. med. Jamil Alsaaydeh empfängt Patientinnen und Patienten im UroHealth Center Zug (Baarerstrasse 82, 6300 Zug) sowie in der urologischen Sprechstunde in Dübendorf (Leepüntstrasse 5)."
        },
        {
          question: "Ab welchem Alter ist eine Prostatavorsorge empfehlenswert?",
          answer: "Wir empfehlen Männern ab dem 45. Lebensjahr (bei familiärer Vorbelastung ab 40) eine regelmässige Vorsorgeuntersuchung mittels PSA-Bluttest, Tastuntersuchung und Ultraschall."
        },
        {
          question: "Werden auch Frauen und Kinder urologisch behandelt?",
          answer: "Ja, Dr. Alsaaydeh behandelt Frauen bei wiederkehrenden Blasenentzündungen und Inkontinenz sowie Kinder bei urologischen Auffälligkeiten wie Hodenhochstand oder Bettnässen."
        },
        {
          question: "Werden urologische Behandlungen von der Grundversicherung bezahlt?",
          answer: "Ja, alle medizinisch indizierten urologischen Abklärungen und Therapien fallen unter die Schweizer Grundversicherung (KVG). Lediglich elektive Eingriffe wie die Vasektomie sind Selbstzahlerleistungen."
        }
      ]
    },
    en: {
      name: "Dr. med. Jamil Alsaaydeh",
      shortTitle: "Specialist in Urology & Pediatric Urology FMH",
      role: "Lead Urologist at Swiss UroHealth Center Zug & Dübendorf",
      specialty: "Urology, Prostate Health & Pediatric Urology",
      metaTitle: "Dr. Jamil Alsaaydeh – Urologist Zug & Dübendorf",
      metaDescription: "Dr. med. Jamil Alsaaydeh: Board-certified urologist at UroHealth Center Zug & Dübendorf. Prostate care, kidney stones & men's health. KVG.",
      languages: ["German", "Arabic", "English", "Russian"],
      bio: "Dr. med. Jamil Alsaaydeh is a Swiss board-certified specialist in urology and pediatric urology, as well as an experienced attending surgical physician. At the UroHealth Center on Baarerstrasse 82 in Zug and at the Dübendorf clinic, he provides specialized urological medical care for men, women, and children. With over 14 years of specialist practice, Dr. Alsaaydeh handles the full clinical spectrum: prostate screenings, kidney and bladder stone treatment, urinary incontinence, men's sexual health, and outpatient vasectomies, all delivered with discretion and modern diagnostic ultrasound.",
      philosophy: "Urological matters touch upon deeply sensitive aspects of life. I am committed to creating a reassuring, confidential atmosphere where state-of-the-art diagnostics guide the most gentle and effective treatment plan.",
      competencies: [
        "Comprehensive urological health screenings and prostate evaluations (PSA, ultrasound)",
        "Diagnosis and modern minimally invasive therapy for kidney, ureteral, and bladder stones",
        "Assessment and treatment of urinary tract disorders, incontinence, and chronic cystitis",
        "Men's health consultations: erectile dysfunction, testosterone deficiency, and vitality",
        "Pediatric urology diagnostics (undescended testes, phimosis, nocturnal enuresis)",
        "Outpatient no-scalpel vasectomy under comfortable local anesthesia",
        "Urological oncology follow-up for prostate, bladder, and kidney conditions",
        "Multilingual urological consultations in German, Arabic, English, and Russian"
      ],
      education: [
        "Medical Degree in Human Medicine and Specialist Residency in Urology",
        "Board Certification in Urology and Surgical Urological Interventions",
        "Subspecialty fellowships in Pediatric Urology and Urological Sonography",
        "Senior attending physician privileges at leading Swiss private hospital centers"
      ],
      certifications: [
        "FMH Board Certification in Urology",
        "Subspecialty Credential in Pediatric Urology",
        "Certificate of Competence in Urological Ultrasound (SGUM)",
        "Radiation Safety & Diagnostic X-Ray Certification (KHM)"
      ],
      memberships: [
        "European Lifestyle Medicine Organisation (Geneva)",
        "General Medical Council (UK)",
        "Medical Council Greece",
        "Medical Council Cyprus"
      ],
      faqs: [
        {
          question: "Where can I consult Dr. Jamil Alsaaydeh?",
          answer: "Dr. Alsaaydeh consults at the UroHealth Center in Zug (Baarerstrasse 82, 6300 Zug) and provides specialized urological clinic days in Dübendorf (Leepüntstrasse 5)."
        },
        {
          question: "When should men schedule their first prostate screening?",
          answer: "We recommend men begin annual prostate screenings from age 45 (or age 40 with a family history) including PSA blood testing, physical exam, and modern ultrasound."
        },
        {
          question: "Does Dr. Alsaaydeh treat female and pediatric urology conditions?",
          answer: "Yes, Dr. Alsaaydeh treats women suffering from recurrent bladder infections or pelvic floor incontinence, as well as children with bedwetting, phimosis, or undescended testes."
        },
        {
          question: "Are consultations covered by Swiss basic health insurance (KVG / LAMal)?",
          answer: "Yes, all medically necessary urological consultations, tests, and treatments are covered by standard Swiss health insurance. Elective procedures such as vasectomies are self-pay."
        }
      ]
    }
  },
  bachtsetzis: {
    de: {
      name: "Dr. med. (CY) Christos Sergios Bachtsetzis",
      shortTitle: "Allgemeinmedizin & Longevity-Medizin",
      role: "Spezialist für Prävention & Biohacking",
      specialty: "Präventivmedizin, Longevity & Vitaltherapien",
      metaTitle: "Dr. Christos Bachtsetzis – Longevity Medizin",
      metaDescription: "Dr. med. (CY) Christos Bachtsetzis: Spezialist für Allgemeinmedizin, Longevity, IV-Infusionen und Biohacking in Zürich (Seefeld & Altstetten). KVG.",
      languages: ["Deutsch", "Englisch", "Griechisch"],
      bio: "Dr. med. (CY) Christos Sergios Bachtsetzis ist ein international ausgebildeter Mediziner mit Schwerpunkt auf Allgemeinmedizin, Longevity-Medizin und moderner Gesundheitsoptimierung. In den Praxen Zürich Seefeld und Zürich Altstetten verbindet er klassische evidenzbasierte Grundversorgung mit innovativen Konzepten aus der funktionellen Medizin und dem medizinischen Biohacking. Mit über 12 Jahren praktischer Erfahrung unterstützt er Menschen dabei, ihre Vitalität proaktiv zu steigern, zelluläre Alterungsprozesse zu verlangsamen und chronischen Erkrankungen gezielt vorzubeugen. Zu seinen Behandlungsschwerpunkten gehören intravenöse Nährstoff- und NAD+-Infusionen, Mitochondrientherapien, Peptidtherapie und personalisierte Vitalstoffanalysen.",
      philosophy: "Gesundheit ist nicht nur die Abwesenheit von Krankheit, sondern ein Zustand maximaler Vitalität und Zellenergie. Durch die Kombination moderner Labordiagnostik mit wissenschaftlich fundierten Longevity-Therapien helfen wir dem Körper, sich selbst optimal zu regenerieren.",
      competencies: [
        "Allgemeinmedizinische Grundversorgung und umfassende Gesundheitsberatung",
        "Longevity- und Healthy-Aging-Konzepte zur Förderung der biologischen Langlebigkeit",
        "Intravenöse Vitalstoff-Infusionen (u.a. hochdosiertes Vitamin C, NAD+, Glutathion)",
        "Mitochondrien-Health-Check und Analyse des zellulären Energiestoffwechsels",
        "Peptidtherapie und regenerative Therapieverfahren nach Schweizer Richtlinien",
        "Hormonoptimierung und Abklärung chronischer Müdigkeitszustände",
        "Mikronährstoffdiagnostik und personalisierte Supplementierungspläne",
        "Mehrsprachige Betreuung auf Deutsch, Englisch und Griechisch"
      ],
      education: [
        "Studium der Humanmedizin mit erfolgreichem universitärem Abschluss",
        "Spezialisierung in Allgemeinmedizin und klinischer Notfallversorgung",
        "Internationale Fortbildungen in Longevity Medicine, funktioneller Medizin und Biohacking",
        "Zertifizierte Weiterbildungen in Infusionstherapie und regenerativer Medizin"
      ],
      certifications: [
        "Diplom Allgemeinmedizin",
        "Zertifikat Longevity Medicine & Cellular Optimization",
        "Fähigkeitsausweis Praxislabor (KHM)",
        "Zertifikat Intravenöse Nährstofftherapie"
      ],
      memberships: [
        "European Lifestyle Medicine Organisation (Geneva)",
        "General Medical Council (UK)",
        "Medical Council Greece",
        "Medical Council Cyprus"
      ],
      faqs: [
        {
          question: "Was bedeutet Longevity-Medizin in der Praxis?",
          answer: "Longevity-Medizin zielt darauf ab, die Gesundheitsspanne (Healthspan) zu verlängern. Wir analysieren Entzündungs- und Stoffwechselmarker und nutzen evidenzbasierte Therapien wie NAD+-Infusionen oder Vitalstoff-Drips, um Zellalterung und Leistungsabfall aktiv entgegenzuwirken."
        },
        {
          question: "An welchen Standorten praktiziert Dr. Christos Bachtsetzis?",
          answer: "Dr. Bachtsetzis empfängt Patientinnen und Patienten in der Hausarztpraxis Seefeld (Seefeldstrasse 187, 8008 Zürich) sowie in der Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zürich, wegen Weiterbildung)."
        },
        {
          question: "Können auch allgemeine hausärztliche Anliegen besprochen werden?",
          answer: "Ja, Dr. Bachtsetzis ist vollumfänglich als Allgemeinmediziner tätig und betreut akute Infekte, Wunden, Check-ups und Routineanliegen ebenso wie spezialisierte Vitalitätsfragen."
        },
        {
          question: "Welche Leistungen werden von der Grundversicherung bezahlt?",
          answer: "Allgemeinmedizinische Konsultationen und medizinisch indizierte Diagnostik werden über die Grundversicherung (KVG) abgerechnet. Spezifische Longevity-Infusionen (z.B. NAD+ oder Spezialdrips) sind individuelle Zusatz- oder Selbstzahlerleistungen."
        }
      ]
    },
    en: {
      name: "Dr. med. (CY) Christos Sergios Bachtsetzis",
      shortTitle: "General Medicine & Longevity Specialist",
      role: "Specialist in Preventive Medicine & Biohacking",
      specialty: "Preventive Healthcare, Longevity & IV Therapies",
      metaTitle: "Dr. Christos Bachtsetzis – Longevity Medicine",
      metaDescription: "Dr. med. (CY) Christos Bachtsetzis: Specialist in general medicine, longevity therapies, IV drips and biohacking in Zurich (Seefeld & Altstetten). KVG.",
      languages: ["English", "German", "Greek"],
      bio: "Dr. med. (CY) Christos Sergios Bachtsetzis is an internationally trained physician specializing in general medicine, longevity medicine, and scientific biohacking. Practicing at our Zurich Seefeld and Zurich Altstetten clinics, he merges classical evidence-based family medicine with innovative protocols from cellular and functional medicine. With over 12 years of clinical experience, Dr. Bachtsetzis helps patients optimize physical performance, slow down biological aging processes, and prevent chronic metabolic diseases. His therapeutic focus includes customized intravenous nutrient drips, NAD+ infusions, mitochondrial support, and comprehensive biomarker evaluations.",
      philosophy: "True health is far more than the mere absence of disease; it is the state of peak cellular vitality. By pairing comprehensive medical diagnostics with proven longevity interventions, we empower the human body to repair, thrive, and age gracefully.",
      competencies: [
        "General primary care consultations and long-term family medical care",
        "Comprehensive longevity and healthy aging programs to extend healthspan",
        "Targeted intravenous micronutrient infusions (high-dose Vitamin C, NAD+, Glutathione)",
        "Mitochondrial function testing and cellular energy metabolism assessments",
        "Peptide therapy and regenerative medicine protocols under Swiss regulatory guidelines",
        "Hormone balance optimization and evaluation of chronic fatigue syndrome",
        "Advanced nutritional biomarker diagnostics and individualized supplementation plans",
        "Multilingual medical consultations in English, German, and Greek"
      ],
      education: [
        "Medical Degree in Human Medicine with university honors",
        "Specialist postgraduate residency in General Medicine and Urgent Care",
        "International advanced training in Longevity Medicine, Functional Medicine & Biohacking",
        "Certified clinical training in Intravenous Micronutrient Therapy"
      ],
      certifications: [
        "Diploma in General Medicine",
        "Certificate in Longevity Medicine & Cellular Optimization",
        "Certificate of Competence in Practice Laboratory (KHM)",
        "Intravenous Nutrient Therapy Certification"
      ],
      memberships: [
        "European Lifestyle Medicine Organisation (Geneva)",
        "General Medical Council (UK)",
        "Medical Council Greece",
        "Medical Council Cyprus"
      ],
      faqs: [
        {
          question: "What does longevity medicine involve at Praxen Jerumed?",
          answer: "Longevity medicine focuses on optimizing healthspan. Through biomarker analysis, mitochondrial testing, and therapies like NAD+ and antioxidant IV infusions, we proactively target cellular aging and fatigue."
        },
        {
          question: "Where does Dr. Christos Bachtsetzis consult?",
          answer: "Dr. Bachtsetzis sees patients at Hausarztpraxis Seefeld (Seefeldstrasse 187, 8008 Zurich) and at Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zurich, due to continuing medical education). Appointments can be booked online."
        },
        {
          question: "Can I see Dr. Bachtsetzis for routine general health issues?",
          answer: "Yes, Dr. Bachtsetzis is fully active as a primary care family physician, handling routine check-ups, acute ailments, and chronic conditions alongside specialized longevity consultations."
        },
        {
          question: "Which treatments are covered by Swiss basic insurance (KVG)?",
          answer: "All routine general medical visits and diagnostic workups are covered by Swiss basic health insurance (KVG). Specialized longevity infusions and tailored wellness drips are provided on a self-pay basis."
        }
      ]
    }
  }
};
