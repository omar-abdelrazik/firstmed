import View, { meta } from "@/views/Export";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ar", "services/export", meta("ar"));

export default function Page() {
  return <View lang="ar" />;
}
