import Link from "next/link";
import { Coverage, ExportLines } from "@/components/Coverage";
import { Icon } from "@/components/Icon";
import { PageHead } from "@/components/PageHead";
import { CONTACT } from "@/lib/data";
import { i18n, type Lang } from "@/lib/i18n";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Contact | 3MA Medical Supplies Group", "تواصل معنا | مجموعة 3MA للمستلزمات الطبية"),
    description: t("Contact 3MA Medical Supplies Group: supply requests by region, import requests, export enquiries, the sales manager for each region of Egypt, and the export department.", "تواصل مع مجموعة 3MA للمستلزمات الطبية: طلبات التوريد حسب المنطقة، وطلبات الاستيراد، واستفسارات التصدير، وأرقام مديري المبيعات في مناطق مصر، وقسم التصدير."),
  };
};

export default function Contact({ lang }: { lang: Lang }) {
  const { t, link } = i18n(lang);
  return (
    <>
      <PageHead kind="plain" title={t("Contact us", "تواصل معنا")}
        lead={t("Choose what you need, or contact the sales manager for your region or the export department directly.", "اختر ما تحتاجه، أو تواصل مباشرة مع مدير مبيعات منطقتك أو قسم التصدير.")} />

      <section className="sec" aria-labelledby="routes-title">
        <div className="wrap">
          <h2 className="visually-hidden" id="routes-title">{t("What do you need?", "ماذا تحتاج؟")}</h2>
          <ul className="routes">
            <li><Link className="route" href={link("services/supply#request")}>
              <span className="act-icon"><Icon name="truck" /></span>
              <strong>{t("Request a supply order", "اطلب توريدة")}</strong>
              <span>{t("Items and quantities, sent to the sales manager for your region.", "الأصناف والكميات، تصل إلى مدير مبيعات منطقتك.")}</span>
            </Link></li>
            <li><Link className="route" href={link("services/import#request")}>
              <span className="act-icon"><Icon name="import" /></span>
              <strong>{t("Ask for an item to import", "اطلب صنفًا للاستيراد")}</strong>
              <span>{t("Anything outside our range, by specification and quantity.", "أي صنف خارج منتجاتنا، بمواصفته وكميته.")}</span>
            </Link></li>
            <li><Link className="route" href={link("services/export#enquiry")}>
              <span className="act-icon"><Icon name="globe" /></span>
              <strong>{t("Send an export enquiry", "أرسل استفسار تصدير")}</strong>
              <span>{t("For hospitals, medical centres and distributors outside Egypt.", "للمستشفيات والمراكز الطبية والموزعين خارج مصر.")}</span>
            </Link></li>
          </ul>
          <div className="direct direct--row">
            <div>
              <h3>{t("WhatsApp", "واتساب")}</h3>
              <a href={`https://wa.me/${CONTACT.wa}`} target="_blank" rel="noopener"><Icon name="whatsapp" /> {t("Start a chat", "ابدأ محادثة")}</a>
            </div>
            {CONTACT.email && (
              <div>
                <h3>{t("Email", "البريد الإلكتروني")}</h3>
                <a href={`mailto:${CONTACT.email}`}><Icon name="mail" /> <span className="ltr">{CONTACT.email}</span></a>
              </div>
            )}
            <div>
              <h3>{t("Factory", "المصنع")}</h3>
              <a href={CONTACT.maps} target="_blank" rel="noopener"><Icon name="pin" /> {t("Menoufia, Egypt", "محافظة المنوفية، مصر")}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--forest" id="regions" aria-labelledby="coverage-title">
        <Coverage lang={lang} />
      </section>

      <section className="sec" id="export" aria-labelledby="export-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="export-title">{t("Export department", "قسم التصدير")}</h2>
            <p>{t("For hospitals, medical centres and distributors outside Egypt. The UK line takes WhatsApp only.", "للمستشفيات والمراكز الطبية والموزعين خارج مصر. رقم المملكة المتحدة للواتساب فقط.")}</p>
          </div>
          <div className="export-light"><ExportLines lang={lang} /></div>
        </div>
      </section>
    </>
  );
}
