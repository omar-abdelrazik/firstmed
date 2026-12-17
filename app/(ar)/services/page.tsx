import View, { meta } from "@/views/Services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ar", "services", meta("ar"));

export default function Page() {
  return <View lang="ar" />;
}
