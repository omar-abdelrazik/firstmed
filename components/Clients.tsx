import { Icon } from "./Icon";
import { Img } from "./Img";
import { CLIENTS, CLIENT_GROUPS, type Client } from "@/lib/data";
import { i18n, type Lang } from "@/lib/i18n";

function ClientMark({ lang, c }: { lang: Lang; c: Client }) {
  const { tt } = i18n(lang);
  return (
    <li className={c.logo ? "client client--logo" : "client"}>
      {c.logo ? (
        <><span className="client-mark"><Img src={c.logo} alt="" className="client-logo" original /></span><span className="client-name">{tt(c.name)}</span></>
      ) : (
        <>{c.icon && <Icon name={c.icon} />}<span>{tt(c.name)}</span></>
      )}
    </li>
  );
}

/** Clients that scroll in a strip: four copies of the list make the loop seamless; only the first is read aloud. */
export function Clients({ lang }: { lang: Lang }) {
  const { t, tt } = i18n(lang);
  return (
    <>
      <div className="marquee" role="region" aria-label={t("Some of our clients", "من عملائنا")}>
        {[0, 1, 2, 3].map((n) => (
          <ul key={n} className="marquee-list" aria-hidden={n ? true : undefined}>
            {CLIENTS.map((c) => <ClientMark key={c.name[0]} lang={lang} c={c} />)}
          </ul>
        ))}
      </div>
      <p className="wrap clients-more">{tt(CLIENT_GROUPS)}</p>
    </>
  );
}
