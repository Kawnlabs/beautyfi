"use client";

import { motion } from "framer-motion";
import Frame from "./Frame";
import BookButton from "./BookButton";
import { Arrow } from "./Icons";
import { EASE, maskLine, rise } from "@/lib/motion";
import { site } from "@/lib/site";

/** The intro sequence: children arrive 120ms apart once the loader clears. */
const sequence = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 1.05 } },
};

export default function Hero() {
  return (
    <section className="hero">
      <div className="glow" style={{ width: 520, height: 520, background: "var(--peach)", opacity: 0.5, top: -180, left: -200 }} />
      <div className="glow" style={{ width: 420, height: 420, background: "var(--gold)", opacity: 0.14, bottom: -160, left: "36%" }} />

      <motion.div className="wrap hero-grid" variants={sequence} initial="hidden" animate="show">
        <div>
          <motion.span className="eyebrow in" variants={rise}>
            {site.tagline}
          </motion.span>

          <h1>
            <span className="line">
              <motion.span variants={maskLine}>Feel</motion.span>
            </span>
            <span className="line">
              <motion.span variants={maskLine}>beautiful.</motion.span>
            </span>
            <span className="line">
              <motion.span className="it gt" variants={maskLine}>
                Look
              </motion.span>
            </span>
            <span className="line">
              <motion.span className="it gt" variants={maskLine}>
                confident.
              </motion.span>
            </span>
          </h1>

          <motion.p className="lede" variants={rise}>
            Brows, lashes and nails by Shellie — one guest at a time, on Berkeley Mews.
          </motion.p>

          <motion.div className="hero-cta" variants={rise}>
            <BookButton shine>
              Book a treatment <Arrow />
            </BookButton>
            <a className="btn-quiet" href="#treatments">
              View treatments
            </a>
          </motion.div>

          <motion.div className="chip" variants={rise}>
            <span className="stars">★★★★★</span>
            <span>
              <b>{site.rating.score}</b> from {site.rating.count} Google reviews
            </span>
          </motion.div>
        </div>

        <motion.div
          className="hero-vis"
          variants={{ hidden: { opacity: 0, scale: 0.96 }, show: { opacity: 1, scale: 1, transition: { duration: 0.9, ease: EASE } } }}
        >
          <Frame variant="hero" src="/images/hero-salon.jpg" alt="Inside the Beautyfi salon" className="in" priority />
          {/* True 3D floating panels — perspective lives on .hero-vis, drift in CSS. */}
          <div className="tile tile-a">
            <div className="k">Signature</div>
            <div className="v">Eyebrow threading</div>
          </div>
          <div className="tile tile-b">
            <div className="k">Most loved</div>
            <div className="v">Lash lift</div>
          </div>
          <div className="tile tile-c">
            <div className="k">Rating</div>
            <div className="v">{site.rating.score} ★</div>
          </div>

          {/* Dedicated Mobile Bento Badge Bar */}
          <div className="mobile-hero-bento">
            <div className="m-hero-chip">
              <span className="k">Signature</span>
              <span className="v">Eyebrow threading</span>
            </div>
            <div className="m-hero-chip">
              <span className="k">Most loved</span>
              <span className="v">Lash lift</span>
            </div>
            <div className="m-hero-chip">
              <span className="k">Rating</span>
              <span className="v">{site.rating.score} ★</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
