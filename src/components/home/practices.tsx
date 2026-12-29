"use client";

import Image from "next/image";
import { Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTerm } from "@/i18n/glossary";
import { Link } from "@/navigation";
import { doctors } from "@/data/doctors";
import { practices, type Practice } from "@/data/practices";
import { BOOKING_URL } from "@/lib/booking";
import { blocksOf } from "@/lib/hours";
import { telHref } from "@/lib/phone";
import OpenStatus from "./open-status";
import { teamPhoto } from "@/components/page/people";
import { TEAM_ORDER } from "./team";
import { useHoursText } from "./use-hours-text";
import s from "./home.module.css";

const LANGUAGES = ["Deutsch", "Englisch", "Französisch", "Spanisch", "Rumänisch", "Arabisch", "Russisch", "Griechisch"];

/** Doctors in the order of the design, by practice. */
const DOCTORS_AT: Record<Practice["id"], string[]> = {
  altstetten: ["rodriguez", "abuawad", "zahran", "kassar", "alsaaydeh", "bachtsetzis"],
  seefeld: ["zahran", "abuawad", "bachtsetzis"],
  duebendorf: TEAM_ORDER, winterthur: TEAM_ORDER, wald: TEAM_ORDER,
};

/** Where the face is in each photo: x and y in %, and height / width of the file. */
const FACE: Record<string, [x: number, y: number, ratio: number]> = {
  rodriguez: [60, 24, 1013 / 760],
  abuawad: [54, 20, 1],
  kassar: [62, 20, 950 / 760],
  alsaaydeh: [60, 28, 950 / 760],
  bachtsetzis: [50, 10, 1013 / 760],
  zahran: [50, 8, 1],
};

function Face({ id }: { id: string }) {
  const [x, y, ratio] = FACE[id];
  return (
    <span className={s.face}>
      <Image
        src={teamPhoto(id)} alt="" width={760} height={Math.round(760 * ratio)}
        style={{ left: `${-0.9 * x}%`, top: `${(1 - 1.9 * ratio) * y}%` }}
      />
    </span>
  );
}

function PracticeBlock({ practice: p }: { practice: Practice }) {
  const t = useTranslations("home.practices");
  const td = useTranslations("doctors");
  const place = useTranslations("home.places")(p.id);
  const term = useTerm();
  const hoursText = useHoursText();

  const staff = DOCTORS_AT[p.id]
    .map((id) => doctors.find((d) => d.id === id)!)
    .filter((d) => d.clinicIds.includes(p.id));
  const languages = LANGUAGES.filter((l) => staff.some((d) => d.languages.includes(l)));

  // Times and numbers inside the texts come from clinics.ts too.
  const day = p.openingHours.find((h) => h.day === (p.id === "duebendorf" ? "Saturday" : "Monday"))!;
  const [first, second = first] = blocksOf(day);
  const values = {
    open1: first.open, close1: first.close, open2: second.open, close2: second.close,
    urologyPhone: p.urologyPhone ?? "",
    tel: (chunks: React.ReactNode) => <a href={telHref(p.urologyPhone ?? "")}>{chunks}</a>,
  };

  return (
    <article className={s.practice} id={p.id}>
      <div className={s.side}>
        <h3>{t(`items.${p.id}.title`)}</h3>
        <address>{p.address}<br />{p.zip} {p.city}</address>
        <div className={s.hours}>
          <OpenStatus practice={p.id} hours={p.openingHours} />
          {/* A time range such as 14:00–18:00 stays on one line. */}
          {hoursText(p.openingHours).split(/(\d\d:\d\d–\d\d:\d\d)/).map((part, i) => (i % 2 ? <span key={i}>{part}</span> : part))}
        </div>
        <a className="btn btn-primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">{t("book", { place })}</a>
        <a className="btn btn-secondary" href={telHref(p.phone)}><Phone size={18} aria-hidden="true" />{p.phone}</a>
      </div>
      <div className={s.text}>
        <p>{t.rich(`items.${p.id}.p1`, values)}</p>
        <p>{t.rich(`items.${p.id}.p2`, values)}</p>
        <ul className={s.doctors}>
          {staff.map((d) => (
            <li key={d.id}>
              <Face id={d.id} />
              <span>{d.name}<small>{td(`${d.id}.title`)}</small></span>
            </li>
          ))}
        </ul>
        <dl className={s.facts}>
          <div><dt>{t("focus")}</dt><dd>{t(`items.${p.id}.focus`)}</dd></div>
          <div><dt>{t("languages")}</dt><dd>{languages.map(term).join(", ")}</dd></div>
          <div><dt>{t("travel")}</dt><dd>{t(`items.${p.id}.travel`)}</dd></div>
        </dl>
        <div className={s.links}>
          <Link href={`/clinics/${p.slug}`}>{t("more", { place })}</Link>
          <a href={p.website} target="_blank" rel="noopener noreferrer">{new URL(p.website).hostname.replace(/^www\./, "")}</a>
        </div>
      </div>
    </article>
  );
}

export default function Practices() {
  const t = useTranslations("home.practices");
  return (
    <section className={s.practices} id="praxen">
      <div className="container-wide">
        <div className={s.intro}>
          <div>
            <h2>{t("title")}</h2>
            <p>{t("text")}</p>
          </div>
          <Image src="/images/clinic-altstetten.webp" alt={t("imageAlt")} width={800} height={600} />
        </div>
        {practices.map((p) => <PracticeBlock key={p.id} practice={p} />)}
      </div>
    </section>
  );
}
