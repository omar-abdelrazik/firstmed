import View, { meta } from "@/views/Government";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ar", "services/government", meta("ar"));

export default function Page() {
  return <View lang="ar" />;
}
