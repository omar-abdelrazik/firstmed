import View, { meta } from "@/views/Buyer";
import { BUYERS } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ buyer: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => BUYERS.map((b) => ({ buyer: b.id }));
export async function generateMetadata({ params }: Props) { const { buyer } = await params; return pageMetadata("en", buyer, meta("en", buyer)); }

export default async function Page({ params }: Props) {
  return <View lang="en" id={(await params).buyer} />;
}
