export interface LocalizedDoctorProfile {
  name: string;
  shortTitle: string;
  specialty: string;
  languages: string[];
  bio: string;
  philosophy: string;
  competencies: string[];
  /** Verified training only. Leave empty when nothing is confirmed: the section is then hidden. */
  education: string[];
  faqs: { question: string; answer: string }[];
}

export const doctorProfiles: Record<string, { de: LocalizedDoctorProfile; en: LocalizedDoctorProfile }> = {
  abuawad: {
    de: {
      name: "Dipl. Arzt Awad Abuawad",
      shortTitle: "Praktischer Arzt",
      specialty: "Hausärztliche Grundversorgung",
      languages: ["Deutsch", "Arabisch"],
      bio: "Dipl. Arzt Awad Abuawad ist Praktischer Arzt bei Praxen Jerumed. Er ist in allen fünf Praxen tätig: Zürich Altstetten (Badenerstrasse 621), Zürich Seefeld (Seefeldstrasse 187), Dübendorf (Leepüntstrasse 5), Winterthur (Eichgutstrasse 1) und Praxis Felsenau in Wald ZH (Rosenthalstrasse 7a). Er betreut Patientinnen und Patienten in der hausärztlichen Grundversorgung – von der Vorsorgeuntersuchung über chronische Erkrankungen bis zu akuten Beschwerden. Die Sprechstunde findet auf Deutsch und Arabisch statt.",
      philosophy: "Eine vertrauensvolle Arzt-Patienten-Beziehung basiert auf aufmerksamem Zuhören, schneller Diagnostik und transparenter Beratung. In unserem Praxisnetzwerk stellen wir sicher, dass jeder Patient ohne bürokratische Hürden zeitnah eine qualifizierte medizinische Behandlung erhält.",
      competencies: [
        "Umfassende hausärztliche Grundversorgung für Erwachsene und Jugendliche",
        "Abklärung akuter Beschwerden mit Termin",
        "Diagnostik und Therapie chronischer Krankheiten (Bluthochdruck, Diabetes, Asthma)",
        "Praxiseigene Labordiagnostik (Blutbild, CRP, Troponin)",
        "Intravenöse Infusionstherapien (u.a. Eiseninfusionen bei Ferritinmangel)",
        "Wundversorgung, Nahttechnik und kleinchirurgische Eingriffe",
        "Medizinische Check-ups und Vorsorgeuntersuchungen gemäss KVG",
        "Fahreignungsabklärungen Stufen 1 bis 3 (StVA)",
        "Mehrsprachige Konsultationen auf Deutsch und Arabisch (طبيب عام عربي في سويسرا)"
      ],
      education: [
        "Staatsexamen in Deutschland (2014)",
        "Anerkennung in der Schweiz (2016)",
        "Eidgenössischer Titel Praktischer Arzt (2018)",
        "Fähigkeitsausweis Praxislabor (KHM)"
      ],
      faqs: [
        {
          question: "Nimmt Dipl. Arzt Awad Abuawad neue Patientinnen und Patienten auf?",
          answer: "Ja, neue Patientinnen und Patienten können einen Termin in Zürich Altstetten, Zürich Seefeld, Dübendorf, Winterthur und in der Praxis Felsenau in Wald ZH vereinbaren – online oder telefonisch."
        },
        {
          question: "Was mache ich bei akuten Beschwerden?",
          answer: "Die Sprechstunde findet nur mit Termin statt. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Ausserhalb der Öffnungszeiten erreichen Sie im Kanton Zürich das AERZTEFON unter 0800 33 66 55, bei Lebensgefahr wählen Sie 144."
        },
        {
          question: "Werden die Konsultationen von der Krankenkasse bezahlt?",
          answer: "Die ärztliche Behandlung wird über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt."
        },
        {
          question: "In welchen Sprachen findet die Behandlung statt?",
          answer: "Dipl. Arzt Awad Abuawad bietet Konsultationen auf Deutsch und Arabisch an."
        }
      ]
    },
    en: {
      name: "Dipl. Arzt Awad Abuawad",
      shortTitle: "General Practitioner (Praktischer Arzt)",
      specialty: "Primary Care",
      languages: ["German", "Arabic"],
      bio: "Dipl. Arzt Awad Abuawad is a general practitioner (Praktischer Arzt) at Praxen Jerumed. He works at all five practices: Zurich Altstetten (Badenerstrasse 621), Zurich Seefeld (Seefeldstrasse 187), Dübendorf (Leepüntstrasse 5), Winterthur (Eichgutstrasse 1) and Praxis Felsenau in Wald ZH (Rosenthalstrasse 7a). He looks after patients in primary care – from preventive check-ups and chronic conditions to acute complaints. Consultations are held in German and Arabic.",
      philosophy: "A trusting physician-patient relationship starts with active listening, clear diagnostics, and transparent communication. Our network ensures that every patient receives prompt, high-quality medical care without unnecessary bureaucratic barriers.",
      competencies: [
        "Comprehensive primary care for adults and adolescents",
        "Assessment of acute complaints by appointment",
        "Management of chronic medical conditions (hypertension, diabetes, asthma)",
        "On-site laboratory diagnostics (blood counts, CRP, troponin)",
        "Intravenous infusion therapy (including iron infusions for low ferritin)",
        "Wound care, suturing and minor surgical procedures",
        "Medical check-ups and preventive examinations under KVG",
        "Driver fitness assessments levels 1 to 3 (StVA)",
        "Consultations in German and Arabic (طبيب عام عربي في سويسرا)"
      ],
      education: [
        "State examination in Germany (2014)",
        "Recognition in Switzerland (2016)",
        "Federal title Praktischer Arzt (2018)",
        "Certificate of competence in practice laboratory (KHM)"
      ],
      faqs: [
        {
          question: "Is Dipl. Arzt Awad Abuawad accepting new patients?",
          answer: "Yes, new patients can book an appointment in Zurich Altstetten, Zurich Seefeld, Dübendorf, Winterthur and at Praxis Felsenau in Wald ZH – online or by phone."
        },
        {
          question: "What do I do if I have acute symptoms?",
          answer: "Consultations are by appointment only. For acute symptoms we look for an appointment as soon as possible, if possible on the same day. Outside opening hours, call AERZTEFON on 0800 33 66 55 in the canton of Zurich, or 144 if life is in danger."
        },
        {
          question: "Are consultations covered by Swiss health insurance?",
          answer: "Medical treatment is billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment."
        },
        {
          question: "Which languages are spoken during consultations?",
          answer: "Dipl. Arzt Awad Abuawad offers consultations in German and Arabic."
        }
      ]
    }
  },
  rodriguez: {
    de: {
      name: "Dr. med. (RO) Saskia Rodriguez",
      shortTitle: "Praktische Ärztin",
      specialty: "Hausärztliche Grundversorgung & Frauengesundheit",
      languages: ["Deutsch", "Spanisch", "Englisch", "Französisch", "Rumänisch"],
      bio: "Dr. med. (RO) Saskia Rodriguez ist Praktische Ärztin bei Praxen Jerumed. Sie ist in Zürich Altstetten (Badenerstrasse 621), in Dübendorf (Leepüntstrasse 5) und in der Praxis Felsenau in Wald ZH (Rosenthalstrasse 7a) tätig. Neben der hausärztlichen Grundversorgung gehören Frauengesundheit und Vorsorge zu ihren Themen. Sie betreut Patientinnen und Patienten auf Deutsch, Spanisch, Englisch, Französisch und Rumänisch.",
      philosophy: "Medizin bedeutet für mich, dem Menschen mit Empathie und wissenschaftlicher Präzision zu begegnen. Eine offene Atmosphäre und individuelle Vorsorgepläne stärken die langfristige Gesundheit und Lebensqualität meiner Patientinnen und Patienten.",
      competencies: [
        "Hausärztliche Grundversorgung und Familienmedizin für alle Altersgruppen",
        "Sprechstunde für Frauengesundheit und hormonelle Balance",
        "Präventivmedizin, Gesundheits-Check-ups und Vitalitätsberatung",
        "Diagnostik und Eiseninfusionen bei Eisenmangelanämie",
        "Behandlung akuter und chronischer Erkrankungen im ambulanten Bereich",
        "Fahreignungsabklärungen Stufen 1 bis 3 (StVA)",
        "Reisemedizinische Beratung und Impfstatus-Überprüfung",
        "Praxiseigene Labordiagnostik",
        "Mehrsprachige Betreuung für internationale Patientinnen und Patienten (Doctora en Zúrich)"
      ],
      education: [
        "Staatsexamen in Rumänien (2015)",
        "Anerkennung in der Schweiz (2017)",
        "Eidgenössischer Weiterbildungstitel Praktische Ärztin",
        "Fähigkeitsausweis Praxislabor (KHM)"
      ],
      faqs: [
        {
          question: "An welchen Standorten praktiziert Dr. med. (RO) Saskia Rodriguez?",
          answer: "Dr. med. (RO) Saskia Rodriguez ist in der Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zürich), in der Hausarztpraxis Dübendorf (Leepüntstrasse 5, 8600 Dübendorf) und in der Praxis Felsenau (Rosenthalstrasse 7a, 8636 Wald ZH) tätig."
        },
        {
          question: "Bietet sie Beratungen zur Frauengesundheit an?",
          answer: "Ja, sie berät zu Frauengesundheit, Menstruationsbeschwerden, hormoneller Umstellung, Eisenmangel sowie Vorsorgeuntersuchungen."
        },
        {
          question: "Werden Konsultationen auf Spanisch oder Englisch angeboten?",
          answer: "Ja, Dr. med. (RO) Saskia Rodriguez spricht Deutsch, Spanisch, Englisch, Französisch und Rumänisch."
        },
        {
          question: "Sind die Leistungen über die Grundversicherung (KVG) abgedeckt?",
          answer: "Die hausärztliche Konsultation wird über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt."
        }
      ]
    },
    en: {
      name: "Dr. med. (RO) Saskia Rodriguez",
      shortTitle: "General Practitioner (Praktische Ärztin)",
      specialty: "Primary Care & Women's Health",
      languages: ["German", "Spanish", "English", "French", "Romanian"],
      bio: "Dr. med. (RO) Saskia Rodriguez is a general practitioner (Praktische Ärztin) at Praxen Jerumed. She works in Zurich Altstetten (Badenerstrasse 621), in Dübendorf (Leepüntstrasse 5) and at Praxis Felsenau in Wald ZH (Rosenthalstrasse 7a). Alongside primary care, women's health and prevention are among her topics. She looks after patients in German, Spanish, English, French and Romanian.",
      philosophy: "True healthcare combines scientific diligence with human empathy. I believe in fostering open communication so that patients feel genuinely understood and empowered to take proactive control of their health.",
      competencies: [
        "Primary care and family medicine for all ages",
        "Consultations for women's health and hormonal balance",
        "Preventive medicine, health check-ups and wellbeing advice",
        "Iron deficiency diagnostics and iron infusions",
        "Outpatient treatment of acute and chronic conditions",
        "Driver fitness assessments levels 1 to 3 (StVA)",
        "Travel medicine advice and vaccination checks",
        "On-site laboratory diagnostics",
        "Multilingual care for international patients (Doctora que habla español en Zúrich)"
      ],
      education: [
        "State examination in Romania (2015)",
        "Recognition in Switzerland (2017)",
        "Federal postgraduate title Praktische Ärztin",
        "Certificate of competence in practice laboratory (KHM)"
      ],
      faqs: [
        {
          question: "At which practices does Dr. med. (RO) Saskia Rodriguez see patients?",
          answer: "Dr. med. (RO) Saskia Rodriguez works at Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zurich), Hausarztpraxis Dübendorf (Leepüntstrasse 5, 8600 Dübendorf) and Praxis Felsenau (Rosenthalstrasse 7a, 8636 Wald ZH)."
        },
        {
          question: "Does she offer consultations on women's health?",
          answer: "Yes, she advises on women's health, menstrual complaints, hormonal changes, iron deficiency and preventive examinations."
        },
        {
          question: "Are consultations available in Spanish or English?",
          answer: "Yes, Dr. med. (RO) Saskia Rodriguez speaks German, Spanish, English, French and Romanian."
        },
        {
          question: "Is treatment covered by basic insurance (KVG / LAMal)?",
          answer: "Primary care consultations are billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment."
        }
      ]
    }
  },
  kassar: {
    de: {
      name: "PD Dr. med. Mohammad Kassar",
      shortTitle: "Facharzt für Kardiologie, Privatdozent",
      specialty: "Kardiologie",
      languages: ["Deutsch", "Arabisch", "Englisch"],
      bio: "PD Dr. med. Mohammad Kassar ist Facharzt für Kardiologie und Privatdozent. Er ist in der Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zürich) und in der Hausarztpraxis Winterthur (Eichgutstrasse 1, 8400 Winterthur) tätig. Er klärt Bluthochdruck, Herzrhythmusstörungen, koronare Herzkrankheit, Herzklappenfehler und Herzinsuffizienz ab und begleitet die Behandlung. Die Sprechstunde findet auf Deutsch, Arabisch und Englisch statt.",
      philosophy: "Das Herz ist der Motor unseres Lebens. Prävention und frühzeitige kardiologische Abklärung verhindern schwerwiegende Folgeerkrankungen. Mein Ziel ist eine exakte, leitliniengerechte Diagnose gepaart mit individuellen, verständlichen Therapiekonzepten.",
      competencies: [
        "Kardiologische Abklärungen bei Brustschmerz, Atemnot und Schwindel",
        "Diagnostik und medikamentöse Einstellung von Bluthochdruck (Hypertonie)",
        "Ruhe-EKG, Belastungs-EKG (Ergometrie) und 24h-Holter-Langzeit-EKG",
        "24-Stunden-Blutdruckmessung (ABDM)",
        "Diagnostik und Verlaufskontrolle von Herzrhythmusstörungen und Vorhofflimmern",
        "Präoperative kardiale Risikoabklärungen vor chirurgischen Eingriffen",
        "Kardiovaskuläre Vorsorgeuntersuchungen und Herzinfarkt-Prävention",
        "Kardiologische Konsultationen auf Deutsch, Arabisch und Englisch"
      ],
      education: [
        "Staatsexamen in Deutschland (2015)",
        "Anerkennung in der Schweiz (2017)",
        "Eidgenössischer Facharzttitel Kardiologie (2023)",
        "Privatdozent"
      ],
      faqs: [
        {
          question: "Benötige ich eine Überweisung für die kardiologische Sprechstunde?",
          answer: "Im Standard-Krankenkassenmodell (freie Arztwahl) können Sie direkt einen Termin bei PD Dr. med. Mohammad Kassar vereinbaren. Im Hausarzt- oder Telmed-Modell lassen Sie sich bitte eine kurze Überweisung von Ihrem Hausarzt ausstellen."
        },
        {
          question: "An welchen Standorten ist PD Dr. med. Mohammad Kassar tätig?",
          answer: "PD Dr. med. Mohammad Kassar ist in der Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zürich) und in der Hausarztpraxis Winterthur (Eichgutstrasse 1, 8400 Winterthur) tätig."
        },
        {
          question: "Werden die kardiologischen Untersuchungen von der Grundversicherung bezahlt?",
          answer: "Medizinisch notwendige kardiologische Abklärungen werden über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt."
        },
        {
          question: "Wie schnell erhalte ich einen Termin bei akuten Herzbeschwerden?",
          answer: "Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Bei Brustschmerz, Atemnot oder anderer Lebensgefahr wählen Sie bitte sofort die Notrufnummer 144."
        }
      ]
    },
    en: {
      name: "PD Dr. med. Mohammad Kassar",
      shortTitle: "Specialist in Cardiology, Privatdozent",
      specialty: "Cardiology",
      languages: ["German", "Arabic", "English"],
      bio: "PD Dr. med. Mohammad Kassar is a specialist in cardiology and Privatdozent. He works at Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zurich) and Hausarztpraxis Winterthur (Eichgutstrasse 1, 8400 Winterthur). He assesses high blood pressure, cardiac arrhythmias, coronary artery disease, valve disease and heart failure, and accompanies treatment. Consultations are held in German, Arabic and English.",
      philosophy: "The heart is the vital engine of human health. Timely diagnosis, accurate risk stratification, and preventive cardiology significantly lower the risk of cardiovascular events. I strive to provide every patient with clear explanations and personalized, evidence-based care.",
      competencies: [
        "Cardiology assessments for chest pain, shortness of breath and dizziness",
        "Diagnosis and medication management of high blood pressure (hypertension)",
        "Resting ECG, exercise stress testing (ergometry) and 24h Holter monitoring",
        "24-hour ambulatory blood pressure monitoring (ABPM)",
        "Diagnosis and follow-up of cardiac arrhythmias and atrial fibrillation",
        "Preoperative cardiac risk assessment before surgery",
        "Cardiovascular check-ups and heart attack prevention",
        "Cardiology consultations in German, Arabic and English"
      ],
      education: [
        "State examination in Germany (2015)",
        "Recognition in Switzerland (2017)",
        "Federal specialist title in Cardiology (2023)",
        "Privatdozent"
      ],
      faqs: [
        {
          question: "Do I need a referral for a cardiology consultation?",
          answer: "Under the standard insurance model (free choice of doctor), you can book directly with PD Dr. med. Mohammad Kassar. With a GP or Telmed model, please ask your family doctor for a short referral."
        },
        {
          question: "At which practices does PD Dr. med. Mohammad Kassar work?",
          answer: "PD Dr. med. Mohammad Kassar works at Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zurich) and Hausarztpraxis Winterthur (Eichgutstrasse 1, 8400 Winterthur)."
        },
        {
          question: "Are cardiology examinations covered by basic insurance?",
          answer: "Medically necessary cardiology assessments are billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment."
        },
        {
          question: "How quickly can I get an appointment for acute heart symptoms?",
          answer: "For acute symptoms we look for an appointment as soon as possible, if possible on the same day. For chest pain, shortness of breath or any other danger to life, call 144 immediately."
        }
      ]
    }
  },
  zahran: {
    de: {
      name: "Dr. med. Amin Zahran",
      shortTitle: "Facharzt für Allgemeine Innere Medizin",
      specialty: "Allgemeine Innere Medizin",
      languages: ["Deutsch", "Arabisch"],
      bio: "Dr. med. Amin Zahran ist Facharzt für Allgemeine Innere Medizin. Er ist in der Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zürich) und in der Hausarztpraxis Seefeld (Seefeldstrasse 187, 8008 Zürich) tätig. Er betreut Familien, Seniorinnen und Senioren sowie Berufstätige in der hausärztlichen Grundversorgung. Die Sprechstunde findet auf Deutsch und Arabisch statt.",
      philosophy: "Gute Hausarztmedizin erfordert fachliche Sorgfalt, Geduld und Menschlichkeit. Als Hausarzt begleite ich meine Patientinnen und Patienten oft über viele Jahre – bei alltäglichen Infekten ebenso wie bei komplexen chronischen Diagnosen.",
      competencies: [
        "Umfassende hausärztliche Grundversorgung für Familien und Einzelpersonen",
        "Abklärung akuter Beschwerden mit Termin",
        "Betreuung älterer Patientinnen und Patienten",
        "Behandlung von Hypertonie, Diabetes mellitus und COPD",
        "Präoperative Untersuchungen und postoperative Wundkontrolle",
        "Fahreignungsabklärungen Stufe 1 und Senioren-Fahrtauglichkeit",
        "Diagnostik in der Praxis: Labor, EKG und Spirometrie (Lungenfunktion)",
        "Sprechstunden auf Deutsch und Arabisch"
      ],
      education: [
        "Eidgenössischer Facharzttitel Allgemeine Innere Medizin (2004)",
        "Fähigkeitsausweis Praxislabor (KHM)"
      ],
      faqs: [
        {
          question: "An welchen Standorten praktiziert Dr. med. Amin Zahran?",
          answer: "Dr. med. Amin Zahran ist in der Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zürich) und in der Hausarztpraxis Seefeld (Seefeldstrasse 187, 8008 Zürich) tätig."
        },
        {
          question: "Nimmt Dr. Zahran neue Patientinnen und Patienten auf?",
          answer: "Ja, neue Patientinnen und Patienten können online oder telefonisch einen Termin vereinbaren."
        },
        {
          question: "Werden Fahrtauglichkeitsprüfungen für Senioren durchgeführt?",
          answer: "Ja, Dr. Zahran führt Fahreignungsabklärungen gemäss den Richtlinien des Strassenverkehrsamts (StVA) durch."
        },
        {
          question: "Sind die Behandlungen kassenanerkannt?",
          answer: "Ja, die ärztliche Behandlung wird über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt."
        }
      ]
    },
    en: {
      name: "Dr. med. Amin Zahran",
      shortTitle: "Specialist in General Internal Medicine",
      specialty: "General Internal Medicine",
      languages: ["German", "Arabic"],
      bio: "Dr. med. Amin Zahran is a specialist in general internal medicine. He works at Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zurich) and Hausarztpraxis Seefeld (Seefeldstrasse 187, 8008 Zurich). He looks after families, seniors and working people in primary care. Consultations are held in German and Arabic.",
      philosophy: "High-quality family medicine requires clinical thoroughness, patience, and genuine empathy. As a family doctor, I walk alongside my patients over many years, handling acute issues as well as complex chronic conditions.",
      competencies: [
        "Comprehensive primary care for families and individuals",
        "Assessment of acute complaints by appointment",
        "Care for older patients",
        "Treatment of hypertension, diabetes mellitus and COPD",
        "Pre-operative examinations and post-operative wound checks",
        "Driver fitness assessments level 1 and for seniors",
        "In-practice diagnostics: laboratory, ECG and spirometry (lung function)",
        "Consultations in German and Arabic"
      ],
      education: [
        "Federal specialist title in General Internal Medicine (2004)",
        "Certificate of competence in practice laboratory (KHM)"
      ],
      faqs: [
        {
          question: "At which practices does Dr. med. Amin Zahran work?",
          answer: "Dr. med. Amin Zahran works at Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zurich) and Hausarztpraxis Seefeld (Seefeldstrasse 187, 8008 Zurich)."
        },
        {
          question: "Is Dr. Zahran accepting new patients?",
          answer: "Yes, new patients can book an appointment online or by phone."
        },
        {
          question: "Are driving fitness examinations for seniors available?",
          answer: "Yes, Dr. Zahran carries out driver fitness assessments according to the guidelines of the road traffic office (StVA)."
        },
        {
          question: "Is treatment recognised by health insurance?",
          answer: "Yes, medical treatment is billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment."
        }
      ]
    }
  },
  alsaaydeh: {
    de: {
      name: "Dr. med. Jamil Alsaaydeh",
      shortTitle: "Facharzt für Urologie FMH",
      specialty: "Urologie",
      languages: ["Deutsch", "Englisch", "Russisch", "Arabisch"],
      bio: "Dr. med. Jamil Alsaaydeh ist Facharzt für Urologie FMH. Bei Praxen Jerumed ist er in der Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zürich) und in der Hausarztpraxis Winterthur (Eichgutstrasse 1, 8400 Winterthur) tätig. Er behandelt Männer und Frauen – von der Prostatavorsorge über Nierensteine und Blasenbeschwerden bis zur Vasektomie. Die Sprechstunde findet auf Deutsch, Englisch, Russisch und Arabisch statt.",
      philosophy: "Urologische Erkrankungen berühren oft sehr persönliche und sensible Lebensbereiche. Mein Ziel ist eine angstfreie, diskrete Atmosphäre, in der wir auf Basis moderner Diagnostik die schonendste und wirksamste Therapie für Sie finden.",
      competencies: [
        "Urologische Vorsorgeuntersuchungen und Prostatadiagnostik (PSA, Ultraschall)",
        "Diagnostik und Therapie von Nieren-, Harnleiter- und Blasensteinen",
        "Abklärung und Behandlung von Blasenentleerungsstörungen, Inkontinenz und Zystitis",
        "Männergesundheit: Erektionsstörungen, Testosteronmangel, Andrologie",
        "Ambulante Vasektomie (Samenleiterunterbindung) in lokaler Betäubung",
        "Urologische Onkologie: Nachsorge bei Prostata-, Blasen- und Nierentumoren",
        "Urologische Beratung auf Deutsch, Englisch, Russisch und Arabisch"
      ],
      education: [
        "Medizinstudium in Charkiw, Ukraine",
        "Promotion (2006)",
        "Facharzt für Urologie FMH"
      ],
      faqs: [
        {
          question: "An welchen Standorten führt Dr. Alsaaydeh Sprechstunden durch?",
          answer: "Dr. med. Jamil Alsaaydeh empfängt Patientinnen und Patienten in der Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zürich) und in der Hausarztpraxis Winterthur (Eichgutstrasse 1, 8400 Winterthur)."
        },
        {
          question: "Ab welchem Alter ist eine Prostatavorsorge empfehlenswert?",
          answer: "Wir empfehlen Männern ab dem 45. Lebensjahr (bei familiärer Vorbelastung ab 40) eine regelmässige Vorsorgeuntersuchung mittels PSA-Bluttest, Tastuntersuchung und Ultraschall."
        },
        {
          question: "Werden auch Frauen urologisch behandelt?",
          answer: "Ja, Dr. Alsaaydeh behandelt Frauen zum Beispiel bei wiederkehrenden Blasenentzündungen und Inkontinenz."
        },
        {
          question: "Werden urologische Behandlungen von der Grundversicherung bezahlt?",
          answer: "Medizinisch notwendige urologische Abklärungen und Therapien werden über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt. Elektive Eingriffe wie die Vasektomie sind Selbstzahlerleistungen."
        }
      ]
    },
    en: {
      name: "Dr. med. Jamil Alsaaydeh",
      shortTitle: "Specialist in Urology FMH",
      specialty: "Urology",
      languages: ["German", "English", "Russian", "Arabic"],
      bio: "Dr. med. Jamil Alsaaydeh is a specialist in urology FMH. At Praxen Jerumed he works at Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zurich) and Hausarztpraxis Winterthur (Eichgutstrasse 1, 8400 Winterthur). He treats men and women – from prostate check-ups, kidney stones and bladder complaints to vasectomy. Consultations are held in German, English, Russian and Arabic.",
      philosophy: "Urological matters touch upon deeply sensitive aspects of life. I am committed to creating a reassuring, confidential atmosphere where modern diagnostics guide the most gentle and effective treatment plan.",
      competencies: [
        "Urological check-ups and prostate diagnostics (PSA, ultrasound)",
        "Diagnosis and treatment of kidney, ureteral and bladder stones",
        "Assessment and treatment of voiding disorders, incontinence and cystitis",
        "Men's health: erectile dysfunction, testosterone deficiency, andrology",
        "Outpatient vasectomy under local anaesthesia",
        "Urological oncology: follow-up for prostate, bladder and kidney tumours",
        "Urological consultations in German, English, Russian and Arabic"
      ],
      education: [
        "Medical studies in Kharkiv, Ukraine",
        "Doctorate (2006)",
        "Specialist in Urology FMH"
      ],
      faqs: [
        {
          question: "At which practices does Dr. Alsaaydeh hold consultations?",
          answer: "Dr. med. Jamil Alsaaydeh sees patients at Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zurich) and Hausarztpraxis Winterthur (Eichgutstrasse 1, 8400 Winterthur)."
        },
        {
          question: "From what age is a prostate check-up recommended?",
          answer: "We recommend regular check-ups for men from age 45 (from age 40 with a family history), with a PSA blood test, physical examination and ultrasound."
        },
        {
          question: "Are women also treated?",
          answer: "Yes, Dr. Alsaaydeh treats women, for example for recurrent bladder infections and incontinence."
        },
        {
          question: "Are urological treatments covered by basic insurance?",
          answer: "Medically necessary urological assessments and treatments are billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment. Elective procedures such as vasectomy are self-pay."
        }
      ]
    }
  },
  bachtsetzis: {
    de: {
      name: "Dr. med. (CY) Christos Sergios Bachtsetzis",
      shortTitle: "Arzt, Prävention & Longevity-Medizin",
      specialty: "Prävention & Longevity-Medizin",
      languages: ["Deutsch", "Englisch", "Griechisch"],
      bio: "Dr. med. (CY) Christos Sergios Bachtsetzis ist Arzt mit Schwerpunkt Prävention und Longevity-Medizin. Er ist in der Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zürich) und in der Hausarztpraxis Seefeld (Seefeldstrasse 187, 8008 Zürich) tätig. Zu seinen Themen gehören intravenöse Nährstoff- und NAD+-Infusionen, Vitalstoffanalysen und Check-ups. Die Sprechstunde findet auf Deutsch, Englisch und Griechisch statt.",
      philosophy: "Gesundheit ist nicht nur die Abwesenheit von Krankheit, sondern ein Zustand von Vitalität und Energie. Mit moderner Labordiagnostik und individueller Beratung unterstützen wir Sie dabei, Ihre Gesundheit langfristig zu erhalten.",
      competencies: [
        "Hausärztliche Grundversorgung und Gesundheitsberatung",
        "Longevity- und Healthy-Aging-Konzepte",
        "Intravenöse Vitalstoff-Infusionen (u.a. hochdosiertes Vitamin C, NAD+, Glutathion)",
        "Mitochondrien-Health-Check und Analyse des zellulären Energiestoffwechsels",
        "Peptidtherapie und regenerative Therapieverfahren",
        "Hormonabklärung und Abklärung chronischer Müdigkeitszustände",
        "Mikronährstoffdiagnostik und personalisierte Supplementierungspläne",
        "Betreuung auf Deutsch, Englisch und Griechisch"
      ],
      education: [
        "Ärztliches Diplom in Zypern (2021)",
        "Anerkennung in der Schweiz (Dezember 2021)"
      ],
      faqs: [
        {
          question: "Was bedeutet Longevity-Medizin in der Praxis?",
          answer: "Longevity-Medizin zielt darauf ab, möglichst lange gesund zu bleiben (Healthspan). Dazu analysieren wir Entzündungs- und Stoffwechselmarker und besprechen mit Ihnen passende Massnahmen, zum Beispiel NAD+- oder Vitalstoff-Infusionen."
        },
        {
          question: "An welchen Standorten praktiziert Dr. med. (CY) Christos Sergios Bachtsetzis?",
          answer: "Dr. med. (CY) Christos Sergios Bachtsetzis ist in der Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zürich) und in der Hausarztpraxis Seefeld (Seefeldstrasse 187, 8008 Zürich) tätig."
        },
        {
          question: "Können auch allgemeine hausärztliche Anliegen besprochen werden?",
          answer: "Ja, auch akute Infekte, Wunden, Check-ups und Routineanliegen können in der Sprechstunde besprochen werden."
        },
        {
          question: "Welche Leistungen werden von der Grundversicherung bezahlt?",
          answer: "Hausärztliche Konsultationen und medizinisch notwendige Diagnostik werden über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt. Longevity-Infusionen (z.B. NAD+ oder Spezialdrips) sind Selbstzahlerleistungen."
        }
      ]
    },
    en: {
      name: "Dr. med. (CY) Christos Sergios Bachtsetzis",
      shortTitle: "Physician, Prevention & Longevity Medicine",
      specialty: "Prevention & Longevity Medicine",
      languages: ["German", "English", "Greek"],
      bio: "Dr. med. (CY) Christos Sergios Bachtsetzis is a physician with a focus on prevention and longevity medicine. He works at Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zurich) and Hausarztpraxis Seefeld (Seefeldstrasse 187, 8008 Zurich). His topics include intravenous nutrient and NAD+ infusions, micronutrient analyses and check-ups. Consultations are held in German, English and Greek.",
      philosophy: "Health is more than the absence of disease; it is a state of vitality and energy. With modern laboratory diagnostics and individual advice, we support you in staying healthy for the long term.",
      competencies: [
        "Primary care and health advice",
        "Longevity and healthy ageing concepts",
        "Intravenous nutrient infusions (including high-dose vitamin C, NAD+, glutathione)",
        "Mitochondrial health check and analysis of cellular energy metabolism",
        "Peptide therapy and regenerative treatments",
        "Hormone assessment and evaluation of chronic fatigue",
        "Micronutrient diagnostics and personalised supplementation plans",
        "Consultations in German, English and Greek"
      ],
      education: [
        "Medical diploma in Cyprus (2021)",
        "Recognition in Switzerland (December 2021)"
      ],
      faqs: [
        {
          question: "What does longevity medicine mean in practice?",
          answer: "Longevity medicine aims to keep you healthy for as long as possible (healthspan). We analyse inflammation and metabolic markers and discuss suitable measures with you, for example NAD+ or nutrient infusions."
        },
        {
          question: "At which practices does Dr. med. (CY) Christos Sergios Bachtsetzis work?",
          answer: "Dr. med. (CY) Christos Sergios Bachtsetzis works at Hausarztpraxis Altstetten (Badenerstrasse 621, 8048 Zurich) and Hausarztpraxis Seefeld (Seefeldstrasse 187, 8008 Zurich)."
        },
        {
          question: "Can general health concerns also be discussed?",
          answer: "Yes, acute infections, wounds, check-ups and routine concerns can also be discussed during the consultation."
        },
        {
          question: "Which services are covered by basic insurance?",
          answer: "Primary care consultations and medically necessary diagnostics are billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment. Longevity infusions (e.g. NAD+ or special drips) are self-pay."
        }
      ]
    }
  }
};
