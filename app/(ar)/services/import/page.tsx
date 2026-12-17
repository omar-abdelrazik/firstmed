import View, { meta } from "@/views/Import";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ar", "services/import", meta("ar"));

export default function Page() {
  return <View lang="ar" />;
}
