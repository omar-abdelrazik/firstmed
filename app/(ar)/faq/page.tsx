import View, { meta } from "@/views/Faq";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ar", "faq", meta("ar"));

export default function Page() {
  return <View lang="ar" />;
}
