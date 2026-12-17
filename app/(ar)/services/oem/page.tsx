import View, { meta } from "@/views/Oem";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ar", "services/oem", meta("ar"));

export default function Page() {
  return <View lang="ar" />;
}
