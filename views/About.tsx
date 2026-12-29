import { Head, Part, Points, ServiceTiles } from "@/components/blocks";
import { Img, SHOW } from "@/components/Img";
import { i18n, type Lang } from "@/lib/i18n";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("About us | 3MA Medical Supplies Group", "من نحن | مجموعة 3MA للمستلزمات الطبية"),
    description: t("3MA Medical Supplies Group was founded in 2021 by partners with more than thirty years of experience in medical supplies. Who we are, our vision and mission, and what guides our work.", "تأسست مجموعة 3MA للمستلزمات الطبية عام 2021 على يد شركاء تتجاوز خبرتهم في القطاع ثلاثين عامًا. من نحن، ورؤيتنا ورسالتنا، وركائز عملنا."),
  };
};

export default function About({ lang }: { lang: Lang }) {
  const { t } = i18n(lang);
  return (
    <>
      <Head title={t("About 3MA", "عن 3MA")} lead={t("An Egyptian medical supplies company that makes, supplies, imports and exports under one management.", "شركة مصرية للمستلزمات الطبية، تصنّع وتورّد وتستورد وتصدّر تحت إدارة واحدة.")} />
      <section className="wrap" aria-label={t("Who we are", "من نحن")}>
        <div className="card media">
          <Img src="img/hero/range.webp" className="on-tile" show={SHOW.half} eager alt={t("The Right Pro range in its boxes", "منتجات رايت برو في علبها")} />
          <div>
            <dl className="facts">
              <div><dt>{t("More than 30 years", "أكثر من 30 عامًا")}</dt><dd>{t("Our partners’ experience in medical supplies", "خبرة الشركاء في المستلزمات الطبية")}</dd></div>
              <div><dt>2021</dt><dd>{t("3MA was founded", "تأسيس 3MA")}</dd></div>
              <div><dt>2022</dt><dd>{t("Our factory started production with the adhesive dressing", "بدأ مصنعنا الإنتاج بالغيار الطبي اللاصق")}</dd></div>
              <div><dt>{t("Today", "اليوم")}</dt><dd>{t("Supply in every governorate, import, and an export department", "توريد في كل المحافظات، واستيراد، وقسم للتصدير")}</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <Part id="vision" title={t("Vision and mission", "رؤيتنا ورسالتنا")}>
        <Points items={[
          { name: t("Our vision", "رؤيتنا"), text: t("To be an integrated medical group that healthcare in Egypt and the region relies on, in medical supplies and in every field we grow into, medical devices among them.", "أن نكون مجموعة طبية متكاملة يعتمد عليها القطاع الصحي في مصر والمنطقة، في المستلزمات الطبية وفي كل مجال طبي نتوسع إليه، ومنها الأجهزة الطبية.") },
          { name: t("Our mission", "رسالتنا"), text: t("To supply healthcare providers with what they need: clearly specified products, complete documents and prices that suit each buyer.", "أن نؤمّن لمقدّمي الرعاية الصحية احتياجاتهم: منتجات واضحة المواصفات، ومستندات كاملة، وأسعار تناسب كل جهة.") },
        ]} />
      </Part>
      <Part id="pillars" title={t("What guides our work", "ركائز عملنا")}>
        <Points items={[
          { name: t("Impact", "الأثر"), text: t("Consistent specifications at sensible prices, in every governorate.", "مواصفات ثابتة وأسعار مناسبة، في كل المحافظات.") },
          { name: t("Access", "إتاحة الرعاية الصحية"), text: t("Pack sizes and price lists for each kind of buyer, with the same specification for all.", "أحجام عبوات وقوائم أسعار لكل جهة، بالمواصفات نفسها للجميع.") },
          { name: t("Industrial excellence", "التميز الصناعي"), text: t("Better manufacturing, higher standards, and new production lines.", "تطوير التصنيع، ومعايير أعلى، وخطوط إنتاج جديدة.") },
          { name: t("Sustainable growth", "النمو المستدام"), text: t("We reinvest what we earn in capacity, jobs and new areas of healthcare.", "نعيد استثمار العائد في الطاقة الإنتاجية وفرص العمل ومجالات طبية جديدة.") },
        ]} />
      </Part>
      <Part title={t("Our services", "خدماتنا")}><ServiceTiles lang={lang} /></Part>
    </>
  );
}
