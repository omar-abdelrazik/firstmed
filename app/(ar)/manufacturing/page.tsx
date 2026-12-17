import View, { meta } from "@/views/Manufacturing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ar", "manufacturing", meta("ar"));

export default function Page() {
  return <View lang="ar" />;
}
