import View, { meta } from "@/views/Privacy";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ar", "privacy", meta("ar"));

export default function Page() {
  return <View lang="ar" />;
}
