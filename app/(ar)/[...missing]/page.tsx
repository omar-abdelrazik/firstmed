import { notFound } from "next/navigation";
import { notFoundMeta } from "@/views/NotFound";

export const metadata = notFoundMeta("ar");

export default function Missing() {
  notFound();
}
