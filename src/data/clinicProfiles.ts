import { ALTSTETTEN_TRAVEL } from "./practices";

export interface LocalizedClinicProfile {
  name: string;
  tagline: string;
  overview: string;
  facilitiesAndEquipment: string[];
  medicalSpectrum: { title: string; description: string }[];
  patientJourney: string;
  insuranceAndBilling: string;
  transitAndArrival: {
    publicTransit: string;
    drivingAndParking?: string;
    accessibility: string;
  };
  faqs: { question: string; answer: string }[];
}

export const clinicProfiles: Record<string, { de: LocalizedClinicProfile; en: LocalizedClinicProfile }> = {
  altstetten: {
    de: {
      name: "Hausarztpraxis Zürich Altstetten",
      tagline: "Ihre zentrale Hausarztpraxis mit Kardiologie, EKG & Apotheke an der Badenerstrasse 621",
      overview: "Die Hausarztpraxis Altstetten an der Badenerstrasse 621 im Zürcher Kreis 9 ist Ihre Hausarztpraxis für die medizinische Grundversorgung und akute Beschwerden. Neben der Hausarztmedizin bietet der Standort Kardiologie mit PD Dr. med. Mohammad Kassar (Facharzt für Kardiologie) und Urologie mit Dr. med. Jamil Alsaaydeh (Facharzt für Urologie FMH). Praxislabor, EKG und Hausapotheke befinden sich vor Ort, sodass Diagnostik und Medikamentenabgabe unter einem Dach stattfinden. Sprechstunde nur mit Termin.",
      facilitiesAndEquipment: [
                "Praxiseigenes Sofortlabor: Blutbild, Entzündungsmarker (CRP), kardiale Enzyme (Troponin, D-Dimer)",
        "Kardiologische Funktionsdiagnostik: 12-Kanal-Ruhe-EKG, Ergometrie (Belastungs-EKG), 24h-Holter-EKG",
        "24-Stunden-Blutdruckmessung (ABDM) zur präzisen medikamentösen Blutdruckeinstellung",
        "Integrierte Hausapotheke für die direkte Aushändigung ärztlich verordneter Medikamente",
        "Eisenzentrum: Eiseninfusionen bei Ferritinmangel und chronischer Erschöpfung",
        "Wundversorgungs- und Kleinchirurgieraum für Schnittverletzungen, Abszesse und Nahtentfernungen",
        "Lungenfunktionsprüfung (Spirometrie) bei Asthma und chronischer Bronchitis (COPD)",
        "Professionelle Ohrspülung und Otoskopie bei verstopften Gehörgängen",
        "Longevity-Medizin: Beratung zu Prävention und gesundem Altern"
      ],
      medicalSpectrum: [
        {
          title: "Allgemeinmedizin & Hausärztliche Betreuung",
          description: "Ganzheitliche Grundversorgung für Erwachsene und Jugendliche: Behandlung von akuten Erkrankungen, kontinuierliche Betreuung von chronischen Diagnosen (Diabetes, Asthma, Hypertonie) und umfassende Präventions-Check-ups."
        },
        {
          title: "Akutsprechstunde mit Termin",
          description: "Behandlung bei plötzlichen Infekten, Schmerzen, Schnittverletzungen oder Prellungen. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag."
        },
        {
          title: "Kardiologie",
          description: "Herzabklärungen durch PD Dr. med. Mohammad Kassar: Abklärung von Brustschmerzen, Rhythmusstörungen, Herzinsuffizienz, Bluthochdruck sowie präoperative Risikoanalysen."
        },
        {
          title: "Eisenzentrum & Infusionstherapie",
          description: "Gezielte Diagnostik von Eisenmangel und Blutarmut mittels Ferritin-Soforttest und ärztlich überwachte Eiseninfusionen. Nebenwirkungen sind möglich, selten auch schwere allergische Reaktionen."
        }
      ],
      patientJourney: "Sie buchen Ihren Termin online oder telefonisch. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Bitte bringen Sie Ihre Schweizer Krankenversicherungskarte (KVG) und einen gültigen Lichtbildausweis mit. Nach der Konsultation erhalten Sie verordnete Medikamente direkt an unserer Praxisapotheke.",
      insuranceAndBilling: "Die ärztliche Behandlung wird über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt. Wir akzeptieren alle Modelle: freie Arztwahl, Hausarztmodell, HMO und Telmed.",
      transitAndArrival: {
        publicTransit: ALTSTETTEN_TRAVEL.de,
        accessibility: "Die Praxis ist rollstuhlgängig und verfügt über einen ebenerdigen Aufzug für einen barrierefreien Zugang."
      },
      faqs: [
        {
          question: "Benötige ich für die Hausarztpraxis Altstetten einen Termin?",
          answer: "Ja. Die Sprechstunde findet nur mit Termin statt. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag."
        },
        {
          question: "Werden neue Patientinnen und Patienten aufgenommen?",
          answer: "Ja, die Hausarztpraxis Altstetten nimmt jederzeit neue Patientinnen und Patienten für die hausärztliche Grundversorgung auf."
        },
        {
          question: "Kann ich verordnete Medikamente direkt mitnehmen?",
          answer: "Ja, wir verfügen über eine offizielle praxiseigene Apotheke, sodass Sie notwendige Medikamente, Antibiotika und Dauermedikation direkt nach dem Arztgespräch mitnehmen können."
        },
        {
          question: "Welche Ärztinnen und Ärzte sind in Altstetten tätig?",
          answer: "In Altstetten sind Dr. med. (RO) Saskia Rodriguez (Praktische Ärztin), Dipl. Arzt Awad Abuawad (Praktischer Arzt), Dr. med. Amin Zahran (Facharzt für Allgemeine Innere Medizin), PD Dr. med. Mohammad Kassar (Facharzt für Kardiologie, Privatdozent), Dr. med. Jamil Alsaaydeh (Facharzt für Urologie FMH) und Dr. med. (CY) Christos Sergios Bachtsetzis (Arzt, Prävention & Longevity-Medizin) tätig."
        },
        {
          question: "Wie werden die Kosten abgerechnet?",
          answer: "Die ärztliche Behandlung wird über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt."
        },
        {
          question: "Ist eine Herzuntersuchung mit EKG möglich?",
          answer: "Ja, eine Herzuntersuchung mit EKG ist in der Praxis möglich. Der Kardiologe PD Dr. med. Mohammad Kassar empfängt Sie in den Praxen Altstetten und Winterthur."
        }
      ]
    },
    en: {
      name: "Medical Practice Zurich Altstetten",
      tagline: "Your central family practice with cardiology, ECG & pharmacy at Badenerstrasse 621",
      overview: "Hausarztpraxis Altstetten on Badenerstrasse 621 in Zurich District 9 is your family practice for primary care and acute complaints. Alongside family medicine, the practice offers cardiology with PD Dr. med. Mohammad Kassar (specialist in cardiology) and urology with Dr. med. Jamil Alsaaydeh (specialist in urology FMH). The laboratory, ECG and practice pharmacy are on site, so diagnostics and medication dispensing take place under one roof. Consultations by appointment only.",
      facilitiesAndEquipment: [
        "On-site laboratory with instant results: full blood count, inflammation (CRP), cardiac markers (Troponin, D-Dimer)",
        "Advanced cardiovascular diagnostics: 12-lead resting ECG, bicycle ergometry stress testing, 24h Holter ECG",
        "24-hour ambulatory blood pressure monitoring (ABPM) for precise hypertension management",
        "Fully licensed on-site pharmacy allowing immediate dispensing of prescribed medications",
        "Specialized Iron Centre providing monitored iron infusions for iron deficiency anemia",
        "Dedicated minor surgery suite for acute wound closure, stitches, abscess drainage, and dressing changes",
        "Lung function tests (spirometry), for example for asthma and COPD",
        "Professional otoscopic ear cleaning and irrigation for blocked ears",
        "Longevity medicine: advice on prevention and healthy ageing"
      ],
      medicalSpectrum: [
        {
          title: "Comprehensive Family Medicine",
          description: "Lifelong primary healthcare for adults and teenagers: treatment of acute ailments, chronic illness management (diabetes, hypertension, asthma, metabolic disorders), and comprehensive preventive health check-ups."
        },
        {
          title: "Acute Consultations by Appointment",
          description: "Treatment for sudden infections, pain, cuts and bruises. For acute symptoms we look for an appointment as soon as possible, if possible on the same day."
        },
        {
          title: "Cardiology",
          description: "Cardiac assessments by PD Dr. med. Mohammad Kassar: chest pain evaluation, palpitations, arrhythmias, heart failure, and preoperative cardiac risk assessments."
        },
        {
          title: "Iron Centre & Infusion Therapy",
          description: "Fast-track diagnosis of ferritin deficiency with same-day blood analysis and physician-monitored iron infusions. Side effects are possible, rarely also severe allergic reactions."
        }
      ],
      patientJourney: "Book your appointment online or by phone. For acute symptoms we look for an appointment as soon as possible, if possible on the same day. Please bring your Swiss health insurance card (KVG / LAMal) and photo ID. Any prescribed pharmaceuticals can be collected directly at our on-site pharmacy upon leaving your consultation.",
      insuranceAndBilling: "Medical treatment is billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment. We accommodate all insurance models: standard free choice, family doctor (Hausarztmodell), HMO, and Telmed.",
      transitAndArrival: {
        publicTransit: ALTSTETTEN_TRAVEL.en,
        accessibility: "The clinic is fully wheelchair-accessible with step-free elevator access from the street level."
      },
      faqs: [
        {
          question: "Do I need an appointment at the Altstetten clinic?",
          answer: "Yes. Consultations are by appointment only. For acute symptoms we look for an appointment as soon as possible, if possible on the same day."
        },
        {
          question: "Is the Altstetten practice accepting new patients?",
          answer: "Yes, our medical team is actively accepting new patients for primary family medicine and long-term general healthcare."
        },
        {
          question: "Can I collect my prescribed medications immediately?",
          answer: "Yes, our licensed in-house practice pharmacy dispenses prescribed medications, antibiotics, and chronic therapies directly after your appointment."
        },
        {
          question: "Which doctors work at Zurich Altstetten?",
          answer: "The doctors in Altstetten are Dr. med. (RO) Saskia Rodriguez (general practitioner), Dipl. Arzt Awad Abuawad (general practitioner), Dr. med. Amin Zahran (specialist in general internal medicine), PD Dr. med. Mohammad Kassar (specialist in cardiology, Privatdozent), Dr. med. Jamil Alsaaydeh (specialist in urology FMH) and Dr. med. (CY) Christos Sergios Bachtsetzis (physician, prevention & longevity medicine)."
        },
        {
          question: "How are the costs billed?",
          answer: "Medical treatment is billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment."
        },
        {
          question: "Can I have a heart check with an ECG?",
          answer: "Yes, a heart check with ECG is available at the practice. The cardiologist PD Dr. med. Mohammad Kassar sees patients at the Altstetten and Winterthur practices."
        }
      ]
    }
  },
  duebendorf: {
    de: {
      name: "Hausarztpraxis Dübendorf",
      tagline: "Ihre Hausarztpraxis und Akutversorgung an der Leepüntstrasse 5 im Zentrum von Dübendorf",
      overview: "Die Hausarztpraxis Dübendorf an der Leepüntstrasse 5 ist Ihre Anlaufstelle für hausärztliche Grundversorgung und akute Beschwerden in Dübendorf, Stettbach, Wallisellen und Umgebung. In der Praxis sind Dr. med. (RO) Saskia Rodriguez (Praktische Ärztin) und Dipl. Arzt Awad Abuawad (Praktischer Arzt) tätig. Ergänzt wird das hausärztliche Angebot durch das Eisenzentrum für Eiseninfusionen und professionelle Ohrenspülungen. Sprechstunde nur mit Termin.",
      facilitiesAndEquipment: [
        "Praxiseigenes Notfall-Schnelllabor für Sofortergebnisse (CRP, Troponin, Blutbild, Urinstatus)",
        "12-Kanal-Ruhe-EKG zur schnellen Abklärung von Herz-Kreislauf-Symptomen",
        "Ambulante Wundversorgung mit moderner Naht- und Klebetechnik bei Schnittverletzungen",
        "Eisenzentrum: Eiseninfusionen bei nachgewiesenem Ferritinmangel",
        "Professionelle Ohrspülung und Otoskopie bei verstopften Gehörgängen",
        "Fahreignungsuntersuchungen für das Strassenverkehrsamt (Stufen 1 bis 3)",
        "Hauseigene Praxisapotheke zur direkten Medikamentenabgabe",
        "Lungenfunktionsprüfung (Spirometrie) bei Asthma und chronischer Bronchitis (COPD)",
        "Longevity-Medizin: Beratung zu Prävention und gesundem Altern"
      ],
      medicalSpectrum: [
        {
          title: "Akutsprechstunde mit Termin",
          description: "Behandlung bei akuten Infekten, Fieber, Hals- und Ohrenschmerzen, kleineren Unfällen und Sportverletzungen. Wir suchen einen Termin so rasch wie möglich, wenn möglich am selben Tag."
        },
        {
          title: "Hausärztliche Grundversorgung",
          description: "Langfristige medizinische Betreuung von Familien, Jugendlichen und Senioren. Vorsorgeuntersuchungen, Blutdruckkontrollen und Behandlung chronischer Beschwerden."
        },
        {
          title: "Eisenzentrum & Infusionstherapie",
          description: "Gezielte Diagnose von Eisenmangel und Erschöpfung mit anschliessender Eiseninfusion unter ärztlicher Aufsicht. Nebenwirkungen sind möglich, selten auch schwere allergische Reaktionen."
        }
      ],
      patientJourney: "Sie buchen Ihren Termin online oder telefonisch. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Bitte halten Sie Ihre Versichertenkarte bereit.",
      insuranceAndBilling: "Die ärztliche Behandlung wird über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt.",
      transitAndArrival: {
        publicTransit: "Rund 5 Gehminuten vom Bahnhof Dübendorf (S9, S14) und nur wenige Minuten vom Verkehrsknotenpunkt Bahnhof Stettbach entfernt. Bushaltestellen in unmittelbarer Nähe.",
        drivingAndParking: "Kundenparkplätze direkt vor dem Praxisgebäude an der Leepüntstrasse 5 sowie Parkmöglichkeiten in der blauen Zone.",
        accessibility: "Barrierefreier, ebenerdiger Praxiseingang mit breiten Türen und rollstuhlgängigem Behandlungszimmer."
      },
      faqs: [
        {
          question: "Brauche ich in Dübendorf einen Termin?",
          answer: "Ja. Die Sprechstunde findet nur mit Termin statt. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag."
        },
        {
          question: "Bietet die Praxis Dübendorf Ohrenspülungen an?",
          answer: "Ja, wir führen professionelle Ohrenreinigungen und Ohrspülungen bei verstopften Gehörgängen direkt vor Ort durch. Bei plötzlichem Hörverlust lassen Sie sich bitte sofort ärztlich untersuchen."
        },
        {
          question: "Werden Konsultationen von der Krankenkasse bezahlt?",
          answer: "Die ärztliche Behandlung wird über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt."
        },
        {
          question: "In welchen Sprachen findet die Sprechstunde in Dübendorf statt?",
          answer: "Dr. med. (RO) Saskia Rodriguez spricht Deutsch, Spanisch, Englisch, Französisch und Rumänisch, Dipl. Arzt Awad Abuawad spricht Deutsch und Arabisch."
        },
        {
          question: "Kann ich verordnete Medikamente direkt mitnehmen?",
          answer: "Ja. Verordnete Medikamente erhalten Sie nach der Konsultation direkt aus unserer Praxisapotheke."
        },
        {
          question: "Ist eine Herzuntersuchung mit EKG möglich?",
          answer: "Ja, eine Herzuntersuchung mit EKG ist in der Praxis möglich. Der Kardiologe PD Dr. med. Mohammad Kassar empfängt Sie in den Praxen Altstetten und Winterthur."
        }
      ]
    },
    en: {
      name: "Medical Practice Dübendorf",
      tagline: "Your family practice for primary and acute care at Leepüntstrasse 5 in central Dübendorf",
      overview: "Hausarztpraxis Dübendorf on Leepüntstrasse 5 is your point of contact for primary care and acute complaints in Dübendorf, Stettbach, Wallisellen and the surrounding area. The doctors at the practice are Dr. med. (RO) Saskia Rodriguez (general practitioner) and Dipl. Arzt Awad Abuawad (general practitioner). The Iron Centre for iron infusions and professional ear irrigation complete the primary care services. Consultations by appointment only.",
      facilitiesAndEquipment: [
        "In-clinic rapid laboratory for immediate diagnostics (CRP, blood count, troponin, urine analysis)",
        "12-lead electrocardiogram (ECG) for immediate cardiovascular screening",
        "Outpatient wound care and minor surgical suture repair for lacerations and minor trauma",
        "Dedicated Iron Centre for monitored iron infusions",
        "Professional otoscopic ear cleaning and irrigation for blocked ears",
        "Driver fitness assessments for the road traffic office (levels 1 to 3)",
        "In-house pharmacy for immediate on-site dispensing of prescribed medications",
        "Lung function tests (spirometry), for example for asthma and COPD",
        "Longevity medicine: advice on prevention and healthy ageing"
      ],
      medicalSpectrum: [
        {
          title: "Acute Consultations by Appointment",
          description: "Treatment for acute infections, fever, sore throat and ear pain, minor accidents and sports injuries. We look for an appointment as soon as possible, if possible on the same day."
        },
        {
          title: "Primary Family Medicine",
          description: "Long-term general healthcare for patients of all ages: preventive check-ups, chronic condition management (hypertension, asthma), and routine vaccinations."
        },
        {
          title: "Iron Centre Infusion Therapy",
          description: "Accurate ferritin blood tests followed by supervised iron infusions for iron deficiency. Side effects are possible, rarely also severe allergic reactions."
        }
      ],
      patientJourney: "Book your appointment online or by phone. For acute symptoms we look for an appointment as soon as possible, if possible on the same day. Please present your Swiss health insurance card at reception.",
      insuranceAndBilling: "Medical treatment is billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment.",
      transitAndArrival: {
        publicTransit: "About 5 minutes on foot from Dübendorf station (S9, S14) and only minutes from Stettbach transportation hub. Bus stops nearby.",
        drivingAndParking: "Patient parking bays available directly outside the practice on Leepüntstrasse 5, with ample blue zone parking nearby.",
        accessibility: "Step-free, wheelchair-friendly entrance and wide consultation rooms designed for barrier-free mobility."
      },
      faqs: [
        {
          question: "Do I need an appointment in Dübendorf?",
          answer: "Yes. Consultations are by appointment only. For acute symptoms we look for an appointment as soon as possible, if possible on the same day."
        },
        {
          question: "Do you offer ear wax removal in Dübendorf?",
          answer: "Yes, our physicians perform gentle medical ear irrigation and cleaning for blocked ears. If you have sudden hearing loss, please see a doctor immediately."
        },
        {
          question: "Are treatments covered by Swiss health insurance?",
          answer: "Medical treatment is billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment."
        },
        {
          question: "Which languages are spoken in Dübendorf?",
          answer: "Dr. med. (RO) Saskia Rodriguez speaks German, Spanish, English, French and Romanian; Dipl. Arzt Awad Abuawad speaks German and Arabic."
        },
        {
          question: "Can I collect my prescribed medications immediately?",
          answer: "Yes. After the consultation you receive prescribed medication directly from our practice pharmacy."
        },
        {
          question: "Can I have a heart check with an ECG?",
          answer: "Yes, a heart check with ECG is available at the practice. The cardiologist PD Dr. med. Mohammad Kassar sees patients at the Altstetten and Winterthur practices."
        }
      ]
    }
  },
  seefeld: {
    de: {
      name: "Hausarztpraxis Zürich Seefeld",
      tagline: "Ihre persönliche Hausarztpraxis im Kreis 8 an der Seefeldstrasse 187",
      overview: "Die Hausarztpraxis Seefeld an der Seefeldstrasse 187 im Zürcher Kreis 8 (8008 Zürich) steht für individuelle Patientenbetreuung im Seefeldquartier. In der Praxis sind Dipl. Arzt Awad Abuawad (Praktischer Arzt), Dr. med. Amin Zahran (Facharzt für Allgemeine Innere Medizin) und Dr. med. (CY) Christos Sergios Bachtsetzis (Arzt, Prävention & Longevity-Medizin) tätig. Die Praxis bietet hausärztliche Grundversorgung, kombiniert mit Schwerpunkten in der Frauengesundheit, Präventivmedizin, Longevity-Therapien und dem Eisenzentrum. Das Praxisambiente ist modern, hell und einladend gestaltet, um Ihnen den Praxisbesuch so angenehm wie möglich zu machen. Sprechstunde nur mit Termin.",
      facilitiesAndEquipment: [
        "Praxiseigenes Labor für direkte Blutbild-, Entzündungs- und Stoffwechselanalysen",
        "Ruhe-EKG und kardiovaskuläre Vorsorgediagnostik",
        "Spezialisierte Frauengesundheits-Sprechstunde mit gezielter Hormondiagnostik",
        "Infusionssuite für Eiseninfusionen und Vitalstoff-Drips",
        "Longevity- und Vitalstofftherapien (u.a. hochdosiertes Vitamin C, NAD+, Glutathion)",
        "Allergietests, Impfberatung und reisemedizinische Vorsorge",
        "Modernste digitale Praxisverwaltung mit kurzen Wartezeiten",
        "Hauseigene Praxisapotheke zur direkten Medikamentenabgabe",
        "Lungenfunktionsprüfung (Spirometrie) bei Asthma und chronischer Bronchitis (COPD)",
        "Professionelle Ohrspülung und Otoskopie bei verstopften Gehörgängen"
      ],
      medicalSpectrum: [
        {
          title: "Allgemeine Innere Medizin",
          description: "Umfassende Betreuung akuter Erkrankungen, medikamentöse Einstellung chronischer Leiden (Bluthochdruck, Schilddrüse, Cholesterin) und regelmässige Check-ups."
        },
        {
          title: "Frauengesundheit & Prävention",
          description: "Einfühlsame Beratung zu frauenspezifischen Gesundheitsthemen, Menstruationsbeschwerden, hormoneller Balance, Eisenmangel und jährlichen Vorsorgeuntersuchungen."
        },
        {
          title: "Eisenzentrum Seefeld",
          description: "Schnelle Ferritin-Bestimmung und ärztlich überwachte Eiseninfusionen bei Eisenmangel. Nebenwirkungen sind möglich, selten auch schwere allergische Reaktionen."
        },
        {
          title: "Longevity & Vitalitätstherapien",
          description: "Wissenschaftlich fundierte Healthy-Aging-Konzepte, Mitochondriengesundheit und personalisierte Infusionstherapien für gesteigerte Zellenergie und Langlebigkeit."
        }
      ],
      patientJourney: "Termine können schnell und flexibel online über unsere Website gebucht werden. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Bringen Sie bitte Ihre Krankenkassenkarte mit.",
      insuranceAndBilling: "Die ärztliche Behandlung wird über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt.",
      transitAndArrival: {
        publicTransit: "Optimal angebunden mit den Tramlinien 11 und 15 bis zur Haltestelle «Wildbachstrasse» (nur wenige Schritte entfernt). Der Bahnhof Zürich Tiefenbrunnen (S-Bahn S6, S16) ist in 5 Gehminuten erreichbar.",
        drivingAndParking: "Parkplätze in der blauen Zone entlang der Seefeldstrasse und Wildbachstrasse sowie umliegende Parkhäuser im Seefeld.",
        accessibility: "Barrierefreier Zugang zur Praxis mit Lift."
      },
      faqs: [
        {
          question: "Nimmt die Hausarztpraxis Seefeld neue Patientinnen und Patienten auf?",
          answer: "Ja, wir freuen uns über neue Patientinnen und Patienten aus dem Seefeld, Kreis 8 und dem Grossraum Zürich."
        },
        {
          question: "Werden Sprechstunden in Fremdsprachen angeboten?",
          answer: "Ja, neben Deutsch auch auf Arabisch (Dipl. Arzt Awad Abuawad, Dr. med. Amin Zahran) sowie auf Englisch und Griechisch (Dr. med. (CY) Christos Sergios Bachtsetzis)."
        },
        {
          question: "Wie läuft eine Eiseninfusion in Seefeld ab?",
          answer: "Nach einer Blutentnahme zur Bestimmung Ihres Ferritinwerts wird die Eiseninfusion in unserer ruhigen Infusionssuite verabreicht. Danach bleiben Sie mindestens 30 Minuten zur Beobachtung. Planen Sie etwa eine Stunde ein. Nebenwirkungen sind möglich, selten auch schwere allergische Reaktionen."
        },
        {
          question: "Werden die Behandlungen von der Grundversicherung bezahlt?",
          answer: "Die ärztliche Behandlung wird über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt."
        },
        {
          question: "Kann ich verordnete Medikamente direkt mitnehmen?",
          answer: "Ja. Verordnete Medikamente erhalten Sie nach der Konsultation direkt aus unserer Praxisapotheke."
        },
        {
          question: "Ist eine Herzuntersuchung mit EKG möglich?",
          answer: "Ja, eine Herzuntersuchung mit EKG ist in der Praxis möglich. Der Kardiologe PD Dr. med. Mohammad Kassar empfängt Sie in den Praxen Altstetten und Winterthur."
        },
        {
          question: "Bietet die Praxis Seefeld Ohrenspülungen an?",
          answer: "Ja, wir führen professionelle Ohrenreinigungen und Ohrspülungen bei verstopften Gehörgängen direkt vor Ort durch. Bei plötzlichem Hörverlust lassen Sie sich bitte sofort ärztlich untersuchen."
        }
      ]
    },
    en: {
      name: "Medical Practice Zurich Seefeld",
      tagline: "Your trusted family clinic in Zurich District 8 on Seefeldstrasse 187",
      overview: "Hausarztpraxis Seefeld on Seefeldstrasse 187 in Zurich District 8 (8008 Zurich) stands for individual patient care in the Seefeld district. The doctors at the practice are Dipl. Arzt Awad Abuawad (general practitioner), Dr. med. Amin Zahran (specialist in general internal medicine) and Dr. med. (CY) Christos Sergios Bachtsetzis (physician, prevention & longevity medicine). The practice offers primary care combined with a focus on women's health, preventive medicine, longevity therapies, and the Iron Centre. The clinic's modern, light-filled atmosphere ensures patient comfort and focused medical attention. Consultations by appointment only.",
      facilitiesAndEquipment: [
        "In-house laboratory for rapid blood counts, inflammation markers, and metabolic profiles",
        "12-lead ECG and cardiovascular health screening facilities",
        "Specialized women's health consultation room with dedicated hormonal diagnostics",
        "Dedicated infusion suite for monitored iron infusions and vital drips",
        "Longevity and cellular health therapies (high-dose Vitamin C, NAD+, Glutathione)",
        "Allergy testing, travel medicine, and immunization record verification",
        "Digital health record system ensuring minimal waiting times and coordinated care",
        "In-house pharmacy for immediate on-site dispensing of prescribed medications",
        "Lung function tests (spirometry), for example for asthma and COPD",
        "Professional otoscopic ear cleaning and irrigation for blocked ears"
      ],
      medicalSpectrum: [
        {
          title: "General Internal Medicine",
          description: "Comprehensive management of acute illnesses, chronic condition titration (hypertension, thyroid disorders, cholesterol), and routine preventive check-ups."
        },
        {
          title: "Women's Health & Prevention",
          description: "Compassionate consultations addressing women's primary health concerns, hormonal transitions, menstrual health, iron deficiency, and annual health screenings."
        },
        {
          title: "Iron Centre Seefeld",
          description: "Rapid ferritin level testing and supervised iron infusions for iron deficiency. Side effects are possible, rarely also severe allergic reactions."
        },
        {
          title: "Longevity & Vitality Therapies",
          description: "Evidence-based healthy aging protocols, mitochondrial support, and customized micronutrient infusions to enhance cellular resilience and energy."
        }
      ],
      patientJourney: "Appointments can be scheduled conveniently online via our booking system. For acute symptoms we look for an appointment as soon as possible, if possible on the same day. Please present your Swiss health insurance card upon arrival.",
      insuranceAndBilling: "Medical treatment is billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment.",
      transitAndArrival: {
        publicTransit: "Conveniently accessed via Tram Lines 11 and 15 at the «Wildbachstrasse» stop (steps away). Zurich Tiefenbrunnen railway station (S6, S16) is a 5-minute walk.",
        drivingAndParking: "Blue zone street parking available along Seefeldstrasse and Wildbachstrasse, plus local parking garages in District 8.",
        accessibility: "Barrier-free access with an elevator to the clinic level."
      },
      faqs: [
        {
          question: "Is Hausarztpraxis Seefeld accepting new patients?",
          answer: "Yes, our medical team welcomes new patients residing in Zurich District 8 and surrounding areas for ongoing general medical care."
        },
        {
          question: "Are consultations available in other languages?",
          answer: "Yes, in addition to German also in Arabic (Dipl. Arzt Awad Abuawad, Dr. med. Amin Zahran) and in English and Greek (Dr. med. (CY) Christos Sergios Bachtsetzis)."
        },
        {
          question: "How does the iron infusion process work in Seefeld?",
          answer: "Following a confirmatory ferritin blood test, the iron infusion is given in our infusion suite under medical supervision. Afterwards you stay for at least 30 minutes for observation. Please plan about one hour. Side effects are possible, rarely also severe allergic reactions."
        },
        {
          question: "Are treatments covered by Swiss basic insurance (KVG)?",
          answer: "Medical treatment is billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment."
        },
        {
          question: "Can I collect my prescribed medications immediately?",
          answer: "Yes. After the consultation you receive prescribed medication directly from our practice pharmacy."
        },
        {
          question: "Can I have a heart check with an ECG?",
          answer: "Yes, a heart check with ECG is available at the practice. The cardiologist PD Dr. med. Mohammad Kassar sees patients at the Altstetten and Winterthur practices."
        },
        {
          question: "Do you offer ear wax removal in Seefeld?",
          answer: "Yes, our physicians perform gentle medical ear irrigation and cleaning for blocked ears. If you have sudden hearing loss, please see a doctor immediately."
        }
      ]
    }
  },
  winterthur: {
    de: {
      name: "Hausarztpraxis Winterthur (Eichgutpraxis)",
      tagline: "Ihre verlässliche Hausarztpraxis mit Akutsprechstunde, Kardiologie & Urologie im Zentrum von Winterthur an der Eichgutstrasse 1",
      overview: "Die Hausarztpraxis Winterthur (Eichgutpraxis) an der Eichgutstrasse 1 liegt im Herzen von Winterthur, nur wenige Gehminuten vom Hauptbahnhof entfernt. In der Praxis sind Dipl. Arzt Awad Abuawad (Praktischer Arzt), PD Dr. med. Mohammad Kassar (Facharzt für Kardiologie, Privatdozent) und Dr. med. Jamil Alsaaydeh (Facharzt für Urologie FMH) tätig. Praxislabor, Spirometrie und EKG stehen vor Ort zur Verfügung. Sprechstunde nur mit Termin. Telefon Hausarzt: 052 212 35 36, Telefon Urologie: 052 551 00 49.",
      facilitiesAndEquipment: [
        "Praxiseigenes Notfall-Labor mit Sofortanalytik (Blutbild, CRP, Troponin, D-Dimer)",
        "12-Kanal-Ruhe-EKG und Langzeit-Blutdruckmessung",
        "Lungenfunktionsprüfung (Spirometrie) bei Asthma und chronischer Bronchitis (COPD)",
        "Ambulante Wundversorgung, Verbände und kleinchirurgische Eingriffe",
        "Fahreignungsuntersuchungen für das Strassenverkehrsamt (StVA Zürich, Stufen 1 bis 3)",
        "Eisenzentrum: Eiseninfusionen bei nachgewiesenem Ferritinmangel",
        "Professionelle Ohrspülung und Otoskopie bei verstopften Gehörgängen",
        "Longevity-Medizin: Beratung zu Prävention und gesundem Altern"
      ],
      medicalSpectrum: [
        {
          title: "Allgemeinmedizin & Familienpraxis",
          description: "Grundversorgung für die ganze Familie: Behandlung akuter Erkrankungen, Betreuung von Senioren und chronisch Kranken sowie umfassende Check-ups."
        },
        {
          title: "Akutsprechstunde mit Termin",
          description: "Behandlung bei plötzlichem Unwohlsein, Fieber, Schmerzen, Schnittverletzungen oder Arbeitsunfällen. Wir suchen einen Termin so rasch wie möglich, wenn möglich am selben Tag."
        },
        {
          title: "Chronikerbetreuung & Lungenfunktion",
          description: "Strukturierte Betreuung bei Bluthochdruck, Diabetes, Asthma und COPD inklusive Spirometrie und individueller Medikamentenabstimmung."
        },
        {
          title: "Eisenzentrum & Infusionstherapie",
          description: "Gezielte Diagnose von Eisenmangel und Erschöpfung mit anschliessender Eiseninfusion unter ärztlicher Aufsicht. Nebenwirkungen sind möglich, selten auch schwere allergische Reaktionen."
        }
      ],
      patientJourney: "Sie buchen Ihren Termin online oder telefonisch. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Bringen Sie bitte Ihre Krankenkassenkarte mit. In Winterthur gibt es keine Praxisapotheke. Sie erhalten nach der Konsultation ein Rezept.",
      insuranceAndBilling: "Die ärztliche Behandlung wird über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt.",
      transitAndArrival: {
        publicTransit: "Zentrale Lage im Herzen von Winterthur: Nur 3 Minuten zu Fuss vom Hauptbahnhof Winterthur entfernt (alle S-Bahn-Linien und Fernzüge). Bushaltestellen in unmittelbarer Nähe.",
        drivingAndParking: "Mehrere Parkhäuser in direkter Umgebung (z.B. Parkhaus Neuwiesen, Parkhaus Hauptbahnhof) sowie Kurzzeitparkplätze an der Eichgutstrasse.",
        accessibility: "Ebenerdiger Zugang mit Lift, rollstuhlgängig."
      },
      faqs: [
        {
          question: "Brauche ich in Winterthur einen Termin?",
          answer: "Ja. Die Sprechstunde findet nur mit Termin statt. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag."
        },
        {
          question: "Nimmt die Eichgutpraxis neue Patientinnen und Patienten auf?",
          answer: "Ja, neue Patientinnen und Patienten können online oder telefonisch einen Termin vereinbaren."
        },
        {
          question: "Werden Fahrtauglichkeitsuntersuchungen durchgeführt?",
          answer: "Ja, wir führen Fahreignungsabklärungen der Stufen 1 bis 3 für das Strassenverkehrsamt durch."
        },
        {
          question: "Sind die Leistungen über die Grundversicherung abgedeckt?",
          answer: "Die ärztliche Behandlung wird über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt."
        },
        {
          question: "Gibt es in Winterthur eine Praxisapotheke?",
          answer: "In Winterthur gibt es keine Praxisapotheke. Sie erhalten nach der Konsultation ein Rezept."
        },
        {
          question: "Ist eine Herzuntersuchung mit EKG möglich?",
          answer: "Ja, eine Herzuntersuchung mit EKG ist in der Praxis möglich. Der Kardiologe PD Dr. med. Mohammad Kassar empfängt Sie in den Praxen Altstetten und Winterthur."
        },
        {
          question: "Wie läuft eine Eiseninfusion in Winterthur ab?",
          answer: "Nach einer Blutentnahme zur Bestimmung Ihres Ferritinwerts wird die Eiseninfusion unter ärztlicher Aufsicht verabreicht. Danach bleiben Sie mindestens 30 Minuten zur Beobachtung. Planen Sie etwa eine Stunde ein. Nebenwirkungen sind möglich, selten auch schwere allergische Reaktionen."
        },
        {
          question: "Bietet die Praxis Winterthur Ohrenspülungen an?",
          answer: "Ja, wir führen professionelle Ohrenreinigungen und Ohrspülungen bei verstopften Gehörgängen direkt vor Ort durch. Bei plötzlichem Hörverlust lassen Sie sich bitte sofort ärztlich untersuchen."
        }
      ]
    },
    en: {
      name: "Medical Practice Winterthur (Eichgutpraxis)",
      tagline: "Your reliable family practice with acute consultations, cardiology & urology in central Winterthur at Eichgutstrasse 1",
      overview: "Hausarztpraxis Winterthur (Eichgutpraxis) on Eichgutstrasse 1 is conveniently situated in the heart of Winterthur, just minutes from the main railway station. The doctors at the practice are Dipl. Arzt Awad Abuawad (general practitioner), PD Dr. med. Mohammad Kassar (specialist in cardiology, Privatdozent) and Dr. med. Jamil Alsaaydeh (specialist in urology FMH). Laboratory, spirometry and ECG are available on site. Consultations by appointment only. Family practice phone: 052 212 35 36, urology phone: 052 551 00 49.",
      facilitiesAndEquipment: [
        "In-clinic diagnostic emergency laboratory with immediate results (CRP, blood count, troponin)",
        "12-lead resting ECG and 24-hour ambulatory blood pressure monitoring",
        "Spirometry lung function testing for asthma, allergies, and COPD",
        "Outpatient wound management, surgical sutures, and dressing changes",
        "Driver fitness assessments levels 1 to 3 for the road traffic office (StVA)",
        "Dedicated Iron Centre for monitored iron infusions",
        "Professional otoscopic ear cleaning and irrigation for blocked ears",
        "Longevity medicine: advice on prevention and healthy ageing"
      ],
      medicalSpectrum: [
        {
          title: "Comprehensive Family Healthcare",
          description: "Primary care for families, seniors, and working professionals: management of acute ailments, chronic disease follow-up, and regular check-ups."
        },
        {
          title: "Acute Consultations by Appointment",
          description: "Treatment for sudden illness, fever, pain, cuts and workplace injuries. We look for an appointment as soon as possible, if possible on the same day."
        },
        {
          title: "Chronic Care & Respiratory Testing",
          description: "Coordinated care for hypertension, diabetes, and respiratory conditions with on-site spirometry and personalized medical management."
        },
        {
          title: "Iron Centre Infusion Therapy",
          description: "Accurate ferritin blood tests followed by supervised iron infusions for iron deficiency. Side effects are possible, rarely also severe allergic reactions."
        }
      ],
      patientJourney: "Book your appointment online or by phone. For acute symptoms we look for an appointment as soon as possible, if possible on the same day. Please have your Swiss health insurance card ready at check-in. There is no practice pharmacy in Winterthur. You receive a prescription after the consultation.",
      insuranceAndBilling: "Medical treatment is billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment.",
      transitAndArrival: {
        publicTransit: "Superbly located 3 minutes on foot from Winterthur Central Railway Station (all S-Bahn lines and intercity trains). Multiple local bus lines stop nearby.",
        drivingAndParking: "Nearby parking garages include Parkhaus Neuwiesen and Parkhaus Hauptbahnhof, with short-term street parking on Eichgutstrasse.",
        accessibility: "Wheelchair-accessible entrance with elevator service to the practice floor."
      },
      faqs: [
        {
          question: "Do I need an appointment in Winterthur?",
          answer: "Yes. Consultations are by appointment only. For acute symptoms we look for an appointment as soon as possible, if possible on the same day."
        },
        {
          question: "Is the Winterthur practice accepting new patients?",
          answer: "Yes, new patients can book an appointment online or by phone."
        },
        {
          question: "Do you conduct official senior driver fitness tests?",
          answer: "Yes, we carry out medical driving fitness assessments levels 1 to 3 for the road traffic office (StVA)."
        },
        {
          question: "Are consultations covered by Swiss health insurance?",
          answer: "Medical treatment is billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment."
        },
        {
          question: "Is there a practice pharmacy in Winterthur?",
          answer: "There is no practice pharmacy in Winterthur. You receive a prescription after the consultation."
        },
        {
          question: "Can I have a heart check with an ECG?",
          answer: "Yes, a heart check with ECG is available at the practice. The cardiologist PD Dr. med. Mohammad Kassar sees patients at the Altstetten and Winterthur practices."
        },
        {
          question: "How does the iron infusion process work in Winterthur?",
          answer: "Following a confirmatory ferritin blood test, the iron infusion is given under medical supervision. Afterwards you stay for at least 30 minutes for observation. Please plan about one hour. Side effects are possible, rarely also severe allergic reactions."
        },
        {
          question: "Do you offer ear wax removal in Winterthur?",
          answer: "Yes, our physicians perform gentle medical ear irrigation and cleaning for blocked ears. If you have sudden hearing loss, please see a doctor immediately."
        }
      ]
    }
  },
  wald: {
    de: {
      name: "Praxis Felsenau Wald ZH",
      tagline: "Ihre vertraute Hausarztpraxis für Wald ZH & das Zürcher Oberland – Grundversorgung, Akutsprechstunde, EKG & Sofortlabor",
      overview: "Die Praxis Felsenau an der Rosenthalstrasse 7a in Wald ZH ist Ihre moderne Hausarztpraxis für die gesamte Bevölkerung von Wald, Hinwil, Rüti, Laupen und dem Zürcher Oberland. Dipl. Arzt Awad Abuawad (Praktischer Arzt) und Dr. med. (RO) Saskia Rodriguez (Praktische Ärztin) bieten hier persönliche medizinische Grundversorgung für alle Generationen. Praxislabor, Ruhe- und Langzeit-EKG, Eisenzentrum und hauseigene Apotheke stehen vor Ort zur Verfügung. Röntgen: Abklärung & Zuweisung. Sprechstunde nur mit Termin.",
      facilitiesAndEquipment: [
                "Praxiseigenes Sofortlabor für Blut-, Urin- und Akutdiagnostik (CRP, Troponin, D-Dimer)",
        "Ruhe- und Langzeit-EKG sowie Lungenfunktionsprüfung (Spirometrie)",
        "Akutsprechstunde mit Termin & moderne Wundversorgung",
        "Eisenzentrum & Infusionstherapie bei Ferritinmangel und Erschöpfung",
        "Fahreignungsabklärungen Stufen 1 bis 3 (StVA)",
        "Sanfte Gehörgangsreinigung & professionelle Ohrenspülung",
        "Hauseigene Praxisapotheke zur direkten Medikamentenabgabe",
        "Longevity-Medizin: Beratung zu Prävention und gesundem Altern"
      ],
      medicalSpectrum: [
        {
          title: "Allgemeinmedizin & Familienmedizin",
          description: "Ganzheitliche und kontinuierliche hausärztliche Betreuung von Familien, Jugendlichen und Senioren durch Dipl. Arzt Awad Abuawad und Dr. med. (RO) Saskia Rodriguez."
        },
        {
          title: "Akutsprechstunde mit Termin",
          description: "Behandlung bei akuten Schmerzen, Schnittwunden, Infekten, Magen-Darm-Beschwerden und Sportverletzungen. Wir suchen einen Termin so rasch wie möglich, wenn möglich am selben Tag."
        },
        {
          title: "Praxislabor & EKG-Diagnostik",
          description: "Laboranalysen und EKG direkt in der Praxis. Röntgen: Abklärung & Zuweisung."
        },
        {
          title: "Eisenzentrum & Vitalstoffinfusionen",
          description: "Diagnostik und gezielte intravenöse Infusionstherapie bei Eisenmangelanämie, chronischer Müdigkeit und Vitaminmangel. Danach bleiben Sie mindestens 30 Minuten zur Beobachtung. Nebenwirkungen sind möglich, selten auch schwere allergische Reaktionen."
        },
        {
          title: "Chronikerbetreuung & Seniorenmedizin",
          description: "Langzeitmanagement bei Bluthochdruck, Diabetes mellitus, Herzerkrankungen und Asthma sowie altersgerechte Medikationsabstimmung."
        },
        {
          title: "Fahreignungsabklärung (Stufen 1 bis 3)",
          description: "Behördlich anerkannte verkehrsmedizinische Untersuchungen für Senioren (ab 75) und Berufschauffeure nach den Richtlinien des Strassenverkehrsamtes."
        }
      ],
      patientJourney: "Sie buchen Ihren Termin online oder telefonisch. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Bitte bringen Sie Ihre Schweizer Krankenversicherungskarte mit.",
      insuranceAndBilling: "Die ärztliche Behandlung wird über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt.",
      transitAndArrival: {
        publicTransit: "Zentral in Wald ZH gelegen, in Gehdistanz zum Bahnhof Wald ZH (S-Bahn S26). Regionale Busse halten in unmittelbarer Nähe.",
        drivingAndParking: "Kostenlose Praxisparkplätze stehen direkt vor dem Praxisgebäude an der Rosenthalstrasse 7a zur Verfügung.",
        accessibility: "Ebenerdiger Zugang, voll rollstuhlgängig und barrierefrei für Personen mit eingeschränkter Mobilität."
      },
      faqs: [
        {
          question: "Nimmt die Praxis Felsenau in Wald ZH neue Patienten auf?",
          answer: "Ja, Dipl. Arzt Awad Abuawad und Dr. med. (RO) Saskia Rodriguez nehmen neue Patientinnen und Patienten aus Wald ZH, Hinwil, Rüti, Laupen und der Region Zürcher Oberland herzlich auf."
        },
        {
          question: "Brauche ich in der Praxis Felsenau einen Termin?",
          answer: "Ja. Die Sprechstunde findet nur mit Termin statt. Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Die Praxis ist am Mo, Mi, Do und Fr von 09:00 bis 17:30 Uhr geöffnet."
        },
        {
          question: "Welche Diagnostik gibt es direkt vor Ort?",
          answer: "Die Praxis Felsenau verfügt über Praxislabor, EKG und Lungenfunktion vor Ort. Röntgen: Abklärung & Zuweisung."
        },
        {
          question: "Führen Sie Fahreignungsabklärungen durch?",
          answer: "Ja, wir führen Fahreignungsprüfungen der Stufen 1 bis 3 für Senioren ab 75 Jahren sowie für Berufschauffeure nach Richtlinien des StVA durch."
        },
        {
          question: "Sind die Leistungen über die Grundversicherung (KVG) abgedeckt?",
          answer: "Die ärztliche Behandlung wird über die Grundversicherung (KVG) nach TARDOC abgerechnet; Sie bezahlen Franchise und Selbstbehalt."
        },
        {
          question: "Kann ich verordnete Medikamente direkt mitnehmen?",
          answer: "Ja. Verordnete Medikamente erhalten Sie nach der Konsultation direkt aus unserer Praxisapotheke."
        },
        {
          question: "Ist eine Herzuntersuchung mit EKG möglich?",
          answer: "Ja, eine Herzuntersuchung mit EKG ist in der Praxis möglich. Der Kardiologe PD Dr. med. Mohammad Kassar empfängt Sie in den Praxen Altstetten und Winterthur."
        }
      ]
    },
    en: {
      name: "Medical Practice Felsenau Wald ZH",
      tagline: "Your trusted family medical clinic in Wald ZH & Zurich Oberland – Primary care, acute consultations, ECG & laboratory",
      overview: "Praxis Felsenau at Rosenthalstrasse 7a in Wald ZH is your modern primary care clinic serving the communities of Wald, Hinwil, Rüti, Laupen, and the Zurich Oberland region. Dipl. Arzt Awad Abuawad (general practitioner) and Dr. med. (RO) Saskia Rodriguez (general practitioner) offer personal primary care for all generations. Laboratory, resting and long-term ECG, Iron Centre and practice pharmacy are available on site. X-ray: assessment & referral. Consultations by appointment only.",
      facilitiesAndEquipment: [
        "In-house point-of-care laboratory for rapid blood, urine, and infection markers (CRP, Troponin, D-Dimer)",
        "Resting and ambulatory ECG as well as pulmonary function testing (spirometry)",
        "Acute consultations by appointment & wound care",
        "Iron Centre: Rapid ferritin diagnosis & iron infusions",
        "Driver fitness assessments levels 1 to 3 (StVA)",
        "Gentle ear irrigation & professional ear wax removal",
        "In-house pharmacy for immediate on-site dispensing of prescribed medications",
        "Longevity medicine: advice on prevention and healthy ageing"
      ],
      medicalSpectrum: [
        {
          title: "Primary Family Medicine",
          description: "Continuous and empathetic primary healthcare for families, adults, and seniors provided by Dipl. Arzt Awad Abuawad and Dr. med. (RO) Saskia Rodriguez."
        },
        {
          title: "Acute Consultations by Appointment",
          description: "Treatment for acute pain, cuts, infections, stomach and bowel complaints and sports injuries. We look for an appointment as soon as possible, if possible on the same day."
        },
        {
          title: "Laboratory & ECG Diagnostics",
          description: "Laboratory analyses and ECG directly at the practice. X-ray: assessment & referral."
        },
        {
          title: "Iron Centre & Vital Infusions",
          description: "Expert diagnostic workup and physician-supervised intravenous iron infusions for chronic fatigue and ferritin depletion. Afterwards you stay for at least 30 minutes for observation. Side effects are possible, rarely also severe allergic reactions."
        },
        {
          title: "Chronic Disease & Senior Care",
          description: "Careful long-term management of hypertension, diabetes, cardiac disorders, and respiratory conditions with tailored medication reviews."
        },
        {
          title: "Driver Fitness Assessments (Levels 1 to 3)",
          description: "Medical examinations for senior drivers (age 75+) and professional commercial drivers compliant with Swiss road traffic authorities."
        }
      ],
      patientJourney: "Book your appointment online or by phone. For acute symptoms we look for an appointment as soon as possible, if possible on the same day. Please bring your Swiss health insurance card with you.",
      insuranceAndBilling: "Medical treatment is billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment.",
      transitAndArrival: {
        publicTransit: "Centrally located in Wald ZH, within walking distance of Wald ZH railway station (S26). Local bus lines stop nearby.",
        drivingAndParking: "Free dedicated patient parking spaces are available directly in front of the clinic at Rosenthalstrasse 7a.",
        accessibility: "Ground-level entrance, fully wheelchair accessible with step-free access for patients with reduced mobility."
      },
      faqs: [
        {
          question: "Is Praxis Felsenau in Wald ZH accepting new patients?",
          answer: "Yes, Dipl. Arzt Awad Abuawad and Dr. med. (RO) Saskia Rodriguez warmly welcome new patients of all ages residing in Wald, Hinwil, Rüti, Laupen, and surrounding areas."
        },
        {
          question: "Do I need an appointment at Praxis Felsenau?",
          answer: "Yes. Consultations are by appointment only. For acute symptoms we look for an appointment as soon as possible, if possible on the same day. The practice is open Mon, Wed, Thu and Fri from 09:00 to 17:30."
        },
        {
          question: "Which diagnostics are available on site?",
          answer: "Praxis Felsenau has a laboratory, ECG and lung function tests on site. X-ray: assessment & referral."
        },
        {
          question: "Do you conduct official senior driver fitness exams?",
          answer: "Yes, we carry out driving fitness evaluations (levels 1 to 3) for seniors and commercial drivers according to StVA guidelines."
        },
        {
          question: "Are treatments covered by Swiss basic insurance (KVG)?",
          answer: "Medical treatment is billed through basic insurance (KVG / LAMal) under TARDOC; you pay your deductible and co-payment."
        },
        {
          question: "Can I collect my prescribed medications immediately?",
          answer: "Yes. After the consultation you receive prescribed medication directly from our practice pharmacy."
        },
        {
          question: "Can I have a heart check with an ECG?",
          answer: "Yes, a heart check with ECG is available at the practice. The cardiologist PD Dr. med. Mohammad Kassar sees patients at the Altstetten and Winterthur practices."
        }
      ]
    }
  },
  urohealth: {
    de: {
      name: "UroHealth Center Zug",
      tagline: "Urologie, Prostatavorsorge & Männergesundheit",
      overview: "Das UroHealth Center an der Baarerstrasse 82 in Zug ist der urologische Standort im Verbund Praxen Jerumed. Hier finden urologische Diagnostik und Therapien für Männer und Frauen statt. Schwerpunkte sind die Prostatavorsorge, Nierensteintherapie, Blasenbeschwerden, Männergesundheit sowie ambulante Vasektomien in diskreter und vertrauensvoller Atmosphäre.",
      facilitiesAndEquipment: [
        "Hochauflösende urologische Ultraschalldiagnostik (Prostata, Blase, Nieren, Hoden)",
        "Flexibles digitales Video-Zystoskop für schmerzarme Blasenspiegelungen",
        "Uroflowmetrie zur exakten Harnstrahlmessung bei Prostatabeschwerden",
        "Spezialisiertes Uro-Labor für PSA-Bestimmung und mikrobiologische Urindiagnostik",
        "Eingriffsraum für ambulante kleinchirurgische Operationen und Vasektomien",
        "Diskrete Sprechzimmer mit Fokus auf Privatsphäre und Patientenkomfort"
      ],
      medicalSpectrum: [
        {
          title: "Prostatadiagnostik & Krebsvorsorge",
          description: "Präzise Früherkennung und Verlaufskontrolle von Prostataerkrankungen mittels PSA-Bestimmung, digitaler Rektaluntersuchung und gezieltem Ultraschall."
        },
        {
          title: "Nieren- & Harnleitersteine",
          description: "Schonende Abklärung und medikamentöse Behandlung bei akuten Nierenkoliken und Steinleiden."
        },
        {
          title: "Männergesundheit & Andrologie",
          description: "Diskrete Behandlung von Erektionsstörungen, Testosteronmangel, unerfülltem Kinderwunsch und hormonellen Veränderungen."
        },
        {
          title: "Ambulante Vasektomie (Sterilisation)",
          description: "Schonende Samenleiterunterbindung in lokaler Betäubung für eine dauerhafte, sichere Empfängnisverhütung."
        }
      ],
      patientJourney: "Buchen Sie Ihren Termin diskret online oder telefonisch. Für eine urologische Konsultation ist keine Überweisung erforderlich (ausser bei spezifischen Hausarztmodellen).",
      insuranceAndBilling: "Die Vasektomie ist eine Selbstzahlerleistung zu transparenten Fixpreisen.",
      transitAndArrival: {
        publicTransit: "Standort Zug: Baarerstrasse 82, nur 4 Gehminuten vom Bahnhof Zug entfernt.",
        drivingAndParking: "Öffentliche Parkhäuser in direkter Gehdistanz in Zug (z.B. Parkhaus Bundesplatz, Parkhaus Metalli).",
        accessibility: "Vollständig rollstuhlgängig mit Liftzugang."
      },
      faqs: [
        {
          question: "Wo befindet sich das UroHealth Center?",
          answer: "Das UroHealth Center befindet sich an der Baarerstrasse 82, 6300 Zug. Termine vereinbaren Sie online oder telefonisch."
        },
        {
          question: "Ab welchem Alter sollte man zur Prostatavorsorge?",
          answer: "Männern ab 45 Jahren (bei familiärer Vorbelastung ab 40) wird eine jährliche Vorsorgeuntersuchung empfohlen."
        },
        {
          question: "Wie läuft eine ambulante Vasektomie ab?",
          answer: "Die Vasektomie erfolgt in lokaler Betäubung und dauert etwa 30 Minuten. Nach einer kurzen Ruhephase können Sie nach Hause zurückkehren."
        }
      ]
    },
    en: {
      name: "UroHealth Center Zug",
      tagline: "Urology, prostate care & men's health",
      overview: "The UroHealth Center at Baarerstrasse 82 in Zug is the urology location within the Praxen Jerumed network. It provides urological diagnostics and treatments for men and women. Specialized services include prostate cancer screening, kidney stone therapy, bladder disorders, men's sexual health, and outpatient no-scalpel vasectomies in a confidential, comfortable clinical setting.",
      facilitiesAndEquipment: [
        "High-resolution diagnostic ultrasound for prostate, kidneys, bladder, and testicular evaluations",
        "Flexible digital video cystoscopy for comfortable, minimally invasive bladder visualization",
        "Uroflowmetry for objective measurement of urinary flow and obstruction",
        "Specialized in-house urological laboratory for rapid PSA testing and urinalysis",
        "Modern outpatient procedure suite for minor surgeries and comfortable local vasectomies",
        "Confidential consultation rooms prioritizing patient privacy and compassionate care"
      ],
      medicalSpectrum: [
        {
          title: "Prostate Diagnostics & Cancer Screening",
          description: "Precise early detection and ongoing monitoring of prostate conditions using PSA testing, clinical examinations, and targeted sonography."
        },
        {
          title: "Kidney & Bladder Stone Care",
          description: "Gentle diagnostic evaluation and modern management of acute kidney colic and urinary calculi."
        },
        {
          title: "Men's Health & Andrology",
          description: "Discreet assessment and effective treatment for erectile dysfunction, testosterone deficiency, and male vitality concerns."
        },
        {
          title: "Outpatient Vasectomy",
          description: "Gentle, permanent contraception performed under local anesthesia in an outpatient setting with minimal downtime."
        }
      ],
      patientJourney: "Book your confidential consultation online or by phone. No formal referral is necessary unless required by your specific Swiss insurance policy model.",
      insuranceAndBilling: "Vasectomies are self-pay.",
      transitAndArrival: {
        publicTransit: "Zug Clinic: Baarerstrasse 82, a 4-minute walk from Zug Railway Station.",
        drivingAndParking: "Public parking garages nearby in Zug (Parkhaus Metalli, Parkhaus Bundesplatz).",
        accessibility: "Full wheelchair accessibility with elevator service."
      },
      faqs: [
        {
          question: "Where is the UroHealth Center located?",
          answer: "The UroHealth Center is located at Baarerstrasse 82, 6300 Zug. Appointments can be booked online or by phone."
        },
        {
          question: "At what age should men begin prostate check-ups?",
          answer: "We recommend men start annual prostate evaluations at age 45 (or 40 with a positive family history)."
        },
        {
          question: "What does an outpatient vasectomy involve?",
          answer: "An outpatient vasectomy is performed under local anesthesia in approximately 30 minutes, allowing you to return home shortly afterwards."
        }
      ]
    }
  },
  medesthec: {
    de: {
      name: "MedEsthec – Zentrum für Ästhetische Medizin Zürich Seefeld",
      tagline: "Ärztliche Ästhetik, Longevity-Infusionen, Faltenbehandlung & Hyaluron an der Seefeldstrasse 187",
      overview: "MedEsthec an der Seefeldstrasse 187 im Zürcher Kreis 8 ist der Standort für ästhetische Medizin und moderne Longevity-Therapien innerhalb des Jerumed-Ärztenetzwerks. Unter erfahrener ärztlicher Leitung verbinden wir höchste medizinische Qualitäts- und Sicherheitsstandards mit einem feinen Gespür für individuelle, natürliche Ästhetik. Unser Spektrum umfasst Faltenbehandlungen, Volumenaufbau mit hochwertigen Hyaluron-Fillern, regenerative Skinbooster, medizinisches Microneedling sowie zellschützende intravenöse Longevity- und Vitalstoffinfusionen. Im Mittelpunkt steht ein natürliches Ergebnis.",
      facilitiesAndEquipment: [
        "Moderne, diskrete Behandlungsräume mit entspannter Lounge-Atmosphäre im Zürcher Seefeld",
        "Zugelassene Premium-Präparate führender Schweizer und europäischer Hersteller",
        "Modernste Systeme für medizinisches Microneedling und Radiofrequenz-Therapie zur Kollageninduktion",
        "Spezialisierte IV-Infusionslounge für hochdosierte Vitamin-, Antioxidantien- und Longevity-Drips",
        "Hochauflösende digitale Haut- und Gesichtsanalyse zur präzisen Behandlungsplanung",
        "Höchste Hygienestandards unter strenger ärztlicher Aufsicht und laufender Fortbildung"
      ],
      medicalSpectrum: [
        {
          title: "Faltenbehandlung",
          description: "Ärztliche Beratung und Behandlung zur Faltenglättung im Gesicht, abgestimmt auf Ihre Haut und Ihre Wünsche."
        },
        {
          title: "Hyaluronsäure-Filler & Volumenaufbau",
          description: "Präzise Lippenmodellierung, Wangen- und Jawline-Konturierung sowie Ausgleich von Marionetten- und Nasolabialfalten mit bioidentischem Hyaluron."
        },
        {
          title: "Skinbooster & Biostimulatoren",
          description: "Tiefenwirksame Feuchtigkeitsversorgung und Anregung der körpereigenen Kollagenproduktion für sichtbare Hautelastizität und strahlenden Glow."
        },
        {
          title: "Longevity IV-Drips & Vitalstoff-Infusionen",
          description: "Ärztlich formulierte Infusionen (NAD+, Glutathion, hochdosiertes Vitamin C) zur Förderung von Zellregeneration, Energie und gesundem Altern."
        }
      ],
      patientJourney: "Jede ästhetische Behandlung beginnt mit einer ausführlichen ärztlichen Beratung und einer detaillierten Gesichtsanalyse. Gemeinsam definieren wir Ihre persönlichen Wünsche und erstellen einen massgeschneiderten Behandlungsplan mit transparenter Kostenübersicht. Viele Behandlungen lassen sich ohne Ausfallzeit direkt im Anschluss an die Beratung durchführen.",
      insuranceAndBilling: "Ästhetische Behandlungen und Longevity-Infusionen sind Selbstzahlerleistungen und werden nicht von der obligatorischen Krankenpflegeversicherung (KVG) übernommen. Die Abrechnung erfolgt transparent nach transparenten Festpreisen vor Ort per TWINT, Kreditkarte oder EC-Karte.",
      transitAndArrival: {
        publicTransit: "Bequem erreichbar mit Tram 11 und Tram 15 bis zur Haltestelle «Wildbachstrasse» im Seefeld. Der Bahnhof Tiefenbrunnen ist in wenigen Gehminuten erreichbar.",
        drivingAndParking: "Öffentliche Parkplätze in der blauen Zone rund um die Seefeldstrasse sowie Parkhaus Feldegg und Parkhaus Zürichhorn in der Nähe.",
        accessibility: "Diskreter Praxiseingang mit Lift im Gebäude für einen barrierefreien Zugang."
      },
      faqs: [
        {
          question: "Wer führt die ästhetischen Behandlungen bei MedEsthec durch?",
          answer: "Alle invasiven und injizierbaren ästhetischen Behandlungen werden ausschliesslich von approbierten Ärztinnen und Ärzten mit fundierter Zusatzausbildung in ästhetischer Medizin durchgeführt."
        },
        {
          question: "Wie lange halten die Ergebnisse von Hyaluron-Fillern?",
          answer: "Hyaluron-Filler bauen sich je nach Region und verwendetem Produkt über 6 bis 18 Monate natürlich ab."
        },
        {
          question: "Gibt es bei Unterspritzungen Ausfallzeiten (Downtime)?",
          answer: "In den allermeisten Fällen sind Sie sofort wieder gesellschaftsfähig. Leichte Rötungen oder minimale Schwellungen an den Einstichstellen klingen in der Regel innerhalb weniger Stunden ab."
        },
        {
          question: "Was bewirken Longevity-Infusionen?",
          answer: "Intravenöse Vitalstoffinfusionen umgehen den Magen-Darm-Trakt und liefern Wirkstoffe wie Glutathion, Vitamin C und Aminosäuren direkt an die Zellen, was das Immunsystem stärkt und die Zellregeneration fördert."
        }
      ]
    },
    en: {
      name: "MedEsthec – Aesthetic Medicine & Longevity Zurich Seefeld",
      tagline: "Physician-led aesthetics, longevity IV therapy, wrinkle treatment & dermal fillers at Seefeldstrasse 187",
      overview: "MedEsthec at Seefeldstrasse 187 in Zurich's prestigious Seefeld district (Kreis 8) is the dedicated center for aesthetic medicine and longevity treatments within the Jerumed Medical Network. Directed by specialized physicians, MedEsthec pairs stringent medical safety standards with an artistic sensibility for refined, natural results. Our portfolio includes wrinkle treatments, premium hyaluronic acid dermal fillers, collagen-stimulating biostimulators, medical microneedling, and vitalizing IV nutrient infusions designed to foster cellular renewal and radiant vitality. We are dedicated to treatments that enhance your personal beauty without looking overdone.",
      facilitiesAndEquipment: [
        "Discreet, boutique clinic environment with a relaxing lounge atmosphere in Zurich Seefeld",
        "Certified medical-grade injectables from leading Swiss and European manufacturers",
        "Advanced medical microneedling and radiofrequency technology for non-surgical collagen stimulation",
        "Dedicated IV infusion lounge for cellular longevity drips (NAD+, Glutathione, high-dose Vitamin C)",
        "High-definition digital skin analysis and personalized facial mapping",
        "Rigorous medical hygiene and sterilization protocols administered by certified physicians"
      ],
      medicalSpectrum: [
        {
          title: "Wrinkle Treatment",
          description: "Medical advice and treatment to smooth facial wrinkles, tailored to your skin and your wishes."
        },
        {
          title: "Hyaluronic Acid Dermal Fillers",
          description: "Artful lip enhancement, cheek contouring, and jawline definition using biocompatible hyaluronic acid gels for natural volume restoration."
        },
        {
          title: "Skinboosters & Collagen Biostimulators",
          description: "Deep dermal hydration and biological stimulation of collagen and elastin fibers for firmer texture, tone, and skin radiance."
        },
        {
          title: "Longevity IV Drips & Antioxidant Therapy",
          description: "Physician-administered infusions delivering cellular antioxidants, NAD+, and micronutrients directly into the bloodstream for energy and anti-aging."
        }
      ],
      patientJourney: "Every aesthetic procedure begins with a detailed medical consultation and comprehensive facial analysis. We take the time to understand your individual aesthetic aspirations and build a personalized treatment schedule with transparent pricing. Many minor treatments can be performed safely on the same day as your consultation.",
      insuranceAndBilling: "Aesthetic procedures and longevity IV infusions are elective treatments and are not covered by Swiss basic mandatory health insurance (KVG / LAMal). Transparent pricing is provided in advance, and payment is accepted via TWINT, major credit cards, or EC-card.",
      transitAndArrival: {
        publicTransit: "Conveniently reached via Tram lines 11 and 15 to the 'Wildbachstrasse' stop in Zurich Seefeld. Zurich Tiefenbrunnen railway station is within short walking distance.",
        drivingAndParking: "Public street parking (blue zone) is available throughout Seefeldstrasse, with nearby multi-storey parking at Parkhaus Feldegg and Parkhaus Zürichhorn.",
        accessibility: "Discreet entrance with building elevator access for full accessibility."
      },
      faqs: [
        {
          question: "Who performs aesthetic treatments at MedEsthec?",
          answer: "All injectable and invasive aesthetic procedures are exclusively administered by licensed medical doctors with specialized postgraduate qualifications in aesthetic medicine."
        },
        {
          question: "How long do dermal filler results last?",
          answer: "Hyaluronic acid dermal fillers provide rejuvenation lasting from 6 to 18 months, depending on the area treated and product density."
        },
        {
          question: "Is there downtime following cosmetic injections?",
          answer: "Most patients return to regular social and professional activities immediately. Minor redness or faint swelling around injection points typically resolves within a few hours."
        },
        {
          question: "What are the benefits of Longevity IV Infusions?",
          answer: "By bypassing digestive degradation, intravenous infusions deliver cellular antioxidants like glutathione and NAD+, boosting cellular defense, recovery, and collagen synthesis."
        }
      ]
    }
  }
};
