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
    drivingAndParking: string;
    accessibility: string;
  };
  faqs: { question: string; answer: string }[];
}

export const clinicProfiles: Record<string, { de: LocalizedClinicProfile; en: LocalizedClinicProfile }> = {
  altstetten: {
    de: {
      name: "Hausarztpraxis Zürich Altstetten",
      tagline: "Ihre zentrale Hausarztpraxis mit Kardiologie, EKG & Apotheke an der Badenerstrasse 621",
      overview: "Die Hausarztpraxis Altstetten an der Badenerstrasse 621 im Zürcher Kreis 9 ist Ihr modernes Ärztezentrum für die umfassende medizinische Grund- und Notfallversorgung. Geleitet von Dipl. Arzt Awad Abuawad und PD Dr. med. Mohammad Kassar (Facharzt für Kardiologie FMH) vereint der Standort erstklassige Allgemeinmedizin mit hochspezialisierter kardiovaskulärer Diagnostik. Dank praxiseigenem digitalem Praxislabor, EKG und einer integrierten Hausapotheke erhalten Patientinnen und Patienten eine lückenlose Sofortdiagnostik und die direkte Medikamentenabgabe unter einem Dach – ohne zeitaufwendige Spitalwege oder externe Termine.",
      facilitiesAndEquipment: [
                "Praxiseigenes Sofortlabor: Blutbild, Entzündungsmarker (CRP), kardiale Enzyme (Troponin, D-Dimer)",
        "Kardiologische Funktionsdiagnostik: 12-Kanal-Ruhe-EKG, Ergometrie (Belastungs-EKG), 24h-Holter-EKG",
        "24-Stunden-Blutdruckmessung (ABDM) zur präzisen medikamentösen Blutdruckeinstellung",
        "Integrierte Hausapotheke für die direkte Aushändigung ärztlich verordneter Medikamente",
        "Eisenzentrum: Kurzinfusionen mit Ferinject bei Ferritinmangel und chronischer Erschöpfung",
        "Wundversorgungs- und Kleinchirurgieraum für Schnittverletzungen, Abszesse und Nahtentfernungen"
      ],
      medicalSpectrum: [
        {
          title: "Allgemeinmedizin & Hausärztliche Betreuung",
          description: "Ganzheitliche Grundversorgung für Erwachsene und Jugendliche: Behandlung von akuten Erkrankungen, kontinuierliche Betreuung von chronischen Diagnosen (Diabetes, Asthma, Hypertonie) und umfassende Präventions-Check-ups."
        },
        {
          title: "Akutsprechstunde mit Notfallterminen",
          description: "Schnelle Akutbehandlung bei plötzlichen Infekten, Schmerzen, Schnittverletzungen oder Prellungen. Keine Voranmeldung nötig – kurze Wartezeiten während der gesamten Praxisöffnungszeiten."
        },
        {
          title: "Facharzt-Kardiologie FMH",
          description: "Spezialisierte Herzabklärungen durch PD Dr. med. Mohammad Kassar: Abklärung von Brustschmerzen, Rhythmusstörungen, Herzinsuffizienz, Bluthochdruck sowie präoperative Risikoanalysen."
        },
        {
          title: "Eisenzentrum & Infusionstherapie",
          description: "Gezielte Diagnostik von Eisenmangel und Blutarmut mittels Ferritin-Soforttest und ärztlich überwachte Infusionstherapie mit Ferinject zur schnellen Behebung von Müdigkeit und Leistungseinbussen."
        }
      ],
      patientJourney: "Sie können entweder im Voraus bequem online oder telefonisch einen Termin buchen oder bei dringlichen Beschwerden direkt in unsere Walk-in Sprechstunde eintreffen. Bitte bringen Sie Ihre Schweizer Krankenversicherungskarte (KVG) und einen gültigen Lichtbildausweis mit. Nach der Konsultation erhalten Sie verordnete Medikamente direkt an unserer Praxisapotheke.",
      insuranceAndBilling: "Alle ärztlichen Leistungen und diagnostischen Abklärungen sind vollumfänglich von der obligatorischen Schweizer Grundversicherung (KVG / Krankenkasse) anerkannt und werden transparent nach dem offiziellen TARMED-Tarif abgerechnet. Wir akzeptieren alle Modelle: freie Arztwahl, Hausarztmodell, HMO und Telmed.",
      transitAndArrival: {
        publicTransit: "Direkt erreichbar mit Tram 2 bis zur Haltestelle «Farbhof» (1 Minute Fussweg) oder mit den Buslinien 31, 35 und 78 bis Haltestelle Farbhof. Der Bahnhof Zürich Altstetten (S-Bahn S5, S11, S12, S14, S19) liegt nur wenige Minuten entfernt.",
        drivingAndParking: "Öffentliche Parkplätze (blaue und weisse Zone) sowie Besucherparkplätze in den umliegenden Parkhäusern an der Badenerstrasse vorhanden.",
        accessibility: "Die Praxis ist rollstuhlgängig und verfügt über einen ebenerdigen Aufzug für einen barrierefreien Zugang."
      },
      faqs: [
        {
          question: "Benötige ich für die Hausarztpraxis Altstetten einen Termin?",
          answer: "Für akute Erkrankungen und Notfälle bieten wir zeitnahe Termine am selben Tag nach kurzer Voranmeldung an. Für planbare Vorsorgeuntersuchungen und kardiologische Spezialabklärungen empfehlen wir eine Online-Terminbuchung."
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
          question: "Welche Fachärzte praktizieren in Altstetten?",
          answer: "In Altstetten praktizieren Dipl. Arzt Awad Abuawad (Allgemeinmedizin FMH) sowie PD Dr. med. Mohammad Kassar (Facharzt für Kardiologie FMH und Allgemeine Innere Medizin FMH) zusammen mit einem eingespielten Praxisteam."
        },
        {
          question: "Werden die Kosten von meiner Krankenkasse übernommen?",
          answer: "Ja, sämtliche Konsultationen, Laborwerte und Funktionsuntersuchungen werden von der Schweizer Grundversicherung (KVG) aller Krankenkassen vollumfänglich vergütet."
        }
      ]
    },
    en: {
      name: "Medical Practice Zurich Altstetten",
      tagline: "Your premier family practice with cardiology, digital X-ray & in-house pharmacy on Badenerstrasse 621",
      overview: "Hausarztpraxis Altstetten on Badenerstrasse 621 in Zurich District 9 is a state-of-the-art medical center dedicated to comprehensive primary care and rapid walk-in urgent care. Directed by Dipl. Arzt Awad Abuawad and PD Dr. med. Mohammad Kassar (FMH Cardiology & Internal Medicine specialist), the clinic merges evidence-based family medicine with advanced cardiac diagnostics. Equipped with in-house digital X-ray, an instant point-of-care laboratory, and an on-site dispensary pharmacy, patients receive complete diagnostic workups and medication dispensing during a single visit without hospital delays.",
      facilitiesAndEquipment: [
        "Digital direct X-ray imaging (KHM certified) for rapid bone, joint, and chest diagnostics",
        "On-site laboratory with instant results: full blood count, inflammation (CRP), cardiac markers (Troponin, D-Dimer)",
        "Advanced cardiovascular diagnostics: 12-lead resting ECG, bicycle ergometry stress testing, 24h Holter ECG",
        "24-hour ambulatory blood pressure monitoring (ABPM) for precise hypertension management",
        "Fully licensed on-site pharmacy allowing immediate dispensing of prescribed medications",
        "Specialized Iron Centre providing monitored Ferinject infusions for iron deficiency anemia",
        "Dedicated minor surgery suite for acute wound closure, stitches, abscess drainage, and dressing changes"
      ],
      medicalSpectrum: [
        {
          title: "Comprehensive Family Medicine",
          description: "Lifelong primary healthcare for adults and teenagers: treatment of acute ailments, chronic illness management (diabetes, hypertension, asthma, metabolic disorders), and comprehensive preventive health check-ups."
        },
        {
          title: "Walk-In Urgent Care Without Appointment",
          description: "Immediate medical treatment for sudden fever, severe infections, cuts, sprains, and acute pain. No advance booking required – streamlined walk-in intake during regular clinic hours."
        },
        {
          title: "Board-Certified Cardiology (FMH)",
          description: "Specialized cardiac assessments led by PD Dr. med. Mohammad Kassar: chest pain evaluation, palpitations, arrhythmias, heart failure, and preoperative cardiac risk assessments."
        },
        {
          title: "Iron Centre & Infusion Therapy",
          description: "Fast-track diagnosis of ferritin deficiency with same-day blood analysis and physician-monitored intravenous Ferinject infusions to restore vitality, combat fatigue, and improve focus."
        }
      ],
      patientJourney: "Patients are welcome to schedule an appointment online or simply walk in during open hours for urgent medical matters. Please bring your Swiss health insurance card (KVG / LAMal) and photo ID. Any prescribed pharmaceuticals can be collected directly at our on-site pharmacy upon leaving your consultation.",
      insuranceAndBilling: "All medical consultations and diagnostics are covered under compulsory Swiss basic health insurance (KVG / LAMal) and billed transparently via standard TARMED tariffs. We accommodate all insurance models: standard free choice, family doctor (Hausarztmodell), HMO, and Telmed.",
      transitAndArrival: {
        publicTransit: "Directly connected via Tram Line 2 at the «Farbhof» stop (1-minute walk) or Bus Lines 31, 35, and 78. Zurich Altstetten Railway Station (S-Bahn S5, S11, S12, S14, S19) is only a few minutes away.",
        drivingAndParking: "Public parking spaces (blue and white zones) and visitor parking spaces in adjacent parking garages along Badenerstrasse.",
        accessibility: "The clinic is fully wheelchair-accessible with step-free elevator access from the street level."
      },
      faqs: [
        {
          question: "Do I need an appointment at the Altstetten clinic?",
          answer: "No, we welcome walk-in patients during clinic opening hours for acute illnesses and urgent medical issues. For routine check-ups and specialized cardiology visits, we recommend booking an appointment online."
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
          question: "Which specialists consult at Zurich Altstetten?",
          answer: "The clinic is led by Dipl. Arzt Awad Abuawad (General Medicine FMH) and PD Dr. med. Mohammad Kassar (FMH Specialist in Cardiology & General Internal Medicine), supported by bilingual medical assistants."
        },
        {
          question: "Are medical costs covered by Swiss health insurance?",
          answer: "Yes, all consultations, laboratory workups, and diagnostic X-rays are covered under mandatory Swiss basic healthcare insurance (KVG) across all health insurance funds."
        }
      ]
    }
  },
  duebendorf: {
    de: {
      name: "Hausarztpraxis Dübendorf",
      tagline: "Ihre Hausarztpraxis und Akutversorgung an der Leepüntstrasse 5 im Zentrum von Dübendorf",
      overview: "Die Hausarztpraxis Dübendorf an der Leepüntstrasse 5 ist die zentrale Anlaufstelle für hausärztliche Grundversorgung und akute Notfälle in Dübendorf, Stettbach, Wallisellen und Umgebung. Unter der Leitung erfahrener Fachärzte für Allgemeinmedizin und Notfallversorgung bietet die Praxis flexible Sprechstunden nach Voranmeldung. Ergänzt wird das allgemeinmedizinische Angebot durch ein spezialisiertes Eisenzentrum für Eiseninfusionen (Ferinject), professionelle Ohrenspülungen zur schmerzfreien Cerumen-Entfernung sowie die urologische Fachsprechstunde unter Leitung von Dr. med. Jamil Alsaaydeh.",
      facilitiesAndEquipment: [
        "Praxiseigenes Notfall-Schnelllabor für Sofortergebnisse (CRP, Troponin, Blutbild, Urinstatus)",
        "12-Kanal-Ruhe-EKG zur schnellen Abklärung von Herz-Kreislauf-Symptomen",
        "Ambulante Wundversorgung mit moderner Naht- und Klebetechnik bei Schnittverletzungen",
        "Eisenzentrum: Kurzinfusionen mit Ferinject bei nachgewiesenem Ferritinmangel",
        "Professionelle Ohrspülung und Otoskopie bei verstopften Gehörgängen",
        "Fahreignungsuntersuchungen für das Strassenverkehrsamt (Stufen 1, 2 und Senioren)",
        "Diskreter Konsultationsbereich für die urologische Männer- und Frauensprechstunde"
      ],
      medicalSpectrum: [
        {
          title: "Akutsprechstunde nach Voranmeldung",
          description: "Sofortige ärztliche Hilfe bei akuten Infekten, Fieber, Hals- und Ohrenschmerzen, kleineren Unfällen und Sportverletzungen ohne lange Wartezeiten."
        },
        {
          title: "Hausärztliche Grundversorgung",
          description: "Langfristige medizinische Betreuung von Familien, Jugendlichen und Senioren. Vorsorgeuntersuchungen, Blutdruckkontrollen und Behandlung chronischer Beschwerden."
        },
        {
          title: "Eisenzentrum & Infusionstherapie",
          description: "Gezielte Diagnose von Eisenmangel und Erschöpfung mit anschliessender intravenöser Verabreichung von Ferinject – schonend, sicher und KVG-gedeckt."
        },
        {
          title: "Urologische Fachsprechstunde",
          description: "Fachärztliche Abklärungen durch Urologe Dr. med. Jamil Alsaaydeh: Prostatagesundheit, Nierensteintherapie, Blasenbeschwerden und Männergesundheit."
        }
      ],
      patientJourney: "Kommen Sie bei Notfällen einfach direkt während unserer Praxisöffnungszeiten vorbei. Für planbare Termine steht Ihnen unser praktischer Online-Buchungskalender zur Verfügung. Bitte halten Sie Ihre Versichertenkarte bereit.",
      insuranceAndBilling: "Alle Behandlungen fallen unter die obligatorische Schweizer Krankenversicherung (KVG Grundversicherung) und werden gemäss TARMED mit allen Kassen abgerechnet.",
      transitAndArrival: {
        publicTransit: "In Gehdistanz zum Bahnhof Dübendorf (S-Bahn S9, S14) sowie nur wenige Minuten vom Verkehrsknotenpunkt Bahnhof Stettbach entfernt. Buslinien 752 und 754 halten in unmittelbarer Nähe.",
        drivingAndParking: "Kundenparkplätze direkt vor dem Praxisgebäude an der Leepüntstrasse 5 sowie Parkmöglichkeiten in der blauen Zone.",
        accessibility: "Barrierefreier, ebenerdiger Praxiseingang mit breiten Türen und rollstuhlgängigem Behandlungszimmer."
      },
      faqs: [
        {
          question: "Muss ich mich für einen Notfallbesuch in Dübendorf anmelden?",
          answer: "Bei akuten Beschwerden vergeben wir am selben Tag rasche Notfalltermine an der Leepüntstrasse 5 nach kurzer telefonischer Voranmeldung."
        },
        {
          question: "Bietet die Praxis Dübendorf Ohrenspülungen an?",
          answer: "Ja, wir führen professionelle, schmerzfreie Ohrenreinigungen und Ohrspülungen bei verstopften Gehörgängen und Hörverminderung direkt vor Ort durch."
        },
        {
          question: "Werden Konsultationen von der Krankenkasse bezahlt?",
          answer: "Ja, alle Behandlungen werden über die KVG-Grundversicherung aller Schweizer Krankenkassen abgerechnet."
        },
        {
          question: "Werden in Dübendorf auch urologische Untersuchungen durchgeführt?",
          answer: "Ja, Dr. med. Jamil Alsaaydeh (Facharzt für Urologie FMH) führt an ausgewählten Tagen spezialisierte urologische Sprechstunden in Dübendorf durch."
        }
      ]
    },
    en: {
      name: "Medical Practice Dübendorf",
      tagline: "Your family medicine and urgent care clinic on Leepüntstrasse 5 in central Dübendorf",
      overview: "Hausarztpraxis Dübendorf on Leepüntstrasse 5 is the primary healthcare and urgent medical facility for residents of Dübendorf, Stettbach, Wallisellen, and the greater Zurich Glattal region. Staffed by certified general practitioners, the clinic provides immediate walk-in care without an appointment alongside comprehensive family healthcare. The clinic also features a specialized Iron Centre for Ferinject infusions, gentle medical ear wax removal, and dedicated urology consultations led by Dr. med. Jamil Alsaaydeh.",
      facilitiesAndEquipment: [
        "In-clinic rapid laboratory for immediate diagnostics (CRP, blood count, troponin, urine analysis)",
        "12-lead electrocardiogram (ECG) for immediate cardiovascular screening",
        "Outpatient wound care and minor surgical suture repair for lacerations and minor trauma",
        "Dedicated Iron Centre for monitored intravenous Ferinject infusions",
        "Professional otoscopic ear cleaning and irrigation for blocked ears",
        "Official driver fitness examinations for Swiss road traffic licensing (StVA)",
        "Confidential examination facilities for specialized urological consultations"
      ],
      medicalSpectrum: [
        {
          title: "Walk-In Urgent Care",
          description: "Prompt medical care for sudden infections, fevers, cuts, minor burns, sprains, and acute pain without pre-scheduling an appointment."
        },
        {
          title: "Primary Family Medicine",
          description: "Long-term general healthcare for patients of all ages: preventive check-ups, chronic condition management (hypertension, asthma), and routine vaccinations."
        },
        {
          title: "Iron Centre Infusion Therapy",
          description: "Accurate ferritin blood tests followed by supervised Ferinject intravenous infusions to treat chronic exhaustion, brain fog, and iron deficiency anemia."
        },
        {
          title: "Specialized Urology Care",
          description: "Expert consultations by FMH Urologist Dr. med. Jamil Alsaaydeh covering prostate health, kidney stones, bladder conditions, and men's vitality."
        }
      ],
      patientJourney: "For acute medical needs, walk straight into our clinic during operating hours. For routine or follow-up consultations, book online or call us. Please present your Swiss health insurance card at reception.",
      insuranceAndBilling: "All consultations and medical tests are covered under compulsory Swiss basic health insurance (KVG / LAMal) and billed according to the standard TARMED tariff across all insurers.",
      transitAndArrival: {
        publicTransit: "Located near Dübendorf railway station (S9, S14) and only minutes from Stettbach transportation hub. Bus lines 752 and 754 stop nearby.",
        drivingAndParking: "Patient parking bays available directly outside the practice on Leepüntstrasse 5, with ample blue zone parking nearby.",
        accessibility: "Step-free, wheelchair-friendly entrance and wide consultation rooms designed for barrier-free mobility."
      },
      faqs: [
        {
          question: "Can I walk in without an appointment in Dübendorf?",
          answer: "Yes, our walk-in urgent care service is open during regular clinic hours for sudden illnesses, minor injuries, and acute medical concerns without prior booking."
        },
        {
          question: "Do you offer ear wax removal in Dübendorf?",
          answer: "Yes, our physicians perform gentle, safe, and effective medical ear irrigation and cleaning for blocked ears and hearing discomfort."
        },
        {
          question: "Are treatments covered by Swiss health insurance?",
          answer: "Yes, all consultations, laboratory work, and treatments are covered under standard Swiss basic health insurance (KVG)."
        },
        {
          question: "Can I see an English-speaking doctor in Dübendorf?",
          answer: "Yes, our physicians and staff consult fluently in English, German, and Arabic, welcoming international residents and expats."
        }
      ]
    }
  },
  seefeld: {
    de: {
      name: "Hausarztpraxis Zürich Seefeld",
      tagline: "Ihre persönliche Hausarztpraxis im Kreis 8 an der Seefeldstrasse 187",
      overview: "Die Hausarztpraxis Seefeld an der Seefeldstrasse 187 im Zürcher Kreis 8 (8008 Zürich) steht seit über 15 Jahren für individuelle, erstklassige Patientenbetreuung im Seefeldquartier. Unter der Leitung von Dr. med. (RO) Saskia Rodriguez und Dr. med. (CY) Christos Bachtsetzis bietet die Praxis ein breites allgemeinmedizinisches Leistungsspektrum, kombiniert mit besonderen Schwerpunkten in der Frauengesundheit, Präventivmedizin, Longevity-Therapien und dem Eisenzentrum. Das Praxisambiente ist modern, hell und einladend gestaltet, um Ihnen den Praxisbesuch so angenehm wie möglich zu machen.",
      facilitiesAndEquipment: [
        "Praxiseigenes Labor für direkte Blutbild-, Entzündungs- und Stoffwechselanalysen",
        "Ruhe-EKG und kardiovaskuläre Vorsorgediagnostik",
        "Spezialisierte Frauengesundheits-Sprechstunde mit gezielter Hormondiagnostik",
        "Infusionssuite für intravenöse Eiseninfusionen (Ferinject) und Vitalstoff-Drips",
        "Longevity- und Vitalstofftherapien (u.a. hochdosiertes Vitamin C, NAD+, Glutathion)",
        "Allergietests, Impfberatung und reisemedizinische Vorsorge",
        "Modernste digitale Praxisverwaltung mit kurzen Wartezeiten"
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
          description: "Schnelle Ferritin-Bestimmung und ärztlich überwachte Ferinject-Infusionen für mehr Energie, Konzentration und Vitalität bei Eisenmangel."
        },
        {
          title: "Longevity & Vitalitätstherapien",
          description: "Wissenschaftlich fundierte Healthy-Aging-Konzepte, Mitochondriengesundheit und personalisierte Infusionstherapien für gesteigerte Zellenergie und Langlebigkeit."
        }
      ],
      patientJourney: "Termine können schnell und flexibel online über unsere Website gebucht werden. Bei akuten Beschwerden bemühen wir uns stets um kurzfristige Termine am selben Tag. Bringen Sie bitte Ihre Krankenkassenkarte mit.",
      insuranceAndBilling: "Grundversorgungsleistungen und medizinische Abklärungen werden vollumfänglich von der Schweizer Grundversicherung (KVG) aller Kassen nach TARMED übernommen.",
      transitAndArrival: {
        publicTransit: "Optimal angebunden mit den Tramlinien 2 und 4 bis zur Haltestelle «Wildbach» (nur wenige Schritte entfernt). Der Bahnhof Zürich Tiefenbrunnen (S-Bahn S6, S16) ist in 5 Gehminuten erreichbar.",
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
          answer: "Ja, Dr. Rodriguez und Dr. Bachtsetzis sprechen fliessend Deutsch, Englisch, Spanisch, Französisch und Griechisch."
        },
        {
          question: "Wie läuft eine Eiseninfusion in Seefeld ab?",
          answer: "Nach einer Blutentnahme zur Bestimmung Ihres Ferritinwerts wird die Ferinject-Infusion in unserer ruhigen Infusionssuite in ca. 15–20 Minuten verabreicht."
        },
        {
          question: "Werden die Behandlungen von der Grundversicherung bezahlt?",
          answer: "Ja, alle hausärztlichen Leistungen und diagnostischen Abklärungen sind KVG-Pflichtleistungen aller Schweizer Krankenkassen."
        }
      ]
    },
    en: {
      name: "Medical Practice Zurich Seefeld",
      tagline: "Your trusted family clinic in Zurich District 8 on Seefeldstrasse 187",
      overview: "Hausarztpraxis Seefeld on Seefeldstrasse 187 in Zurich District 8 (8008 Zurich) has provided personalized, top-tier healthcare for over 15 years. Led by Dr. med. (RO) Saskia Rodriguez and Dr. med. (CY) Christos Bachtsetzis, the clinic provides family medicine alongside specialized clinical focuses in women's health, preventive medicine, longevity therapies, and the Iron Centre. The clinic's modern, light-filled atmosphere ensures patient comfort and focused medical attention.",
      facilitiesAndEquipment: [
        "In-house laboratory for rapid blood counts, inflammation markers, and metabolic profiles",
        "12-lead ECG and cardiovascular health screening facilities",
        "Specialized women's health consultation room with dedicated hormonal diagnostics",
        "Dedicated infusion suite for monitored Ferinject iron infusions and vital drips",
        "Longevity and cellular health therapies (high-dose Vitamin C, NAD+, Glutathione)",
        "Allergy testing, travel medicine, and immunization record verification",
        "Digital health record system ensuring minimal waiting times and coordinated care"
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
          description: "Rapid ferritin level testing and supervised Ferinject infusions to restore energy, vitality, and mental sharpness in cases of iron deficiency."
        },
        {
          title: "Longevity & Vitality Therapies",
          description: "Evidence-based healthy aging protocols, mitochondrial support, and customized micronutrient infusions to enhance cellular resilience and energy."
        }
      ],
      patientJourney: "Appointments can be scheduled conveniently online via our booking system. For acute medical issues, same-day appointments are organized promptly. Please present your Swiss health insurance card upon arrival.",
      insuranceAndBilling: "Primary medical consultations and necessary diagnostic examinations are covered under Swiss basic health insurance (KVG / LAMal) across all healthcare providers.",
      transitAndArrival: {
        publicTransit: "Conveniently accessed via Tram Lines 2 and 4 at the «Wildbach» stop (steps away). Zurich Tiefenbrunnen railway station (S6, S16) is a 5-minute walk.",
        drivingAndParking: "Blue zone street parking available along Seefeldstrasse and Wildbachstrasse, plus local parking garages in District 8.",
        accessibility: "Barrier-free access with an elevator to the clinic level."
      },
      faqs: [
        {
          question: "Is Hausarztpraxis Seefeld accepting new patients?",
          answer: "Yes, our medical team welcomes new patients residing in Zurich District 8 and surrounding areas for ongoing general medical care."
        },
        {
          question: "Can I have a consultation in English or Spanish?",
          answer: "Yes, Dr. Rodriguez and Dr. Bachtsetzis consult fluently in English, Spanish, German, French, and Greek, catering to the international expat community."
        },
        {
          question: "How does the iron infusion process work in Seefeld?",
          answer: "Following a confirmatory ferritin blood test, Ferinject is administered in our comfortable infusion suite in approximately 15–20 minutes under medical supervision."
        },
        {
          question: "Are treatments covered by Swiss basic insurance (KVG)?",
          answer: "Yes, all general medical services and diagnostic investigations are covered under standard Swiss basic health insurance."
        }
      ]
    }
  },
  winterthur: {
    de: {
      name: "Hausarztpraxis Winterthur (Eichgutpraxis)",
      tagline: "Ihre verlässliche Hausarztpraxis mit Walk-in Notfall im Zentrum von Winterthur an der Eichgutstrasse 1",
      overview: "Die Hausarztpraxis Winterthur (Eichgutpraxis) an der Eichgutstrasse 1 liegt im Herzen von Winterthur, nur wenige Gehminuten vom Hauptbahnhof entfernt. Unter der ärztlichen Leitung von Dr. med. Amin Zahran (Facharzt für Allgemeinmedizin & akademischer Lehrarzt) und Dipl. Arzt Awad Abuawad bietet die Praxis ein patientenorientiertes Versorgungsmodell mit Walk-in Akutsprechstunde mit Notfallterminen und planbaren Hausarztterminen. Modernste praxiseigene Labordiagnostik, Spirometrie und EKG ermöglichen schnelle, sichere Diagnosen direkt vor Ort.",
      facilitiesAndEquipment: [
        "Praxiseigenes Notfall-Labor mit Sofortanalytik (Blutbild, CRP, Troponin, D-Dimer)",
        "12-Kanal-Ruhe-EKG und Langzeit-Blutdruckmessung",
        "Lungenfunktionsprüfung (Spirometrie) bei Asthma und chronischer Bronchitis (COPD)",
        "Ambulante Wundversorgung, Verbände und kleinchirurgische Eingriffe",
        "Eisenzentrum: Diagnostik und Verabreichung von Ferinject-Infusionen",
        "Fahreignungsuntersuchungen für das Strassenverkehrsamt (StVA Zürich)"
      ],
      medicalSpectrum: [
        {
          title: "Allgemeinmedizin & Familienpraxis",
          description: "Grundversorgung für die ganze Familie: Behandlung akuter Erkrankungen, Betreuung von Senioren und chronisch Kranken sowie umfassende Check-ups."
        },
        {
          title: "Walk-in Akutsprechstunde",
          description: "Schnelle medizinische Hilfe bei plötzlichem Unwohlsein, Fieber, Schmerzen, Schnittverletzungen oder Arbeitsunfällen."
        },
        {
          title: "Chronikerbetreuung & Lungenfunktion",
          description: "Strukturierte Betreuung bei Bluthochdruck, Diabetes, Asthma und COPD inklusive Spirometrie und individueller Medikamentenabstimmung."
        },
        {
          title: "Eisenzentrum & Vitalität",
          description: "Schnelltest auf Eisenmangel und ärztlich begleitete Ferinject-Infusionen zur raschen Wiederherstellung von Leistungsfähigkeit und Wohlbefinden."
        }
      ],
      patientJourney: "Kommen Sie bei Notfällen einfach direkt während der Öffnungszeiten vorbei oder buchen Sie planbare Konsultationen online. Bringen Sie bitte Ihre Krankenkassenkarte mit.",
      insuranceAndBilling: "Sämtliche Leistungen fallen unter die KVG-Grundversicherung aller Schweizer Krankenkassen und werden nach dem offiziellen TARMED-Tarif abgerechnet.",
      transitAndArrival: {
        publicTransit: "Zentrale Lage im Herzen von Winterthur: Nur 3 Minuten zu Fuss vom Hauptbahnhof Winterthur entfernt (alle S-Bahn-Linien und Fernzüge). Bushaltestellen in unmittelbarer Nähe.",
        drivingAndParking: "Mehrere Parkhäuser in direkter Umgebung (z.B. Parkhaus Neuwiesen, Parkhaus Hauptbahnhof) sowie Kurzzeitparkplätze an der Eichgutstrasse.",
        accessibility: "Ebenerdiger Zugang mit Lift, rollstuhlgängig."
      },
      faqs: [
        {
          question: "Kann ich in Winterthur nach Voranmeldung zum Arzt?",
          answer: "Ja, wir bieten eine tägliche Walk-in Sprechstunde für dringliche Beschwerden und Notfälle nach Voranmeldung an."
        },
        {
          question: "Nimmt die Eichgutpraxis neue Patientinnen und Patienten auf?",
          answer: "Ja, Dr. med. Amin Zahran und das Praxisteam nehmen gerne neue Patientinnen und Patienten für die Grundversorgung auf."
        },
        {
          question: "Werden Fahrtauglichkeitsuntersuchungen durchgeführt?",
          answer: "Ja, wir führen offizielle Fahreignungsabklärungen der Stufen 1, 2 und Seniorenprüfungen für das Strassenverkehrsamt durch."
        },
        {
          question: "Sind die Leistungen über die Grundversicherung abgedeckt?",
          answer: "Ja, alle ärztlichen Untersuchungen werden über die Schweizer Grundversicherung (KVG) abgerechnet."
        }
      ]
    },
    en: {
      name: "Medical Practice Winterthur (Eichgutpraxis)",
      tagline: "Your reliable walk-in urgent care and family medicine clinic in central Winterthur on Eichgutstrasse 1",
      overview: "Hausarztpraxis Winterthur (Eichgutpraxis) on Eichgutstrasse 1 is conveniently situated in the heart of Winterthur, just minutes from the main railway station. Under the medical direction of Dr. med. Amin Zahran (General Practitioner & Academic Teaching Physician) and Dipl. Arzt Awad Abuawad, the clinic provides family medicine paired with a daily walk-in urgent care clinic. An on-site diagnostic laboratory, spirometry, and resting ECG allow rapid medical clarity during your visit.",
      facilitiesAndEquipment: [
        "In-clinic diagnostic emergency laboratory with immediate results (CRP, blood count, troponin)",
        "12-lead resting ECG and 24-hour ambulatory blood pressure monitoring",
        "Spirometry lung function testing for asthma, allergies, and COPD",
        "Outpatient wound management, surgical sutures, and dressing changes",
        "Dedicated Iron Centre with supervised Ferinject intravenous therapy",
        "Certified driving fitness evaluations for the Swiss Road Traffic Office (StVA)"
      ],
      medicalSpectrum: [
        {
          title: "Comprehensive Family Healthcare",
          description: "Primary care for families, seniors, and working professionals: management of acute ailments, chronic disease follow-up, and regular check-ups."
        },
        {
          title: "Walk-In Urgent Care Clinic",
          description: "Fast medical evaluation without appointment for sudden fevers, acute infections, minor cuts, joint sprains, and workplace injuries."
        },
        {
          title: "Chronic Care & Respiratory Testing",
          description: "Coordinated care for hypertension, diabetes, and respiratory conditions with on-site spirometry and personalized medical management."
        },
        {
          title: "Iron Centre Infusion Therapy",
          description: "Fast-track diagnosis of iron deficiency followed by supervised Ferinject intravenous infusions to restore energy and relieve exhaustion."
        }
      ],
      patientJourney: "Walk straight in for urgent medical matters during clinic opening hours, or book a planned visit online. Please have your Swiss health insurance card ready at check-in.",
      insuranceAndBilling: "All consultations and diagnostic tests are covered under compulsory Swiss basic health insurance (KVG / LAMal) across all providers.",
      transitAndArrival: {
        publicTransit: "Superbly located 3 minutes on foot from Winterthur Central Railway Station (all S-Bahn lines and intercity trains). Multiple local bus lines stop nearby.",
        drivingAndParking: "Nearby parking garages include Parkhaus Neuwiesen and Parkhaus Hauptbahnhof, with short-term street parking on Eichgutstrasse.",
        accessibility: "Wheelchair-accessible entrance with elevator service to the practice floor."
      },
      faqs: [
        {
          question: "Can I see a doctor in Winterthur without an appointment?",
          answer: "Yes, our daily walk-in urgent care service provides medical care for acute issues without requiring a prior appointment."
        },
        {
          question: "Is the Winterthur practice accepting new patients?",
          answer: "Yes, Dr. med. Amin Zahran and our clinical team are welcoming new patients for continuous primary healthcare."
        },
        {
          question: "Do you conduct official senior driver fitness tests?",
          answer: "Yes, we perform official medical driving fitness exams required by the Swiss Road Traffic Office (StVA) efficiently."
        },
        {
          question: "Are consultations covered by Swiss health insurance?",
          answer: "Yes, all consultations and diagnostics are covered under standard Swiss basic health insurance (KVG)."
        }
      ]
    }
  },
  wald: {
    de: {
      name: "Praxis Felsenau Wald ZH",
      tagline: "Ihre vertraute Hausarztpraxis für Wald ZH & das Zürcher Oberland – Grundversorgung, Akutsprechstunde, EKG & Sofortlabor",
      overview: "Die Praxis Felsenau an der Rosenthalstrasse 7a in Wald ZH ist Ihre moderne Hausarztpraxis für die gesamte Bevölkerung von Wald, Hinwil, Rüti, Laupen und dem Zürcher Oberland. Unter der ärztlichen Leitung von Dipl. Arzt Awad Abuawad und Dr. med. (RO) Saskia Rodriguez bietet die Praxis eine verlässliche, persönliche und kompetente medizinische Grundversorgung für alle Generationen. Mit praxiseigenem digitalem Röntgen, In-House Sofortlabor, Ruhe- und Langzeit-EKG, Eisenzentrum, Walk-in Notfallsprechstunde und hauseigener Apotheke steht Ihnen modernste Diagnostik unmittelbar vor Ort zur Verfügung.",
      facilitiesAndEquipment: [
                "Praxiseigenes Sofortlabor für Blut-, Urin- und Akutdiagnostik (CRP, Troponin, D-Dimer)",
        "Ruhe- und Langzeit-EKG sowie Lungenfunktionsprüfung (Spirometrie)",
        "Akutsprechstunde nach Voranmeldung & moderne Wundversorgung",
        "Eisenzentrum & Infusionstherapie bei Ferritinmangel und Erschöpfung",
        "Fahreignungsabklärungen Stufe 1 bis 3 (StVA)",
        "Sanfte Gehörgangsreinigung & professionelle Ohrenspülung",
        "Hauseigene Praxisapotheke zur direkten Medikamentenabgabe"
      ],
      medicalSpectrum: [
        {
          title: "Allgemeinmedizin & Familienmedizin",
          description: "Ganzheitliche und kontinuierliche hausärztliche Betreuung von Familien, Jugendlichen und Senioren durch Dipl. Arzt Awad Abuawad und Dr. med. Saskia Rodriguez."
        },
        {
          title: "Walk-in Notfallpraxis & Akutversorgung",
          description: "Schnelle Hilfe bei akuten Schmerzen, Schnittwunden, Infekten, Magen-Darm-Beschwerden und Sportverletzungen während der Praxisöffnungszeiten."
        },
        {
          title: "Praxislabor & EKG-Diagnostik",
          description: "Präzise Bildgebung von Thorax und Bewegungsapparat sowie minutenschnelle Laboranalysen für eine unmittelbare ärztliche Diagnose vor Ort."
        },
        {
          title: "Eisenzentrum & Vitalstoffinfusionen",
          description: "Diagnostik und gezielte intravenöse Infusionstherapie bei Eisenmangelanämie, chronischer Müdigkeit und Vitaminmangel."
        },
        {
          title: "Chronikerbetreuung & Seniorenmedizin",
          description: "Langzeitmanagement bei Bluthochdruck, Diabetes mellitus, Herzerkrankungen und Asthma sowie altersgerechte Medikationsabstimmung."
        },
        {
          title: "Fahreignungsabklärung (Stufen 1–3)",
          description: "Behördlich anerkannte verkehrsmedizinische Untersuchungen für Senioren (ab 75) und Berufschauffeure nach den Richtlinien des Strassenverkehrsamtes."
        }
      ],
      patientJourney: "Sie können während der Praxisöffnungszeiten für Notfälle nach kurzer Voranmeldung zeitnah vorbeikommen oder Ihren Wunschtermin bequem online buchen. Bitte bringen Sie Ihre Schweizer Krankenversicherungskarte mit.",
      insuranceAndBilling: "Alle Behandlungen und Untersuchungen fallen unter die obligatorische Schweizer Grundversicherung (KVG) und werden von allen Krankenkassen nach TARMED/TARDOC übernommen.",
      transitAndArrival: {
        publicTransit: "Zentral in Wald ZH gelegen, in Gehdistanz zum Bahnhof Wald ZH (S-Bahn S26). Regionale Busse halten in unmittelbarer Nähe.",
        drivingAndParking: "Kostenlose Praxisparkplätze stehen direkt vor dem Praxisgebäude an der Rosenthalstrasse 7a zur Verfügung.",
        accessibility: "Ebenerdiger Zugang, voll rollstuhlgängig und barrierefrei für Personen mit eingeschränkter Mobilität."
      },
      faqs: [
        {
          question: "Nimmt die Praxis Felsenau in Wald ZH neue Patienten auf?",
          answer: "Ja, Dipl. Arzt Awad Abuawad und Dr. med. Saskia Rodriguez nehmen neue Patientinnen und Patienten aus Wald ZH, Hinwil, Rüti, Laupen und der Region Zürcher Oberland herzlich auf."
        },
        {
          question: "Kann ich nach Voranmeldung (Walk-in) in die Praxis kommen?",
          answer: "Ja, für Notfälle und akute Beschwerden empfangen wir Sie während unserer Öffnungszeiten (Mo–Fr: 09:00–17:30, Di geschlossen) jederzeit auch mit Notfallterminen."
        },
        {
          question: "Welche Diagnostik gibt es direkt vor Ort?",
          answer: "Die Praxis Felsenau verfügt über ein modernes Sofortlabor und EKG direkt vor Ort. Bei notwendigen Röntgenabklärungen überweisen wir Sie umgehend an spezialisierte Partner-Radiologien in der Region."
        },
        {
          question: "Führen Sie Fahreignungsabklärungen durch?",
          answer: "Ja, unsere anerkannten Ärzte führen offizielle Fahreignungsprüfungen der Stufen 1 bis 3 für Senioren ab 75 Jahren sowie für Berufschauffeure nach Richtlinien des StVA durch."
        },
        {
          question: "Sind die Leistungen über die Grundversicherung (KVG) abgedeckt?",
          answer: "Ja, alle hausärztlichen Konsultationen, Laborwerte und Funktionsuntersuchungen werden von der Schweizer Grundversicherung (KVG) aller Kassen vergütet."
        }
      ]
    },
    en: {
      name: "Medical Practice Felsenau Wald ZH",
      tagline: "Your trusted family medical clinic in Wald ZH & Zurich Oberland – Primary care, walk-in urgent care, digital X-ray & lab",
      overview: "Praxis Felsenau at Rosenthalstrasse 7a in Wald ZH is your modern primary care clinic serving the communities of Wald, Hinwil, Rüti, Laupen, and the Zurich Oberland region. Led by Dipl. Arzt Awad Abuawad and Dr. med. (RO) Saskia Rodriguez, our practice provides compassionate, continuous family medicine for all age groups. Equipped with on-site digital X-ray, rapid point-of-care laboratory, ECG, iron infusion center, walk-in urgent care without appointment, and an in-house pharmacy, comprehensive medical diagnostics and treatments are immediately available on site.",
      facilitiesAndEquipment: [
        "On-site digital X-ray imaging with immediate diagnostic results",
        "In-house point-of-care laboratory for rapid blood, urine, and infection markers (CRP, Troponin, D-Dimer)",
        "Resting and ambulatory ECG as well as pulmonary function testing (spirometry)",
        "Walk-in urgent care clinic without appointment & outpatient wound care",
        "Iron Centre: Rapid ferritin diagnosis & intravenous Ferinject infusions",
        "Official driver fitness assessments (Levels 1 to 3) for the Swiss Road Traffic Office",
        "Gentle ear irrigation & professional ear wax removal",
        "In-house pharmacy for immediate on-site dispensing of prescribed medications"
      ],
      medicalSpectrum: [
        {
          title: "Primary Family Medicine",
          description: "Continuous and empathetic primary healthcare for families, adults, and seniors provided by Dipl. Arzt Awad Abuawad and Dr. med. Saskia Rodriguez."
        },
        {
          title: "Walk-in Urgent Care",
          description: "Prompt medical care without prior appointment for acute illnesses, fever, cuts, sprains, and infections during clinic hours."
        },
        {
          title: "Digital X-Ray & Rapid In-House Lab",
          description: "High-resolution radiography and point-of-care blood testing providing fast diagnostic clarification on the spot."
        },
        {
          title: "Iron Centre & Vital Infusions",
          description: "Expert diagnostic workup and physician-supervised intravenous iron infusions for chronic fatigue and ferritin depletion."
        },
        {
          title: "Chronic Disease & Senior Care",
          description: "Careful long-term management of hypertension, diabetes, cardiac disorders, and respiratory conditions with tailored medication reviews."
        },
        {
          title: "Driver Fitness Assessments (Levels 1–3)",
          description: "Officially certified medical check-ups for senior drivers (age 75+) and professional commercial drivers compliant with Swiss road traffic authorities."
        }
      ],
      patientJourney: "Walk straight in for urgent medical matters during our opening hours, or book a planned consultation online. Please bring your Swiss health insurance card with you.",
      insuranceAndBilling: "All consultations, diagnostic tests, and treatments are covered by compulsory Swiss basic health insurance (KVG / LAMal) across all insurance providers.",
      transitAndArrival: {
        publicTransit: "Centrally located in Wald ZH, within walking distance of Wald ZH railway station (S26). Local bus lines stop nearby.",
        drivingAndParking: "Free dedicated patient parking spaces are available directly in front of the clinic at Rosenthalstrasse 7a.",
        accessibility: "Ground-level entrance, fully wheelchair accessible with step-free access for patients with reduced mobility."
      },
      faqs: [
        {
          question: "Is Praxis Felsenau in Wald ZH accepting new patients?",
          answer: "Yes, Dipl. Arzt Awad Abuawad and Dr. med. Saskia Rodriguez warmly welcome new patients of all ages residing in Wald, Hinwil, Rüti, Laupen, and surrounding areas."
        },
        {
          question: "Can I see a doctor without an appointment (walk-in)?",
          answer: "Yes, our clinic welcomes walk-in patients without prior appointment during opening hours (Mon–Fri: 09:00–17:30, Tue closed) for acute medical issues."
        },
        {
          question: "Are X-rays and laboratory tests available on site?",
          answer: "Yes, Praxis Felsenau has modern on-site digital X-ray equipment and an in-house laboratory, enabling instant diagnosis during your visit."
        },
        {
          question: "Do you conduct official senior driver fitness exams?",
          answer: "Yes, our accredited physicians carry out official driving fitness evaluations (levels 1 to 3) for seniors and commercial drivers according to StVA guidelines."
        },
        {
          question: "Are treatments covered by Swiss basic insurance (KVG)?",
          answer: "Yes, all general consultations, laboratory analyses, and digital X-rays are covered by mandatory Swiss health insurance (KVG)."
        }
      ]
    }
  },
  urohealth: {
    de: {
      name: "UroHealth Center Zug & Dübendorf",
      tagline: "Ihr spezialisiertes Zentrum für Urologie, Prostatavorsorge & Männergesundheit",
      overview: "Das UroHealth Center an der Baarerstrasse 82 in Zug sowie am Standort Dübendorf ist das urologische Kompetenzzentrum im Verbund Praxen Jerumed. Unter der Leitung von Dr. med. Jamil Alsaaydeh (Facharzt für Urologie und Kinderurologie FMH, Belegarzt) bietet das Zentrum hochmoderne urologische Diagnostik und minimal-invasive Therapien für Männer, Frauen und Kinder. Schwerpunkte sind die Prostatavorsorge, Nierensteintherapie, Blasenbeschwerden, Männergesundheit sowie ambulante Vasektomien in diskreter und vertrauensvoller Atmosphäre.",
      facilitiesAndEquipment: [
        "Hochauflösende urologische Ultraschalldiagnostik (Prostata, Blase, Nieren, Hoden)",
        "Flexibles digitales Video-Zystoskop für schmerzarme Blasenspiegelungen",
        "Uroflowmetrie zur exakten Harnstrahlmessung bei Prostatabeschwerden",
        "Spezialisiertes Uro-Labor für PSA-Bestimmung und mikrobiologische Urindiagnostik",
        "Eingriffsraum für ambulante kleinchirurgische Operationen und schmerzfreie Vasektomien",
        "Diskrete Sprechzimmer mit Fokus auf Privatsphäre und Patientenkomfort"
      ],
      medicalSpectrum: [
        {
          title: "Prostatadiagnostik & Krebsvorsorge",
          description: "Präzise Früherkennung und Verlaufskontrolle von Prostataerkrankungen mittels PSA-Bestimmung, digitaler Rektaluntersuchung und gezieltem Ultraschall."
        },
        {
          title: "Nieren- & Harnleitersteine",
          description: "Schonende Abklärung und moderne medikamentöse sowie interventionelle Therapie bei akuten Nierenkoliken und Steinleiden."
        },
        {
          title: "Männergesundheit & Andrologie",
          description: "Diskrete Behandlung von Erektionsstörungen, Testosteronmangel, unerfülltem Kinderwunsch und hormonellen Veränderungen."
        },
        {
          title: "Ambulante Vasektomie (Sterilisation)",
          description: "Schonende, schmerzfreie Samenleiterunterbindung in lokaler Betäubung für eine dauerhafte, sichere Empfängnisverhütung."
        }
      ],
      patientJourney: "Buchen Sie Ihren Termin diskret online oder telefonisch. Für eine urologische Konsultation ist keine Überweisung erforderlich (ausser bei spezifischen Hausarztmodellen).",
      insuranceAndBilling: "Medizinisch indizierte urologische Abklärungen werden von der Grundversicherung (KVG) aller Krankenkassen übernommen. Die Vasektomie ist eine Selbstzahlerleistung zu transparenten Fixpreisen.",
      transitAndArrival: {
        publicTransit: "Standort Zug: Baarerstrasse 82, nur 4 Gehminuten vom Bahnhof Zug entfernt. Standort Dübendorf: Leepüntstrasse 5, nahe Bahnhof Dübendorf.",
        drivingAndParking: "Öffentliche Parkhäuser in direkter Gehdistanz in Zug (z.B. Parkhaus Bundesplatz, Parkhaus Metalli) und Parkplätze in Dübendorf.",
        accessibility: "Vollständig rollstuhlgängig mit Liftzugang."
      },
      faqs: [
        {
          question: "An welchen Standorten praktiziert Dr. Alsaaydeh?",
          answer: "Sprechstunden finden im UroHealth Center Zug (Baarerstrasse 82) sowie in Dübendorf (Leepüntstrasse 5) statt."
        },
        {
          question: "Ab welchem Alter sollte man zur Prostatavorsorge?",
          answer: "Männern ab 45 Jahren (bei familiärer Vorbelastung ab 40) wird eine jährliche Vorsorgeuntersuchung empfohlen."
        },
        {
          question: "Werden urologische Behandlungen von der Krankenkasse bezahlt?",
          answer: "Ja, alle medizinisch notwendigen urologischen Untersuchungen und Therapien sind Pflichtleistungen der KVG-Grundversicherung."
        },
        {
          question: "Wie läuft eine ambulante Vasektomie ab?",
          answer: "Die Vasektomie erfolgt schmerzfrei in lokaler Betäubung und dauert etwa 30 Minuten. Nach einer kurzen Ruhephase können Sie nach Hause zurückkehren."
        }
      ]
    },
    en: {
      name: "UroHealth Center Zug & Dübendorf",
      tagline: "Your specialized center for urology, prostate care & men's health",
      overview: "The Swiss UroHealth Center on Baarerstrasse 82 in Zug and at Leepüntstrasse 5 in Dübendorf is the dedicated urology center within the Praxen Jerumed network. Headed by FMH Urologist Dr. med. Jamil Alsaaydeh, the center provides advanced urological diagnostics and treatments for men, women, and children. Specialized services include prostate cancer screening, kidney stone therapy, bladder disorders, men's sexual health, and outpatient no-scalpel vasectomies in a confidential, comfortable clinical setting.",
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
      insuranceAndBilling: "Medically indicated urological examinations and treatments are fully covered under compulsory Swiss basic health insurance (KVG / LAMal). Vasectomies are self-pay.",
      transitAndArrival: {
        publicTransit: "Zug Clinic: Baarerstrasse 82, a 4-minute walk from Zug Railway Station. Dübendorf Clinic: Leepüntstrasse 5, near Dübendorf station.",
        drivingAndParking: "Public parking garages nearby in Zug (Parkhaus Metalli, Parkhaus Bundesplatz) and parking bays in Dübendorf.",
        accessibility: "Full wheelchair accessibility with elevator service."
      },
      faqs: [
        {
          question: "Where does Dr. Alsaaydeh see urology patients?",
          answer: "Consultations take place at the UroHealth Center in Zug (Baarerstrasse 82) and at the Dübendorf clinic (Leepüntstrasse 5)."
        },
        {
          question: "At what age should men begin prostate check-ups?",
          answer: "We recommend men start annual prostate evaluations at age 45 (or 40 with a positive family history)."
        },
        {
          question: "Are urological treatments covered by Swiss health insurance?",
          answer: "Yes, all diagnostic testing and medically necessary therapies are covered under standard Swiss basic health insurance (KVG)."
        },
        {
          question: "What does an outpatient vasectomy involve?",
          answer: "An outpatient vasectomy is performed painlessly under local anesthesia in approximately 30 minutes, allowing you to return home shortly afterwards."
        }
      ]
    }
  },
  medesthec: {
    de: {
      name: "MedEsthec – Zentrum für Ästhetische Medizin Zürich Seefeld",
      tagline: "Ärztliche Ästhetik, Longevity-Infusionen, Botox & Hyaluron an der Seefeldstrasse 187",
      overview: "MedEsthec an der Seefeldstrasse 187 im Zürcher Kreis 8 ist das spezialisierte Kompetenzzentrum für ästhetische Medizin und moderne Longevity-Therapien innerhalb des Jerumed-Ärztenetzwerks. Unter erfahrener ärztlicher Leitung verbinden wir höchste medizinische Qualitäts- und Sicherheitsstandards mit einem feinen Gespür für individuelle, natürliche Ästhetik. Unser Spektrum umfasst schonende Faltenbehandlungen mit Botulinumtoxin, Volumenaufbau mit hochwertigen Hyaluron-Fillern, regenerative Skinbooster, medizinisches Microneedling sowie zellschützende intravenöse Longevity- und Vitalstoffinfusionen. Bei uns steht die sanfte Verjüngung und der Erhalt Ihrer natürlichen Mimik im Mittelpunkt – ganz ohne maskenhafte Effekte.",
      facilitiesAndEquipment: [
        "Moderne, diskrete Behandlungsräume mit entspannter Lounge-Atmosphäre im Zürcher Seefeld",
        "Zugelassene Premium-Präparate führender Schweizer und europäischer Hersteller (Allergan, Teoxane, Galderma)",
        "Modernste Systeme für medizinisches Microneedling und Radiofrequenz-Therapie zur Kollageninduktion",
        "Spezialisierte IV-Infusionslounge für hochdosierte Vitamin-, Antioxidantien- und Longevity-Drips",
        "Hochauflösende digitale Haut- und Gesichtsanalyse zur präzisen Behandlungsplanung",
        "Höchste Hygienestandards unter strenger ärztlicher Aufsicht und laufender Fortbildung"
      ],
      medicalSpectrum: [
        {
          title: "Faltenbehandlung mit Botulinumtoxin (Botox)",
          description: "Gezielte Entspannung mimischer Muskulatur zur Glättung von Stirnfalten, Zornesfalte (Glabella) und Krähenfüssen bei vollem Erhalt der natürlichen Mimik."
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
        publicTransit: "Bequem erreichbar mit Tram 2 und Tram 4 bis zur Haltestelle «Höschgasse» oder «Fröhlichstrasse» im Seefeld. Der Bahnhof Tiefenbrunnen ist in wenigen Gehminuten erreichbar.",
        drivingAndParking: "Öffentliche Parkplätze in der blauen Zone rund um die Seefeldstrasse sowie Parkhaus Feldegg und Parkhaus Zürichhorn in der Nähe.",
        accessibility: "Diskreter Praxiseingang mit Lift im Gebäude für einen barrierefreien Zugang."
      },
      faqs: [
        {
          question: "Wer führt die ästhetischen Behandlungen bei MedEsthec durch?",
          answer: "Alle invasiven und injizierbaren ästhetischen Behandlungen werden ausschliesslich von approbierten Ärztinnen und Ärzten mit fundierter Zusatzausbildung in ästhetischer Medizin durchgeführt."
        },
        {
          question: "Wie lange halten die Ergebnisse von Botox und Hyaluron-Fillern?",
          answer: "Die Wirkung von Botulinumtoxin hält in der Regel 3 bis 6 Monate an. Hyaluron-Filler bauen sich je nach Region und verwendetem Produkt über 6 bis 18 Monate natürlich ab."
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
      tagline: "Physician-led aesthetics, longevity IV therapy, Botox & dermal fillers at Seefeldstrasse 187",
      overview: "MedEsthec at Seefeldstrasse 187 in Zurich's prestigious Seefeld district (Kreis 8) is the dedicated center for aesthetic medicine and longevity treatments within the Jerumed Medical Network. Directed by specialized physicians, MedEsthec pairs stringent medical safety standards with an artistic sensibility for refined, natural results. Our clinical portfolio includes Botox wrinkle treatments, premium hyaluronic acid dermal fillers, collagen-stimulating biostimulators, medical microneedling, and vitalizing IV nutrient infusions designed to foster cellular renewal and radiant vitality. We are dedicated to treatments that enhance your personal beauty without looking overdone.",
      facilitiesAndEquipment: [
        "Discreet, boutique clinic environment with a relaxing lounge atmosphere in Zurich Seefeld",
        "Certified medical-grade injectables from leading Swiss and European manufacturers (Allergan, Teoxane, Galderma)",
        "Advanced medical microneedling and radiofrequency technology for non-surgical collagen stimulation",
        "Dedicated IV infusion lounge for cellular longevity drips (NAD+, Glutathione, high-dose Vitamin C)",
        "High-definition digital skin analysis and personalized facial mapping",
        "Rigorous medical hygiene and sterilization protocols administered by certified physicians"
      ],
      medicalSpectrum: [
        {
          title: "Wrinkle Reduction with Botulinum Toxin (Botox)",
          description: "Precise smoothing of forehead lines, frown lines (glabella), and crow's feet while preserving natural facial expression and movement."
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
        publicTransit: "Conveniently reached via Tram lines 2 and 4 to 'Höschgasse' or 'Fröhlichstrasse' stops in Zurich Seefeld. Zurich Tiefenbrunnen railway station is within short walking distance.",
        drivingAndParking: "Public street parking (blue zone) is available throughout Seefeldstrasse, with nearby multi-storey parking at Parkhaus Feldegg and Parkhaus Zürichhorn.",
        accessibility: "Discreet entrance with building elevator access for full accessibility."
      },
      faqs: [
        {
          question: "Who performs aesthetic treatments at MedEsthec?",
          answer: "All injectable and invasive aesthetic procedures are exclusively administered by licensed medical doctors with specialized postgraduate qualifications in aesthetic medicine."
        },
        {
          question: "How long do Botox and filler results last?",
          answer: "Botox results typically last between 3 and 6 months. Hyaluronic acid dermal fillers provide rejuvenation lasting from 6 to 18 months, depending on the area treated and product density."
        },
        {
          question: "Is there downtime following cosmetic injections?",
          answer: "Most patients return to regular social and professional activities immediately. Minor redness or faint swelling around injection points typically resolves within a few hours."
        },
        {
          question: "What are the benefits of Longevity IV Infusions?",
          answer: "By bypassing digestive degradation, intravenous infusions deliver 100% bioavailability of cellular antioxidants like glutathione and NAD+, boosting cellular defense, recovery, and collagen synthesis."
        }
      ]
    }
  }
};
