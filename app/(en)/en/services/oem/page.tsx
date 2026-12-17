import View, { meta } from "@/views/Oem";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "services/oem", meta("en"));

export default function Page() {
  return <View lang="en" />;
}
