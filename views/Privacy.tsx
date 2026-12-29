import { Head, Points } from "@/components/blocks";
import { i18n, type Lang } from "@/lib/i18n";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Privacy policy | 3MA Medical Supplies Group", "سياسة الخصوصية | مجموعة 3MA للمستلزمات الطبية"),
    description: t("What 3MA keeps when you send an order from this website, how we use it, and how to have it corrected or deleted.", "ما تحتفظ به 3MA من بياناتك عند إرسال طلب من الموقع، وكيف نستخدمه، وكيف تطلب تعديله أو حذفه."),
  };
};

/** Says what the site really does. A tag for adverts or statistics changes "On your device": rewrite it before adding one. */
export default function Privacy({ lang }: { lang: Lang }) {
  const { t, link } = i18n(lang);
  return (
    <>
      <Head title={t("Privacy policy", "سياسة الخصوصية")} lead={t("What we keep when you send an order, and how we use it.", "ما نحتفظ به من بياناتك عند إرسال طلب، وكيف نستخدمه.")} />
      <div className="wrap"><Points items={[
        { name: t("What we collect", "ما نجمعه"), text: t("What you write in the form: the kind of buyer, name, phone number, governorate or country and the items, with the email and notes if you add them. We also record the page or advert that brought you.", "ما تكتبه في النموذج: نوع الجهة والاسم ورقم الهاتف والمحافظة أو الدولة والأصناف، والبريد الإلكتروني والملاحظات إن أضفتها. ونسجّل معها الصفحة أو الإعلان الذي وصلت منه.") },
        { name: t("How we use it", "كيف نستخدمه"), text: t("To answer your order and supply it. The sales team and the management of 3MA see it.", "للرد على طلبك وتوريده. يطّلع عليه فريق المبيعات وإدارة 3MA.") },
        { name: t("Sharing", "مشاركته مع غيرنا"), text: t("We do not sell your details, and we do not give them to others for marketing.", "لا نبيع بياناتك، ولا نعطيها لجهة أخرى لأغراض التسويق.") },
        { name: t("On your device", "على جهازك"), text: t("The site keeps the items you have chosen on your device until you send the order. It uses no advertising trackers.", "يحفظ الموقع على جهازك الأصناف التي اخترتها إلى أن ترسل الطلب، ولا يستخدم ملفات تتبّع للإعلانات.") },
        { name: t("WhatsApp", "واتساب"), text: t("If you choose to continue on WhatsApp, your message goes through WhatsApp under its own policy.", "إذا اخترت المتابعة على واتساب، تُرسل رسالتك عبر واتساب ووفق سياسته.") },
        { name: t("Correcting or deleting it", "تعديله أو حذفه"), text: t("Ask your region’s sales manager, and mention the order number.", "اطلب ذلك من مدير مبيعات منطقتك، واذكر رقم الطلب."), more: [t("Regions and numbers", "المناطق وأرقامها"), link("contact")] },
      ]} /><p className="updated">{t("Last updated: December 2026", "آخر تحديث: ديسمبر 2026")}</p></div>
    </>
  );
}
