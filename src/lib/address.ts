import type { Clinic } from "@/types";

type Place = Pick<Clinic, "address" | "zip" | "city">;

/** "Badenerstrasse 621, 8048 Zürich" */
export const fullAddress = (p: Place) => `${p.address}, ${p.zip} ${p.city}`;

export const mapUrl = (p: Place) => `https://maps.google.com/?q=${encodeURIComponent(`${p.address} ${p.zip} ${p.city}`).replaceAll("%20", "+")}`;
