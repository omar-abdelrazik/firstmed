import type { ReactNode } from "react";
import { Img, SHOW } from "./Img";

/** The home page's green top with one photo that does not move, for the pages that adverts open on. */
export const Still = ({ photo, alt, children }: { photo: string; alt: string; children: ReactNode }) => (
  <section className="hero hero-still">
    <img className="hero-mark" src="/assets/img/brand/3ma-mark.svg" width={146} height={100} alt="" />
    <div className="wrap hero-in">
      <div className="hero-text">{children}</div>
      <div className="hero-photos"><Img src={photo} alt={alt} show={SHOW.screen} on eager preload /></div>
    </div>
  </section>
);
