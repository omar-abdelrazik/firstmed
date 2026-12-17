import View, { meta } from "@/views/Contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ar", "contact", meta("ar"));

export default function Page() {
  return <View lang="ar" />;
}
