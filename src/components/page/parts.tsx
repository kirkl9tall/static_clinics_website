"use client";

// Shared parts of all inner pages. They are client components on purpose: links that a server component
// renders can cause React hydration error #418 when the page data arrives in pieces. All text is in the server HTML.
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import OpenStatus, { useToday } from "@/components/home/open-status";
import { useHoursText } from "@/components/home/use-hours-text";
import { practiceOf, type PracticeId } from "@/data/practices";
import { fullAddress, mapUrl } from "@/lib/address";
import { BOOKING_URL } from "@/lib/booking";
import { blocksOf } from "@/lib/hours";
import { telHref } from "@/lib/phone";
import { Link } from "@/navigation";
import type { Clinic } from "@/types";
import { teamPhoto } from "./people";
import s from "./page.module.css";

type Level = 2 | 3 | 4;
const heading = (level: Level) => `h${level}` as "h2" | "h3" | "h4";

/** A link to an own page, another website, a phone number ("tel") or the online booking ("book"). */
export interface Action { label: string; href?: string; tel?: string; book?: boolean;
  /** Read out after the label, for links whose label repeats on the page. */
  about?: string }

const hrefOf = (a: Action) => (a.tel ? telHref(a.tel) : a.book ? BOOKING_URL : a.href ?? "/");

function ActionLink({ action, className }: { action: Action; className: string }) {
  const href = hrefOf(action);
  const content = <>{action.tel && <Phone size={18} aria-hidden="true" />}{action.label}{action.about && <span className="sr-only"> {action.about}</span>}</>;
  if (href.startsWith("/")) return <Link className={className} href={href}>{content}</Link>;
  const external = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return <a className={className} href={href} {...external}>{content}</a>;
}

/** Booking and page links are filled buttons, phone numbers have an outline. */
export function Actions({ items }: { items: Action[] }) {
  return (
    <div className={s.actions}>
      {items.map((a) => <ActionLink key={a.label} action={a} className={`btn ${a.tel ? "btn-secondary" : "btn-primary"}`} />)}
    </div>
  );
}

export function Hero({ eyebrow, title, accent, lead, notice, badges, actions, info }: {
  eyebrow?: ReactNode; title: string; accent?: string; lead?: ReactNode; notice?: ReactNode;
  badges?: string[]; actions?: Action[]; info?: ReactNode;
}) {
  const right = actions || info || badges || notice;
  const leadText = lead && <p className={s.lead}>{lead}</p>;
  return (
    <section className={`${s.hero} ${right ? "" : s.heroPlain}`}>
      <div className={`container-wide ${right ? s.heroGrid : ""}`}>
        <div>
          {eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}
          <h1>{title}{accent && <> <span>{accent}</span></>}</h1>
          {badges && <ul className={`${s.badges} ${s.dots}`}>{badges.map((b) => <li key={b}>{b}</li>)}</ul>}
          {!right && leadText}
        </div>
        {right && (
          <div>
            {leadText}
            {notice && <div className={s.notice}>{notice}</div>}
            {actions && <Actions items={actions} />}
            {info && <div className={s.info}>{info}</div>}
          </div>
        )}
      </div>
    </section>
  );
}

interface HeadProps { eyebrow?: string; title?: string; text?: ReactNode; level?: Level }

export function Head({ eyebrow, title, text, level = 2 }: HeadProps) {
  const H = heading(level);
  return (
    <div className={`${s.head} ${text ? "" : s.headSingle}`}>
      <div>
        {eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}
        <H className={s.title}>{title}</H>
      </div>
      {text && <p>{text}</p>}
    </div>
  );
}

export function Section({ tint, after, children, ...head }: HeadProps & { tint?: boolean; after?: ReactNode; children: ReactNode }) {
  return (
    <section className={`${s.section} ${tint ? s.tint : ""}`}>
      <div className="container-wide">
        {head.title && <Head {...head} />}
        {children}
        {after && <div className={s.after}>{after}</div>}
      </div>
    </section>
  );
}

export interface Item {
  title: string; number?: string; eyebrow?: string; sub?: string; text?: ReactNode; note?: ReactNode;
  points?: string[]; href?: string; actions?: Action[];
  /** Disadvantages: dashes instead of teal dots. */
  cons?: boolean;
  /** Shows the status of this practice; `hours` adds the opening hours of the week. */
  practice?: PracticeId; hours?: string;
}

export function Items({ items, cols = 3, level = 3 }: { items: Item[]; cols?: 2 | 3 | 4; level?: Level }) {
  const H = heading(level);
  const Sub = level === 2 ? "h3" : "h4";
  return (
    <div className={s.items} style={{ "--cols": cols } as CSSProperties}>
      {items.map((item) => (
        <div key={item.title} className={s.item}>
          {item.number && <p className={s.number}>{item.number}</p>}
          {item.eyebrow && <p className={s.itemEyebrow}>{item.eyebrow}</p>}
          <H className={s.itemTitle}>{item.href ? <Link href={item.href}>{item.title}</Link> : item.title}</H>
          {item.sub && <p className={s.itemSub}>{item.sub}</p>}
          {item.text && <p>{item.text}</p>}
          {item.note && <p className={s.muted}>{item.note}</p>}
          {item.points && <ul className={`${s.dots} ${item.cons ? s.cons : ""}`}>{item.points.map((p) => <li key={p}>{p}</li>)}</ul>}
          {item.practice && <PracticeStatus clinic={practiceOf(item.practice)} />}
          {item.practice && item.hours && <><Sub className={s.itemSub}>{item.hours}</Sub><HoursList hours={practiceOf(item.practice).openingHours} /></>}
          {item.actions && (
            <div className={s.itemActions}>
              {item.actions.map((a) => <ActionLink key={a.label} action={a} className={s.link} />)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/** Practices as items. Address and phone come from src/data/clinics.ts. */
export function Places({ items, cols, level, more }: {
  items: { id: PracticeId; title: string; sub?: string; area?: string; note?: string; hours?: string }[]; cols?: 2 | 3 | 4; level?: Level; more?: string;
}) {
  const hoursText = useHoursText();
  return (
    <Items
      cols={cols} level={level}
      items={items.map(({ id, title, sub, area, note, hours }) => {
        const p = practiceOf(id);
        return {
          title, sub, text: area ? `${fullAddress(p)} (${area})` : fullAddress(p),
          note: hours ? `${note} · ${hoursText(p.openingHours)} · ${hours}` : note,
          actions: [{ label: p.phone, tel: p.phone }, ...(more ? [{ label: more, about: p.name, href: `/clinics/${p.slug}` }] : [])],
        };
      })}
    />
  );
}

/** "Badenerstrasse 621, 8048 Zürich · Mo–Fr 08:30–13:00 und ..." */
export function PracticeLine({ id }: { id: PracticeId }) {
  const p = practiceOf(id);
  const hoursText = useHoursText();
  return <>{fullAddress(p)} · {hoursText(p.openingHours)}</>;
}

export function PracticeHours({ id }: { id: PracticeId }) {
  return <>{useHoursText()(practiceOf(id).openingHours)}</>;
}

export function Checks({ items }: { items: string[] }) {
  return <ul className={`${s.checks} ${s.dots}`}>{items.map((i) => <li key={i}>{i}</li>)}</ul>;
}

export function Facts({ items }: { items: { term: string; text: ReactNode | string[] }[] }) {
  return (
    <dl className={s.facts}>
      {items.map((i) => <div key={i.term}><dt>{i.term}</dt><dd>{Array.isArray(i.text) ? i.text.map((line) => <p key={line}>{line}</p>) : i.text}</dd></div>)}
    </dl>
  );
}

export function HoursList({ hours }: { hours: Clinic["openingHours"] }) {
  const td = useTranslations("common.days");
  const t = useTranslations("clinics.detail");
  const tb = useTranslations("booking");
  const today = useToday();
  return (
    <dl className={s.hours}>
      {hours.map((h) => (
        <div key={h.day} className={h.day === today ? s.today : undefined}>
          <dt>{td(h.day)}</dt>
          <dd className={h.isClosed ? s.muted : undefined}>
            {h.isClosed ? t("closed") : h.byArrangement ? tb("byArrangement") : blocksOf(h).map((b) => `${b.open}–${b.close}`).join(" / ")}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Status for the five practices only: for other locations "open now" is not confirmed. */
export function PracticeStatus({ clinic }: { clinic: Clinic }) {
  return <OpenStatus practice={clinic.id} hours={clinic.openingHours} />;
}

/** Address, opening hours and route of one practice. */
export function Visit({ id, title, area, hoursTitle, note, route }: { id: PracticeId; title: string; area?: string; hoursTitle: string; note: string; route: string }) {
  const p = practiceOf(id);
  return (
    <Box title={title}>
      <address>{p.address}<br />{p.zip} {p.city}{area && ` (${area})`}</address>
      <PracticeStatus clinic={p} />
      <p className={s.itemSub}>{hoursTitle}</p>
      <HoursList hours={p.openingHours} />
      <p className={s.muted}>{note}</p>
      <ActionLink action={{ label: route, href: mapUrl(p) }} className="btn btn-secondary" />
    </Box>
  );
}

export function Faq({ items, headings, tint, eyebrow, title, text, level = 2 }: HeadProps & {
  items: { question: string; answer: string }[]; headings?: boolean; tint?: boolean;
}) {
  const H = heading(level);
  return (
    <section className={`${s.section} ${tint ? s.tint : ""}`}>
      <div className={`container-wide ${s.faq}`}>
        <div>
          {eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}
          <H className={s.title}>{title}</H>
          {text && <p>{text}</p>}
        </div>
        <Questions items={items} headings={headings} />
      </div>
    </section>
  );
}

export function Questions({ items, headings }: { items: { question: string; answer: string }[]; headings?: boolean }) {
  return (
    <div className={s.questions}>
      {items.map((f) => (
        <details key={f.question}>
          <summary>{headings ? <h3>{f.question}</h3> : f.question}</summary>
          <p>{f.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function Cta({ title, text, actions, note, level = 2 }: HeadProps & { actions: Action[]; note?: string }) {
  const H = heading(level);
  return (
    <section className={s.section}>
      <div className="container-wide">
        <div className={s.cta}>
          <H className={s.title}>{title}</H>
          {text && <p>{text}</p>}
          <Actions items={actions} />
          {note && <p className={s.small}>{note}</p>}
        </div>
      </div>
    </section>
  );
}

/** Main text with a side column. `sideFirst`: on phones the side column comes first. */
export function Split({ side, sideFirst, tint, children }: { side: ReactNode; sideFirst?: boolean; tint?: boolean; children: ReactNode }) {
  return (
    <section className={`${s.section} ${tint ? s.tint : ""}`}>
      <div className={`container-wide ${s.split} ${sideFirst ? s.sideFirst : ""}`}>
        {sideFirst && <aside className={s.side}>{side}</aside>}
        <div>{children}</div>
        {!sideFirst && <aside className={s.side}>{side}</aside>}
      </div>
    </section>
  );
}

export function Block({ eyebrow, title, text, level = 2, children }: HeadProps & { children?: ReactNode }) {
  const H = heading(level);
  return (
    <div className={s.block}>
      {eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}
      <H className={s.title}>{title}</H>
      {text && <p>{text}</p>}
      {children && <div className={s.blockBody}>{children}</div>}
    </div>
  );
}

export function Box({ title, level = 3, children }: { title: string; level?: Level; children: ReactNode }) {
  const H = heading(level);
  return <div className={s.box}><H className={s.boxTitle}>{title}</H>{children}</div>;
}

export function Photo({ id, alt }: { id: string; alt: string }) {
  return <Image className={s.photo} src={teamPhoto(id)} alt={alt} width={760} height={798} priority />;
}

export function BoxLinks({ items }: { items: Action[] }) {
  return <div className={s.boxLinks}>{items.map((a) => <ActionLink key={a.label} action={a} className={s.link} />)}</div>;
}

export function Filter({ options, value, onChange, label, count }: {
  options: { value: string; label: string }[]; value: string; onChange: (v: string) => void; label: string; count?: string;
}) {
  return (
    <div className={s.filter} role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>{o.label}</button>
      ))}
      {count && <p className={s.count} aria-live="polite">{count}</p>}
    </div>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return <section className={s.section}><div className="container-wide"><div className={s.prose}>{children}</div></div></section>;
}

/** Two columns inside Prose. */
export function Pairs({ children }: { children: ReactNode }) {
  return <div className={s.pairs}>{children}</div>;
}
