"use client";

import Reveal from "./Reveal";
import Frame from "./Frame";
import { Arrow } from "./Icons";

export default function Editorial() {
  return (
    <section className="sec sec-blush">
      <div className="wrap">
        <div className="ed">
          <Reveal kind="scale" className="stack">
            <Frame variant="portrait" src="/images/shellie-working.jpg" alt="Shellie shaping a guest's brows" />
            <Frame variant="square" src="/images/detail-nails.jpg" alt="Finished manicure detail" sizes="(max-width: 900px) 46vw, 26vw" />
          </Reveal>

          <Reveal>
            <span className="eyebrow">The ethos</span>
            <blockquote>
              “Her philosophy is to enhance what you have, not to sell you services that don&apos;t suit you.”
              <cite>Kay W · Google Local Guide</cite>
            </blockquote>
            <div className="rule" />
            <p className="lede" style={{ marginTop: 0 }}>
              One room, one pair of hands, and as long as the treatment actually takes.
            </p>
            <div style={{ marginTop: "var(--s4)" }}>
              <a className="tlink" href="#reviews">
                Read the reviews <Arrow />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
