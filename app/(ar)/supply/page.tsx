import View, { meta } from "@/views/Buyers";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ar", "supply", meta("ar"));

export default function Page() {
  return <View lang="ar" />;
}
