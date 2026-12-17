import Link from "next/link";
import { Fragment } from "react";
import { Icon } from "./Icon";
import { Img, SHOW } from "./Img";
import { Tabs } from "./Tabs";
import { ACTIVITIES } from "@/lib/data";
import { i18n, type Lang } from "@/lib/i18n";

/** The group's four activities, as cards. */
export function ActivityCards({ lang }: { lang: Lang }) {
  const { tt, link } = i18n(lang);
  return (
    <ul className="acts">
      {ACTIVITIES.map((a) => (
        <li key={a.id}>
          <Link className="act" href={link(a.page)}>
            <span className="act-icon"><Icon name={a.icon} /></span>
            <h3>{tt(a.name)}</h3>
            <p>{tt(a.short)}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Home: the four activities as tabs, each with its photo, what it covers, and its page. */
export function ActivityTabs({ lang }: { lang: Lang }) {
  const { t, tt, link } = i18n(lang);
  return (
    <Tabs label={t("What we do", "أنشطة 3MA")} tabs={ACTIVITIES.map((a) => ({ id: a.id, icon: a.icon, name: tt(a.name) }))}>
      {ACTIVITIES.map((a) => (
        <Fragment key={a.id}>
          <div className={`atab-media atab-media--${a.id}`}>
            {a.photo && <Img src={a.photo} alt={a.alt ? tt(a.alt) : ""} show={SHOW.half} />}
          </div>
          <div className="atab-copy">
            <h3>{tt(a.name)}</h3>
            <p>{tt(a.desc)}</p>
            <ul className="checklist checklist--sm">{a.points.map((pt) => <li key={pt[0]}><Icon name="check" /><span>{tt(pt)}</span></li>)}</ul>
            <div className="actions">
              <Link className="btn btn--primary" href={link(a.cta_href ?? a.page)}>{tt(a.cta)}</Link>
              {a.cta_href && (
                <Link className="btn btn--line" href={link(a.page)}>{t(`More on ${tt(a.name).toLowerCase()}`, `المزيد عن ${tt(a.name)}`)}</Link>
              )}
            </div>
          </div>
        </Fragment>
      ))}
    </Tabs>
  );
}
