import NotFound, { notFoundMeta } from "@/views/NotFound";

export const metadata = notFoundMeta("en");

/** Published as the 404 page of this language (scripts/finish-export.mjs moves it to 404.html). */
export default function Missing() {
  return <NotFound lang="en" />;
}
