"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { item } from "@/lib/motion";
import { reviews, site } from "@/lib/site";

export default function Reviews() {
  return (
    <section className="sec" id="reviews">
      <div className="wrap">
        <Reveal className="head">
          <span className="eyebrow">Reviews</span>
          <h2>
            What Cheltenham <span className="it gt">says.</span>
          </h2>
          <p>{site.rating.count} Google reviews — and Shellie replies to every one.</p>
        </Reveal>

        <Reveal kind="stagger" className="grid g3">
          {reviews.map((r) => (
            <motion.article className="rev" key={r.name} variants={item}>
              <span className="stars">★★★★★</span>
              <p className="q">“{r.quote}”</p>
              <div className="reply">
                <b>Beautyfi</b> · {r.reply}
              </div>
              <div className="who" style={{ marginTop: "var(--s3)" }}>
                <span className="av">{r.initial}</span>
                <div>
                  <b>{r.name}</b>
                  <span>{r.meta}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
