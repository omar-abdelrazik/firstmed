import NotFound, { notFoundMeta } from "@/views/NotFound";

export const metadata = notFoundMeta("ar");

/** Published as the 404 page of this language (scripts/finish-export.mjs moves it to 404.html). */
export default function Missing() {
  return <NotFound lang="ar" />;
}
