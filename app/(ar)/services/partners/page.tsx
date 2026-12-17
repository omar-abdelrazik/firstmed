import View, { meta } from "@/views/Partners";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ar", "services/partners", meta("ar"));

export default function Page() {
  return <View lang="ar" />;
}
