import View, { meta } from "@/views/About";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ar", "about", meta("ar"));

export default function Page() {
  return <View lang="ar" />;
}
