import { notFound } from "next/navigation";

// Unknown addresses get the 404 page of the website instead of the plain one from Next.js.
export default function UnknownPage() {
  notFound();
}
